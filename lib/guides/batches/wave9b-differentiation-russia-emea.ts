import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 9B Batch 4 (2026-12-06) — Subject-, statutory-, and institution-specific
 * differentiation for 23 Russia/CIS, Europe, Middle East & UK/Ireland guides
 * (`russia` 11, `europe` 5, `middle-east` 4, `uk-ireland` 3) resolving all
 * remaining same-region full-body Jaccard overlap pairs in the 0.41–0.43 band.
 *
 * Strictly preserves every verified fact, `sources[]`, `lastVerified`, exact
 * section counts, `#anchor` IDs, and `audience` tags (`contentUpdated: '2026-12-06'`).
 */
export const WAVE9B_RUSSIA_EMEA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'how-to-study-in-poland-complete-guide': {
    descriptionEn:
      'Studying in Poland as an international student: licencjat/inżynier & magister Bologna degrees, study.gov.pl & NAWA KWALIFIKATOR recognition, Polish vs English tracks, and Type D visas.',
    sections: [
      {
        headingEn: 'Poland’s Three-Cycle Bologna System (Licencjat, Inżynier & Magister)',
        bodyEn:
          'Polish public universities, polytechnics, medical universities, and registered non-public HEIs award European Higher Education Area degrees across three Bologna cycles: first-cycle bachelor’s qualifications (licencjat or engineering inżynier), second-cycle master’s degrees (magister), and doctoral schools (alongside long-cycle integrated master’s degrees in fields such as medicine and law).\n\nBegin your search on the Ministry’s Go Poland! portal (study.gov.pl) and the Polish National Agency for Academic Exchange (nawa.gov.pl/en/students/foreign-students), verifying whether your target curriculum is delivered in Polish or in English.',
        bullets: [
          'Bologna three-cycle degrees: first-cycle licencjat / inżynier, second-cycle magister, and doctoral schools',
          'Authoritative state portals: study.gov.pl (Ministry) and nawa.gov.pl (NAWA)',
          'Full degree options offered in both Polish-medium and English-medium tracks',
        ],
      },
      {
        headingEn: 'Decentralised University Admissions Across Public & Specialist HEIs',
        bodyEn:
          'Poland has no single centralised UCAS-style portal for foreign applicants: each university, technical university (politechnika), medical university, or academy publishes its own recruitment rules, online IRK/IRK-equivalent registration system, subject thresholds, and portfolio or entrance-interview schedules (study.gov.pl/how-to-apply).\n\nFilter programmes on study.gov.pl by discipline, degree cycle, city, and language, then read each shortlisted university’s international admissions resolution directly — especially for competitive English-taught medical and engineering intakes that close early.',
        bullets: [
          'Filter accredited degrees by cycle, city, and teaching language on study.gov.pl',
          'Apply separately on each Polish institution’s own online recruitment system',
          'Verify faculty-specific subject exams, portfolios, or interviews directly with the admissions office',
        ],
      },
      {
        headingEn: 'NAWA ENIC-NARIC Checks, KWALIFIKATOR & Apostille Legalisation',
        bodyEn:
          'Foreign secondary-school certificates (for first-cycle/long-cycle entry) and bachelor’s diplomas (for second-cycle magister entry) must confer legal access to higher education under Polish recognition rules. NAWA serves as Poland’s ENIC-NARIC centre and operates the online KWALIFIKATOR database so applicants can check whether their diploma is recognised by law/agreement or requires an administrative recognition/nostrification step.\n\nDocuments issued in Hague Convention countries (including India) typically require apostille legalisation plus sworn Polish or university-accepted translations — confirm exact document rules with NAWA and your chosen Polish university.',
        bullets: [
          'NAWA acts as Poland’s official ENIC-NARIC academic-recognition authority',
          'Look up your secondary certificate or bachelor’s degree in NAWA’s online KWALIFIKATOR tool',
          'Arrange apostille/consular legalisation and sworn translations per university instructions',
        ],
      },
      {
        headingEn: 'English-Track Certificates vs Preparatory Zerówka Polish Year',
        bodyEn:
          'English-medium programmes require university-accepted English proficiency proof (typically IELTS Academic, TOEFL iBT, or equivalent certificates listed in the senate admission resolution), whereas Polish-medium programmes require Polish proficiency (or completion of a one-year Polish preparatory course, zerówka, for foreign students).\n\nAccepted certificates, CEFR bands, and medium-of-instruction waivers vary per Polish university — confirm the exact resolution before booking a test.',
        bullets: [
          'English-taught tracks: university-specified IELTS, TOEFL, or equivalent CEFR certificate',
          'Polish-taught tracks: Polish-language certification or a one-year preparatory course',
          'Verify exact certificate lists and score floors on each Polish university’s website',
        ],
      },
      {
        headingEn: 'Polish National Type D Student Visa & Temporary Residence Card (Karta Pobytu)',
        bodyEn:
          'Poland belongs to the Schengen Area. Non-EU/EEA nationals enrolling in full-time degree studies exceeding 90 days generally apply at the competent Polish consulate for a Polish national (Type D) student visa supported by the university’s statutory certificate of admission, tuition-payment confirmation, health insurance, accommodation proof, and sufficient maintenance funds — then apply in Poland for a temporary residence permit (karta pobytu) for subsequent study years.\n\nThis is general information, not immigration advice; financial minimums and consular document lists change — verify current rules on official Polish government and consular portals before acting.',
        bullets: [
          'Non-EU/EEA degree students (>90 days) generally apply for a Polish national Type D study visa',
          'Extend multi-year legal stay inside Poland via a temporary residence permit for studies',
          'Confirm current subsistence-fund, insurance, and consular rules on official `.gov.pl` sources',
        ],
      },
      {
        headingEn: 'PLN/EUR Tuition Checks & NAWA Schemes (Stefan Banach, Poland My First Choice)',
        bodyEn:
          'Public and private Polish HEIs set annual or semester tuition for foreign-language programmes by institutional ordinance, so always read the current PLN/EUR fee schedule directly on the university’s website.\n\nThrough nawa.gov.pl, Poland administers competitive public scholarship programmes — such as Poland My First Choice and the Stefan Banach Scholarship Programme for eligible partner countries, alongside the gen. Anders Programme specifically for Polish diaspora/origin applicants and Erasmus+ exchanges. Apply solely via official NAWA/university portals and reject any paid "guaranteed scholarship" claims.',
        bullets: [
          'Check exact semester/annual PLN or EUR tuition on the target Polish university’s fee page',
          'Review NAWA’s Stefan Banach and Poland My First Choice schemes (gen. Anders serves Polish-origin applicants)',
          'Submit scholarship applications exclusively through official nawa.gov.pl systems',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are full English-medium degrees offered across Polish universities?',
        answerEn:
          'Yes — Polish public and specialist universities deliver first-cycle (licencjat/inżynier), second-cycle (magister), long-cycle, and doctoral programmes in English alongside Polish-medium degrees; check current catalogues on study.gov.pl.',
      },
      {
        questionEn: 'Which visa and residence permit apply to non-EU students in Poland?',
        answerEn:
          'Non-EU/EEA degree students staying past 90 days normally obtain a Polish national (Type D) student visa through the Polish consulate before arrival and later apply for a temporary residence permit for studies inside Poland. Verify current rules on official Polish government portals — not immigration advice.',
      },
      {
        questionEn: 'How do I check whether my school certificate or bachelor’s degree is recognised in Poland?',
        answerEn:
          'Consult NAWA (Poland’s ENIC-NARIC centre at nawa.gov.pl) and its online KWALIFIKATOR tool to check automatic recognition vs administrative/nostrification steps, alongside your university’s apostille requirements.',
      },
      {
        questionEn: 'Which NAWA scholarships support international students in Poland?',
        answerEn:
          'NAWA administers competitive schemes including Poland My First Choice and the Stefan Banach Programme for eligible nationalities (while the gen. Anders Programme is restricted to Polish-origin applicants), alongside university grants and Erasmus+; check live calls on nawa.gov.pl.',
      },
      {
        questionEn: 'Does Poland use one central application portal for all universities?',
        answerEn:
          'No — after shortlisting programmes on study.gov.pl, applicants register and upload documents separately on each Polish university’s own admissions system.',
      },
    ],
  },

  'social-sciences-degrees-in-russia-and-cis-sociology-political-science': {
    descriptionEn:
      'Studying Sociology, State & Municipal Administration, Social Work, and Anthropology across Russia & CIS universities: direction/profile structure, podfak language prep, and official portals.',
    sections: [
      {
        headingEn: 'Academic Directions (Napravleniya) Across Sociology, Public Administration & Anthropology',
        bodyEn:
          'Universities in Russia and CIS republics (such as Al-Farabi Kazakh National University at farabi.university) organize undergraduate and master’s study around numbered or named state educational "directions" (napravleniya) paired with narrower departmental "profiles." Within social sciences, core directions include Sociology, State and Municipal Administration (public administration), Social Work, and Social/Cultural Anthropology.\n\nInspect each university’s official faculty catalogue (studyinrussia.ru/en/) to verify which exact directions and profiles open for international enrolment.',
      },
      {
        headingEn: 'Methodological vs Practice Focus Across Individual Directions',
        bodyEn:
          'Although housed in neighbouring faculties, these directions train distinct analytical habits: Sociology emphasizes quantitative survey methodology, qualitative fieldwork, demography, and social theory; State and Municipal Administration covers administrative law, public budgeting, and municipal service management; Social Work combines social-policy coursework with supervised welfare/community practicums; and Anthropology examines ethnography and comparative cultural systems.\n\nWhere a university also lists Political Science or International Relations as separate academic directions, inspect module syllabi directly on the official faculty page rather than assuming shared coursework.',
      },
      {
        headingEn: 'Bachelor’s / Master’s Progression & Preparatory Faculty (Podfak) Language Training',
        bodyEn:
          'Social-science directions typically follow a four-year Bachelor’s cycle followed by a two-year Master’s specialisation (and postgraduate aspirantura/PhD research).\n\nBecause qualitative interviews, administrative statutes, and archival readings rely heavily on language nuance, most undergraduate tracks run in Russian or the national CIS language — preceded for beginners by a one-year preparatory faculty (podfak) — while English-medium tracks concentrate mainly at Master’s level in larger research universities.',
      },
      {
        headingEn: 'Direct University Portals & Russian State Quota Selection',
        bodyEn:
          'International applicants apply directly via each university’s foreign-admissions office — and, for Russian Federation tuition-quota consideration, through the state selection portal at education-in-russia.com — submitting translated/legalised transcripts, passport records, and subject or portfolio assessments.\n\nDeadlines, nostrification rules, and fees vary per country and institution; verify every detail on official university portals and reject paid "guaranteed seat" intermediaries.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does a Sociology direction differ from Social Work at Russia/CIS universities?',
        answerEn:
          'Sociology centres on empirical social research, statistical survey methods, and sociological theory, whereas Social Work prepares practitioners for social-service delivery and supervised welfare placements; compare module lists on the official faculty website.',
      },
      {
        questionEn: 'Can social-sciences degrees in Russia and CIS countries be studied in English?',
        answerEn:
          'Selected research universities (including English-medium tracks in Kazakhstan and Russian graduate schools) teach Master’s and certain Bachelor’s programmes in English, though most undergraduate social-science cohorts run in Russian or the national language.',
      },
      {
        questionEn: 'What does "State and Municipal Administration" cover as a degree direction?',
        answerEn:
          'It is the academic public-administration direction covering public-sector economics, administrative regulation, regional governance, and municipal service management; check departmental profiles on the university’s official site.',
      },
      {
        questionEn: 'When is a one-year preparatory faculty (podfak) needed for social sciences?',
        answerEn:
          'Applicants entering a Russian-medium or national-language social-science degree without prior language certification normally complete a one-year humanities/social-science preparatory faculty before Year 1; confirm language thresholds officially.',
      },
      {
        questionEn: 'How does Master’s-level specialisation work after a social-sciences Bachelor’s?',
        answerEn:
          'Graduates use the two-year Master’s cycle to focus on quantitative social data analysis, demographic research, public-policy evaluation, or specialised anthropology/sociology prior to employment or doctoral study.',
      },
    ],
  },

  'popular-courses-to-study-in-russia-and-cis': {
    descriptionEn:
      'Overview of academic fields studied by international students in Russia & CIS (Kazakhstan, Kyrgyzstan, Uzbekistan, Armenia): engineering, IT, natural sciences, economics, and study-route medicine checks.',
    sections: [
      {
        headingEn: 'Major Academic Disciplines Chosen Across Russia & Key CIS Countries',
        bodyEn:
          'Across the Russian Federation (studyinrussia.ru/en/) and CIS higher-education systems in Kazakhstan (such as Nazarbayev University at nu.edu.kz), Kyrgyzstan, Uzbekistan, and Armenia, international enrolments cluster around several established university faculties: engineering and energy/aerospace technology, clinical medicine and fundamental natural sciences, computer science and applied mathematics, and economics/management.\n\nTreat regional enrolment patterns strictly as a neutral map rather than a recommendation — verify active programme catalogues on each university’s official website.',
        bullets: [
          'Mechanical, civil, aerospace, electrical, and energy engineering',
          'General medicine (Specialist/MD) and physics/chemistry/mathematics',
          'Software engineering, informatics, cybersecurity, and applied mathematics',
          'Economics, finance, international business, and management',
        ],
      },
      {
        headingEn: 'Russian, National CIS Languages & English-Medium Availability',
        bodyEn:
          'Depending on the republic and institution, degree tracks run in Russian, in the state language (Kazakh, Kyrgyz, Uzbek, or Armenian), or entirely in English (such as English-medium research universities or dedicated international tracks).\n\nWhere a target major is taught in Russian or a national CIS language, universities typically offer a pre-degree preparatory language year; confirm the exact medium of instruction for every study year on the official course page.',
      },
      {
        headingEn: 'Bachelor’s, Master’s, Specialist & Doctoral Degree Formats',
        bodyEn:
          'Alongside four-year Bachelor’s, two-year Master’s, and PhD / Candidate-of-Sciences degrees, several Russian and CIS faculties retain five- to six-year integrated Specialist qualifications in regulated clinical and select engineering fields.\n\nCredit loads, clinical/industrial practicums, and annual tuition vary across countries and universities — verify exact programme length and current fees directly on official university portals.',
      },
      {
        headingEn: 'Shortlisting by State Accreditation & Home-Country Licensing Rules',
        bodyEn:
          'Evaluate courses by inspecting semester-by-semester curricula, laboratory facilities, language of instruction, and current state accreditation under the host country’s education ministry.\n\nApplicants from India or other regulated jurisdictions considering clinical medicine must additionally verify every home-country statutory licensing condition (such as India’s mandatory NEET-UG qualification and live National Medical Commission FMGL rules) before applying.',
        bullets: [
          'Inspect full semester module lists rather than relying on broad degree titles',
          'Confirm teaching language across both lecture and laboratory/clinical years',
          'Verify current state accreditation with the host country’s education ministry',
          'Check live tuition schedules and home-country professional-licensing rules officially',
        ],
      },
      {
        headingEn: 'Realistic Career & Professional-Registration Expectations',
        bodyEn:
          'Post-graduation opportunities depend on individual technical mastery, host- or home-country language fluency, labour-market demand, and passing statutory licensing exams in regulated professions such as medicine, pharmacy, architecture, or engineering.\n\nDisregard any recruitment website promising "guaranteed placements" or fixed overseas salaries — verify academic and licensing requirements solely on official sources.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a single "best" course to study across Russia and CIS universities?',
        answerEn:
          'No — academic fit depends on your secondary subject background, language readiness, state accreditation checks, and home-country licensing rules; compare exact curricula on official portals such as studyinrussia.ru/en/ and nu.edu.kz.',
      },
      {
        questionEn: 'Are English-taught degrees available in both Russia and CIS republics?',
        answerEn:
          'Yes — selected universities in Russia, Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia deliver full degrees in English alongside Russian- and national-language tracks; verify the language of instruction per course before applying.',
      },
      {
        questionEn: 'Does graduating from a Russia or CIS university guarantee employment?',
        answerEn:
          'No university degree guarantees employment or licensing; career outcomes depend on your academic skills, language proficiency, work-visa rules, and meeting statutory professional registration standards where you intend to practise.',
      },
    ],
  },

  'language-requirements-for-studying-in-europe': {
    descriptionEn:
      'How university and visa language requirements work across Europe (EHEA): English-taught vs national-language degrees, CEFR B2/C1 mapping (IELTS/TOEFL vs DELF/TestDaF/CILS), and official verification.',
    sections: [
      {
        headingEn: 'Why Language Rules Follow Teaching Medium Rather Than One EU Standard',
        bodyEn:
          'Across the European Higher Education Area (ehea.info, education.ec.europa.eu/study-in-europe), higher-education admissions remain under national and institutional autonomy. Consequently, there is no single "European" language score: the proficiency certificate you submit is dictated first by whether your specific degree is taught in English, in a national European language, or bilingually.',
      },
      {
        headingEn: 'English-Medium Master’s/Bachelor’s vs National-Language Public Degrees',
        bodyEn:
          'Universities in the Netherlands, Nordic countries, Germany, France, Italy, Spain, Austria, Belgium, Poland, and Central Europe offer thousands of full English-medium degrees — heavily concentrated at Master’s level alongside selected English Bachelor’s tracks — requiring only English certification for admission.\n\nBy contrast, public first-cycle (Bachelor’s / Licence) degrees and regulated clinical programmes are predominantly taught in the national language, requiring accredited proficiency exams mapped to the Common European Framework of Reference for Languages (CEFR, commonly B2 or C1):',
        bullets: [
          'English-medium degrees: IELTS Academic or TOEFL iBT (plus Cambridge C1/C2, PTE Academic, or DET only where explicitly listed)',
          'National-language degrees: accredited CEFR exams such as TestDaF / DSH / Goethe-Zertifikat (German), DELF B2 / DALF C1 / TCF (French), CILS / CELI (Italian), or DELE (Spanish)',
          'Bilingual or clinical tracks may stipulate both English proficiency and a stated CEFR level in the host language',
        ],
      },
      {
        headingEn: 'Faculty-Level CEFR & Sub-Score Differences Across Universities',
        bodyEn:
          'Two Master’s programmes inside the same European university frequently enforce different language thresholds — for instance, CEFR B2 overall for an engineering track versus CEFR C1 (with strict writing/speaking sub-minimums and two-year test-date recency) for law, economics, or humanities.\n\nNever book an exam from a generic country blog; read the exact accepted-certificate table and score-validity window on your target programme’s official admissions page.',
      },
      {
        headingEn: 'Distinguishing University Admission Waivers from Consular Visa Rules',
        bodyEn:
          'Even where a European university waives an external test (for example, based on an English-medium bachelor’s degree) or accepts an online language test, the destination country’s consular study-visa or pre-consular verification authority may maintain its own list of recognised certificates.\n\nThis is general information, not immigration advice; rules change frequently — verify language rules separately on both the university’s admissions portal and the destination country’s official `.gov` / consular immigration website.',
      },
      {
        headingEn: 'Four-Step Checklist Before Booking Your Language Test',
        bodyEn:
          'Follow this verification sequence across your shortlisted European universities (education.ec.europa.eu/study-in-europe) so one test sitting covers both admission and visa requirements:',
        bullets: [
          'Check the official degree page to confirm whether instruction is 100% English, national-language, or bilingual',
          'Record the highest overall score, sub-band floor, and test-validity window across your shortlisted courses',
          'Confirm test-centre vs home-edition rules (many European universities and consulates reject at-home or OSR sittings)',
          'Cross-check the destination embassy/immigration portal for any separate visa-stage language certificate rule',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete a degree in continental Europe in English without speaking the local language?',
        answerEn:
          'Yes — thousands of Master’s and selected Bachelor’s degrees across continental Europe are taught entirely in English and admit on English-proficiency scores alone, whereas national-language degrees require CEFR B2/C1 certification in the local language.',
      },
      {
        questionEn: 'Which English-language exams have the widest acceptance across European universities?',
        answerEn:
          'In-centre IELTS Academic and TOEFL iBT (plus Cambridge C1 Advanced / C2 Proficiency at many institutions) hold the broadest acceptance across Europe, whereas PTE Academic, TOEFL Home Edition, and Duolingo are accepted only where explicitly stated on the programme page.',
      },
      {
        questionEn: 'Is CEFR B2 sufficient for every English-taught degree in Europe?',
        answerEn:
          'No — while many STEM and undergraduate English tracks set minimums around CEFR B2, selective research universities and humanities/law/business faculties frequently require CEFR C1 or specific sub-band floors; check each programme’s official table.',
      },
      {
        questionEn: 'Can student-visa language rules differ from university admission rules in Europe?',
        answerEn:
          'Yes — national consular or residence-permit authorities in some European countries enforce independent language-certificate rules that may not match a university’s waiver or accepted-test list. Verify on the official government immigration portal — not immigration advice.',
      },
    ],
  },

  'nmc-recognised-medical-college-list-russia-cis-how-to-check': {
    descriptionEn:
      'Step-by-step verification for Indian students checking Russia & CIS medical degrees against India’s National Medical Commission (NMC FMGL) rules, mandatory NEET-UG, and official university sites.',
    sections: [
      {
        headingEn: 'Why Indian Statutory Eligibility (NMC) Comes Before University Brochures',
        bodyEn:
          'Whether an overseas medical degree earned in Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, or Armenia qualifies an Indian graduate to sit India’s licensing exam and register to practise medicine in India is governed solely by Indian statutory regulations enforced by the National Medical Commission (nmc.org.in) — never by claims printed in an overseas brochure.\n\nBecause NMC regulations apply per cohort and can be amended by Gazette notification, this guide teaches the official verification sequence rather than labelling individual foreign universities as permanently "approved."',
      },
      {
        headingEn: 'Reading NMC’s Live Foreign Medical Graduate Regulations on nmc.org.in',
        bodyEn:
          'Open nmc.org.in directly and read the current Foreign Medical Graduate Licentiate (FMGL) regulations and public advisories in full before speaking to any admissions representative. Pay particular attention to minimum academic course duration (excluding language prep), mandatory medium of instruction across the entire programme, on-campus clinical clerkship/internship requirements at the same foreign institution, and the requirement regarding eligibility to register/practise medicine in the host country where the degree is awarded.',
        bullets: [
          'Read live FMGL Gazette notifications and country advisories directly on nmc.org.in',
          'Check mandatory English-medium instruction, continuous single-institution study, and clinical-internship clauses',
          'Verify the host-country medical-licensing/registration parity requirement under NMC rules',
        ],
      },
      {
        headingEn: 'Mandatory Prior Qualification in NTA NEET-UG',
        bodyEn:
          'For Indian citizens and OCI candidates intending to study undergraduate medicine abroad and eventually seek medical registration in India, qualifying in NEET-UG (neet.nta.nic.in) prior to taking admission is a mandatory statutory prerequisite.\n\nConfirm the current NEET-UG score-validity window and category cut-off directly in NTA’s official NEET-UG Information Bulletin and NMC circulars before paying any overseas application deposit.',
      },
      {
        headingEn: 'Cross-Checking the Host Medical University’s Official Domain',
        bodyEn:
          'After listing every NMC criterion, inspect the foreign university’s own official domain (for example msu.ru or sechenov.ru in Russia alongside education-in-russia.com, farabi.university or nu.edu.kz in Kazakhstan, or ysmu.am in Armenia) — never a `.in` or `.com` consultancy clone — to verify state medical accreditation, whether all six clinical years are genuinely taught in English (not bilingual/Russian in hospital years), attached teaching hospitals, and whether foreign graduates legally qualify for local medical licensure in that country.',
      },
      {
        headingEn: 'Handling Unverified Agent Claims & Licensing Realities',
        bodyEn:
          'If an agent claims "100% NMC compliance" or "bilingual study accepted" without pointing to verbatim clauses on both nmc.org.in and the university’s official `.ru` / `.kz` / `.am` / `.uz` / `.kg` domain, pause immediately and request written confirmation from the university’s official rectorate/admissions address.\n\nThis guide provides general educational information, not legal or medical-licensing advice; no organization can guarantee future FMGE/NExT clearance or NMC registration — rely strictly on nmc.org.in and neet.nta.nic.in.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does the NMC publish a fixed "approved college list" for Russia and CIS MBBS?',
        answerEn:
          'Rather than relying on third-party "NMC-approved college lists," Indian applicants must verify that the specific foreign programme, medium of instruction, duration, clinical internship, and host-country licensing rights comply with every clause of NMC’s live Foreign Medical Graduate regulations and advisories on nmc.org.in.',
      },
      {
        questionEn: 'Can I trust an education agent’s website claiming a Russian or CIS university is NMC-recognised?',
        answerEn:
          'No — agent websites are not statutory authorities. Cross-check every curriculum, language, internship, and host-country registration rule yourself against live notifications on nmc.org.in and the university’s official institutional website.',
      },
      {
        questionEn: 'Is qualifying NEET-UG compulsory before joining a medical university in Russia or the CIS?',
        answerEn:
          'Yes — Indian students who wish to pursue primary medical qualifications abroad and remain eligible for Indian screening/registration must qualify in NEET-UG (neet.nta.nic.in) under current NMC rules; verify score validity officially.',
      },
      {
        questionEn: 'How do I distinguish a genuine university website from an agent’s mirror site?',
        answerEn:
          'Use official state directories (such as studyinrussia.ru / education-in-russia.com or national CIS ministry portals) to locate the institution’s authentic `.ru`, `.kz`, `.am`, `.uz`, or `.kg` domain rather than third-party `.com` or `.in` agency domains.',
      },
    ],
  },

  'how-to-get-admission-in-mipt': {
    descriptionEn:
      'Moscow Institute of Physics and Technology (MIPT / Phystech) international admissions in Dolgoprudny/Moscow: Phystech Schools, Russian vs English STEM tracks, entrance exams, and eng.mipt.ru.',
    sections: [
      {
        headingEn: 'MIPT ("Phystech") Profile & Official International Portal (eng.mipt.ru)',
        bodyEn:
          'Situated primarily in Dolgoprudny just north of Moscow (with Moscow research institutes), the Moscow Institute of Physics and Technology (MIPT — widely known as "Phystech") is a specialised Russian STEM research university centred on theoretical and experimental physics, applied mathematics, computer science, aerospace engineering, photonics, and biotechnology.\n\nMIPT publishes official undergraduate, master’s, doctoral, and preparatory-year rules for foreign citizens at eng.mipt.ru/apply/ alongside Russia’s federal study portal (studyinrussia.ru/en/). Verify current programme lists and deadlines directly there.',
      },
      {
        headingEn: 'Russian-Medium vs English-Medium Phystech Programmes & Prerequisites',
        bodyEn:
          'MIPT delivers degrees across Phystech Schools in both Russian-taught and selected English-taught formats. Russian-medium bachelor’s and master’s tracks require strong Russian technical comprehension (often built via MIPT’s pre-university preparatory track) plus Russian-medium subject exams, whereas English-medium tracks ask for English proficiency proof (such as IELTS or TOEFL where stipulated) and English-medium STEM entrance testing.\n\nAcross both languages, MIPT expects rigorous preparation in physics, calculus/algebra, and informatics — check exact subject combinations per Phystech School on eng.mipt.ru/apply/.',
      },
      {
        headingEn: 'Step-by-Step International Application & Subject Entrance Screening',
        bodyEn:
          'Prospective international students follow MIPT’s direct online recruitment workflow (or combine it with Russian Government Scholarship / Open Doors olympiad channels where eligible):',
        bullets: [
          'Select your degree level (Bachelor’s, Master’s, PhD, or Pre-University foundation) on eng.mipt.ru/apply/',
          'Confirm teaching language and required Physics / Mathematics / Computer Science / Biology exam subjects',
          'Prepare passport scans and secondary/university transcripts with required notarised translations and legalisation',
          'Register on MIPT’s official international applicant portal within the intake window',
          'Complete MIPT’s scheduled entrance examinations or olympiad/interview screening',
        ],
      },
      {
        headingEn: 'Legalisation, Tuition Contracts vs Quota Scholarships & Scam Caution',
        bodyEn:
          'Admitted candidates enroll either under a fee-paying tuition contract (with annual RUB tuition published per Phystech School on eng.mipt.ru) or under a Russian Government Scholarship / eligible olympiad quota covering tuition under federal rules.\n\nConfirm document legalisation/apostille, nostrification, dormitory, and student-visa invitation timelines directly with MIPT’s International Office at eng.mipt.ru — never paying external intermediaries for "guaranteed Phystech admission."',
      },
    ],
    faqs: [
      {
        questionEn: 'Does MIPT offer full degree programmes taught in English?',
        answerEn:
          'Yes — MIPT offers selected English-taught STEM bachelor’s and master’s programmes alongside its Russian-taught Phystech School degrees; check the live English-taught roster and language requirements at eng.mipt.ru/apply/.',
      },
      {
        questionEn: 'Do international applicants sit entrance exams for MIPT?',
        answerEn:
          'Most MIPT degree tracks assess applicants through competitive subject entrance examinations (typically in Mathematics and Physics or Informatics/Biology) or recognised olympiad pathways; verify exact exam formats on eng.mipt.ru/apply/.',
      },
      {
        questionEn: 'Which academic subjects are essential when applying to MIPT?',
        answerEn:
          'Because MIPT specialises in physics, applied mathematics, computer science, aerospace, and life-science engineering, strong mathematics and physics (or informatics/chemistry/biology for relevant schools) are core requirements.',
      },
      {
        questionEn: 'Can international students study at MIPT under a Russian Government Scholarship?',
        answerEn:
          'Eligible foreign applicants can apply either for fee-paying contract places directly at eng.mipt.ru or via official Russian Government quota / international olympiad routes; confirm current rules on eng.mipt.ru and studyinrussia.ru/en/.',
      },
    ],
  },

  'how-to-apply-to-russian-universities': {
    descriptionEn:
      'Step-by-step guide to applying to Russian universities: Rossotrudnichestvo state quota (education-in-russia.com) vs direct fee-paying contracts, nostrification/translation, visa invitations, and arrival registration.',
    sections: [
      {
        headingEn: 'Choosing Between the State Tuition Quota & Direct Contract Admission',
        bodyEn:
          'Foreign nationals enter Russian higher education through two distinct legal channels explained on the federal information portal studyinrussia.ru/en/. Channel 1 is the Russian Government Scholarship (state quota), filed centrally through the state selection platform at education-in-russia.com. Channel 2 is fee-paying (contract) study, filed directly with each chosen Russian university (for example international.msu.ru/en).\n\nBecause state-quota windows open months earlier than summer fee-paying contract rounds, decide whether to pursue one or both routes early and verify current dates on official portals.',
      },
      {
        headingEn: 'Direct Fee-Paying Applications to Individual Russian Universities',
        bodyEn:
          'For self-funded contract admission, Russia does not use one shared clearinghouse: you submit an online application directly to each target university’s International Admissions Office, checking whether your chosen Bachelor’s, Specialist, Master’s, PhD, or Preparatory Faculty (podfak) track runs in Russian or English.',
        bullets: [
          'Verify programme accreditation, teaching language, and RUB tuition on the university’s official website',
          'Assemble the university’s exact scan, translation, and medical-certificate checklist',
          'Submit through the university’s own international applicant portal and sit its online/on-site entrance tests',
          'Review and sign the official bilateral education contract directly with the university if admitted',
        ],
      },
      {
        headingEn: 'Passport Validity, Notarised Russian Translations & Nostrification',
        bodyEn:
          'Russian universities typically require a passport meeting mandatory minimum remaining-validity rules (commonly 18+ months from visa start — check consular rules), academic diplomas and full transcripts, medical/HIV clearance certificates per federal rules, and notarised Russian translations.\n\nDepending on bilateral recognition treaties between Russia and the country that issued your diploma, foreign credentials may also require apostille/consular legalisation and Russian academic recognition (nostrification) — confirm your country’s exact status with the university’s international office.',
      },
      {
        headingEn: 'Official Ministry / Migration Study-Visa Invitation',
        bodyEn:
          'An offer letter alone cannot be taken straight to a visa counter: once enrolment/contract steps clear, the Russian university petitions federal authorities (or processes quota clearance) to issue an official electronic Visa Invitation specifying the Russian embassy or consulate where you will apply.\n\nInvitation processing takes several weeks under federal migration timelines — confirm current lead times with your university’s international office and the designated Russian diplomatic mission.',
      },
      {
        headingEn: 'Consular Student Visa, Arrival Migration Registration & Extensions',
        bodyEn:
          'Using the official invitation, medical certificates, and passport, you apply at the designated Russian consulate/visa centre for an initial single-entry student visa, travel to campus with all original legalised diplomas, and report immediately on arrival to the university’s visa-and-migration department for statutory migration registration and conversion into a multi-entry study visa.\n\nThis is general information, not immigration advice; federal migration, biometric/medical, and visa rules change frequently — verify every requirement on official Russian government and consular sources before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do studyinrussia.ru and education-in-russia.com differ?',
        answerEn:
          'studyinrussia.ru/en/ is the official Russian government information gateway describing universities and study rules, whereas education-in-russia.com is the state application portal for the Russian Government Scholarship quota; self-funded contract applicants apply directly on each university’s website.',
      },
      {
        questionEn: 'Who issues the visa invitation needed for a Russian student visa?',
        answerEn:
          'After accepting you, your Russian university initiates the official study-visa invitation through the relevant Russian federal authorities and sends the electronic invitation details for your consular visa application. Verify current procedures on official consular portals — not immigration advice.',
      },
      {
        questionEn: 'Do state-quota and self-funded contract routes have the same deadlines?',
        answerEn:
          'No — state-quota registration on education-in-russia.com typically opens in autumn/winter well ahead of the following September intake, while direct fee-paying university portals set their own spring/summer deadlines; check both portals directly.',
      },
      {
        questionEn: 'When are apostille legalisation and Russian nostrification required?',
        answerEn:
          'Requirements depend on whether your diploma’s issuing country holds a bilateral mutual-recognition and legalisation-exemption treaty with the Russian Federation; verify notarised-translation, apostille, and recognition rules directly with your target university.',
      },
    ],
  },

  'studying-mathematics-in-russia-and-cis': {
    descriptionEn:
      'Mathematics degrees across Russia & CIS universities: proof-based MechMath/AMI foundations, Pure vs Applied vs Computational Mathematics streams, research seminars, and graduate paths.',
    sections: [
      {
        headingEn: 'Proof-Based Foundations in Russian & CIS Mathematics Faculties',
        bodyEn:
          'University mathematics education across Russia and the CIS — exemplified by long-established faculties of Mechanics and Mathematics (MechMath) and Computational Mathematics and Cybernetics at institutions such as Lomonosov Moscow State University (msu.ru/en/) — emphasizes axiomatic proof and oral/written problem-solving from Semester 1 across real and complex analysis, linear and abstract algebra, differential geometry, ODEs/PDEs, and probability theory.\n\nCompare official curricula across Bachelor’s, Specialist, and Master’s levels (studyinrussia.ru/en/) before applying, as mathematical rigour ramps up rapidly compared with standard high-school calculus.',
      },
      {
        headingEn: 'Distinguishing Pure Mathematics, Applied Mathematics & Informatics (AMI)',
        bodyEn:
          'In state degree classifications, departments typically separate fundamental Pure Mathematics from Applied Mathematics and Informatics (AMI) or Mechanics-and-Mathematical-Modelling:',
        bullets: [
          'Pure Mathematics — axiomatic theory across algebra, number theory, functional analysis, geometry, and topology',
          'Applied Mathematics & Mechanics — PDE modelling, continuum/fluid mechanics, dynamical systems, and numerical methods',
          'Computational Mathematics & Informatics — algorithm complexity, scientific computing, optimization, and statistical ML',
          'Inspect exact department ("chair" / kafedra) options on the university’s official website',
        ],
      },
      {
        headingEn: 'Departmental Chairs (Kafedry), Special Seminars & Qualifying Theses',
        bodyEn:
          'A hallmark of Russian and CIS mathematical training is early affiliation with a specialised departmental chair (kafedra) and weekly research or problem-solving seminars — often co-taught by researchers from Academy of Sciences mathematical institutes — culminating in annual coursework papers (kursovaya) and a defended graduation thesis (VKR).\n\nProspective research students should inspect active seminar schedules, faculty publications, and institute partnerships published on the department’s official site.',
      },
      {
        headingEn: 'Russian vs English Instruction, Degree Formats & Competitive Entry',
        bodyEn:
          'Traditional four-year Bachelor’s and six-year integrated Specialist MechMath programmes run predominantly in Russian (requiring Russian mathematical terminology, often after a STEM preparatory year), whereas leading research universities also deliver two-year English-medium Master’s degrees in pure, applied, or data-oriented mathematics requiring English proof (such as TOEFL at ets.org/toefl or IELTS) and mathematics entrance exams/interviews.\n\nCheck exact entrance-exam syllabi, state-quota options (education-in-russia.com), and tuition directly on each university’s official admissions page.',
      },
      {
        headingEn: 'Doctoral Research & Quantitative Analytical Trajectories',
        bodyEn:
          'Graduates with rigorous training in proof, stochastic modelling, optimization, and scientific computing progress into Master’s and PhD / Candidate-of-Physical-and-Mathematical-Sciences research or quantitative roles in algorithm engineering, cryptography, actuarial/risk modelling, and data science.\n\nNo university degree guarantees research fellowships or employment; verify admission, scholarship, and graduate-route facts directly on official institutional pages.',
      },
    ],
    faqs: [
      {
        questionEn: 'How theoretical are undergraduate mathematics degrees in Russia and the CIS?',
        answerEn:
          'First- and second-year courses in real/complex analysis, algebra, topology, and differential equations are heavily theorem-and-proof oriented (often including oral exams), while Applied Mathematics & Informatics tracks pair proofs with numerical methods and programming; read the official syllabus.',
      },
      {
        questionEn: 'How does "Applied Mathematics and Informatics" differ from Pure Mathematics?',
        answerEn:
          'Pure Mathematics focuses on abstract structures and proofs, whereas Applied Mathematics and Informatics combines differential-equation modelling and optimization with algorithms, scientific computing, and data analysis; check departmental chairs (kafedry) officially.',
      },
      {
        questionEn: 'Are mathematics programmes taught in Russian or English?',
        answerEn:
          'Most undergraduate Bachelor’s and integrated Specialist tracks are taught in Russian (with preparatory-faculty options available), while several universities offer English-medium Master’s programmes; confirm language and TOEFL/IELTS rules on the university’s official site.',
      },
      {
        questionEn: 'What paths follow a mathematics degree from a Russian or CIS university?',
        answerEn:
          'Graduates commonly pursue Master’s and doctoral research in mathematics, theoretical physics, or computer science, or analytical roles in software, optimization, and quantitative modelling — with outcomes shaped by individual ability and local job-market rules rather than any guarantee.',
      },
    ],
  },

  'studying-in-northern-ireland-universities-guide': {
    descriptionEn:
      'Studying at Northern Ireland’s universities (Queen’s University Belfast & Ulster University): UCAS undergraduate entry, three-year honours structure, NI devolved finance vs overseas fees, and UK Student visas.',
    sections: [
      {
        headingEn: 'How Northern Ireland Fits Inside the UK Higher-Education System',
        bodyEn:
          'Northern Ireland is one of the four constituent nations of the United Kingdom: its universities award UK-recognised degrees under the UK Quality Code (typically three-year Bachelor’s Honours degrees, or four years with an industrial placement/year abroad, unlike Scotland’s standard four-year MA/BSc Honours), recruit undergraduates through UCAS (ucas.com), and sponsor international students under the UK Student visa route (gov.uk/student-visa).\n\nGeographically situated on the island of Ireland with direct rail and road links between Belfast, Derry/Londonderry, and Dublin, Northern Ireland combines UK academic structures with cross-island research and industry links.',
      },
      {
        headingEn: 'Queen’s University Belfast, Ulster University & Specialist Colleges',
        bodyEn:
          'Degree-level higher education in Northern Ireland is anchored by two multi-faculty public universities alongside specialist teacher-education and agricultural/further-education colleges:',
        bullets: [
          'Queen’s University Belfast (qub.ac.uk/Study/Undergraduate/) — Russell Group public research university in south Belfast across engineering/computing, medicine/dentistry/pharmacy, law, business, and humanities',
          'Ulster University (ulster.ac.uk) — multi-campus public university spanning Belfast, Derry~Londonderry (Magee), and Coleraine across computing, health sciences, art/design, business, and engineering',
          'Specialist university colleges and FE/HE providers delivering validated degrees and foundation degrees',
        ],
      },
      {
        headingEn: 'UCAS Undergraduate Applications vs Direct Postgraduate Entry',
        bodyEn:
          'Full-time undergraduate applications to Queen’s University Belfast and Ulster University are submitted online via UCAS (ucas.com) within your five UCAS choices, accompanied by academic references and the UCAS personal statement (whereas taught Master’s and PhD applications are typically filed directly on qub.ac.uk or ulster.ac.uk).\n\nAdmissions offices publish entry offers in GCE A-Levels, Irish Leaving Certificate, IB Diploma, BTEC, and country-specific international Grade 12 tables alongside UKVI-compliant IELTS Academic, TOEFL iBT, or PTE Academic thresholds — confirm exact course grades on the official university course finder.',
      },
      {
        headingEn: 'Devolved Northern Ireland Fee Rules & Belfast Living-Cost Budgeting',
        bodyEn:
          'Higher-education funding in the UK is devolved across England, Scotland, Wales, and Northern Ireland: domestic Northern Ireland / Irish-resident fee status and Student Finance NI support follow devolved Department for the Economy rules, whereas international (overseas) tuition fees and international entrance scholarships are set directly by each university per faculty.\n\nWhile student rent in Belfast, Coleraine, or Derry/Londonderry often differs from London or south-east England, accommodation and utility costs vary each year — budget strictly from current university accommodation tables and UKVI maintenance rules.',
      },
      {
        headingEn: 'CAS Sponsorship, UK Student Visa & Cross-Border Travel Checks',
        bodyEn:
          'Once an international applicant satisfies offer conditions and pays any required deposit, Queen’s or Ulster issues a Confirmation of Acceptance for Studies (CAS) for a UK Student visa application on gov.uk/student-visa.\n\nNote that holding a UK Student visa covers study in Northern Ireland (part of the UK) and does not automatically waive Republic of Ireland visa requirements if your nationality requires an Irish visa to cross into Ireland. This is general information, not immigration advice — verify both UK Student visa rules (gov.uk/student-visa) and Irish entry rules on official government websites before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which universities are based in Northern Ireland?',
        answerEn:
          'Northern Ireland’s two comprehensive public universities are Queen’s University Belfast (a Russell Group research university at qub.ac.uk) and Ulster University (with campuses in Belfast, Derry~Londonderry, and Coleraine at ulster.ac.uk), alongside specialist colleges.',
      },
      {
        questionEn: 'Do international undergraduates apply to Northern Ireland universities via UCAS?',
        answerEn:
          'Yes — full-time undergraduate courses at Queen’s University Belfast and Ulster University are applied for through UCAS (ucas.com), while postgraduate Master’s and PhD applications generally go directly through each university’s online portal.',
      },
      {
        questionEn: 'Are undergraduate degrees in Northern Ireland three years or four years?',
        answerEn:
          'Standard Honours bachelor’s degrees in Northern Ireland follow the three-year England/Wales/NI structure (extending to four years when a sandwich placement year, study-abroad year, or integrated Master’s is included, or five years in Medicine/Dentistry).',
      },
      {
        questionEn: 'Which student visa applies to studying in Belfast or elsewhere in Northern Ireland?',
        answerEn:
          'Because Northern Ireland is part of the United Kingdom, non-UK/non-Irish international students apply for a UK Student visa backed by a CAS at gov.uk/student-visa (and should check Irish government rules separately before any trip into the Republic of Ireland). General information, not immigration advice.',
      },
    ],
  },

  'how-to-get-admission-in-sorbonne-university': {
    descriptionEn:
      'Sorbonne Université admissions in Paris, France: Arts & Humanities, Science & Engineering, and Health faculties, Études en France (Campus France) vs Parcoursup/Mon Master, and DELF/DALF/English rules.',
    sections: [
      {
        headingEn: 'Sorbonne Université’s Three Faculties in Paris',
        bodyEn:
          'Sorbonne Université (sorbonne-universite.fr/en) is a French public research university in central Paris organised around three core faculties: Arts and Humanities, Science and Engineering, and Health (Medicine). Independent global rankings such as QS and Times Higher Education evaluate Sorbonne Université under their own methodologies.\n\nBecause French public admission platforms, national tuition/differentiated non-EU fee rules, and calendar cut-offs depend on nationality, residence country, and entry year, verify your exact pathway on sorbonne-universite.fr/en and campusfrance.org/en before applying.',
      },
      {
        headingEn: 'Études en France (Campus France) vs Parcoursup, Mon Master & eCandidat',
        bodyEn:
          'In France, your application portal is determined by where you reside and your nationality rather than a single global form. Applicants residing in countries covered by the mandatory "Études en France" procedure submit applications and pre-consular interviews through Campus France (campusfrance.org/en) — typically under early winter deadlines for Licence 1 (DAP) and Master entry.\n\nBy contrast, EU/EEA candidates or non-Études-en-France categories use France’s national platforms (Parcoursup for Licence Year 1, Mon Master for Master Year 1, or Sorbonne Université’s eCandidat / international programme portals as specified).',
        bullets: [
          'Residing in an Études en France country → apply via Campus France (campusfrance.org/en)',
          'EU/EEA or French-baccalauréat routes → Parcoursup (L1), Mon Master (M1), or eCandidat per level',
          'Check Sorbonne Université’s exact portal routing table for bilateral/English Master’s tracks',
        ],
      },
      {
        headingEn: 'Licence (L1–L3) & Master (M1–M2) Academic Prerequisites',
        bodyEn:
          'First-year Licence (180-ECTS French bachelor’s) entry requires a secondary-school diploma granting higher-education access in its home country with subject preparation matching the chosen Arts/Humanities or Science/Engineering portal, whereas Master (120-ECTS M1/M2) entry requires a cognate bachelor’s degree (Licence equivalent) evaluated by the faculty pedagogical committee.\n\nHealth/medical studies in France (PASS / L.AS) follow strict French-medium numerus/progression rules — inspect exact faculty prerequisites on sorbonne-universite.fr/en.',
      },
      {
        headingEn: 'French Proficiency (DELF B2 / DALF C1 / TCF) vs International English Tracks',
        bodyEn:
          'Undergraduate Licences and the majority of Master’s tracks at Sorbonne Université are taught in French, typically requiring accredited French certification such as DELF B2, DALF C1, or TCF (including TCF-DAP where applicable), with humanities, literature, and law/health disciplines often demanding C1.\n\nWithin Science & Engineering (and select joint/Erasmus Mundus Master’s tracks), Sorbonne Université also delivers designated English-taught Master’s courses requiring IELTS/TOEFL/CEFR English proof instead — verify language rules per Master’s specialty.',
      },
      {
        headingEn: 'Timeline, CVEC / National Tuition & French Long-Stay Student Visa (VLS-TS)',
        bodyEn:
          'Start checking Études en France / DAP windows in autumn (frequently closing between December and March depending on level and country) so translations, language certificates, and Campus France interviews finish on schedule. Once admitted, complete French long-stay student visa (VLS-TS étudiant) and post-arrival OFII validation steps alongside CVEC and administrative registration.\n\nThis is general information, not immigration advice; visa rules, differentiated non-EU tuition exemptions, and Campus France calendars change — verify on sorbonne-universite.fr/en, campusfrance.org/en, and France-Visas.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do I know whether to apply via Campus France, Parcoursup, or Mon Master for Sorbonne Université?',
        answerEn:
          'If you live in a country subject to the Études en France procedure, you normally apply through Campus France (campusfrance.org/en); EU/EEA residents and non-Études-en-France categories follow Parcoursup (L1), Mon Master (M1), or Sorbonne’s eCandidat/programme portal as listed on sorbonne-universite.fr/en.',
      },
      {
        questionEn: 'What level of French or English is needed at Sorbonne Université?',
        answerEn:
          'French-taught Licences and Masters typically require DELF B2, DALF C1, or TCF depending on faculty, whereas designated English-taught Science/Engineering Master’s programmes require proof of English proficiency; check the exact track page on sorbonne-universite.fr/en.',
      },
      {
        questionEn: 'How does Sorbonne Université relate to other "Paris" or "Sorbonne" universities?',
        answerEn:
          'Following historic reorganisations and modern mergers, Paris hosts several distinct public universities (such as Sorbonne Université, Université Paris 1 Panthéon-Sorbonne, and Sorbonne Nouvelle); ensure you read the admissions pages of sorbonne-universite.fr specifically.',
      },
      {
        questionEn: 'Where do I check French student-visa rules after a Sorbonne Université offer?',
        answerEn:
          'Pre-consular steps run through Campus France (campusfrance.org/en) where applicable, and binding long-stay student visa (VLS-TS) rules are published on France’s official government visa portal. Verify current requirements officially — this is general information, not immigration advice.',
      },
    ],
  },

  'open-doors-olympiad-for-postgraduate-places-in-russia': {
    descriptionEn:
      'Open Doors: Russian Scholarship Project (od.globaluni.ru) by Global Universities: online portfolio, problem-solving & doctoral interview stages, Master’s/PhD subject tracks, and tuition-free quota linkage.',
    sections: [
      {
        headingEn: 'How the Global Universities Open Doors Olympiad Differs from the General Quota',
        bodyEn:
          'Open Doors: Russian Scholarship Project (od.globaluni.ru) is an annual international academic olympiad run by the Global Universities Association — a consortium of leading Russian research universities — with backing from Russia’s Ministry of Science and Higher Education (studyinrussia.ru/en/).\n\nUnlike the general country-allocated government quota on education-in-russia.com, Open Doors evaluates candidates directly on academic portfolio strength and timed subject problem-solving across global online rounds.',
      },
      {
        headingEn: 'Choosing Among Open Doors Subject Profiles & Degree Tracks',
        bodyEn:
          'Open Doors organizes competition across broad interdisciplinary subject profiles — spanning computer and data science, engineering/technology, physical sciences, mathematics/AI, chemistry/materials, biology/biotechnology, clinical medicine/public health, business/economics, linguistics, and social sciences — predominantly for Master’s and Doctoral (PhD/aspirantura) entry (check od.globaluni.ru for whether a Bachelor’s or postdoc track is included in the current edition).\n\nSelect the subject profile that legally maps to the Russian state degree code (napravlenie) you intend to enrol in.',
      },
      {
        headingEn: 'Multi-Stage Online Format: Portfolio Screening, Proctored Exam & PhD Interviews',
        bodyEn:
          'All Open Doors stages take place online in English or Russian (chosen by the participant), eliminating travel costs during selection. Typically, Stage 1 scores your academic portfolio (degrees, transcripts, publications, olympiads/certificates, motivation), Stage 2 administers an online proctored subject examination, and Doctoral-track finalists additionally complete Stage 3 online interviews with prospective PhD research supervisors:',
        bullets: [
          'Create a free competitor account on od.globaluni.ru during the autumn registration window',
          'Upload verified degrees, publications, and achievements for Stage 1 portfolio scoring',
          'Pass system/webcam proctoring checks ahead of the Stage 2 timed online exam',
          'Complete Stage 3 supervisor interviews if competing on the Doctoral (PhD) track',
        ],
      },
      {
        headingEn: 'Connecting Winner or Prize-Winner Status to a Tuition-Free University Seat',
        bodyEn:
          'Under each edition’s official regulations on od.globaluni.ru, Olympiad Winners (and, under stated rules, Prize-Winners) earn early-admission privileges into a Master’s or Doctoral programme matching their subject profile at participating Russian universities without tuition fees (within the Russian Government quota framework), in either English or Russian (preceded by a Russian preparatory year if enrolling in a Russian-taught track).\n\nWinners must still complete mandatory document verification, medical/visa steps, and formal programme matching within the post-olympiad deadlines on od.globaluni.ru.',
      },
      {
        headingEn: 'Zero Entry Fee & Official Portal Verification Only',
        bodyEn:
          'Participation in every stage of Open Doors on od.globaluni.ru is completely free of charge, and proctored scores cannot be purchased or expedited through third-party agents.\n\nReject any website charging registration or "guaranteed olympiad winner" fees. Verify the current edition’s eligible tracks, degree levels, proctoring rules, and visa steps directly on od.globaluni.ru and studyinrussia.ru/en/ (general information, not immigration advice).',
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree levels are covered by the Open Doors Olympiad?',
        answerEn:
          'Open Doors was established primarily for international Master’s and Doctoral (PhD) applicants, with each edition’s official regulations at od.globaluni.ru specifying whether additional tracks (such as Bachelor’s or postdoctoral) are open that year.',
      },
      {
        questionEn: 'Are Open Doors olympiad exams conducted online or at test centres?',
        answerEn:
          'Every stage — portfolio evaluation, timed subject problem-solving, and doctoral supervisor interviews — is conducted remotely online under webcam/browser proctoring rules published at od.globaluni.ru.',
      },
      {
        questionEn: 'What benefit do Open Doors winners receive at Russian universities?',
        answerEn:
          'Subject to each edition’s official rules and post-award document verification, Winners (and eligible Prize-Winners) can enrol in a matching degree profile at a participating Russian university with tuition covered under the Russian Government quota; confirm exact terms on od.globaluni.ru.',
      },
      {
        questionEn: 'Can I apply to both Open Doors and the standard Russian Government Scholarship quota?',
        answerEn:
          'They are separate selection channels — Open Doors is a competitive subject olympiad on od.globaluni.ru, whereas the standard quota is a country-allocated application on education-in-russia.com; check both portals’ current rules directly.',
      },
      {
        questionEn: 'Does Open Doors charge an application or exam fee?',
        answerEn:
          'No — registration and all online competition rounds on the official od.globaluni.ru portal are free of charge; never pay third parties claiming to secure olympiad results.',
      },
    ],
  },

  'how-to-study-in-russia-and-cis-from-india': {
    descriptionEn:
      'Overview for Indian students comparing higher education in Russia, Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia: sovereign admission portals, teaching languages, visas, and mandatory NMC/NEET rules.',
    sections: [
      {
        headingEn: 'Five Separate Sovereign Systems Grouped Under "Russia & CIS"',
        bodyEn:
          'In study-abroad planning from India, "Russia and the CIS" spans the Russian Federation alongside four independent post-Soviet republics: Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia. Crucially, these are five separate sovereign jurisdictions with distinct education ministries, currencies, visa regimes, and medical-licensing laws — never treat them as a single regulatory system.',
      },
      {
        headingEn: 'Russian Federation Routes: State Quota vs Direct University Contracts',
        bodyEn:
          'For universities inside the Russian Federation, start on the official government portal studyinrussia.ru/en/. Indian applicants can apply centrally for Russian Government Scholarship seats via education-in-russia.com (managed with Rossotrudnichestvo / Russian Houses) or apply directly to accredited federal, national-research, and specialist Russian universities for fee-paying English- or Russian-medium tracks.',
      },
      {
        headingEn: 'Direct Institutional Admissions Across Kazakhstan, Kyrgyzstan, Uzbekistan & Armenia',
        bodyEn:
          'In Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia, international applicants submit files directly to individual state or accredited private universities (and complete national ministry registration portals where mandated, such as Armenia’s fs.emis.am or Kazakhstan/Uzbekistan ministry checks):',
        bullets: [
          'Kazakhstan — English-, Kazakh-, and Russian-medium research and national universities; verify MSHE accreditation',
          'Kyrgyzstan — direct university admissions; check Kyrgyz education ministry accreditation and clinical hospital capacity',
          'Uzbekistan — national universities and international branch campuses in Tashkent/Samarkand under Ministry oversight',
          'Armenia — direct university intake paired with Ministry (MOESCS) foreign-citizen clearance and ARMENIC recognition where applicable',
        ],
      },
      {
        headingEn: 'Class 12 / Degree Legalisation, Translations & Medium of Instruction',
        bodyEn:
          'Universities across all five countries inspect Class 10/12 board certificates (or bachelor’s degrees for postgraduate entry), valid passports, medical/health certificates, and notarised translations (plus apostille or consular legalisation depending on the country’s treaty rules).\n\nConfirm in writing whether all years of your chosen course — including upper-year labs or hospital rotations — are taught 100% in English, or whether Russian / the national language is required.',
      },
      {
        headingEn: 'Country-Specific Student Visas, Invitations & Arrival Registration',
        bodyEn:
          'Each of the five governments issues its own student entry visa (and post-arrival migration/residence registration) only after the host university arranges an official admission or ministry visa-invitation document.\n\nThis is general information, not immigration advice; consular checklists, medical-test rules, and visa fees differ across Russian, Kazakh, Kyrgyz, Uzbek, and Armenian missions in India — verify current steps on each country’s official embassy/government website.',
      },
      {
        headingEn: 'Mandatory India-Side NMC FMGL & NEET-UG Compliance for MBBS Aspirants',
        bodyEn:
          'Indian citizens (and OCI candidates) considering primary medical qualifications (MBBS / MD Physician) in Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, or Armenia must satisfy every statutory rule of India’s National Medical Commission (nmc.org.in): qualifying NEET-UG (neet.nta.nic.in) before admission, completing the prescribed minimum duration plus clinical internship at the same institution entirely in English, holding legal eligibility to register/practise medicine in that host country, and clearing India’s FMGE/NExT licensing framework afterward.\n\nNo consultancy can guarantee NMC compliance or licensing — verify live Gazette notifications directly on nmc.org.in and neet.nta.nic.in before paying any fee.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which countries are covered in GlobalStudyBoard’s Russia & CIS guides?',
        answerEn:
          'This regional hub covers the Russian Federation plus Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia — five independent countries whose ministry accreditation, visa rules, and university fees must each be checked on their own official portals.',
      },
      {
        questionEn: 'Is there one shared admission portal covering Russia and all CIS countries?',
        answerEn:
          'No — education-in-russia.com applies only to the Russian Federation’s government scholarship quota, while self-funded Russian applications and admissions in Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia are handled per university (and national ministry portals where required).',
      },
      {
        questionEn: 'What must Indian MBBS aspirants verify on nmc.org.in before applying to Russia or a CIS country?',
        answerEn:
          'Qualifying NEET-UG (neet.nta.nic.in) prior to enrolment and verifying compliance with every clause of NMC’s Foreign Medical Graduate Licentiate (FMGL) regulations — duration, 100% English medium, same-institution clinical internship, host-country practice licence eligibility, and FMGE/NExT — on nmc.org.in are mandatory.',
      },
      {
        questionEn: 'Are non-medical degrees such as engineering or IT also taught in English in the region?',
        answerEn:
          'Yes — several research and technical universities in Russia, Kazakhstan, Uzbekistan, and Armenia deliver English-taught Bachelor’s and Master’s programmes in computing, engineering, sciences, and business; confirm language and IELTS/TOEFL rules on each official university site.',
      },
    ],
  },

  'scholarships-to-study-in-saudi-arabia': {
    descriptionEn:
      'International student scholarships in Saudi Arabia: Ministry of Education Study in Saudi portal (studyinsaudi.sa), graduate research fellowships at Saudi universities, secular academic criteria, and scam safety.',
    sections: [
      {
        headingEn: 'Authoritative Government Gateway: Study in Saudi (studyinsaudi.sa)',
        bodyEn:
          'International applicants exploring funded undergraduate or postgraduate study in the Kingdom of Saudi Arabia should begin on the Ministry of Education’s unified national platform, Study in Saudi (studyinsaudi.sa/en, moe.gov.sa).\n\nBecause participating public universities, scholarship categories (full vs partial support), eligible degree levels, and annual portal windows are set officially by the Ministry of Education and individual universities each cycle, verify every live term directly on studyinsaudi.sa/en.',
        bullets: [
          'Unified government portal: Study in Saudi (studyinsaudi.sa/en) under moe.gov.sa',
          'Dedicated graduate fellowship/assistantship portals at specialised Saudi research universities',
          'Confirm open cycles, covered items, and age/academic clauses directly on official portals',
        ],
      },
      {
        headingEn: 'Ministry of Education International Scholarship Pathways',
        bodyEn:
          'Through the Study in Saudi platform, the Ministry of Education coordinates external scholarship applications for non-Saudi international students across participating public universities throughout the Kingdom.\n\nRather than quoting static stipend or allowance numbers that change across decrees and degree levels, check the active scholarship specification on studyinsaudi.sa/en for current tuition-waiver, campus-housing, healthcare, and travel provisions.',
      },
      {
        headingEn: 'Direct Graduate Research Fellowships at Specialised Saudi Universities',
        bodyEn:
          'Alongside the central Study in Saudi portal, several research-intensive and STEM-specialised universities in Saudi Arabia operate independent graduate admissions portals offering competitive MS and PhD fellowships or research assistantships in engineering, computing, energy, biosciences, and physical sciences.\n\nEach autonomous graduate school sets its own GPA, GRE (where requested), English-test, and faculty-supervisor rules — inspect the university’s official graduate admissions and financial-support pages directly.',
        bullets: [
          'MS and PhD fellowships/assistantships at research universities often use direct institutional portals',
          'Undergraduate international grants primarily route through studyinsaudi.sa or institutional merit schemes',
          'Verify exact programme coverage and renewal GPA conditions on the awarding institution’s website',
        ],
      },
      {
        headingEn: 'Preparing Academic Documents & Secular Merit Criteria',
        bodyEn:
          'Scholarship evaluation rests on secular academic and admission qualifications: authenticated secondary or university transcripts, passport validity, academic references, health/medical clearances, and — for English-medium STEM, business, or health programmes — official IELTS Academic or TOEFL iBT scores (or Arabic proficiency for Arabic-taught humanities tracks).\n\nPrepare attested academic records early and match every file format requested on studyinsaudi.sa/en.',
        bullets: [
          'Satisfy all academic grade and subject prerequisites of the target Saudi university',
          'Prepare authenticated transcripts, recommendation letters, and valid passport scans early',
          'Submit official IELTS or TOEFL scores where applying to English-medium degrees',
        ],
      },
      {
        headingEn: 'Zero Application-Fee Scams & Official Verification',
        bodyEn:
          'Submitting a scholarship application on the official Study in Saudi government platform does not involve paying third-party "scholarship guarantee" brokers, and no agent can promise an award or student visa.\n\nTreat any request to wire money for a "guaranteed Saudi scholarship" as a scam. This guide provides general educational facts only — verify all scholarship terms and educational-visa steps on studyinsaudi.sa/en and official Saudi government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which official website handles Saudi government scholarships for international students?',
        answerEn:
          'The Saudi Ministry of Education’s official Study in Saudi platform (studyinsaudi.sa/en) aggregates participating Saudi universities, degree programmes, and government scholarship applications for international students.',
      },
      {
        questionEn: 'Where can I check current stipend and tuition coverage for Saudi scholarships?',
        answerEn:
          'Covered components (full vs partial tuition waivers, campus accommodation, or stipends) vary by scholarship category and university and are updated per cycle; read live terms directly on studyinsaudi.sa/en and individual Saudi university fellowship pages.',
      },
      {
        questionEn: 'Are IELTS or TOEFL scores needed for Saudi university scholarships?',
        answerEn:
          'English-taught undergraduate and graduate degrees (especially in STEM, computing, business, and health sciences) typically require IELTS Academic or TOEFL iBT scores, whereas Arabic-taught programmes assess Arabic proficiency; confirm per programme.',
      },
      {
        questionEn: 'Should I pay an education agent who promises a guaranteed Saudi scholarship?',
        answerEn:
          'Never — no agent or website can guarantee a government or university scholarship. Apply directly through studyinsaudi.sa/en and official Saudi university portals.',
      },
    ],
  },

  'student-life-in-kazan-and-regional-russian-cities': {
    descriptionEn:
      'Everyday student life in Kazan and regional Russian university cities (such as Tomsk, Novosibirsk, Ekaterinburg, Nizhny Novgorod): transit cards, dormitory vs private living, winter gear, and arrival steps.',
    sections: [
      {
        headingEn: 'Campus Scale in Kazan & Regional Russian University Centres',
        bodyEn:
          'Outside Moscow and St. Petersburg, major Russian federal and national-research universities sit in regional capitals — including Kazan on the Volga, Tomsk, Novosibirsk (Akademgorodok), Ekaterinburg, Samara, and Nizhny Novgorod (studyinrussia.ru/en/, education-in-russia.com).\n\nIn many regional centres, university faculties, laboratory buildings, and student dormitories cluster in compact academic districts with shorter daily travel times than Russia’s two largest metropolises.',
      },
      {
        headingEn: 'Municipal Buses, Trams, Regional Metros & Student Transport Cards',
        bodyEn:
          'Daily commuting in regional university cities combines municipal bus, tram, and trolleybus routes alongside single- or two-line metro networks in larger capitals such as Kazan, Novosibirsk, Nizhny Novgorod, Ekaterinburg, and Samara.\n\nEnrolled full-time students typically apply through their university dean’s/student office for municipal student transport cards where local concessions operate — confirm current fare cards locally on arrival.',
        bullets: [
          'Check municipal bus, tram, trolleybus, and metro links between your assigned dormitory and faculty building',
          'Ask your university student union or international office how to issue a municipal student transit pass',
          'Map walking vs public-transit times before signing any private flat lease',
        ],
      },
      {
        headingEn: 'Dormitory Fees vs Private Rentals & Everyday Budgeting',
        bodyEn:
          'While private apartment rents and restaurant prices in regional Russian cities are generally lower than in central Moscow, monthly student outlays still depend heavily on whether your university assigns an on-campus dormitory room or requires private rental housing, alongside groceries, winter clothing, mobile data, and mandatory annual medical insurance.\n\nBecause dormitory tariffs and living expenses change annually, budget strictly from your host university’s current international student guide.',
      },
      {
        headingEn: 'Continental Winter Temperatures, Central Heating & Clothing',
        bodyEn:
          'Volga, Ural, and Siberian university cities experience pronounced continental seasons — warm summers contrasted with sub-zero, snow-covered winters (colder and longer in Ural and Siberian hubs such as Ekaterinburg, Tomsk, and Novosibirsk).\n\nUniversity lecture halls, libraries, dormitories, and public transit maintain strong municipal central heating throughout winter, so practical preparation centres on buying insulated non-slip winter boots, thermal base layers, and a windproof winter parka locally before deep winter.',
      },
      {
        headingEn: 'International Office Support, Migration Registration & Everyday Russian',
        bodyEn:
          'Upon arriving at a regional university, report immediately to the International Students Office to complete dormitory check-in, medical insurance, and statutory migration-registration / multi-entry visa steps within strict federal deadlines — keeping passport, visa, and migration-card copies safe at all times (this is general information, not immigration advice; verify current federal migration rules with your university and official Russian government sources).\n\nOutside English-taught classrooms, everyday errands at pharmacies, post offices, and markets in regional cities run primarily in Russian, making basic Cyrillic reading and conversational Russian immediately helpful.',
        bullets: [
          'Report to your university’s visa-and-migration office immediately on arrival (and before inter-city travel)',
          'Carry your passport, visa, and migration/registration slip per university guidance',
          'Learn Cyrillic signage and everyday Russian phrases for supermarkets, pharmacies, and transit',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does daily student life in Kazan or a regional Russian city differ from Moscow?',
        answerEn:
          'Regional university cities typically offer more compact campus-to-dormitory commutes and calmer traffic than Moscow, while still hosting major federal and national-research universities listed on studyinrussia.ru/en/.',
      },
      {
        questionEn: 'Do I need basic Russian for daily errands in regional cities even if my course is in English?',
        answerEn:
          'Yes — while your lectures may run in English, supermarket staff, municipal transit, pharmacies, and clinics outside campus generally communicate in Russian, so learning Cyrillic and everyday phrases early makes daily life much smoother.',
      },
      {
        questionEn: 'How should I estimate monthly living costs in a regional Russian city?',
        answerEn:
          'Check your host university’s published dormitory fee, mandatory medical-insurance tariff, and current monthly budget guide on its official international-student page rather than relying on outdated third-party estimates.',
      },
      {
        questionEn: 'Are student public-transport discounts available in regional Russian cities?',
        answerEn:
          'Many regional capitals offer municipal student travel cards on buses, trams, and local metros for full-time enrolled university students; ask your university’s student office about local eligibility on arrival.',
      },
    ],
  },

  'universities-in-uzbekistan-for-international-students': {
    descriptionEn:
      'Uzbekistan’s higher-education institutions (Tashkent & Samarkand): state national universities vs licensed overseas branch campuses, degree-awarding charters, teaching media, and gov.uz/en/edu verification.',
    sections: [
      {
        headingEn: 'Uzbekistan’s Dual Sector: State Universities & Foreign Branch Campuses',
        bodyEn:
          'Higher education in the Republic of Uzbekistan — overseen by the Ministry of Higher Education, Science and Innovation (gov.uz/en/edu) across Tashkent, Samarkand, Bukhara, and regional capitals — combines state national, technical, and medical universities with a substantial network of accredited non-state and foreign international branch campuses.\n\nBecause degree structures, annual tuition, and ministry accreditation statuses evolve, verify every institution and programme on gov.uz/en/edu and the university’s official website before applying.',
      },
      {
        headingEn: 'How International Branch Campuses Operate in Tashkent',
        bodyEn:
          'A distinctive feature of Tashkent’s higher-education landscape is its concentration of licensed international branch campuses established in partnership with universities from the UK, South Korea, Italy, Singapore, the US, India, and Russia.\n\nDepending on the charter of the specific branch campus, graduates receive either the foreign partner university’s degree, a dual degree, or an Uzbek-recognised diploma — always verify the exact awarding body, quality-assurance arrangement, and tuition currency on that campus’s official website.',
        bullets: [
          'Sector spans Uzbek state universities alongside licensed foreign university branch campuses',
          'Many Tashkent branch campuses deliver full bachelor’s and master’s curricula in English',
          'Confirm the exact degree-awarding university and local accreditation on gov.uz/en/edu and the campus site',
        ],
      },
      {
        headingEn: 'Uzbek, Russian & English Medium-of-Instruction Checks',
        bodyEn:
          'State universities across Uzbekistan deliver cohorts in Uzbek, in Russian, and — in designated international faculties and branch campuses — in English.\n\nConfirm in writing that all academic and practical/clinical years of your chosen course run in a language you speak, and check whether IELTS, TOEFL, or an institutional placement exam is required.',
      },
      {
        headingEn: 'Institution-Specific Entrance Exams, Interviews & Document Rules',
        bodyEn:
          'While domestic Uzbek school-leavers sit centralised national admission tests for state quotas, international citizens generally apply through each university’s foreign-admissions channel or each branch campus’s direct entrance exam / IELTS+math screening.\n\nApplication windows, transcript translation/legalisation rules, and tuition contracts are set individually per institution — read the target campus’s official international admissions page directly.',
      },
      {
        headingEn: 'Student Entry Visas, Temporary Registration & Avoiding Unverified Promises',
        bodyEn:
          'Admitted foreign students enter Uzbekistan under the appropriate student visa supported by the host institution’s official invitation/ministry clearance and must maintain local temporary address registration (through the university/dormitory or landlord) throughout their stay. This is general information, not immigration advice — verify current Uzbek visa and registration rules on official Republic of Uzbekistan government portals.\n\nApplicants from regulated home jurisdictions (such as Indian MBBS aspirants checking NMC FMGL rules) must independently verify home-country licensing compliance before enrolling, and reject any agent claiming "guaranteed" seats or visas.',
      },
    ],
    faqs: [
      {
        questionEn: 'What are international branch campuses in Uzbekistan?',
        answerEn:
          'Uzbekistan (particularly Tashkent) hosts licensed branch campuses operated in partnership with overseas universities, many teaching in English; check each campus’s official website and gov.uz/en/edu to confirm which institution awards the final degree.',
      },
      {
        questionEn: 'Which languages are used for university teaching in Uzbekistan?',
        answerEn:
          'Depending on the university and faculty, programmes run in Uzbek, Russian, or English (with English common at international branch campuses and dedicated international tracks); verify the language of every study year officially.',
      },
      {
        questionEn: 'How do foreign nationals apply to universities in Uzbekistan?',
        answerEn:
          'International applicants apply directly through the foreign-admissions office of the specific Uzbek state university or the online admissions portal of the specific branch campus, completing any required IELTS/TOEFL or institutional entrance test.',
      },
      {
        questionEn: 'Where do I verify Uzbekistan student-visa and local registration rules?',
        answerEn:
          'Host universities coordinate invitation support after admission, while binding student-visa and temporary-registration rules are set by Republic of Uzbekistan authorities. Verify on official `.gov.uz` portals before travelling — this is general information, not immigration advice.',
      },
    ],
  },

  'how-to-study-in-czech-republic-complete-guide': {
    descriptionEn:
      'Studying in the Czech Republic (Czechia): tuition-free Czech-taught public degrees vs paid English-taught tracks, studyin.cz, nostrification + apostille, CCE Czech exams, and Schengen long-stay visas.',
    sections: [
      {
        headingEn: 'Czechia’s Public Higher-Education Rule: Tuition-Free in Czech vs Fee-Paying in English',
        bodyEn:
          'Public and state universities in the Czech Republic (Czechia) deliver Bologna-aligned Bachelor’s (bakalář), Master’s (magistr / inženýr), and Doctoral degrees — alongside long-cycle Master’s degrees in General Medicine, Dentistry, and Pharmacy — introduced on the official government gateway studyin.cz (and studyin.gov.cz).\n\nUnder the Czech Higher Education Act, degree programmes taught in the Czech language at public and state universities charge zero standard tuition regardless of the student’s nationality, whereas degree programmes taught in English (or another foreign language) charge university-set tuition fees.',
        bullets: [
          'Bologna Bachelor’s, Master’s, Doctoral, and long-cycle clinical degrees recognised across the EU/EHEA',
          'Official national gateway: studyin.cz / studyin.gov.cz',
          'Statutory public-university rule: Czech-taught study is tuition-free for all nationalities; English-taught study charges fees',
        ],
      },
      {
        headingEn: 'Weighing a Czech Preparatory Year Against Direct English-Medium Tuition',
        bodyEn:
          'Because the zero-tuition rule applies strictly to Czech-taught curricula at public/state HEIs (minor administrative or extended-study fees can still apply), international applicants often weigh two concrete budgets: paying for a one-year intensive Czech-language & subject preparatory course to enter a free Czech-taught degree, versus enrolling directly in an English-taught degree with annual tuition.\n\nPrivate Czech HEIs charge tuition across all languages. Always confirm exact CZK/EUR programme fees directly on the faculty’s official website (studyin.gov.cz/plan-your-studies/scholarships-and-finances/).',
        bullets: [
          'Public/state Czech-taught programmes: zero standard tuition (administrative/over-length fees still apply)',
          'Public/state English-taught programmes: annual CZK/EUR tuition set per faculty and degree',
          'Private Czech institutions: tuition charged across all languages — verify per programme',
        ],
      },
      {
        headingEn: 'Direct Faculty E-Applications, Entrance Exams & Czech Nostrification',
        bodyEn:
          'Applicants file electronic applications (e-přihláška) directly with each Czech faculty (studyin.cz/plan-your-studies/how-to-apply/) — frequently between autumn and spring ahead of May/June faculty entrance exams (written subject tests, SCIO tests, or online interviews, with notifications commonly issued by June).\n\nCrucially, enrolment requires formal Czech recognition of prior foreign secondary or university education (nostrifikace) — processed either via institutional assessment at universities holding institutional accreditation or via a Czech regional authority/public university (which for secondary nostrification may include subject validation exams) — alongside apostille/superlegalisation where required.',
        bullets: [
          'Submit faculty-by-faculty electronic applications (each faculty within a Czech university sets its own test/deadline)',
          'Plan early for Czech nostrification (institutional assessment vs regional-authority recognition) plus apostille',
          'Prove Czech (often B2/C1 via CCE or faculty exam) for Czech tracks, or IELTS/TOEFL for English tracks',
        ],
      },
      {
        headingEn: 'Schengen Long-Stay Study Visa / Residence Permit & Consular Lead Times',
        bodyEn:
          'Czechia is in the Schengen Area. Non-EU/EEA students enrolling in full-time accredited degree programmes longer than 90 days apply through a Czech embassy/consulate for a long-stay visa for the purpose of study or directly for a long-term residence permit for studies, submitting original/certified proof of admission, accommodation contract, statutory financial means, police clearance, and comprehensive health insurance.\n\nConsular appointment booking and Ministry of the Interior processing take substantial time — start immediately upon receiving admission documents. This is general information, not immigration advice; verify current visa, Student Mode (Režim student), and insurance rules on official Czech government portals.',
        bullets: [
          'Non-EU/EEA stays >90 days: Czech long-stay study visa or long-term residence permit for the purpose of studies',
          'Requires official Czech admission deed, accommodation proof, bank/financial means, and compliant health insurance',
          'Verify consular booking timelines and statutory CZK proof-of-funds thresholds on official `.gov.cz` portals',
        ],
      },
      {
        headingEn: 'Prague vs Brno / Olomouc / Ostrava Living Budgets & Official Scholarships',
        bodyEn:
          'Student accommodation and rent in Prague sit noticeably higher than in university cities such as Brno, Olomouc, Ostrava, Plzeň, Liberec, or České Budějovice, though university dormitories (koleje) help moderate housing budgets nationwide.\n\nExplore merit/accommodation bursaries at public universities, Erasmus+ exchanges, Visegrad/bilateral awards, and Czech Government scholarships for eligible partner countries on studyin.gov.cz — verifying every CZK/EUR figure officially and rejecting any paid "guaranteed scholarship" claims.',
        bullets: [
          'Compare university dormitory (koleje) vs private flat costs between Prague and regional university cities',
          'Check university merit/accommodation stipends, Erasmus+, and bilateral/government awards on studyin.gov.cz',
          'Re-verify current tuition, nostrification fees, and visa funds directly on official portals',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Czech-taught degrees at public universities really tuition-free for non-EU students?',
        answerEn:
          'Yes — at Czech public and state higher-education institutions, accredited degree programmes taught in the Czech language charge no standard tuition regardless of nationality (small administrative or extended-study fees may apply), whereas English-taught programmes and private universities charge tuition.',
      },
      {
        questionEn: 'What language exam is needed for Czech-taught versus English-taught degrees?',
        answerEn:
          'Czech-taught tracks normally require CEFR B2 or C1 Czech (tested via the Czech Language Certificate Exam CCE or a faculty Czech exam, often after a preparatory year), while English-taught tracks ask for IELTS, TOEFL, or faculty-listed English proof.',
      },
      {
        questionEn: 'What is "nostrification" when applying to a Czech university?',
        answerEn:
          'Nostrification is the mandatory Czech legal recognition of your foreign secondary certificate or bachelor’s degree — handled either by an institutionally accredited Czech university for that single application or via a regional authority / public university; check apostille and nostrification steps with your target faculty early.',
      },
      {
        questionEn: 'Which visa or residence permit do non-EU degree students need for Czechia?',
        answerEn:
          'Non-EU/EEA students studying over 90 days apply at a Czech diplomatic mission for a long-stay study visa or a long-term residence permit for studies, backed by admission, accommodation, financial proof, and compliant health insurance. Verify current rules on official Czech government portals — not immigration advice.',
      },
      {
        questionEn: 'When do Czech faculties hold entrance exams and issue decisions?',
        answerEn:
          'Many Czech faculties close applications between winter and spring, hold entrance assessments in spring/early summer, and release decisions around May–June; apply as early as your faculty allows because nostrification and consular visa processing take months.',
      },
    ],
  },

  'internationally-trained-doctors-licensing-gulf': {
    descriptionEn:
      'Medical licensing for internationally trained doctors across Gulf regulators (Saudi SCFHS Mumaris+ / SMLE, UAE DHA Sheryan, DoH & MOHAP): GP/Specialist/Consultant grades, clinical experience, DataFlow PSV & Prometric.',
    sections: [
      {
        headingEn: 'Why Medical Licensure in the GCC Is Grade-Classified Per Regulator',
        bodyEn:
          'Holding an MBBS/MD and home-country medical council registration does not permit clinical practice in the Gulf Cooperation Council: physicians must secure professional classification and licensure from the statutory health authority governing the exact country or UAE emirate where they will work — such as the Saudi Commission for Health Specialties (scfhs.org.sa), the Dubai Health Authority via Sheryan (services.dha.gov.ae), the Department of Health – Abu Dhabi, or UAE MOHAP (mohap.gov.ae).\n\nAcross Gulf systems, physician licensing links four steps: professional grade classification, DataFlow Primary Source Verification, Prometric/specialty assessment, and employer-linked licence activation.',
      },
      {
        headingEn: 'General Practitioner, Specialist & Consultant Classification Tiers',
        bodyEn:
          'Unlike single-tier entry registers, Gulf health regulators classify physicians into distinct professional titles — broadly General Practitioner (GP), Specialist / Registrar, and Consultant — according to the tier/recognition of their postgraduate specialty qualification and verified post-qualification clinical years (scfhs.org.sa/en/professional-classification-requirements):',
        bullets: [
          'General Practitioner tier — recognised primary medical degree (MBBS/MD), completed internship, and required post-internship practice',
          'Specialist / Registrar tier — regulator-classified postgraduate specialty qualification plus post-specialty clinical experience',
          'Consultant tier — Tier-1/recognised sub-specialty or board certification plus extended senior clinical experience',
          'Qualification tiers and year counts differ per regulator — verify current Unified Healthcare PQR / SCFHS tables officially',
        ],
      },
      {
        headingEn: 'Post-Internship & Post-Specialty Clinical Experience Verification',
        bodyEn:
          'Gulf physician PQR / SCFHS matrices enforce strict post-internship and post-specialty clinical-experience minimums (alongside surgical logbooks where applicable and rules against prolonged clinical practice gaps), rising sharply from GP to Specialist and Consultant tiers.\n\nBecause exact experience counts vary by country tier of your postgraduate board and change across PQR revisions, check live regulator matrices directly on scfhs.org.sa, services.dha.gov.ae, or mohap.gov.ae and ensure employer experience certificates state exact dates and scope.',
      },
      {
        headingEn: 'Prometric MCQ Exams (SMLE, DHA, MOHAP) & SCFHS Mumaris+ Specialty Assessments',
        bodyEn:
          'Most GP and specialist applicants sit a computer-based Prometric licensing examination mapped to their approved title and specialty — such as the Saudi Medical Licensing Examination (SMLE) for GPs or specialty classification exams/oral boards under SCFHS (scfhs.org.sa/en/classification-exams) managed on Saudi Arabia’s Mumaris+ portal, or DHA / DoH / MOHAP Prometric specialty exams in the UAE (with defined exam exemptions only for listed Tier-1 boards).\n\nAlways complete eligibility/classification screening on the regulator’s portal before booking a Prometric exam code.',
      },
      {
        headingEn: 'DataFlow Primary Source Verification (PSV) & Good Standing Certificates',
        bodyEn:
          'Every major Gulf medical regulator mandates Primary Source Verification (typically via DataFlow) confirming your MBBS/MD, internship, postgraduate degree/board, home-country medical council registration, and employment experience letters directly with the issuing institutions — paired with a recent Certificate of Good Standing (normally valid for six months from issue) sent or uploaded from your current medical licensing council.',
        bullets: [
          'DataFlow PSV covering primary medical degree, postgraduate specialty board, registration, and experience letters',
          'Time-limited Certificate of Good Standing from the medical council where you currently/most recently practised',
          'Exact alignment of names, specialty titles, and practice dates across passport and hospital letters',
          'Initiate PSV early, as university/council verification responses often govern total timeline',
        ],
      },
      {
        headingEn: 'Eligibility Letter vs Facility-Sponsored Active Licence & Work Visas',
        bodyEn:
          'Clearing classification, PSV, and Prometric yields professional registration / an eligibility letter (such as DHA Sheryan registration in Dubai or SCFHS classification), which converts into an active clinical licence to treat patients once a licensed hospital or clinic sponsors and activates your post (alongside malpractice cover).\n\nEmployment visas and Gulf residency permits are employer-sponsored under sovereign labour/immigration laws. This guide provides general professional-pathway information — never medical-licensing, legal, or immigration advice — and no agency can guarantee a grade, exam pass, or job; verify all rules on official regulator and `.gov` portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Gulf regulators decide whether a doctor is classified as GP, Specialist, or Consultant?',
        answerEn:
          'Regulators such as SCFHS (scfhs.org.sa/en/professional-classification-requirements) and UAE authorities (Unified Healthcare PQR on services.dha.gov.ae / mohap.gov.ae) match your postgraduate specialty qualification’s recognition tier and verified years of post-qualification clinical experience.',
      },
      {
        questionEn: 'Which exams do internationally trained doctors sit for Saudi Arabia or the UAE?',
        answerEn:
          'Depending on target regulator and grade, physicians typically sit a Prometric MCQ exam — such as Saudi Arabia’s SMLE (for GPs) or SCFHS specialty written/oral assessments, or DHA/DoH/MOHAP specialty Prometric exams — unless exempted under published Tier-1 board rules.',
      },
      {
        questionEn: 'Can fresh MBBS graduates without post-internship experience obtain a Gulf GP licence?',
        answerEn:
          'Standard Gulf PQR and SCFHS classification rules for internationally trained General Practitioners normally stipulate post-internship clinical experience in addition to internship completion; confirm exact current year thresholds on the official regulator portal before applying.',
      },
      {
        questionEn: 'What are Mumaris+ and Sheryan?',
        answerEn:
          'Mumaris+ is Saudi Arabia’s SCFHS online portal handling physician classification, PSV linkage, exam eligibility, and registration, whereas Sheryan (services.dha.gov.ae) is the Dubai Health Authority’s online professional licensing portal.',
      },
      {
        questionEn: 'Does passing a Gulf Prometric exam automatically let me work in any Gulf country?',
        answerEn:
          'No — each GCC country (and UAE regulator, subject to UAE inter-emirate license-transfer rules) maintains its own registration portal, and an active clinical licence plus work residency requires sponsorship by a licensed healthcare facility.',
      },
    ],
  },

  'russian-universities-for-engineering-and-it-by-field': {
    descriptionEn:
      'How to shortlist Russian universities for Engineering & IT by state degree code and sub-field: computing/photonics (e.g. ITMO, MIPT) vs broad polytechnics, teaching language, and state accreditation checks.',
    sections: [
      {
        headingEn: 'Why Sub-Field & State Degree Code Beat Overall League Tables',
        bodyEn:
          'Russian engineering and computing education is historically organised around specialised technical institutes alongside comprehensive polytechnic and federal universities. Consequently, shortlisting by your exact engineering sub-field — embedded electronics, software engineering, laser photonics, nuclear/thermal power, civil structures, or robotics — produces a far more accurate list than relying on a single institutional ranking.\n\nExternal league tables reflect each ranking body’s own formula rather than laboratory fit; verify every programme, fee, and deadline directly on official portals (studyinrussia.ru/en/, education-in-russia.com).',
      },
      {
        headingEn: 'Matching Your Technical Sub-Field to Official Programme Catalogues',
        bodyEn:
          'Russian universities list engineering and IT degrees under federal state educational standard codes (such as Informatics & Computer Engineering, Software Engineering, Applied Mathematics & Informatics, Photonics & Optoinformatics, Mechatronics & Robotics, or Mechanical/Power Engineering).\n\nIllustrative research institutions such as ITMO University in St. Petersburg (en.itmo.ru/en/) and MIPT near Moscow (mipt.ru/english/) focus heavily on computing, photonics, physics, and AI, while national research polytechnic and aviation/energy universities cover heavy, civil, chemical, and power engineering — inspect semester module lists directly.',
        bullets: [
          'Define your narrow engineering or IT branch (e.g. VLSI/embedded, distributed systems, photonics, power grids)',
          'Locate the matching federal degree code and profile in official university catalogues',
          'Audit mandatory laboratory, programming, and industrial-practice modules per semester',
          'Confirm whether the specific profile runs in Russian or in English',
        ],
      },
      {
        headingEn: 'Teaching Language (Russian vs English) & Technical Entrance Screening',
        bodyEn:
          'English-taught IT and engineering options in Russia are widest at Master’s level (plus selected English-medium Bachelor’s tracks in software/computing), whereas most four-year engineering Bachelor’s and five-year Specialist tracks run in Russian following an engineering-profile preparatory faculty (podfak covering technical Russian, mathematics, physics, and informatics).\n\nTechnical admission normally tests Mathematics plus Physics or Informatics (or evaluates portfolios/interviews at Master’s level) — confirm exact test syllabi on each university’s official site.',
      },
      {
        headingEn: 'Verifying Federal State Accreditation & Active Intake Status',
        bodyEn:
          'Before signing a contract or ranking quota choices on education-in-russia.com, verify that both the Russian university and the specific engineering/IT degree code hold current Russian state accreditation (gosudarstvennaya akkreditatsiya), which governs state-recognized diplomas.',
        bullets: [
          'Cross-check the institution and degree on education-in-russia.com and studyinrussia.ru/en/',
          'Verify current state-accreditation certificates published on the university’s official `.ru` website',
          'Confirm the specific English- or Russian-taught profile is open for the upcoming intake',
          'Disregard third-party agent brochures that cannot be matched to an official `.ru` page',
        ],
      },
      {
        headingEn: 'Assembling a Verifiable Engineering & IT Shortlist',
        bodyEn:
          'Track three to six candidate programmes (matching the six-university preference structure used on education-in-russia.com if applying for the state quota) in a comparison table recording exact state degree code, language of instruction, lab/thesis structure, entrance-exam subjects, official `.ru` URL, and current RUB tuition.\n\nRe-verify tuition schedules, quota windows, and visa-invitation timelines directly on official university portals before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'How should I choose a Russian university for Computer Science or Engineering?',
        answerEn:
          'Match your specific sub-field (such as software engineering, photonics, robotics, or power systems) to actual semester module lists, language of instruction, and current Russian state accreditation on official sites (studyinrussia.ru/en/, education-in-russia.com) rather than relying on broad rankings.',
      },
      {
        questionEn: 'Are English-taught IT and Engineering degrees available in Russia?',
        answerEn:
          'Yes — particularly two-year Master’s tracks in computer science, AI, photonics, and applied engineering at research universities (such as en.itmo.ru/en/ and mipt.ru/english/), alongside selected English Bachelor’s tracks; confirm language per programme officially.',
      },
      {
        questionEn: 'How do I verify that a Russian engineering degree holds state accreditation?',
        answerEn:
          'Confirm that the institution appears on official federal portals (education-in-russia.com / studyinrussia.ru/en/) and inspect the current state-accreditation documentation for your specific degree code on the university’s official `.ru` domain.',
      },
      {
        questionEn: 'Why can specialised Russian institutes outperform higher-ranked general universities in a specific tech field?',
        answerEn:
          'Russia’s higher-education system includes focused STEM institutes dedicated to IT/optics, physics, aviation, nuclear, or energy engineering whose departmental labs and industry chairs can be deeper in that exact niche than a general ranking captures.',
      },
    ],
  },

  'proof-of-funds-for-european-student-visas-by-country': {
    descriptionEn:
      'How European student-visa and residence-permit proof-of-funds rules differ by country: German Sperrkonto, French Campus France monthly means, Dutch IND university sponsorship, and Swedish bank statements.',
    sections: [
      {
        headingEn: 'Why Proof-of-Funds Formats & Annual Thresholds Vary Across Europe',
        bodyEn:
          'Non-EU/EEA students applying for a European national study visa or residence permit must demonstrate sufficient financial means to cover living expenses (and unpaid tuition where applicable) without recourse to public funds. Although EU Directive frameworks share that principle, every European state sets its own statutory monthly/annual EUR or local-currency figure and its own accepted banking instruments.\n\nThis guide provides general factual orientation, not immigration or financial advice; statutory thresholds are indexed periodically — verify live figures on each destination’s official immigration portal before transferring funds.',
      },
      {
        headingEn: 'Four Recurring Financial-Proof Instruments Across European Consulates',
        bodyEn:
          'Before moving money between accounts, check which exact evidence formats your destination’s immigration authority and local embassy accept, as an unaccepted instrument (such as a fixed deposit or property valuation where liquid or blocked funds are mandated) triggers delays or refusals:',
        bullets: [
          'Blocked account (Sperrkonto) — full annual subsistence locked upfront and paid out in capped monthly instalments after arrival (standard in Germany and used in certain Austrian/other cases)',
          'Personal liquid bank statements — recent statements in the applicant’s own name meeting currency and holding-period rules (common in Sweden and Nordic states)',
          'Official public/university scholarship award deed — confirming monthly maintenance stipend coverage',
          'Statutory formal sponsor commitment / guarantor attestation — executed in the exact legal format accepted by that country',
        ],
      },
      {
        headingEn: 'Comparing Germany, France & the Netherlands',
        bodyEn:
          'Three popular study hubs illustrate how sharply procedures diverge: Germany’s consular visa service (auswaertiges-amt.de/en/visa-service) centres predominantly on a German blocked account (Sperrkonto), recognized public scholarship, or formal municipal Verpflichtungserklärung for the federally set annual sum. France (campusfrance.org/en and France-Visas) requires proof of a statutory minimum monthly resource across the academic year via personal funds, an eligible guarantor attestation, or scholarship.\n\nIn the Netherlands, the recognised Dutch host university acts as your sponsor with the Immigration and Naturalisation Service (ind.nl/en/residence-permits/study), verifying your full annual living-cost and tuition means (often via transfer to the university or approved bank proof) before submitting your MVV/residence application.',
      },
      {
        headingEn: 'Sweden / Nordics, Italy & Spain Consular Differences',
        bodyEn:
          'Sweden’s Migration Agency (migrationsverket.se/en/you-want-to-apply/study/) requires bank statements in the applicant’s own name (or an official scholarship/grant) covering the published monthly SEK maintenance requirement from the permit start date, enforcing strict rules on account ownership and statement dates.\n\nItaly (via Universitaly and Italian diplomatic missions) and Spain (via Spanish consulates) assess personal/family economic means against annual statutory reference indicators (such as Spain’s IPREM) alongside paid/available accommodation and health insurance — verify the exact consular checklist in your country of residence.',
      },
      {
        headingEn: 'Matching Consular Formatting Rules Without Financial Shortcuts',
        bodyEn:
          'Consulates scrutinize provenance and formatting: account-holder names matching your passport, stamped/verifiable bank letters, currency-conversion dates, absence of sudden unexplained lump-sum borrows where prohibited, and official translations.\n\nDownload the binding document checklist from the destination’s official immigration portal and the specific embassy/consulate processing your residence country, open any required blocked account only with regulated providers, and treat all figures online as subject to official government verification (general information, not immigration advice).',
      },
    ],
    faqs: [
      {
        questionEn: 'Is a German-style blocked account (Sperrkonto) required across every European country?',
        answerEn:
          'No — while Germany prominently uses a Sperrkonto (auswaertiges-amt.de/en/visa-service), Sweden requires personal liquid bank statements (migrationsverket.se), the Netherlands verifies funds through your sponsoring university and IND (ind.nl), and France accepts qualifying bank/guarantor/scholarship proofs.',
      },
      {
        questionEn: 'Why shouldn’t I rely on last year’s monthly EUR or SEK proof-of-funds figure?',
        answerEn:
          'European ministries and migration agencies revise statutory student maintenance amounts periodically (often indexed to national student-aid rates or inflation); even a small shortfall below the updated statutory sum can delay or refuse a permit, so read the live figure officially.',
      },
      {
        questionEn: 'When does a scholarship waive bank-statement or blocked-account proof?',
        answerEn:
          'Where an official government, EU/Erasmus+, or university scholarship letter confirms a monthly living stipend at or above the country’s statutory maintenance threshold, most authorities accept it in full (or require personal proof only for any gap); verify on the official immigration portal.',
      },
      {
        questionEn: 'Which website holds the legally binding financial checklist for my student visa?',
        answerEn:
          'Check both the destination country’s national immigration agency (such as auswaertiges-amt.de, campusfrance.org / France-Visas, ind.nl, or migrationsverket.se) and the specific embassy or consulate serving your country of residence — general information, not immigration advice.',
      },
    ],
  },

  'gmc-registration-for-international-doctors-plab-and-pgq-routes': {
    descriptionEn:
      'Joining the UK General Medical Council (GMC) register as an International Medical Graduate: MLA-aligned PLAB 1 & PLAB 2 OSCE vs Acceptable Postgraduate Qualification (PGQ) route, IELTS/OET, Skilled Worker visas, and Ireland PRES.',
    sections: [
      {
        headingEn: 'GMC Full Registration with a Licence to Practise vs Medical School Entry',
        bodyEn:
          'International Medical Graduates (IMGs) who already hold an overseas primary medical qualification (such as MBBS or MD) must obtain registration with a licence to practise from the UK’s statutory regulator, the General Medical Council (gmc-uk.org/registration-and-licensing/join-our-registers/registration-applications/application-guides/full-registration-for-international-medical-graduates), before undertaking clinical work in the United Kingdom — a regulatory process entirely separate from UCAS medical-school admission.\n\nAcross IMG routes, the GMC verifies an acceptable primary medical qualification and internship/experience pattern, identity/EPIC verification, knowledge and clinical skills equivalent to UK MLA standards, fitness to practise, and English proficiency. This guide is general factual information, not regulatory or immigration advice — confirm every step on gmc-uk.org.',
        bullets: [
          'Statutory UK medical regulator: General Medical Council (gmc-uk.org)',
          'Objective: Full GMC registration with a licence to practise in the UK',
          'Distinct from applying to study an undergraduate medical degree at a UK university',
        ],
      },
      {
        headingEn: 'Route 1: PLAB 1 & PLAB 2 (Aligned to the UK Medical Licensing Assessment)',
        bodyEn:
          'Most overseas doctors demonstrate UK-equivalent clinical knowledge and skills by passing both parts of the Professional and Linguistic Assessments Board test, which the GMC has aligned with the UK Medical Licensing Assessment (MLA, gmc-uk.org/education/medical-licensing-assessment/plab-and-the-mla): PLAB 1 is a computer-marked written single-best-answer Applied Knowledge Test held internationally, and PLAB 2 is an in-person practical Objective Structured Clinical Examination (OSCE) held in Manchester mapping to the MLA Clinical and Professional Skills Assessment.\n\nAttempt limits, validity windows between PLAB 1, PLAB 2, and registration, test fees, and foundation/internship prerequisites are governed by live GMC rules — check gmc-uk.org before booking.',
        bullets: [
          'PLAB 1: written single-best-answer exam aligned to the MLA Applied Knowledge Test',
          'PLAB 2: practical clinical OSCE in the UK aligned to the MLA Clinical & Professional Skills Assessment',
          'Confirm current PLAB/MLA fees, sitting caps, and validity periods directly on gmc-uk.org',
        ],
      },
      {
        headingEn: 'Route 2: Acceptable Postgraduate Qualification (PGQ) Without Sitting PLAB',
        bodyEn:
          'Doctors who have completed a specialist postgraduate qualification listed on the GMC’s official Acceptable Postgraduate Qualifications register — such as designated UK Royal College memberships/fellowships or specified overseas board credentials (gmc-uk.org/registration-and-licensing/join-our-registers/registration-applications/application-guides/full-registration-for-international-medical-graduates-with-a-postgraduate-qualification) — can apply for full GMC registration without sitting PLAB.\n\nThe GMC enforces a recency condition (stating generally that the PGQ must have been awarded within three years of registration approval unless supplementary evidence of recent clinical practice satisfies GMC rules); check your exact diploma title and award date on gmc-uk.org.',
        bullets: [
          'Substitutes a GMC-listed Acceptable Postgraduate Qualification (PGQ) for PLAB 1 & 2',
          'Subject to GMC recency rules (within three years of approval, or additional recent-practice evidence)',
          'Verify your exact Royal College or overseas postgraduate diploma on gmc-uk.org’s PGQ list first',
        ],
      },
      {
        headingEn: 'Satisfying GMC English-Language Knowledge Rules (IELTS Academic & OET Medicine)',
        bodyEn:
          'Before booking PLAB 1 or submitting a PGQ registration application, IMGs must satisfy the GMC’s English-language evidence standard (gmc-uk.org/registration-and-licensing/join-our-registers/before-you-apply-guide-for-doctors/evidence-of-your-knowledge-of-english) — most commonly through IELTS Academic or OET (Medicine) achieved at GMC-mandated overall and per-skill scores in an accepted sitting within the GMC’s two-year validity window.\n\nAlternative evidence routes (such as qualifying primary medical degrees taught/examined entirely in English plus clinical practice under GMC criteria) carry strict verification rules — read the GMC’s live English guidance directly.',
        bullets: [
          'Standard exams: IELTS Academic or OET (Medicine) meeting GMC overall and four-skill floors',
          'Test certificates must fall within the GMC’s published validity window',
          'Check strict GMC rules before relying on primary-medical-qualification or employer English letters',
        ],
      },
      {
        headingEn: 'NHS / UK Employment & Separate Health and Care / Skilled Worker Visas',
        bodyEn:
          'Holding a GMC licence to practise authorizes medical practice in the UK; it does not grant UK immigration permission. Non-UK/non-Irish doctors normally secure an NHS Trust or licensed UK employer job offer and Certificate of Sponsorship to apply for a UK Skilled Worker / Health and Care Worker visa (or eligible graduate/training immigration route) under Home Office rules.\n\nThis is general information, not immigration advice; UK immigration rules, salary thresholds, and dependant rules change frequently — verify every detail on official GOV.UK pages.',
        bullets: [
          'GMC registration is professional licensure, not a visa to live or work in the UK',
          'Clinical posts for non-UK/Irish doctors generally require Home Office visa sponsorship (verify on GOV.UK)',
          'Rules change frequently — check official GOV.UK immigration guidance before acting (not immigration advice)',
        ],
      },
      {
        headingEn: 'Republic of Ireland Uses a Separate Regulator (Medical Council & PRES)',
        bodyEn:
          'GMC registration and PLAB/MLA apply strictly to the United Kingdom (England, Scotland, Wales, and Northern Ireland) — never to the Republic of Ireland. Overseas doctors seeking clinical registration in the Republic of Ireland apply instead to the Medical Council of Ireland (medicalcouncil.ie), which operates its own Pre-Registration Examination System (PRES Levels 2 and 3, medicalcouncil.ie/registration-applications/first-time-applicants/pre-registration-examination-system-pres-.html) alongside defined internship/exempted-qualification rules.',
        bullets: [
          'United Kingdom: General Medical Council (gmc-uk.org) — PLAB/MLA or Acceptable PGQ route',
          'Republic of Ireland: Medical Council of Ireland (medicalcouncil.ie) — PRES examination / exempt routes',
          'Treat UK and Irish medical registration as two completely separate statutory pathways',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Has the UK Medical Licensing Assessment (MLA) replaced PLAB for overseas doctors?',
        answerEn:
          'The GMC aligned PLAB to the UK MLA framework so that PLAB 1 satisfies the MLA Applied Knowledge Test and PLAB 2 satisfies the MLA Clinical and Professional Skills Assessment; check live PLAB/MLA schedules, fees, and rules at gmc-uk.org/education/medical-licensing-assessment/plab-and-the-mla.',
      },
      {
        questionEn: 'When can an international doctor use the GMC’s Postgraduate Qualification (PGQ) route instead of PLAB?',
        answerEn:
          'If you hold a qualification explicitly listed on the GMC’s Acceptable Postgraduate Qualifications list and meet the GMC’s recency rule (generally awarded within three years, or backed by required recent clinical practice evidence), you may apply via the PGQ route; verify your exact diploma on gmc-uk.org.',
      },
      {
        questionEn: 'Which English tests are accepted by the GMC for IMG registration?',
        answerEn:
          'The GMC accepts IELTS Academic and OET (Medicine) meeting its published overall and per-skill minimums within its validity window, plus narrowly defined qualification/practice alternatives; check current scores on gmc-uk.org’s English-evidence page.',
      },
      {
        questionEn: 'Does GMC registration automatically give me the right to work in the UK?',
        answerEn:
          'No — GMC registration licenses medical practice, whereas right to work for non-UK/Irish citizens requires a separate UK immigration route (commonly employer sponsorship under the Skilled Worker / Health and Care route). Verify current Home Office rules on GOV.UK — not immigration advice.',
      },
      {
        questionEn: 'Can I use UK PLAB or GMC registration to practise in the Republic of Ireland?',
        answerEn:
          'No — the Republic of Ireland is regulated separately by the Medical Council of Ireland (medicalcouncil.ie), which runs its own Pre-Registration Examination System (PRES) and exemption rules distinct from the UK’s GMC.',
      },
      {
        questionEn: 'Can any preparation provider guarantee PLAB clearance or GMC registration?',
        answerEn:
          'No — examination outcomes, EPIC credential verification, and registration decisions rest solely with the General Medical Council under UK statute; treat any "guaranteed GMC registration" claim with caution and follow gmc-uk.org directly.',
      },
    ],
  },

  'great-scholarships-and-uk-university-scholarships': {
    descriptionEn:
      'GREAT Scholarships (British Council & GREAT Britain Campaign) and UK university international awards: one-year taught postgraduate tuition support, eligible-country lists, and official application steps.',
    sections: [
      {
        headingEn: 'Structure of GREAT Scholarships (British Council + Participating UK Universities)',
        bodyEn:
          'GREAT Scholarships (study-uk.britishcouncil.org/scholarships-funding/great-scholarships) are co-funded by the UK Government’s GREAT Britain Campaign, the British Council, and participating UK higher-education institutions to contribute toward tuition fees for one-year taught postgraduate Master’s degrees.\n\nRather than operating one single national portal like Chevening, GREAT awards are allocated to specific participating UK universities per passport country — so available subjects, deadlines, and selection panels sit at each participating university.',
      },
      {
        headingEn: 'Passport-Country Lists, Eligible Taught Master’s Courses & University Pairs',
        bodyEn:
          'Each academic year, the British Council publishes the exact list of eligible passport countries and, under each country page, which UK universities hold GREAT Scholarships that year (either across broad taught Master’s subjects or designated justice/law or science/sustainability themes).\n\nBecause participating universities and eligible countries rotate annually, verify your passport country’s live roster on study-uk.britishcouncil.org/scholarships-funding/great-scholarships before applying.',
      },
      {
        headingEn: 'Two-Step Application: Conditional/Unconditional Course Offer Then University Award Form',
        bodyEn:
          'To compete for a GREAT Scholarship, you normally apply first to an eligible one-year taught Master’s programme at a participating UK university for that country, secure a conditional or unconditional admission offer, and then submit that university’s dedicated GREAT Scholarship application before its institutional deadline (often in spring).\n\nFollow the exact link from the British Council’s country page onto the participating UK university’s scholarship webpage.',
      },
      {
        headingEn: 'Broader UK University International Bursaries, Vice-Chancellor & Faculty Awards',
        bodyEn:
          'Alongside GREAT, almost every UK university publishes its own international funding catalogue (indexed via study-uk.britishcouncil.org/scholarships-funding and individual `.ac.uk` fees-and-funding pages): automatic academic-merit tuition discounts assessed at admission, competitive Vice-Chancellor’s or Dean’s partial/full tuition awards requiring essays, country/regional bursaries, and doctoral UKRI/studentship stipends.\n\nCheck stacking rules carefully — many UK universities allow only one tuition reduction or scholarship per student.',
      },
      {
        headingEn: 'Applying Free Through Official `.ac.uk` & British Council Channels',
        bodyEn:
          'Legitimate GREAT Scholarships and `.ac.uk` university awards charge zero scholarship-broker fees, and no external consultancy can guarantee selection.\n\nBecause award values (for example partial tuition contributions toward overseas Master’s fees, leaving remaining tuition and UKVI living costs to budget for), eligible countries, and deadlines change each cycle, verify every figure directly on study-uk.britishcouncil.org and your target `.ac.uk` university website.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which bodies fund and administer GREAT Scholarships?',
        answerEn:
          'GREAT Scholarships are jointly funded by the UK Government’s GREAT Britain Campaign, the British Council, and participating UK universities, with selection administered per university (study-uk.britishcouncil.org/scholarships-funding/great-scholarships).',
      },
      {
        questionEn: 'Do GREAT Scholarships cover undergraduate degrees or PhDs?',
        answerEn:
          'GREAT Scholarships specifically support one-year taught postgraduate (Master’s) courses at participating UK universities; check each participating university’s page for exact eligible Master’s programmes.',
      },
      {
        questionEn: 'Where should I search for other UK university scholarships beyond GREAT?',
        answerEn:
          'Use the British Council’s Study UK funding directory (study-uk.britishcouncil.org/scholarships-funding) alongside the international scholarships and bursaries webpage of each shortlisted `.ac.uk` university.',
      },
      {
        questionEn: 'Is there any fee to apply for a GREAT Scholarship or UK university bursary?',
        answerEn:
          'No — scholarship applications on official `.ac.uk` and British Council channels are free (apart from any standard university course-application fee where applicable); ignore anyone offering a paid "guaranteed scholarship."',
      },
    ],
  },

  'how-to-apply-to-universities-in-saudi-arabia': {
    descriptionEn:
      'Applying to public and private universities in Saudi Arabia as an international student: Ministry of Education Study in Saudi portal (studyinsaudi.sa), direct university portals, IELTS/TOEFL/GRE, and educational visas.',
    sections: [
      {
        headingEn: 'Public & Private Higher Education Regulated by Saudi Arabia’s Ministry of Education',
        bodyEn:
          'Saudi Arabia’s higher-education system — overseen by the Ministry of Education (moe.gov.sa/en/Pages/default.aspx) and accredited nationally through ETEC/NCAAA — spans comprehensive public universities across every province, STEM-focused research universities, and private universities/colleges offering degrees in engineering, computing, energy, business, health sciences, sciences, and humanities.\n\nInternational applicants should start on official Ministry and institutional channels rather than third-party intermediaries.',
      },
      {
        headingEn: 'Central International Gateway: Study in Saudi (studyinsaudi.sa)',
        bodyEn:
          'The Ministry of Education operates the unified Study in Saudi platform (studyinsaudi.sa/en), where prospective non-Saudi students browse participating public universities, filter degree levels, submit unified admission and external-scholarship applications, and track application status.\n\nBecause intake windows and participating-university lists on studyinsaudi.sa/en open on scheduled cycles, check live portal announcements directly.',
      },
      {
        headingEn: 'Unified Platform vs Direct Institutional & Resident Admission Portals',
        bodyEn:
          'Depending on applicant category (overseas international applicant vs non-Saudi resident holding an Iqama inside the Kingdom, or graduate STEM fellowships vs general undergraduate entry), admission may route either through studyinsaudi.sa/en, through a regional/unified domestic portal for local school-leavers, or directly through an autonomous research/private university’s online admissions portal:',
        bullets: [
          'Overseas international undergraduate & Ministry-scholarship route: studyinsaudi.sa/en',
          'Specialised graduate research universities & private universities: direct institutional online portals',
          'Domestic/resident categories inside Saudi Arabia: check unified/university-specific resident rules (qiyas/tahseeli where applicable)',
        ],
      },
      {
        headingEn: 'Authenticated Transcripts, Language Proof & Graduate Tests',
        bodyEn:
          'International files commonly require authenticated secondary certificates or bachelor’s degrees with transcripts, a valid passport, medical clearance, recommendation letters (for postgraduate tracks), and language certification — IELTS Academic or TOEFL iBT for English-medium STEM, computing, business, and health programmes (plus GRE or GMAT on selected graduate tracks), or Arabic proficiency for Arabic-medium degrees.\n\nExact GPA minimums, age clauses, attestation rules, and tuition/application fees vary by university — confirm every requirement on studyinsaudi.sa/en and the university’s official website.',
      },
      {
        headingEn: 'Educational Visa Sponsorship, Secular Scholarship Criteria & Scam Caution',
        bodyEn:
          'Upon formal admission acceptance, the sponsoring Saudi university coordinates educational-visa issuance instructions with Saudi authorities. Where international scholarships or graduate fellowships are offered, selection follows published secular academic and admission criteria.\n\nThis is general information, not immigration advice; Saudi educational-visa rules, medical checks, and fees change periodically — verify current steps on studyinsaudi.sa/en and official Saudi government portals, and never pay third parties promising "guaranteed admission or scholarships."',
      },
    ],
    faqs: [
      {
        questionEn: 'Where should an overseas student start an application to study in Saudi Arabia?',
        answerEn:
          'Begin on the Saudi Ministry of Education’s official Study in Saudi platform (studyinsaudi.sa/en), while also checking the direct online admissions portals of autonomous graduate research and private Saudi universities.',
      },
      {
        questionEn: 'Does every university and applicant category in Saudi Arabia use the exact same portal?',
        answerEn:
          'No — overseas international applicants commonly apply via studyinsaudi.sa/en, specialised graduate research and private universities run direct institutional portals, and domestic/resident school-leavers inside the Kingdom follow national/resident admission rules; check your exact category officially.',
      },
      {
        questionEn: 'Are engineering, computing, and business degrees taught in English in Saudi Arabia?',
        answerEn:
          'Many STEM, computing, business, and health-science programmes at Saudi public and private universities are taught in English and require IELTS or TOEFL scores, while humanities and select tracks run in Arabic; verify medium of instruction per programme.',
      },
      {
        questionEn: 'Where can I confirm current application deadlines and tuition fees for Saudi universities?',
        answerEn:
          'Intake windows, fee schedules (for fee-paying tracks), and scholarship rules are updated per academic cycle on studyinsaudi.sa/en and each university’s official admissions website; verify directly there before applying.',
      },
    ],
  },

  'aviation-and-airport-management-studies-in-the-gulf': {
    descriptionEn:
      'Aviation, Airline & Airport Management degrees across the GCC (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait): operations/safety/cargo curriculum vs flight licences, CAA/KHDA accreditation, and career scope.',
    sections: [
      {
        headingEn: 'Academic Aviation & Airport Operations Management vs Commercial Pilot Training',
        bodyEn:
          'Across the six Gulf Cooperation Council states — the United Arab Emirates, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait, home to major intercontinental hub airports and flag carriers — universities and specialist aviation colleges deliver English-medium diplomas, BBA/BSc bachelor’s degrees, and MBA/MSc programmes in Aviation Management, Air Transport Management, and Airport Operations.\n\nCrucially, these are academic business, safety, and operations-management degrees — not commercial flight-deck (CPL/ATPL) or licensed air-traffic-controller training.',
      },
      {
        headingEn: 'Core Business Modules Paired with Air-Transport Operations & Safety',
        bodyEn:
          'Aviation-management curricula combine foundational accounting, economics, analytics, and human-factors management with civil-aviation regulation, terminal/airside operations, and cargo logistics, often incorporating airport simulation labs or industry internships where offered by the institution:',
        bullets: [
          'Airport terminal, landside, and airside capacity planning and operations',
          'Ground-handling turnarounds, passenger experience, and baggage systems',
          'Airspace and traffic-flow concepts (managerial overview, distinct from ATC licensing)',
          'ICAO/national civil-aviation law, Safety Management Systems (SMS), and aviation security',
          'Airline network scheduling, fleet economics, yield/revenue management, and route planning',
          'Air-cargo freight forwarding, cold-chain handling, and multimodal supply-chain integration',
        ],
      },
      {
        headingEn: 'Verifying Higher-Education Accreditation (UAE CAA / KHDA & GCC Ministries) vs Civil Aviation Regulators',
        bodyEn:
          'Distinguish academic degree accreditation from technical aviation-safety oversight. In the UAE, degree-granting accreditation is issued federally by the Commission for Academic Accreditation (CAA) under the Ministry of Higher Education and Scientific Research (mohesr.gov.ae), while Dubai free-zone/private campuses are additionally regulated by the Knowledge and Human Development Authority (web.khda.gov.ae/en/), and Saudi programmes appear on studyinsaudi.sa/en (with counterparts in Qatar, Oman, Bahrain, and Kuwait).\n\nSeparately, civil aviation authorities — such as the UAE General Civil Aviation Authority (gcaa.gov.ae/en/) — regulate licensed technical training (pilots, aircraft maintenance engineers, dispatchers/ATC); always verify both academic accreditation and any claimed industry certification on official portals.',
      },
      {
        headingEn: 'Airline, Airport & Air-Cargo Operational Roles Without Job Guarantees',
        bodyEn:
          'Graduates target commercial, analytical, and ground-operations functions across airport operators, airlines, ground-handling agents, MRO planning offices, and air-cargo logistics — such as terminal duty coordination, network/crew scheduling support, safety and quality-compliance administration, revenue/route analytics, or cargo operations.\n\nNo university or aviation academy can guarantee employment with a Gulf carrier, hub airport, or sponsor visa; hiring depends on operational internships, analytical skills, nationality/work-permit rules, and airline recruitment cycles. Verify placement and accreditation facts directly on official institutional and `.gov` websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does a BSc or BBA in Aviation Management qualify me to fly as a commercial pilot?',
        answerEn:
          'No — Aviation and Airport Management is an academic business-and-operations degree, whereas becoming a commercial pilot requires separate civil-aviation-authority-approved flight school licensing (such as GCAA-regulated CPL/ATPL training).',
      },
      {
        questionEn: 'Are Aviation Management programmes in the Gulf taught in English?',
        answerEn:
          'Yes — aligned with international civil-aviation standards, most GCC aviation- and airport-management degrees are delivered in English and require IELTS Academic or TOEFL iBT scores; confirm exact entry thresholds on the official university page.',
      },
      {
        questionEn: 'Does studying Aviation Management in Dubai or the Gulf guarantee an airline or airport job?',
        answerEn:
          'No degree guarantees airline or airport employment, a salary level, or an employer-sponsored work visa; inspect verified internship partnerships and graduate-support disclosures on the institution’s official website.',
      },
      {
        questionEn: 'Which official bodies verify accreditation for a Gulf aviation-management degree?',
        answerEn:
          'Check higher-education accreditation first — such as UAE MOHESR/CAA (mohesr.gov.ae) and KHDA in Dubai (web.khda.gov.ae/en/), Saudi Arabia’s Ministry of Education (studyinsaudi.sa/en), or the equivalent GCC higher-education council — and check gcaa.gov.ae/en/ only where technical civil-aviation approvals are claimed.',
      },
    ],
  },
};
