import type { Guide } from '@/lib/guides';

/**
 * Wave 20B — 16 Dedicated Net-New University Admission Guides Across 6 Peer Destinations
 * Paired 1:1 with WAVE20B_CITY_HUBS_BATCH (16 new secular colleges unlocking 8 brand-new
 * regional city directories: Reading, Delft, Padua, Oshawa, Birmingham AL, Baton Rouge LA,
 * Okayama, Dharwad). All 16 titles passed `find-home` with zero existing guide match.
 *
 * Every fact, academic unit, deadline, fee, portal, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional pages on 2026-12-13.
 */
export const WAVE20B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Reading, England (University of the Built Environment) ──
  {
    slug: 'university-of-the-built-environment-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of the Built Environment Admission Guide (Reading)',
    descriptionEn:
      'Official guide to University of the Built Environment in Reading: online RICS and CIOB courses, Ecctis checks, equal UK/global fees, and bursaries.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Headquarters & legal status', value: 'Horizons, 60 Queen’s Road, Reading, RG1 4BS, UK (trading name of University College of Estate Management; Charity 313223)' },
      { label: 'Study format & reach', value: 'Founded in 1919; 4,000+ students from 100+ countries studying online without needing a UK visa' },
      { label: 'Degree portfolio', value: 'CertHE, BSc (Hons), MSc, MBA, LLM Construction Law (Sept 2027), BSc Access Module, single modules & apprenticeships' },
      { label: 'Fees & bursaries', value: 'Same programme fees for UK and international students; New Student Bursary Scheme (UG) and up to 50% PG Scholarship Scheme' },
    ],
    sections: [
      {
        headingEn: 'Reading headquarters, online delivery, and accredited built-environment degrees',
        bodyEn:
          '**University of the Built Environment** — the trading name of **University College of Estate Management** (founded in London in **1919**, Registered Charity **313223**, Registered Company **RC000125**) — is headquartered at **Horizons, 60 Queen’s Road, Reading, RG1 4BS, UK** and enrols more than **4,000 students from over 100 countries** via supported online learning.\n\n- **Undergraduate & access pathways:** **BSc (Hons)** degrees in **Architectural Design Technology** (aligned to **CIAT** standards), **Building Control**, **Building Surveying**, **Construction Management**, **Quantity Surveying**, and **Real Estate Management**, alongside 1.5-year **CertHE** awards in **Built Environment Studies** and **Building Services Engineering** and a 6-month **BSc Access Module**.\n- **Postgraduate & specialist awards:** **MSc** degrees in **Building Surveying**, **Construction Management**, **Quantity Surveying**, **Real Estate**, **Urban Planning**, and **Renewable Energy and AI** (new for 2026 with virtual labs), a 2-year specialist **MBA**, and **LLM Construction Law** (launching **September 2027**). Programmes carry accreditations from professional bodies including **RICS**, **CIOB**, **CABE**, **HKICM**, **ICES**, and **CMI** depending on the course, with most degrees running **two intakes per year** on a part-time schedule and offering degree-apprenticeship routes.',
        sourceUrls: [
          'https://www.ube.ac.uk/about-us/',
          'https://www.ube.ac.uk/courses/',
          'https://www.ube.ac.uk/international-students/',
          'https://www.ube.ac.uk/contact-us/',
        ],
      },
      {
        headingEn: 'Direct online application, Ecctis equivalency, equal global fees, and bursaries',
        bodyEn:
          'Because every degree is taught and assessed in English online, international candidates can study from anywhere in the world without requiring a UK Student visa:\n\n- **Entry criteria & Ecctis:** Undergraduate and postgraduate entry standards are identical for UK and international applicants. Candidates apply directly via **ube.ac.uk/apply-now/**, upload qualification certificates and transcripts, and demonstrate English proficiency; overseas credentials are evaluated through **Ecctis**.\n- **Pricing & financial support:** The university charges the **same programme fees** whether a student resides in the UK or abroad. Financial support open to international applicants includes the **New Student Bursary Scheme** (need-based undergraduate fee discount) and the **Postgraduate Scholarship Scheme** (funding **up to 50%** of postgraduate fees for a limited number of academically strong students with financial need). Admissions enquiries: **admissions@ube.ac.uk**, UK free **0800 019 9697 (Option 1)**, international **+44 (0)118 921 4696 (Option 1)**.\n\nThis guide provides general educational information, not financial or UK immigration advice — confirm active module fees, Ecctis rules, and professional-body accreditation details directly on ube.ac.uk.',
        sourceUrls: [
          'https://www.ube.ac.uk/international-students/',
          'https://www.ube.ac.uk/apply-now/',
          'https://www.ube.ac.uk/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students need a UK visa or pay higher fees at University of the Built Environment?',
        answerEn:
          'No. The university states that all built-environment programmes are delivered via supported online learning without requiring a UK visa and are offered at the same programme price for UK and international students.',
        sourceUrls: ['https://www.ube.ac.uk/international-students/'],
      },
      {
        questionEn: 'How are non-UK academic qualifications evaluated when applying?',
        answerEn:
          'Applicants complete the online application form and upload copies of qualification certificates and transcripts; University of the Built Environment uses Ecctis (the UK national equivalency agency) to verify international qualification equivalency.',
        sourceUrls: ['https://www.ube.ac.uk/international-students/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'a-levels'],
    relatedCollegeSlugs: ['university-of-the-built-environment', 'university-of-law-reading', 'university-of-reading'],
    relatedGuideSlugs: ['university-of-law-reading-admission-guide', 'university-of-reading-admission-guide'],
    sources: [
      { label: 'University of the Built Environment — About Us', url: 'https://www.ube.ac.uk/about-us/' },
      { label: 'University of the Built Environment — Our Courses', url: 'https://www.ube.ac.uk/courses/' },
      { label: 'University of the Built Environment — International Students', url: 'https://www.ube.ac.uk/international-students/' },
      { label: 'University of the Built Environment — Apply Now', url: 'https://www.ube.ac.uk/apply-now/' },
      { label: 'University of the Built Environment — Contact Us', url: 'https://www.ube.ac.uk/contact-us/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of the Built Environment Reading', 'UCEM online degrees RICS CIOB', 'UBE Ecctis international admission'],
  },

  // ── 2. UK & Ireland — Reading, England (The University of Law – Reading Campus) ──
  {
    slug: 'university-of-law-reading-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'The University of Law – Reading Campus Admission Guide',
    descriptionEn:
      'Official guide to The University of Law’s Reading campus at London Road: PGDL and MA Law conversions, SQE1/SQE2 courses, MLaw final year, and QWE.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus location', value: 'University of Reading London Road Campus, Reading, Berkshire RG1 5EX (short walk from Whiteknights & town centre)' },
      { label: 'Reading courses', value: 'PGDL, MA Law (Conversion), MA Law (SQE1), LLM Legal Practice (SQE1&2), PGDip Legal Practice (SQE2 & SQE Plus) & SQE1/2 Prep' },
      { label: 'University of Reading link', value: 'ULaw delivers the final year of the University of Reading MLaw (SQE1 & SQE2 prep); Associate Student access to RUSU & Sports Park' },
      { label: 'SQE outcomes & QWE', value: '76% Jan 2026 SQE1 first-time pass rate (vs 58% SRA national rate); 4 weeks guaranteed QWE on eligible LLM/MA SQE courses (T&Cs apply)' },
    ],
    sections: [
      {
        headingEn: 'London Road campus setting, Reading law courses, and University of Reading MLaw link',
        bodyEn:
          '**The University of Law’s Reading campus** operates on the **University of Reading’s London Road Campus (Reading, Berkshire RG1 5EX)**, a short walk from both the Whiteknights parkland campus and Reading town centre. Students hold **Associate Student** status granting access to the **Reading University Students’ Union (RUSU)** (80+ societies and 55+ sports clubs) and the **University of Reading Sports Park**, while over **90%** of ULaw law lecturers are qualified lawyers.\n\n- **Postgraduate conversion & SQE courses at Reading:** **Postgraduate Diploma in Law (PGDL)**, **MA Law (Conversion)**, **MA Law (SQE1)**, **LLM Legal Practice (SQE1&2)**, **Postgraduate Diploma in Legal Practice (SQE2 & SQE Plus)**, **SQE1 Preparation Course**, and **SQE2 Preparation Course**.\n- **University of Reading MLaw partnership:** For students enrolled in the **MLaw at the University of Reading**, The University of Law delivers the **final year** of the programme incorporating **SQE1 and SQE2 preparation**.',
        sourceUrls: [
          'https://www.law.ac.uk/locations/reading/',
          'https://www.law.ac.uk/study/postgraduate/',
        ],
      },
      {
        headingEn: 'SQE transition, Qualifying Work Experience (QWE), and application enquiries',
        bodyEn:
          'For most aspiring solicitors in England and Wales, the centralised **Solicitors Qualifying Examination (SQE)** has replaced the legacy Legal Practice Course (LPC), and ULaw no longer accepts new LPC applications:\n\n- **SQE results & Legal AI training:** ULaw reports a **76%** first-attempt pass rate on the **January 2026 SQE1** assessment (based on over 2,000 student responses, compared with the SRA’s **58%** national first-time pass rate). Selected **SQE Plus** routes (**LLM Legal Practice SQE1&2** and **PGDip Legal Practice SQE2 & SQE Plus**) embed Legal AI training with **Harvey AI** and **Luminance** through the ULaw Tech Hub.\n- **QWE, employability & enquiries:** Eligible students on **LLM Legal Practice (SQE1&2)** or **MA Law (SQE1)** receive **four weeks of guaranteed Qualifying Work Experience (QWE)** inside ULaw’s Legal Advice Clinics (subject to eligibility criteria and terms), supported by pro bono clinics and careers advisers (**91%** of employed postgraduates in highly skilled work at 15 months in 2023/24 HESA Graduate Outcomes data). UK enquiries: **0800 289 997**; international enquiries: **+44 (0) 1483 216 000**.\n\nThis guide provides general educational information, not legal or UK immigration advice — verify active Reading course intakes, SRA SQE registration fees, and UKVI Student visa rules directly on law.ac.uk, sqe.sra.org.uk, and gov.uk.',
        sourceUrls: [
          'https://www.law.ac.uk/locations/reading/',
          'https://www.law.ac.uk/study/postgraduate/',
          'https://www.law.ac.uk/study/postgraduate/sqe/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which law courses are delivered at The University of Law’s Reading campus?',
        answerEn:
          'ULaw’s Reading campus page lists PGDL (conversion), MA Law (Conversion), MA Law (SQE1), LLM Legal Practice (SQE1&2), Postgraduate Diploma in Legal Practice (SQE2 & SQE Plus), SQE1 Preparation, SQE2 Preparation, and the final year of the University of Reading MLaw.',
        sourceUrls: ['https://www.law.ac.uk/locations/reading/'],
      },
      {
        questionEn: 'Can University of Law students at Reading use University of Reading student facilities?',
        answerEn:
          'Yes. Because the campus is based at the University of Reading’s London Road site, ULaw Reading students hold Associate Student status giving access to Reading University Students’ Union (RUSU) societies and the University of Reading Sports Park.',
        sourceUrls: ['https://www.law.ac.uk/locations/reading/'],
      },
    ],
    relatedExamSlugs: ['sra-sqe'],
    relatedCollegeSlugs: ['university-of-law-reading', 'university-of-the-built-environment', 'university-of-reading'],
    relatedGuideSlugs: ['university-of-the-built-environment-admission-guide', 'university-of-reading-admission-guide'],
    sources: [
      { label: 'The University of Law — Our Reading Campus', url: 'https://www.law.ac.uk/locations/reading/' },
      { label: 'The University of Law — Postgraduate Law and Business Degrees', url: 'https://www.law.ac.uk/study/postgraduate/' },
      { label: 'The University of Law — The SQE Explained', url: 'https://www.law.ac.uk/study/postgraduate/sqe/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Law Reading campus', 'ULaw Reading PGDL SQE', 'London Road Reading law conversion'],
  },

  // ── 3. Europe — Delft, Netherlands (IHE Delft Institute for Water Education) ──
  {
    slug: 'ihe-delft-institute-for-water-education-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'IHE Delft Institute for Water Education Admission Guide',
    descriptionEn:
      'Official guide to IHE Delft in the Netherlands: NVAO-accredited 68 EC MSc and 120 EC Research MSc, SENSE PhD pathways, and exact English score cutoffs.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & contact', value: 'Westvest 7, 2611 AX Delft, Netherlands (facing Delft Station, ~45 min by train from Schiphol); +31 (0)152151715, info@un-ihe.org' },
      { label: 'Accredited MSc degrees', value: '1-year MSc (68 EC) & 2-year Research MSc (120 EC) in Water and Sustainable Development (NVAO-accredited, CROHO-registered), plus joint MScs' },
      { label: 'PhD tracks', value: 'Self-funded research proposal or externally funded PhD employment vacancies; linked with Dutch partner universities & SENSE Research School' },
      { label: 'English test cutoffs', value: 'Regular/Joint MSc: IELTS 6.0 (6.5 advised) / TOEFL iBT 80; Research MSc: IELTS 6.5 / TOEFL 90; PhD: IELTS 7.0 (6.5 min) / TOEFL 100 (code 8949)' },
    ],
    sections: [
      {
        headingEn: 'Delft campus, NVAO-accredited MSc degrees, and SENSE-linked doctoral training',
        bodyEn:
          '**IHE Delft Institute for Water Education** sits at **Westvest 7, 2611 AX Delft** (directly opposite Delft Station, around 45 minutes by train from Amsterdam Schiphol Airport) and connects a global network of over **25,000 water professionals**. All programmes and short courses are delivered in **English**:\n\n- **Master of Science pathways:** IHE Delft awards two Delft-based degrees registered in the Dutch **CROHO** register, accredited by **NVAO**, and co-signed by the Dutch Ministry of Education — the practice-oriented **1-year (68 EC) MSc in Water and Sustainable Development** and the **2-year (120 EC) Research MSc in Water and Sustainable Development** — alongside **joint and double-degree MSc** programmes run with international partners.\n- **PhD programme (two modalities):** Doctoral candidates (who must hold a high-qualification MSc degree and submit a research proposal) are linked with a Dutch partner university and the **SENSE Research School**. Candidates either apply through the regular procedure with self-arranged funding or apply for externally funded **PhD employment vacancies** tied to active research grants.',
        sourceUrls: [
          'https://www.un-ihe.org/education',
          'https://www.un-ihe.org/education/master-programmes',
          'https://www.un-ihe.org/education/phd-programme',
          'https://www.un-ihe.org/contact',
        ],
      },
      {
        headingEn: 'Exact English language thresholds, exemptions, and institutional TOEFL code 8949',
        bodyEn:
          'IHE Delft enforces strict English proficiency rules — a medium-of-instruction letter from a prior university **does not** replace a test certificate, and all test scores must be dated within **24 months** prior to application:\n\n- **Regular & Joint MSc minimums:** **IELTS Academic 6.0** overall and **6.0** writing (**6.5 strongly advised** before start; scores below 6.0 are not accepted even if marked B2); **TOEFL iBT 80** overall and **17** writing (code **8949**; ITP and revised paper-delivered rejected; Home Edition only in exceptional situations when local test centres are closed/unsafe); **TOEIC** Listening & Reading **865** + Speaking & Writing **335**; **PTE Academic 51.6** overall / **62.2** writing; **Cambridge B2 First (FCE) A–C / ≥160**, **C1 Advanced (CAE) A–C**, or **C2 Proficiency (CPE) A–C**.\n- **Research MSc & PhD minimums:** **Research MSc (120 EC)** requires **IELTS 6.5** (writing **6.5**), **TOEFL iBT 90** (writing **20**), **TOEIC 945 + 400**, **PTE Academic 58.5** (writing **74.1**), or **Cambridge B2/C1 Grades A–B / ≥176** (**C2 A–C**). **PhD** entry requires **IELTS 7.0** overall with **≥6.5** in every sub-skill or **TOEFL iBT 100** with **≥21** in all sections. Nationals of listed exempt countries (including India, UK, USA, Canada, Ireland, Australia, New Zealand, Nigeria, Kenya, Ghana, Philippines, Singapore, and South Africa) who completed an English-taught Bachelor’s (for MSc) or Master’s (for PhD) are exempt.\n\nThis guide provides general educational information, not Dutch immigration or scholarship advice — verify current application deadlines, tuition fees, and IND residence-permit requirements directly on un-ihe.org and ind.nl.',
        sourceUrls: [
          'https://www.un-ihe.org/education/english-language-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IHE Delft accept an English Medium of Instruction letter from my previous university?',
        answerEn:
          'No. IHE Delft explicitly states that an English Proficiency Statement from a previous university confirming English as the language of instruction does not replace the required English language test (unless the applicant is a national of an exempt country who completed an English-taught degree).',
        sourceUrls: ['https://www.un-ihe.org/education/english-language-requirements'],
      },
      {
        questionEn: 'What is the difference between IHE Delft’s two Delft-based MSc degrees?',
        answerEn:
          'The regular MSc in Water and Sustainable Development is a 1-year (68 EC) practice-oriented degree, whereas the Research MSc in Water and Sustainable Development is a 2-year (120 EC) research-oriented degree designed for academic or PhD progression; both are NVAO-accredited.',
        sourceUrls: ['https://www.un-ihe.org/education/master-programmes'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'toeic', 'pte-academic', 'cambridge-b2-first', 'cambridge-c1-advanced', 'cambridge-c2-proficiency'],
    relatedCollegeSlugs: ['ihe-delft-institute-for-water-education', 'inholland-university-of-applied-sciences-delft', 'tu-delft'],
    relatedGuideSlugs: ['inholland-delft-admission-guide', 'how-to-get-admission-in-tu-delft'],
    sources: [
      { label: 'IHE Delft — Education Overview', url: 'https://www.un-ihe.org/education' },
      { label: 'IHE Delft — Master Programmes', url: 'https://www.un-ihe.org/education/master-programmes' },
      { label: 'IHE Delft — PhD Programme', url: 'https://www.un-ihe.org/education/phd-programme' },
      { label: 'IHE Delft — English Language Requirements', url: 'https://www.un-ihe.org/education/english-language-requirements' },
      { label: 'IHE Delft — Contact & Delft Address', url: 'https://www.un-ihe.org/contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IHE Delft MSc admission', 'IHE Delft English requirements IELTS TOEFL 8949', 'Water and Sustainable Development Delft'],
  },

  // ── 4. Europe — Delft, Netherlands (Inholland University of Applied Sciences – Delft) ──
  {
    slug: 'inholland-delft-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Inholland University of Applied Sciences – Delft Admission Guide',
    descriptionEn:
      'Official guide to Inholland’s Delft campus: English-taught Aeronautical Engineering, Studielink deadlines, in-person English/NT2 rules, and fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Delft campus address', value: 'Rotterdamseweg 141, 2628 AL Delft, Netherlands (Tel: +31 (0)15 - 251 92 00; Composite Lab & V.S.V. Sipke Wynia)' },
      { label: 'Delft degree scope', value: '4-year full-time English-taught Bachelor in Aeronautical Engineering (+ Space Minor), plus Dutch-taught nutrition, food & tech degrees' },
      { label: 'Studielink deadlines', value: 'Recommended: before 1 May (non-EU) and 1 August (Dutch/EU); all enrolment steps due 31 August (Sept) or 31 January (Feb)' },
      { label: 'Tuition & grant', value: 'Statutory €2,694 (2026–2027, EU/EEA/Swiss/Surinamese); Institutional €10,665 (2027–2028, non-EU/EEA); Inholland Knowledge Grant up to €4,500' },
    ],
    sections: [
      {
        headingEn: 'Inholland Delft campus, Aeronautical Engineering (ENG), and Dutch-taught programmes',
        bodyEn:
          '**Inholland University of Applied Sciences** operates seven campuses across the Randstad; its **Delft campus** at **Rotterdamseweg 141, 2628 AL Delft** (**+31 (0)15 - 251 92 00**) focuses on applied aerospace and sustainable technology:\n\n- **English-taught Aeronautical Engineering:** A **4-year full-time Bachelor’s degree** taught in English in Delft combining project-based aircraft, drone, and space engineering with hands-on testing in the **Composite Lab** and a **Space Minor** (exchange courses in Aeronautical Engineering are also available in Delft).\n- **Dutch-taught Delft pathways & student life:** Alongside Aeronautical Engineering, the Delft site houses Dutch-taught applied programmes in **nutrition, food security, the living environment, and technical innovation**, supported by student associations **Delft United** and **V.S.V. Sipke Wynia**.',
        sourceUrls: [
          'https://www.inholland.nl/inhollandcom/about-inholland/',
          'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/',
          'https://www.inholland.nl/inhollandcom/degree-programmes/aeronautical-engineering-eng-full-time/',
        ],
      },
      {
        headingEn: 'Studielink timeline, in-person English/NT2 rules, tuition fees, and Knowledge Grant',
        bodyEn:
          'Degree candidates apply through **Studielink** (using DigiD if living in the Netherlands; exchange students apply via their home university instead):\n\n- **Application & enrolment sequence:** Inholland recommends starting before **1 May** for non-EU students and by **1 August** for Dutch/EU students, then activating **Selfservice** (document upload) and **Iris** (status tracking) and completing the **Intake** check. Final enrolment deadlines are **31 August** (September start) and **31 January** (February start).\n- **Language policy (in-person tests only):** Under the Dutch Code of Conduct for international students, Inholland rejects online/home-edition tests and IELTS retakes. Accepted certificates (under **2 years old** on 1 September) include **IELTS Academic 6.0**, **TOEFL iBT 80** (or **4.5** on the post-1 January 2026 scale), **TOEIC 865 L&R + 335 S&W**, **PTE Academic 61**, **LanguageCert Academic 65**, or **Cambridge B2/C1/C2 (scale 169–175)**; **IB** English-medium diplomas with English ≥4 qualify for exemption. Dutch-taught bachelor’s degrees require passing all four components of **Staatsexamen NT2** by **1 September**.\n- **Tuition & scholarships:** Statutory tuition for eligible EU/EEA, Swiss, and Surinamese students is **€2,694 (2026–2027)**; the non-EU/EEA institutional fee is **€10,665 (2027–2028)** (paid via SEPA Studielink authorisation or single non-SEPA bank transfer). The **Inholland Knowledge Grant** for eligible non-EU/EEA bachelor’s entrants awards **€2,500** in Year 1 and **€1,000** each in Years 2 and 3 (conditions apply; **admissions@inholland.nl**).\n\nThis guide provides general educational information, not Dutch immigration or financial advice — confirm active fee tables, DUO statutory eligibility, and IND visa procedures directly on inholland.nl, studielink.nl, and ind.nl.',
        sourceUrls: [
          'https://www.inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/',
          'https://www.inholland.nl/inhollandcom/admissions-and-aid/entry-requirements/english-language-requirements/',
          'https://www.inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Inholland University of Applied Sciences accept TOEFL iBT Home Edition or IELTS Online?',
        answerEn:
          'No. Inholland states that online versions of IELTS, TOEFL iBT Home Edition, TOEIC, Cambridge, PTE, and LanguageCert are not included in the Dutch Code of Conduct for international students and are not accepted.',
        sourceUrls: ['https://www.inholland.nl/inhollandcom/admissions-and-aid/entry-requirements/english-language-requirements/'],
      },
      {
        questionEn: 'Which English-taught degree is offered at Inholland’s Delft campus?',
        answerEn:
          'Inholland’s locations and programme pages state that the Delft campus (Rotterdamseweg 141) offers the 4-year full-time English-taught Bachelor’s degree and exchange courses in Aeronautical Engineering, alongside Dutch-taught nutrition, food security, and technical innovation programmes.',
        sourceUrls: [
          'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/',
          'https://www.inholland.nl/inhollandcom/degree-programmes/aeronautical-engineering-eng-full-time/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'toeic', 'pte-academic', 'cambridge-b2-first', 'cambridge-c1-advanced', 'cambridge-c2-proficiency', 'international-baccalaureate', 'staatsexamen-nt2'],
    relatedCollegeSlugs: ['inholland-university-of-applied-sciences-delft', 'ihe-delft-institute-for-water-education', 'tu-delft'],
    relatedGuideSlugs: ['ihe-delft-institute-for-water-education-admission-guide', 'how-to-get-admission-in-tu-delft'],
    sources: [
      { label: 'Inholland — About Inholland', url: 'https://www.inholland.nl/inhollandcom/about-inholland/' },
      { label: 'Inholland — Our Locations (Delft Campus)', url: 'https://www.inholland.nl/inhollandcom/about-inholland/our-locations/' },
      { label: 'Inholland — Aeronautical Engineering (ENG Full-Time)', url: 'https://www.inholland.nl/inhollandcom/degree-programmes/aeronautical-engineering-eng-full-time/' },
      { label: 'Inholland — How to Apply (Studielink & Deadlines)', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/how-to-apply/' },
      { label: 'Inholland — English & NT2 Language Requirements', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/entry-requirements/english-language-requirements/' },
      { label: 'Inholland — Tuition Fees & Knowledge Grant', url: 'https://www.inholland.nl/inhollandcom/admissions-and-aid/tuition-fee/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Inholland Delft Aeronautical Engineering', 'Inholland Studielink tuition 10665', 'Inholland English requirements IELTS TOEFL'],
  },

  // ── 5. Europe — Padua, Italy (Conservatorio di Musica “Cesare Pollini” di Padova) ──
  {
    slug: 'conservatorio-cesare-pollini-padova-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Conservatorio “Cesare Pollini” di Padova Admission Guide',
    descriptionEn:
      'Official guide to Conservatorio Pollini in Padua, Italy: AFAM Triennio and Biennio diplomas, Propedeutici entry, ESSE3 exams, and dual enrolment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Padua locations', value: 'Main site: Via Eremitani 18, 35121 Padova (PD); Sede Staccata “Bertacchi”: Via Bertacchi 15 (+39 049 875 0648)' },
      { label: 'Institutional status', value: 'Italian State Conservatory of Music (founded 1878) offering AFAM First-Level (Triennio) and Second-Level (Biennio) diplomas' },
      { label: 'Admission portal', value: 'Online admission registration via ESSE3 (didattica@conservatoriopollini.it; trienni@ / bienni@ / preaccademici@conservatoriopollini.it)' },
      { label: 'Age & dual-enrolment rules', value: 'No age limit for Triennio, Biennio, or Propedeutici; dual Conservatory/University enrolment allowed (Law 240/2010 & D.M. 28/09/2011)' },
    ],
    sections: [
      {
        headingEn: 'State Conservatory heritage, Padua sites, and AFAM academic structure',
        bodyEn:
          '**Conservatorio Statale di Musica “Cesare Pollini” di Padova** traces its origins to **1878** (inaugurated in June 1879 with pianist Cesare Pollini, who later served as Director) and operates in central Padua from its headquarters at **Via Eremitani 18 (35121 Padova)** alongside the **Sede Staccata “Bertacchi”** at **Via Bertacchi 15**.\n\n- **Academic cycles:** The conservatory awards **First-Level Academic Diplomas (Diploma Accademico di Primo Livello / Triennio, 3 years)** and **Second-Level Academic Diplomas (Diploma Accademico di Secondo Livello / Biennio, 2 years)** covering instrumental, vocal, composition, conducting, and electronic music traditions.\n- **Pre-academic & teacher routes:** Alongside degree cycles, the conservatory runs **Corsi di Base** (first three years of the five-year pre-academic track, subject to annual seat availability), **Corsi Propedeutici** (up to 3 years under **D.M. 382/2018** preparing students for Triennio entry), and **Percorso FIT24**.',
        sourceUrls: [
          'https://www.conservatoriopollini.it/site/it/conservatorio-presentazione/',
          'https://www.conservatoriopollini.it/site/it/conservatorio-storia/',
          'https://www.conservatoriopollini.it/site/it/didattica-corsi/',
          'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
          'https://www.conservatoriopollini.it/site/it/conservatorio-segreterie/',
        ],
      },
      {
        headingEn: 'ESSE3 admission exams, foreign diplomas, and Padua secretariat contacts',
        bodyEn:
          'Admission to academic and pre-academic tracks runs through online registration in **ESSE3** with live auditions assessed by a faculty committee:\n\n- **Triennio (First-Level) entry:** Requires an Italian upper-secondary school diploma or an **equivalent foreign qualification**, plus a practical performance/technical admission exam and competence verification tests in **Theory, Solfeggio, and Harmony** (candidates who do not pass the entry threshold may be directed to **Corsi Propedeutici**). There is **no age limit**.\n- **Biennio (Second-Level) & dual enrolment:** Open to holders of a First-Level Academic Diploma, pre-reform Conservatory diploma with secondary diploma, equivalent foreign credentials, or university degrees (subject to an admission exam verifying Triennio-equivalent competence). Dual Conservatory and University enrolment is permitted under **Law 240/2010** and **D.M. 28/09/2011**.\n- **Secretariats:** Applicants email **didattica@conservatoriopollini.it**, **trienni@conservatoriopollini.it**, **bienni@conservatoriopollini.it**, or **preaccademici@conservatoriopollini.it** before phoning (**+39 049 875 0648**, Teaching Secretariat telephone hours Monday–Friday **10:00–11:30**; public desk Tuesdays and Fridays by appointment).\n\nThis guide provides general educational information, not Italian immigration or legal advice — verify active 2026/27 ESSE3 exam calendars, repertoire lists, and non-EU pre-enrolment procedures directly on conservatoriopollini.it.',
        sourceUrls: [
          'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/',
          'https://www.conservatoriopollini.it/site/it/conservatorio-segreterie/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there an age limit to apply for Triennio or Biennio degrees at Conservatorio Pollini?',
        answerEn:
          'No. The conservatory’s admissions page states that there are no age limits for access to First-Level (Triennio), Second-Level (Biennio), or Propedeutici courses (age guidelines apply only to select Basic courses such as Organ, Composition, and Singing).',
        sourceUrls: ['https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/'],
      },
      {
        questionEn: 'Can students enrol simultaneously at Conservatorio Pollini and an Italian university?',
        answerEn:
          'Yes. Conservatorio Pollini confirms that dual Conservatory/University enrolment is permitted for both First-Level and Second-Level Academic Diplomas under Law 240/2010 and Ministerial Decree of 28 September 2011.',
        sourceUrls: ['https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/'],
      },
    ],
    relatedExamSlugs: ['cils', 'celi'],
    relatedCollegeSlugs: ['conservatorio-cesare-pollini-padova', 'campus-ciels-padova', 'university-of-padua'],
    relatedGuideSlugs: ['campus-ciels-padova-admission-guide', 'how-to-get-admission-in-university-of-padua'],
    sources: [
      { label: 'Conservatorio Pollini — Presentation', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-presentazione/' },
      { label: 'Conservatorio Pollini — History', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-storia/' },
      { label: 'Conservatorio Pollini — Courses', url: 'https://www.conservatoriopollini.it/site/it/didattica-corsi/' },
      { label: 'Conservatorio Pollini — Admissions & Enrolment (ESSE3)', url: 'https://www.conservatoriopollini.it/site/it/didattica-iscrizioni/' },
      { label: 'Conservatorio Pollini — Secretariats & Contacts', url: 'https://www.conservatoriopollini.it/site/it/conservatorio-segreterie/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Conservatorio Pollini Padova admission', 'Padua conservatory ESSE3 Triennio Biennio', 'AFAM music study Padua'],
  },

  // ── 6. Europe — Padua, Italy (Campus CIELS Padova) ───────────────────────────
  {
    slug: 'campus-ciels-padova-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Campus CIELS Padova Admission Guide (L-12 & LM-94)',
    descriptionEn:
      'Official guide to Campus CIELS in Padua, Italy: Language Mediation (L-12), Strategic Communication (LM-94), foreign languages, labs, and Erasmus+.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Padua campus & status', value: 'Via Sebastiano Venier 200, 35127 Padova (Crocifisso district, 11,000 m² park); established by Ministerial Decree of 31 March 2010' },
      { label: 'Degree classes', value: '3-year Bachelor’s in Language Mediation (L-12), 2-year Master’s in Strategic Communication (LM-94) & 1-year Professional Master’s' },
      { label: 'Languages & training', value: 'Compulsory English + French, German, Spanish, Arabic, Chinese, or Russian; simultaneous interpreting/dubbing labs & CAT tools' },
      { label: 'Mobility & partnerships', value: '65+ European/non-European Erasmus+ partner institutions, 400+ internship agreements & Regione Veneto / ESU-affiliated canteen' },
    ],
    sections: [
      {
        headingEn: 'Ministerial recognition, Padua Crocifisso campus, and L-12 / LM-94 curricula',
        bodyEn:
          '**Campus CIELS Padova** (part of Plena Education SPA) is a university-regulated Italian School for Language Mediators established by **Ministerial Decree of 31 March 2010**. Its Padua headquarters at **Via Sebastiano Venier 200, 35127 Padova** sits in the **Crocifisso** residential district within an **11,000 m² park**, housing simultaneous conference interpreting and dubbing laboratories, computer labs, a university library, and a **Regione Veneto / ESU**-affiliated canteen.\n\n- **Bachelor’s in Language Mediation (Class L-12, 3 years):** Combines compulsory **English** plus additional languages selected from **French, German, Spanish, Arabic, Chinese, and Russian** with economic, legal, and sociolinguistic curricula including **Security and Social Defense (Criminology)**, **Business Management for Internationalization of Business**, **International and Diplomatic Organizations**, **Marketing and Public Relations**, **Tourism Management and International Trade**, and **Dubbing, Multimedia Communication and Translation**.\n- **Master’s in Strategic Communication (Class LM-94, 2 years) & Professional Master’s (1 year):** Covers **conference interpreting**, **audiovisual translation/dubbing/subtitling**, **digital business and web marketing**, and **specialized sectoral translation**, integrating **Computer-Assisted Translation (CAT)**, AI/machine-learning tools, curricular internships, and a final dissertation.',
        sourceUrls: [
          'https://www.ciels.it/en/about-us/',
          'https://www.ciels.it/en/about-us/locations/',
          'https://www.ciels.it/en/academics/',
          'https://www.ciels.it/en/academics/bachelors-degree-programmes/',
        ],
      },
      {
        headingEn: 'Internships, Erasmus+ exchange network, student services, and orientation',
        bodyEn:
          'CIELS operates four locations (Padua, Brescia, Bologna, and Palermo), blending language acquisition with professional placement and student support:\n\n- **Internships & Erasmus+:** Both L-12 and LM-94 pathways incorporate a curricular internship backed by **over 400 agreements** with companies, institutions, and public administrations, alongside **more than 65** European and non-European academic partner agreements through **Erasmus+** (including Erasmus+ Placement mobility).\n- **Student support & orientation:** For its Padua, Brescia, and Bologna campuses, CIELS publishes statutory **Inclusion and Learning Support** tutoring and exam adjustments (**inclusione.studenti@ciels.it**), **Alias Career** identity-privacy regulations, and free in-person and online psychological counseling. Prospective applicants contact the Padua orientation office at **orientamento@ciels.it** (**+39 049 774152**, general enquiries **info@ciels.it**) to verify entry requirements, tuition schedules, and foreign-credential admission rules.\n\nThis guide provides general educational information, not Italian immigration or legal advice — confirm current tuition contributions, entry assessments, and study-visa rules directly on ciels.it.',
        sourceUrls: [
          'https://www.ciels.it/en/about-us/',
          'https://www.ciels.it/en/about-us/locations/',
          'https://www.ciels.it/en/student-services/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university degree classes does Campus CIELS Padova award?',
        answerEn:
          'Established by Ministerial Decree of 31 March 2010, Campus CIELS awards the 3-year Bachelor’s degree in Language Mediation (Class L-12) and the 2-year Master’s degree in Strategic Communication (Class LM-94), alongside 1-year Professional Master’s and higher-education courses.',
        sourceUrls: ['https://www.ciels.it/en/about-us/'],
      },
      {
        questionEn: 'Which foreign languages can students study in the L-12 Language Mediation programme?',
        answerEn:
          'English is compulsory at CIELS, and depending on the programme and academic year students choose additional languages from French, German, Spanish, Arabic, Chinese, and Russian.',
        sourceUrls: [
          'https://www.ciels.it/en/about-us/',
          'https://www.ciels.it/en/academics/bachelors-degree-programmes/',
        ],
      },
    ],
    relatedExamSlugs: ['cils', 'celi', 'delf-dalf', 'dele'],
    relatedCollegeSlugs: ['campus-ciels-padova', 'conservatorio-cesare-pollini-padova', 'university-of-padua'],
    relatedGuideSlugs: ['conservatorio-cesare-pollini-padova-admission-guide', 'how-to-get-admission-in-university-of-padua'],
    sources: [
      { label: 'Campus CIELS — About Us', url: 'https://www.ciels.it/en/about-us/' },
      { label: 'Campus CIELS — Locations (Padua Campus)', url: 'https://www.ciels.it/en/about-us/locations/' },
      { label: 'Campus CIELS — Academics', url: 'https://www.ciels.it/en/academics/' },
      { label: 'Campus CIELS — Bachelor’s Degree in Language Mediation (L-12)', url: 'https://www.ciels.it/en/academics/bachelors-degree-programmes/' },
      { label: 'Campus CIELS — Student Services', url: 'https://www.ciels.it/en/student-services/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Campus CIELS Padova admission', 'CIELS Language Mediation L-12 Padua', 'CIELS Strategic Communication LM-94'],
  },

  // ── 7. Canada — Oshawa, Ontario (Durham College) ─────────────────────────────
  {
    slug: 'durham-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Durham College Admission Guide (Oshawa, Ontario)',
    descriptionEn:
      'Official guide to Durham College in Oshawa, Ontario: 140+ diplomas and bachelor’s degrees, Ontario Colleges deadlines, ICAS/WES checks, and PGWP.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & status', value: 'Public Ontario college (CAAT Act 2002); Oshawa Campus: 2000 Simcoe St N (L1G 0C5); Whitby Campus: 1610 Champlain Ave (905-721-2000)' },
      { label: 'Academic breadth', value: '140+ programs across 9 faculties: certificates, diplomas, advanced diplomas, graduate certificates & honours bachelor’s degrees' },
      { label: 'Application & deadlines', value: 'Ontario Colleges (ontariocolleges.ca); oversubscribed transcript receipt deadlines: 1 February (fall/spring) & 1 October (winter)' },
      { label: 'International support', value: '1,700+ international students from 66 countries; ICAS/WES assessment required outside Canada/USA; BorderPass study-permit support' },
    ],
    sections: [
      {
        headingEn: 'Oshawa and Whitby campuses, nine faculties, and Ontario credentials',
        bodyEn:
          '**Durham College** is one of **24 publicly funded colleges in Ontario** governed under the **Ontario Colleges of Applied Arts and Technology Act, 2002**. Its main campus sits at **2000 Simcoe Street North, Oshawa, ON L1G 0C5** (with a second campus at **1610 Champlain Avenue, Whitby**, opened in 1993), serving more than **1,700 international students from 66 countries** alongside domestic learners.\n\n- **Credential spectrum (140+ programs across nine faculties):** Offerings span **Ontario College Certificates**, **Diplomas**, **Advanced Diplomas**, **Graduate Certificates**, and **Bachelor’s / Honours Bachelor’s Degrees** — including **Honours Bachelor of Artificial Intelligence**, **Bachelor of Cybersecurity**, **Bachelor of Business Administration (Human Resources Management)**, **Honours Bachelor of Behavioural Science**, and **Bachelor of Construction Management** (Whitby), plus co-op options and transfer pathways to **Ontario Tech University**.\n- **PGWP-flagged programmes & housing:** Durham College’s live program directory explicitly flags **PGWP-eligible** Oshawa and Whitby credentials (such as Applied Data Analytics, AI Analysis, Biotechnology, Civil Engineering Technology, and Bachelor’s degrees) and offers guaranteed first-year residence spots.',
        sourceUrls: [
          'https://durhamcollege.ca/about',
          'https://durhamcollege.ca/programs-and-courses',
          'https://durhamcollege.ca/admissions/how-to-apply',
          'https://durhamcollege.ca/info-for/international',
          'https://durhamcollege.ca/contact/locations',
        ],
      },
      {
        headingEn: 'Ontario Colleges steps, OSSD/mature eligibility, and ICAS/WES foreign credential rules',
        bodyEn:
          'Applications to full-time Durham College programs follow a seven-step process through **Ontario Colleges (ontariocolleges.ca)**:\n\n- **Domestic eligibility & deadlines:** Minimum entry requires an **Ontario Secondary School Diploma (OSSD)**, equivalent Canadian Grade 12 diploma (Quebec **Secondary V**), **CAEC**, or individual assessment under **Mature Student Status** (age **19+** by the start of classes without a high school diploma). To be considered for oversubscribed programs, all transcripts must be received by Ontario Colleges by **1 February** (fall or spring start) or **1 October** (winter start). Applicants may confirm only one offer at a time.\n- **International transcripts & BorderPass:** Applicants educated outside Canada or the United States must submit a course-by-course report from **ICAS** or a comprehensive report from **WES** to Ontario Colleges by the Equal Consideration deadline (allowing **up to 5 weeks** for evaluation), provide certified English translations for non-English documents, and meet Durham College’s **English Language Proficiency Policy**. Durham College partners with **BorderPass** for study-permit support (**international@durhamcollege.ca**, **+1 905-721-2000 ext. 7697**).\n\nThis guide provides general educational information, not Canadian immigration or IRCC legal advice — verify active program availability, PGWP eligibility, and study-permit rules directly on durhamcollege.ca, ontariocolleges.ca, and canada.ca.',
        sourceUrls: [
          'https://durhamcollege.ca/admissions/how-to-apply',
          'https://durhamcollege.ca/admissions/admission-requirements',
          'https://durhamcollege.ca/info-for/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Durham College’s Equal Consideration transcript deadlines on Ontario Colleges?',
        answerEn:
          'Durham College states that all transcripts must be received by Ontario Colleges by 1 February for a fall or spring start and by 1 October for a winter start to be considered for oversubscribed programs.',
        sourceUrls: ['https://durhamcollege.ca/admissions/how-to-apply'],
      },
      {
        questionEn: 'Do international applicants to Durham College need an ICAS or WES credential report?',
        answerEn:
          'Yes. Durham College requires applicants educated outside Canada or the United States to submit a course-by-course report from ICAS or a comprehensive report from WES to Ontario Colleges before the Equal Consideration deadline (allowing up to 5 weeks).',
        sourceUrls: ['https://durhamcollege.ca/admissions/admission-requirements'],
      },
    ],
    relatedExamSlugs: ['ossd', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['durham-college', 'trent-university-durham-gta', 'ontario-tech-university'],
    relatedGuideSlugs: ['trent-university-durham-gta-admission-guide', 'ontario-tech-university-admission-guide'],
    sources: [
      { label: 'Durham College — About', url: 'https://durhamcollege.ca/about' },
      { label: 'Durham College — Programs and Courses', url: 'https://durhamcollege.ca/programs-and-courses' },
      { label: 'Durham College — How to Apply', url: 'https://durhamcollege.ca/admissions/how-to-apply' },
      { label: 'Durham College — Admission Requirements', url: 'https://durhamcollege.ca/admissions/admission-requirements' },
      { label: 'Durham College — International Students', url: 'https://durhamcollege.ca/info-for/international' },
      { label: 'Durham College — Locations', url: 'https://durhamcollege.ca/contact/locations' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Durham College Oshawa admission', 'Durham College ontariocolleges ICAS WES', 'Durham College PGWP programs'],
  },

  // ── 8. Canada — Oshawa, Ontario (Trent University Durham GTA) ────────────────
  {
    slug: 'trent-university-durham-gta-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Trent University Durham GTA Admission Guide (Oshawa)',
    descriptionEn:
      'Official guide to Trent University Durham GTA in Oshawa, Ontario: campus-specific undergraduate and M.Mgt. degrees, co-op options, OUAC, and portals.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Oshawa campus address', value: '55 Thornton Road South, Oshawa, ON L1J 5Y1 (minutes north of Hwy 401; 40 min to downtown Toronto Union Station)' },
      { label: 'Campus scale', value: '2,556 undergraduate students, 245 graduate students, 150 residence beds; 50th anniversary in 2024/25' },
      { label: 'Durham GTA degrees', value: 'B.A./B.Sc. in AI, Computer Science, Communications, Criminology, Journalism, Policing, Psychology, Social Work, B.B.A. & M.Mgt.' },
      { label: 'How to apply', value: 'OUAC for Ontario applicants; OUAC or Trent Applicant portal for international applicants (discovertrentdurham@trentu.ca)' },
    ],
    sections: [
      {
        headingEn: 'Oshawa campus profile and degree programmes delivered at Durham GTA',
        bodyEn:
          '**Trent University Durham GTA** is Trent University’s Greater Toronto Area campus at **55 Thornton Road South, Oshawa, ON L1J 5Y1** (**905-435-5100**), minutes north of Highway 401 with access to Oshawa and Whitby GO Stations (**40 minutes** to Union Station in downtown Toronto). The campus enrols **2,556 undergraduate students** and **245 graduate students** with **150 residence beds**, a 100-seat lecture theatre, learning commons, and access to the adjacent Oshawa Civic Centre athletics complex.\n\n- **Durham GTA undergraduate & co-op programmes:** Verified Durham GTA offerings include **Artificial Intelligence (B.A./B.Sc., paid co-op)**, **Computer Science (Data Analytics, Software Engineering & Theoretical CS, paid co-op)**, **Business Administration (B.B.A.)** and **Supply Chain Management**, **Communications**, **Journalism & Creative Writing**, **Child and Youth Studies**, **Criminology**, **Policing & Community Well-Being**, **Psychology**, **Social Work (B.S.W.)**, **Sociology**, **Anthropology**, **Media Studies**, **Philosophy**, **Teacher Education Stream**, and dual-degree **B.A./B.B.A. + LL.B.** options.\n- **Graduate management pathway:** Durham GTA delivers the **Master of Management (M.Mgt.)** (including Strategic Change Management and Health Care Management) and the **B.B.A. & M.Mgt. Fast Track Program**.',
        sourceUrls: [
          'https://www.trentu.ca/durham/about-trent/durham-gta',
          'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA',
          'https://www.trentu.ca/durham/about-trent/how-find-us',
        ],
      },
      {
        headingEn: 'OUAC vs Trent Applicant portal and Oshawa campus contacts',
        bodyEn:
          'Application channels match applicant residency:\n\n- **Ontario & domestic applicants:** Prospective students applying to Trent’s Durham GTA or Peterborough campuses submit their application through the **Ontario Universities’ Application Centre (OUAC)** and may book one-on-one virtual meetings with enrolment advisors.\n- **International applicants:** International candidates may apply through either **OUAC** or the **Trent Applicant portal**. Dedicated campus contacts include **Recruitment & Admissions** (**discovertrentdurham@trentu.ca**, **905-435-5104**, toll-free **1-888-655-5559**), **Trent International** (**international@trentu.ca**, **+1 705-748-1314**), **Durham Academic Advising** (**durhamacademicadvising@trentu.ca**), and **Student Housing** (**residence@trentu.ca**).\n\nThis guide provides general educational information, not Canadian immigration advice — verify current admission averages, English proficiency requirements, tuition fees, and IRCC study-permit rules directly on trentu.ca and canada.ca.',
        sourceUrls: [
          'https://www.trentu.ca/futurestudents/apply',
          'https://www.trentu.ca/durham/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international students apply to Trent University Durham GTA?',
        answerEn:
          'Trent’s official application page states that international applicants can apply to Trent University (including the Durham GTA campus in Oshawa) either through OUAC or via the Trent Applicant portal.',
        sourceUrls: ['https://www.trentu.ca/futurestudents/apply'],
      },
      {
        questionEn: 'Does Trent University Durham GTA offer paid co-op and graduate programmes?',
        answerEn:
          'Yes. Trent’s Durham GTA campus filter confirms paid co-op undergraduate degrees (such as Artificial Intelligence, Computer Science, Business Administration, Communications, and Criminology) alongside the Master of Management (M.Mgt.) and Fast-Track B.B.A./M.Mgt. pathway.',
        sourceUrls: ['https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA'],
      },
    ],
    relatedExamSlugs: ['ossd', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['trent-university-durham-gta', 'durham-college', 'ontario-tech-university'],
    relatedGuideSlugs: ['durham-college-admission-guide', 'ontario-tech-university-admission-guide'],
    sources: [
      { label: 'Trent University Durham GTA — About Campus', url: 'https://www.trentu.ca/durham/about-trent/durham-gta' },
      { label: 'Trent University — Academic Programs (Durham GTA)', url: 'https://www.trentu.ca/futurestudents/programs?location=Durham%20GTA' },
      { label: 'Trent University — Apply to Trent', url: 'https://www.trentu.ca/futurestudents/apply' },
      { label: 'Trent University Durham GTA — How to Find Us', url: 'https://www.trentu.ca/durham/about-trent/how-find-us' },
      { label: 'Trent University Durham GTA — Contact Directory', url: 'https://www.trentu.ca/durham/contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Trent University Durham GTA Oshawa', 'Trent Durham OUAC application', 'Trent Oshawa BBA AI Computer Science'],
  },

  // ── 9. USA — Birmingham, Alabama (Jefferson State Community College) ─────────
  {
    slug: 'jefferson-state-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Jefferson State Community College Admission Guide (Birmingham)',
    descriptionEn:
      'Official guide to Jefferson State Community College in Birmingham, Alabama: 116 transfer tracks, 40 career programs, online entry, and transcript rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & system', value: 'Enrollment Services: 2601 Carson Road, Birmingham, AL 35215 (1-888-453-3378); campuses in Jefferson, Shelby, St. Clair & Chilton counties' },
      { label: 'Enrollment & tracks', value: '~15,000 students annually across 116 university transfer programs, 40 career/technical programs, 30 short certificates & 70+ dual-enrollment options' },
      { label: 'Career divisions', value: 'Healthcare & Medical (11 tracks incl. Nursing & Sonography), Manufacturing/Mechatronics, CIS, Business/Finance & Culinary Institute' },
      { label: 'Transcript rules', value: 'Official high school transcript (with graduation date) or GED (ged.com) via mail, sealed envelope, Parchment, or Scoir (no fax/email PDFs)' },
    ],
    sections: [
      {
        headingEn: 'Greater Birmingham campuses, 116 transfer tracks, and career-technical divisions',
        bodyEn:
          '**Jefferson State Community College** has served the greater Birmingham area for **60 years** within the **Alabama Community College System**, enrolling approximately **15,000 students annually** across four campuses in **Jefferson, Shelby, St. Clair, and Chilton counties** plus online courses.\n\n- **Transfer & dual-enrollment pathways:** The college offers **116 university transfer programs**, **30 short-certificate programs**, and **more than 70 dual-enrollment options** for high school students preparing to transition to four-year universities.\n- **40 career & technical programs:** Major areas include **Healthcare & Medical** (Nursing Education, Diagnostic Medical Sonography, Emergency Medical Services, Radiologic Technology, Respiratory Therapy, Medical Laboratory Services, Physical Therapist Assistant, Histology, Surgical Technology, Veterinary Technology, and Funeral Service Education), **Manufacturing & Technology** (Mechatronics, Biomedical Equipment Technology, Welding, Construction & Building Science, Computer Information Systems Technology, and Magic City FAME), **Business & Finance** (Accounting, Banking & Finance, Business Management, Office Administration), and **Child Development, Criminal Justice & Law Enforcement, and the Culinary & Hospitality Institute**.',
        sourceUrls: [
          'https://www.jeffersonstate.edu/about-jscc/',
          'https://www.jeffersonstate.edu/academics/programs/',
        ],
      },
      {
        headingEn: 'Online admissions steps, official transcript delivery, and Birmingham Enrollment Services',
        bodyEn:
          'Incoming freshman, transfer, transient, and returning students complete a three-stage onboarding workflow:\n\n- **Step-by-step admissions:** Applicants submit the online application at **jeffersonstate.edu/admissions/**, deliver required academic records, and meet with an academic advisor for course planning.\n- **Strict official-transcript rules:** All transcripts must be official — **faxes and email attachments are not accepted**. High school transcripts must display a graduation date and arrive by mail, via a secure electronic service (**Parchment** or **Scoir**), or hand-delivered in an unopened school-sealed envelope; **GED** transcripts are requested through **ged.com**; college transcripts arrive directly from the institution or via **Parchment / Clearinghouse**; and transient students submit a registrar- or advisor-signed transient letter listing the term and approved JSCC courses.\n- **Mailing address & hours:** **Enrollment Services – Admissions and Records, 2601 Carson Road, Birmingham, AL 35215** (**1-888-453-3378 / 1-888-4JEFFST**, Monday–Friday **8:00 AM–4:30 PM**).\n\nThis guide provides general educational information, not financial or US immigration advice — verify active tuition rates, healthcare program deadlines, and residency criteria directly on jeffersonstate.edu.',
        sourceUrls: [
          'https://www.jeffersonstate.edu/admissions/',
          'https://www.jeffersonstate.edu/admissions/admission-requirements/',
          'https://www.jeffersonstate.edu/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I email or fax my high school or college transcript to Jefferson State Community College?',
        answerEn:
          'No. Jefferson State explicitly states that transcripts must be official and cannot be sent by fax or email attachment; they must come directly from the school via mail, sealed in-person envelope (high school), Parchment, Scoir, Clearinghouse, or ged.com (for GED).',
        sourceUrls: ['https://www.jeffersonstate.edu/admissions/admission-requirements/'],
      },
      {
        questionEn: 'How many transfer and career programs does Jefferson State offer?',
        answerEn:
          'Jefferson State’s About page lists 116 university transfer programs, 40 career and technical programs, 30 short-certificate programs, and more than 70 dual-enrollment program options.',
        sourceUrls: ['https://www.jeffersonstate.edu/about-jscc/'],
      },
    ],
    relatedExamSlugs: ['ged'],
    relatedCollegeSlugs: ['jefferson-state-community-college', 'lawson-state-community-college', 'university-of-alabama-at-birmingham'],
    relatedGuideSlugs: ['lawson-state-community-college-admission-guide', 'university-of-alabama-at-birmingham-admission-guide'],
    sources: [
      { label: 'Jefferson State Community College — About JSCC', url: 'https://www.jeffersonstate.edu/about-jscc/' },
      { label: 'Jefferson State Community College — Career Programs', url: 'https://www.jeffersonstate.edu/academics/programs/' },
      { label: 'Jefferson State Community College — Admissions', url: 'https://www.jeffersonstate.edu/admissions/' },
      { label: 'Jefferson State Community College — Admission Requirements', url: 'https://www.jeffersonstate.edu/admissions/admission-requirements/' },
      { label: 'Jefferson State Community College — Contact Us', url: 'https://www.jeffersonstate.edu/contact-us/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Jefferson State Community College Birmingham', 'JSCC Alabama admission requirements', 'Jefferson State Nursing transfer programs'],
  },

  // ── 10. USA — Birmingham, Alabama (Lawson State Community College) ───────────
  {
    slug: 'lawson-state-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Lawson State Community College Admission Guide (Birmingham)',
    descriptionEn:
      'Official guide to Lawson State Community College in Birmingham, Alabama: free online application, 2026–27 tuition, F-1 Birmingham rules, and IELTS/TOEFL.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & accreditation', value: 'SACSCOC-accredited; Birmingham Campus: 3060 Wilson Rd SW, Birmingham, AL 35221 & Bessemer Campus (9 miles apart); 3,000+ students' },
      { label: 'Divisions & transfer', value: '100+ concentrations across Career/Technical, College Transfer (up to 64 credits), Business & IT, and Health Professions' },
      { label: '2026–2027 tuition', value: '$133/semester hr in-state, $266/credit hr out-of-state (+ $61/hr in mandatory per-credit fees + $10/term student insurance)' },
      { label: 'International F-1/M-1 rules', value: 'Birmingham Campus only (Bessemer not authorized for international students); IELTS 5.5 or TOEFL iBT 61 (173 CBT / 500 PBT), NACES/TEC evaluation & full-time 12+ hrs' },
    ],
    sections: [
      {
        headingEn: 'Birmingham and Bessemer campuses, academic divisions, and 2026–2027 tuition',
        bodyEn:
          'Accredited by **SACSCOC** with over 70 years of history, **Lawson State Community College** operates two campuses nine miles apart — its **Birmingham Campus** at **3060 Wilson Road SW, Birmingham, AL 35221** and its **Bessemer Campus** at **1100 Ninth Avenue SW, Bessemer, AL 35022** — serving over **3,000 students**, awarding approximately **600 degrees annually**, and transferring **30%** of students to four-year institutions.\n\n- **Four instructional pathways (100+ concentrations):** **Career & Technical Education**, **College Transfer Programs** (allowing up to **64 transferable credits** toward a four-year degree), **Business & Information Technologies** (Accounting, Economics, Cybersecurity, Computer Science), and **Health Professions** (Nursing, Radiologic Technology, EMS, Dental, and Sonography).\n- **2026–2027 published tuition & fees:** In-state tuition is **$133 per semester hour** and out-of-state tuition is **$266 per credit hour**, plus mandatory per-semester-hour fees totaling **$61/hour** (Facilities Renewal $15, Technology $15, Special Building $10, ACCS Enhancement $20, Bond Surety $1), **$10/term** student insurance, **$50/course** online testing fee where applicable, and optional room/board/meals (**$2,380** Fall/Spring; **$1,190** Summer). Payment is due before the first day of class ($25 late fee).',
        sourceUrls: [
          'https://www.lawsonstate.edu/about_us/default.aspx',
          'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx',
          'https://www.lawsonstate.edu/about_us/maps_hours_and_locations.aspx',
          'https://www.lawsonstate.edu/paying_for_college/tuition_and_fees/default.aspx',
        ],
      },
      {
        headingEn: 'Free domestic application and Birmingham-only international F-1/M-1 requirements',
        bodyEn:
          'Domestic and international procedures differ sharply in campus eligibility and credential verification:\n\n- **General admissions (free application):** Domestic applicants complete the free online application (paper copies available on request), review checklist items in the **Lawson State Application Portal**, and send official high school or **GED** transcripts (plus prior college transcripts, or degree-granting transcript only if holding a conferred bachelor’s degree) to **admissions@lawsonstate.edu** (Birmingham Admissions phone: **205-929-6309**; text **205-707-6422**). Conditional admits must supply missing records by the end of their first semester.\n- **International F-1/M-1 applicants:** Candidates must earn **unconditional acceptance** before receiving Form I-20 and **must attend the Birmingham Campus** (the Bessemer Campus is not authorized to enrol international students). Requirements include a course-by-course evaluation from **TEC**, **ECE**, **WES**, or any **NACES** member, notarized financial support documentation with bank statements (no institutional financial aid or scholarships are offered to international students), immunization proof and health/life insurance with repatriation, and **IELTS 5.5** or **TOEFL iBT 61** (173 CBT / 500 PBT sent by ETS, unless exempt from listed English-speaking countries). F-1 students must enrol full-time (**12+ semester hours**) and pay out-of-state tuition.\n\nThis guide provides general educational information, not US immigration or financial advice — confirm active tuition schedules, SEVP/F-1 regulations, and deadlines directly on lawsonstate.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.lawsonstate.edu/how_to_apply/default.aspx',
          'https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Lawson State campus are international F-1 students allowed to attend?',
        answerEn:
          'Lawson State specifies that its Bessemer Campus is not authorized to admit or enrol international students, so all international F-1/M-1 applicants must attend the Birmingham Campus (3060 Wilson Road SW) full-time (12+ semester hours).',
        sourceUrls: ['https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx'],
      },
      {
        questionEn: 'What English test scores does Lawson State require for international admission?',
        answerEn:
          'Lawson State requires a minimum IELTS score of 5.5 or a TOEFL score of 61 internet-based (173 computer-based or 500 paper-based) sent directly by ETS, unless the applicant qualifies for a country-based waiver.',
        sourceUrls: ['https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx'],
      },
    ],
    relatedExamSlugs: ['ged', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['lawson-state-community-college', 'jefferson-state-community-college', 'university-of-alabama-at-birmingham'],
    relatedGuideSlugs: ['jefferson-state-community-college-admission-guide', 'university-of-alabama-at-birmingham-admission-guide'],
    sources: [
      { label: 'Lawson State Community College — About Us', url: 'https://www.lawsonstate.edu/about_us/default.aspx' },
      { label: 'Lawson State Community College — Programs and Divisions', url: 'https://www.lawsonstate.edu/learn_at_lawson/programs_and_divisions/default.aspx' },
      { label: 'Lawson State Community College — How to Apply', url: 'https://www.lawsonstate.edu/how_to_apply/default.aspx' },
      { label: 'Lawson State Community College — International Students', url: 'https://www.lawsonstate.edu/how_to_apply/international_students/default.aspx' },
      { label: 'Lawson State Community College — Maps, Directions & Locations', url: 'https://www.lawsonstate.edu/about_us/maps_hours_and_locations.aspx' },
      { label: 'Lawson State Community College — Tuition & Fees (2026–2027)', url: 'https://www.lawsonstate.edu/paying_for_college/tuition_and_fees/default.aspx' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Lawson State Community College Birmingham', 'Lawson State 2026-2027 tuition 133 266', 'Lawson State F-1 international IELTS 5.5'],
  },

  // ── 11. USA — Baton Rouge, Louisiana (Southern University and A&M College) ──
  {
    slug: 'southern-university-and-am-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southern University and A&M College Admission Guide (SUBR)',
    descriptionEn:
      'Official guide to Southern University and A&M College in Baton Rouge: Louisiana core GPA rules, international WES/TOEFL criteria, and graduate deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & mission', value: '801 Harding Blvd, Baton Rouge, LA 70807 ((225) 771-4500); historically Black 1890 land-grant university in the Southern University System' },
      { label: 'UG requirements', value: 'Louisiana Board of Regents high school core (4 Eng, 4 Math, 4 Sci, 4 Soc Sci, 2 Lang/Speech, 1 Arts) + 2.0 GPA (2.5 GPA international)' },
      { label: 'Graduate school deadlines', value: '$25 application fee ($10 late fee); deadlines: Fall 15 April, Spring 1 November, Summer 30 March (gradschool@subr.edu)' },
      { label: 'International testing & WES', value: 'TOEFL 500 PBT (173 CBT) or IELTS 5; foreign transcript evaluation via WES, ECE, IERF, Josef Silny, or NACES + notarized Affidavit of Support' },
    ],
    sections: [
      {
        headingEn: '1890 land-grant Baton Rouge campus, academic catalogs, and college pathways',
        bodyEn:
          '**Southern University and A&M College (SUBR)**, located at **801 Harding Blvd, Baton Rouge, LA 70807** (**225-771-4500**), is an accredited **1890 historically Black land-grant institution** offering four-year bachelor’s, master’s, professional, and doctoral degrees across on-campus and online modalities (governed by the **2026–2028 Undergraduate** and **Graduate School Catalogs**).\n\n- **Academic colleges & graduate degrees:** Documented campus units include the **Nelson Mandela College of Government & Social Sciences** (offering undergraduate, master’s, online, and **Ph.D. / Executive Doctoral in Public Policy** tracks across Criminal Justice, Political Science, Psychology, Public Administration, Social Work, and Sociology), the **College of Sciences** (requiring University College completion with at least a **2.0 GPA**, 6 hours English ENGL 110–111, 6 hours History, 6 hours Mathematics MATH 130+, and 7 hours Science for regular entry), and the **Office of Graduate and Professional Studies** (**T. H. Harris Hall, Suite 1055**, **gradschool@subr.edu**, **225-771-5390**).',
        sourceUrls: [
          'https://www.subr.edu/page/southern-university-mission-statement',
          'https://www.subr.edu/page/admissions',
          'https://www.subr.edu/page/subr-academic-catalogs',
          'https://www.subr.edu/page/1567',
        ],
      },
      {
        headingEn: 'Undergraduate, international, and graduate admission requirements and deadlines',
        bodyEn:
          'Application criteria and cutoffs are published separately for undergraduate, international, and graduate entrants:\n\n- **Undergraduate freshmen & deadlines:** Beginning freshmen present the **Louisiana Board of Regents High School Core Curriculum** (**4 English, 4 Mathematics, 4 Natural Science, 4 Social Science, 2 Foreign Language/Speech, 1 Arts**) and at least a **2.0 overall GPA** on a 4.0 scale. Resident and exemption certification deadlines are **1 July (Fall)**, **1 October (Spring)**, and **1 April (Summer)** (Office of Admissions: **P.O. Box 9231, Baton Rouge, LA 70813**, **225-771-7827**, Monday–Friday 8:00 AM–5:00 PM).\n- **International applicants:** International freshmen need at least a **2.5 high school GPA** (transfers need a **2.0 college GPA** and no more than one developmental course), English proficiency (**TOEFL 500 paper-based / 173 computer-based** or **IELTS 5**; confirm active iBT equivalency with Admissions), foreign transcript evaluation via **WES, ECE, IERF, Josef Silny**, or a **NACES** member, an original notarized **Affidavit of Financial Support**, immunization form, and **Letter of Good Conduct** (West African applicants also submit official West African Examination scores).\n- **Graduate School deadlines & fee:** The Office of Graduate and Professional Studies charges a **$25 application fee** (**$10 late fee**) with deadlines of **15 April (Fall)**, **1 November (Spring)**, and **30 March (Summer)**.\n\nThis guide provides general educational information, not US immigration or financial advice — confirm current term tuition tables (Fall 2026 / Spring–Summer 2027), TOEFL iBT equivalents, and F-1 visa steps directly on subr.edu.',
        sourceUrls: [
          'https://www.subr.edu/page/SUBR-undergraduate-admissions',
          'https://www.subr.edu/page/325',
          'https://www.subr.edu/page/329',
          'https://www.subr.edu/page/1567',
          'https://www.subr.edu/page/tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Graduate School application fee and deadlines at Southern University Baton Rouge?',
        answerEn:
          'The Office of Graduate and Professional Studies lists a $25 application fee ($10 late fee) with deadlines of 15 April for Fall, 1 November for Spring, and 30 March for Summer.',
        sourceUrls: ['https://www.subr.edu/page/1567'],
      },
      {
        questionEn: 'Which transcript evaluation agencies does Southern University accept for international freshmen?',
        answerEn:
          'SUBR’s International Student Admissions page lists World Education Services (WES), Educational Credential Evaluators (ECE), International Education Research Foundation (IERF), Josef Silny & Associates, and National Association of Credential Evaluation Services (NACES) members.',
        sourceUrls: ['https://www.subr.edu/page/329'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['southern-university-and-am-college', 'southern-university-law-center', 'louisiana-state-university'],
    relatedGuideSlugs: ['southern-university-law-center-admission-guide', 'louisiana-state-university-admission-guide'],
    sources: [
      { label: 'SUBR — Mission and Vision', url: 'https://www.subr.edu/page/southern-university-mission-statement' },
      { label: 'SUBR — Undergraduate Admissions & Deadlines', url: 'https://www.subr.edu/page/SUBR-undergraduate-admissions' },
      { label: 'SUBR — Undergraduate Admissions Requirements', url: 'https://www.subr.edu/page/325' },
      { label: 'SUBR — International Student Admissions Requirements', url: 'https://www.subr.edu/page/329' },
      { label: 'SUBR — Office of Graduate and Professional Studies', url: 'https://www.subr.edu/page/1567' },
      { label: 'SUBR — College of Sciences & Nelson Mandela College Admissions', url: 'https://www.subr.edu/page/admissions' },
      { label: 'SUBR — Academic Catalogs (2026–2028)', url: 'https://www.subr.edu/page/subr-academic-catalogs' },
      { label: 'SUBR — Tuition & Fees Schedules', url: 'https://www.subr.edu/page/tuition-fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Southern University Baton Rouge admission', 'SUBR graduate deadlines 25 fee', 'SUBR international WES IELTS TOEFL'],
  },

  // ── 12. USA — Baton Rouge, Louisiana (Southern University Law Center) ────────
  {
    slug: 'southern-university-law-center-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southern University Law Center Admission Guide (J.D. & LSAT)',
    descriptionEn:
      'Official guide to Southern University Law Center in Baton Rouge: ABA-approved J.D. Civil & Common Law, LSAT/CAS rules, May 1 deadline, and fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & accreditation', value: '2 Roosevelt Steptoe Dr., Baton Rouge, LA 70813 (225-771-2552); opened 1947; SACSCOC-accredited & ABA-approved J.D.' },
      { label: 'Curriculum distinction', value: 'Juris Doctor (J.D., CIP 22.0101) integrating Louisiana Civil Law (French/Spanish origins) and Anglo-American Common Law + specialty certificates' },
      { label: 'Intake & hard deadline', value: 'Fall entry only via LSAC (lsac.org); hard deadline 1 May (applications after 1 May are not processed for August admission)' },
      { label: 'Required exam & fees', value: 'LSAT + LSAT writing sample & 12-month LSAC CAS subscription required; $75 application fee & $200 non-refundable seat deposit' },
    ],
    sections: [
      {
        headingEn: 'ABA-approved Baton Rouge law school and Civil + Common Law J.D. training',
        bodyEn:
          'Opened in **September 1947** at **2 Roosevelt Steptoe Drive, Baton Rouge, LA 70813** (**225-771-2552**), **Southern University Law Center (SULC)** is accredited by **SACSCOC** and approved by the **American Bar Association (ABA)** to award the **Juris Doctor (J.D.)** degree, counting more than **2,500 graduates**.\n\n- **Dual Civil & Common Law curriculum:** Reflecting Louisiana’s distinct legal system, SULC’s **J.D. program (CIP 22.0101)** integrates both **Louisiana Civil Law** (rooted in French and Spanish civil traditions) and **Anglo-American Common Law**, paired with formal **Certificate Programs** allowing concentrated study in specific legal practice areas.',
        sourceUrls: [
          'https://www.sulc.edu/page/about',
          'https://www.sulc.edu/page/degree-programs',
        ],
      },
      {
        headingEn: 'LSAC / LSAT admission procedures, May 1 deadline, transfer rules, and expenses',
        bodyEn:
          'First-year J.D. candidates are admitted for the **fall semester only** via **LSAC (lsac.org)**:\n\n- **Mandatory credentials & May 1 cutoff:** Applicants must register with **LSAC**, take the **LSAT** (an application without an **LSAT writing sample** is deemed incomplete and will not be processed), maintain the **12-month Credential Assembly Service (CAS)** subscription with official college transcripts and letters of recommendation, and pay the **$75 non-refundable application fee**. All applications and supporting LSAC documents must arrive by **1 May** for August entry. Accepted students pay a **$200 non-refundable seat deposit**, provide a final degree-conferred transcript prior to registration, and submit immunization proof under **Louisiana Revised Statute 17:170**.\n- **Transfers & living expenses:** Transfer applicants from ABA-approved law schools add a dean’s good-standing letter, law school transcript, and law professor recommendation (Admissions toll-free: **1-800-537-1135** out-of-state / **1-800-552-5106** in-state). Published planning figures estimate **$1,400–$1,800/year** for casebooks, **~$9,000/semester** off-campus living allowance, **$150** campus housing deposit, and **$45/year** campus vehicle registration, with tuition/General Fee withdrawal refunds stepped from **90%** (before classes) to **75%** (days 1–17) and **50%** (days 18–24).\n\nThis guide provides general educational information, not legal advice or bar-eligibility guidance — confirm active ABA disclosures, tuition schedules, and state bar requirements directly on sulc.edu and lsac.org.',
        sourceUrls: [
          'https://www.sulc.edu/page/admission-procedures',
          'https://www.sulc.edu/page/prospective-students-how-to-apply',
          'https://www.sulc.edu/page/tuition-fees-expenses',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Southern University Law Center accept spring applications or waive the LSAT writing sample?',
        answerEn:
          'No. SULC states that beginning law students are admitted only in the fall semester (deadline 1 May), all applicants must take the LSAT, and any application missing a writing sample is treated as incomplete and will not be processed.',
        sourceUrls: ['https://www.sulc.edu/page/admission-procedures'],
      },
      {
        questionEn: 'What are the application fee and seat deposit at Southern University Law Center?',
        answerEn:
          'SULC charges a $75 non-refundable application fee via LSAC and requires admitted first-year applicants to pay a $200 non-refundable seat deposit (subject to change) to hold a seat.',
        sourceUrls: ['https://www.sulc.edu/page/admission-procedures'],
      },
    ],
    relatedExamSlugs: ['lsat', 'mpre'],
    relatedCollegeSlugs: ['southern-university-law-center', 'southern-university-and-am-college', 'louisiana-state-university'],
    relatedGuideSlugs: ['southern-university-and-am-college-admission-guide', 'louisiana-state-university-admission-guide'],
    sources: [
      { label: 'SULC — About (History, SACSCOC & ABA Approval)', url: 'https://www.sulc.edu/page/about' },
      { label: 'SULC — Degree Programs (J.D. & Certificates)', url: 'https://www.sulc.edu/page/degree-programs' },
      { label: 'SULC — Admission Procedures (LSAT, CAS, May 1 & Fees)', url: 'https://www.sulc.edu/page/admission-procedures' },
      { label: 'SULC — How to Apply (New & Transfer Students)', url: 'https://www.sulc.edu/page/prospective-students-how-to-apply' },
      { label: 'SULC — Tuition, Fees & Expenses', url: 'https://www.sulc.edu/page/tuition-fees-expenses' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Southern University Law Center admission', 'SULC Baton Rouge LSAT May 1', 'SULC ABA JD Civil Law'],
  },

  // ── 13. East & Southeast Asia — Okayama, Japan (Okayama University of Science) ──
  {
    slug: 'okayama-university-of-science-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Okayama University of Science Admission Guide (OUS, Japan)',
    descriptionEn:
      'Official guide to Okayama University of Science in Japan: 8 faculties, JLPT/EJU and IJLP language tests, Flywire fee payment, and published JPY tuition.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & scale', value: '1-1 Ridaicho, Kita-ku, Okayama-shi 700-0005 (~20 min by Okaden Bus #47 from JR Okayama Station); ~7,000 students, 200+ labs, 50 buildings' },
      { label: 'Academic structure', value: '8 UG faculties (Science, Engineering, Info Sci & Eng, Life Sci, Biosphere-Geosphere, Education, Management, Vet Med), 3 grad schools & IJLP' },
      { label: 'Language & IJLP tests', value: 'Lectures in Japanese; JLPT/EJU documentation; IJLP entry accepts JLPT N5+, BJT 300+, J.TEST F+, NAT-TEST 5+, STBJ 350+, TOPJ A+, JLCT 5+ & JPT 315+' },
      { label: 'Published first-year JPY totals', value: 'UG: ¥1,200,000 (Ed/Mgmt), ¥1,530,000 (Sci/Eng/Info/Bio), ¥2,500,000 (Vet Med); Master’s/Doctoral: ¥720,000 (¥645,000 Mgmt)' },
    ],
    sections: [
      {
        headingEn: 'Okayama campus scale, eight faculties, and published JPY tuition schedules',
        bodyEn:
          '**Okayama University of Science (OUS)** occupies **1-1 Ridaicho, Kita-ku, Okayama-shi 700-0005** (approximately 20 minutes from JR Okayama Station West Exit on Okaden Bus #47), serving around **7,000 students** across **over 200 laboratories and 50 buildings**.\n\n- **Faculties & graduate schools:** Eight undergraduate faculties — **Science**, **Engineering**, **Information Science and Engineering**, **Life Science**, **Biosphere-Geosphere Science**, **Education**, **Management**, and **Veterinary Medicine** — plus three graduate schools (**Science and Engineering**, **Management**, and **Veterinary Science**) and the **Intensive Japanese Language Program (IJLP)**.\n- **Published JPY fee structure (first year vs continuing years):** **Education & Management** total **JPY 1,200,000** in Year 1 (**JPY 1,140,000** subsequent years, including JPY 220,000 entrance fee and JPY 845,000 annual tuition); **Science, Engineering, Information Science & Engineering, Bioscience, Biosphere-Geosphere Science, and Veterinary Associated Science** total **JPY 1,530,000** in Year 1 (**JPY 1,470,000** thereafter); **Veterinary Medicine** totals **JPY 2,500,000** in Year 1 (**JPY 2,436,000** thereafter); and **Master’s and Doctoral** programmes total **JPY 720,000** in Year 1 (**JPY 620,000** thereafter; Management **JPY 645,000** Year 1 / **JPY 545,000** thereafter, with OUS graduates exempt from the JPY 100,000 entrance fee).',
        sourceUrls: [
          'https://www.ous.ac.jp/en/aboutus/data/',
          'https://www.ous.ac.jp/en/access/',
          'https://www.ous.ac.jp/en/admission/tuition_fees/',
        ],
      },
      {
        headingEn: 'International eligibility, Japanese tests, Flywire vs bank transfer, and document dossier',
        bodyEn:
          'Because lectures are taught in Japanese, non-Japanese applicants must satisfy strict schooling, language, and documentation standards:\n\n- **Eligibility & recognized Japanese exams:** Candidates must complete a **12-year school curriculum** abroad (by 31 March prior to enrolment, or MEXT-recognized equivalent) and hold or secure a Japanese **“Student” visa**. For **Intensive Japanese Language Program (IJLP)** preparatory entry, OUS accepts at least **JLPT N5**, **BJT 300**, **J.TEST Level F**, **NAT-TEST Level 5**, **STBJ 350**, **TOPJ Beginner A**, **J-cert Beginner**, **JLCT Level 5**, **PJC Bridge Level C**, or **JPT 315 / JPT Elementary 68**. Application dossiers attach score reports such as **JLPT** or **EJU** alongside Japanese-language school attendance/grade records.\n- **Forms, translations & fee payment:** Designated OUS forms must be filled out in **Japanese** (with Japanese translations for non-Japanese transcripts, graduation certificates, and sponsor proofs: original bank balance, employment, income, and relationship certificates). Non-residents of Japan pay entrance exam fees via **Flywire**, whereas Japan residents transfer to **Mitsubishi UFJ Bank (Okayama Branch)**.\n\nThis guide provides general educational information, not Japanese immigration or visa advice — verify active exam calendars, faculty quotas, and Certificate of Eligibility rules directly on ous.ac.jp.',
        sourceUrls: [
          'https://www.ous.ac.jp/en/admission/how-to-apply/',
          'https://www.ous.ac.jp/en/admission/admission-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants outside Japan pay Okayama University of Science entrance exam fees?',
        answerEn:
          'OUS instructs non-residents of Japan to pay entrance examination fees online through Flywire, while residents of Japan pay via domestic bank transfer to Mitsubishi UFJ Bank’s Okayama Branch.',
        sourceUrls: ['https://www.ous.ac.jp/en/admission/how-to-apply/'],
      },
      {
        questionEn: 'Which Japanese proficiency tests does OUS accept for its Intensive Japanese Language Program?',
        answerEn:
          'For IJLP preparatory eligibility, OUS lists JLPT N5+, BJT 300+, J.TEST Level F+, NAT-TEST Level 5+, STBJ 350+, TOPJ Beginner A+, J-cert Beginner+, JLCT Level 5+, PJC Bridge Level C+, and JPT 315+ (or JPT Elementary 68+).',
        sourceUrls: ['https://www.ous.ac.jp/en/admission/admission-requirements/'],
      },
    ],
    relatedExamSlugs: ['jlpt', 'eju', 'bjt-japanese', 'j-test-japanese', 'nat-test-japanese'],
    relatedCollegeSlugs: ['okayama-university-of-science', 'shujitsu-university', 'okayama-university'],
    relatedGuideSlugs: ['shujitsu-university-admission-guide', 'okayama-university-admission-guide'],
    sources: [
      { label: 'OUS — Statistics (Enrollment & Laboratories)', url: 'https://www.ous.ac.jp/en/aboutus/data/' },
      { label: 'OUS — Access (Okayama-shi Campus)', url: 'https://www.ous.ac.jp/en/access/' },
      { label: 'OUS — How to Apply (Flywire & Bank Transfer)', url: 'https://www.ous.ac.jp/en/admission/how-to-apply/' },
      { label: 'OUS — Admission Requirements (JLPT, EJU & IJLP)', url: 'https://www.ous.ac.jp/en/admission/admission-requirements/' },
      { label: 'OUS — Tuition and Fees', url: 'https://www.ous.ac.jp/en/admission/tuition_fees/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Okayama University of Science admission', 'OUS Japan tuition JPY 1530000', 'OUS IJLP JLPT BJT J.TEST NAT-TEST'],
  },

  // ── 14. East & Southeast Asia — Okayama, Japan (Shujitsu University) ─────────
  {
    slug: 'shujitsu-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Shujitsu University Admission Guide (Okayama, Japan)',
    descriptionEn:
      'Official guide to Shujitsu University in Okayama, Japan: 5 faculties, 6-year Pharmacy, graduate schools, JLPT N2 requirement, and international support.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & transit', value: '1-6-1 Nishigawara, Naka-ku, Okayama City 703-8516 (1-minute walk from Nishigawara-Shujitsu Station, 1 stop from Okayama Station)' },
      { label: 'Faculties & grad schools', value: '5 undergraduate faculties (7 departments) — incl. 6-year School of Pharmacy — and 3 graduate schools (Humanities, Education & Clinical Pharmacy Ph.D.)' },
      { label: 'International entry rule', value: 'Japanese “Student” status of residence + minimum JLPT N2 (or equivalent); contact Admissions Office (nyushi@shujitsu.ac.jp, 086-271-8118)' },
      { label: 'Campus library & support', value: '7-level library (360,000+ books), Hikari Terrace / S-Commons learning commons, tutor/buddy support & international tuition reduction system' },
    ],
    sections: [
      {
        headingEn: 'Okayama campus, five undergraduate faculties, and 6-year Pharmacy & graduate tracks',
        bodyEn:
          'Tracing its roots to **Shujitsu Gakuen** (founded in **1904**), **Shujitsu University** sits at **1-6-1 Nishigawara, Naka-ku, Okayama City 703-8516**, a **one-minute walk** from **Nishigawara-Shujitsu Station** (one JR Sanyo/Ako Line stop from Okayama Station), featuring a seven-level library holding over **360,000 books**, Hikari Terrace and S-Commons learning commons, and the 307-seat 110th Anniversary Hall.\n\n- **Undergraduate faculties (5 faculties, 7 departments overall; four faculties detailed on Shujitsu’s English faculty pages):** **Faculty of Human Studies** (Culture and Expression, Practical English — with daily all-English small-group classes of ~15 students and required TOEIC IP benchmarking — and Comprehensive History), **Faculty of Education** (Elementary Education with Type 1 kindergarten/elementary/special-education teaching licences and childcare credentials), **School of Pharmacy** (a **6-year pharmacy programme** with the Center for Clinical Pharmacy Practice and national licensing exam preparation), and **Faculty of Business Administration** (small-group seminars plus second-year 4-month overseas study or 15-week Okayama internships).\n- **Three graduate schools:** **Graduate School of Humanities** (Master’s), **Graduate School of Education** (Pedagogy and Educational Clinical Psychology preparing for Certified Public / Clinical Psychologist exams), and **Graduate School of Clinical Pharmacy** (**4-year Ph.D.** in Clinical Pharmacy for Disease Control).',
        sourceUrls: [
          'https://www.shujitsu.ac.jp/english/overview/',
          'https://www.shujitsu.ac.jp/english/faculty/humanstudies/',
          'https://www.shujitsu.ac.jp/english/faculty/education/',
          'https://www.shujitsu.ac.jp/english/faculty/pharmacy/',
          'https://www.shujitsu.ac.jp/english/faculty/business/',
          'https://www.shujitsu.ac.jp/english/faculty/graduateschool/',
          'https://www.shujitsu.ac.jp/english/international_affairs/',
          'https://www.shujitsu.ac.jp/english/map/',
        ],
      },
      {
        headingEn: 'JLPT N2 admission requirement, exchange mobility, and international student support',
        bodyEn:
          'International degree and exchange pathways are coordinated between the Admissions Office and the Office of International Affairs:\n\n- **Degree admission & JLPT N2:** International applicants seeking undergraduate or graduate degree admission must hold or obtain a **“Student” status of residence** under Japan’s Immigration Control and Refugee Recognition Act and have attained **at least JLPT N2** (or equivalent). Detailed exam schedules and qualifications are confirmed with the **Admissions Office** (**nyushi@shujitsu.ac.jp**, **+81-86-271-8118**).\n- **Exchange, tuition reduction & campus support:** Students at partner universities may apply for **one-semester or one-year exchanges** (with tuition exemption for exchange students), while fully matriculated self-financed international students may access a **tuition reduction** under university regulations. The **Office of International Affairs** (**i-center@shujitsu.ac.jp**, **+81-86-271-8136**) provides Japanese language and customs classes, academic tutors, student buddies for local registration and daily life, and an annual cultural study tour.\n\nThis guide provides general educational information, not Japanese immigration advice — verify active entrance examination guidelines, fee schedules, and visa documentation directly on shujitsu.ac.jp.',
        sourceUrls: [
          'https://www.shujitsu.ac.jp/english/international_affairs/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What Japanese proficiency level does Shujitsu University require for international degree applicants?',
        answerEn:
          'Shujitsu University’s International Affairs Office specifies that international undergraduate and graduate degree applicants must hold a “Student” status of residence and attain at least JLPT N2 or the equivalent.',
        sourceUrls: ['https://www.shujitsu.ac.jp/english/international_affairs/'],
      },
      {
        questionEn: 'How long is the School of Pharmacy programme at Shujitsu University?',
        answerEn:
          'Shujitsu University’s School of Pharmacy operates a 6-year undergraduate pharmacy degree (shifted in April 2006) alongside a 4-year Doctoral (Ph.D.) programme in Clinical Pharmacy for Disease Control.',
        sourceUrls: [
          'https://www.shujitsu.ac.jp/english/faculty/pharmacy/',
          'https://www.shujitsu.ac.jp/english/faculty/graduateschool/',
        ],
      },
    ],
    relatedExamSlugs: ['jlpt', 'eju', 'toeic'],
    relatedCollegeSlugs: ['shujitsu-university', 'okayama-university-of-science', 'okayama-university'],
    relatedGuideSlugs: ['okayama-university-of-science-admission-guide', 'okayama-university-admission-guide'],
    sources: [
      { label: 'Shujitsu University — Overview', url: 'https://www.shujitsu.ac.jp/english/overview/' },
      { label: 'Shujitsu University — Faculty of Human Studies', url: 'https://www.shujitsu.ac.jp/english/faculty/humanstudies/' },
      { label: 'Shujitsu University — Faculty of Education', url: 'https://www.shujitsu.ac.jp/english/faculty/education/' },
      { label: 'Shujitsu University — School of Pharmacy', url: 'https://www.shujitsu.ac.jp/english/faculty/pharmacy/' },
      { label: 'Shujitsu University — Faculty of Business Administration', url: 'https://www.shujitsu.ac.jp/english/faculty/business/' },
      { label: 'Shujitsu University — Graduate Schools', url: 'https://www.shujitsu.ac.jp/english/faculty/graduateschool/' },
      { label: 'Shujitsu University — International Affairs Office', url: 'https://www.shujitsu.ac.jp/english/international_affairs/' },
      { label: 'Shujitsu University — Access and Campus Map', url: 'https://www.shujitsu.ac.jp/english/map/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Shujitsu University Okayama admission', 'Shujitsu University JLPT N2', 'Shujitsu 6-year Pharmacy Okayama'],
  },

  // ── 15. India — Dharwad, Karnataka (Karnatak University, Dharwad) ────────────
  {
    slug: 'karnatak-university-dharwad-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Karnatak University, Dharwad Admission Guide (UG, PG & Ph.D.)',
    descriptionEn:
      'Official guide to Karnatak University, Dharwad: 7 faculties, 51 PG departments, NEP-2020/CBCS regulations, PG/Ph.D. circulars, and Pavate Nagar campus.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & statute', value: 'Pavate Nagar, Dharwad – 580 003, Karnataka (750-acre main campus; statutory from 1 March 1950 under Karnatak University Act 1949)' },
      { label: 'Faculties & scale', value: '7 faculties, 51 PG departments, 5 constituent colleges, 3 district PG campuses (Haveri, Gadag, Karwar) & 250+ affiliated colleges' },
      { label: 'Academic regulations', value: 'NEP-2020 & CBCS UG regulations, Academic Bank of Credits (ABC), lateral entry, PG/UG Diploma guidelines & Ph.D. regulations' },
      { label: 'Hostels & contacts', value: '21 hostels housing 2,600 UG/PG students; Registrar: registrar@kud.ac.in, +91-0836-2447750 / 2215201' },
    ],
    sections: [
      {
        headingEn: 'Pavate Nagar campus, seven faculties, 51 PG departments, and regional centres',
        bodyEn:
          'Established under the **Karnatak University Act 1949** (becoming a statutory university on **1 March 1950**), **Karnatak University, Dharwad (KUD)** operates a **750-acre main campus at Pavate Nagar, Dharwad – 580 003** alongside three district PG campuses at **Haveri** (42 acres), **Gadag** (32 acres), and **Karwar** (6 acres), **5 constituent colleges**, and **over 250 affiliated colleges** across Dharwad, Gadag, Haveri, and Uttara Kannada districts.\n\n- **Seven statutory faculties (51 PG departments):** **Arts**, **Commerce**, **Education**, **Law**, **Management** (including **Kousali Institute of Management Studies — KIMS**), **Science & Technology**, and **Social Sciences**, spanning **50 PG courses**, **4 advanced diplomas**, **28 diplomas**, **11 certificates**, **26 M.Phil.**, and **42 Ph.D.** programmes, plus self-financing degrees such as **MBA (CBCS, Evening & International Business)**, **MCA**, **M.Sc. Biotechnology / Computer Science / Applied Genetics / Microbiology**, and **M.Com. (Corporate Secretaryship)**.\n- **Campus facilities:** Pavate Nagar includes **21 hostels** accommodating **2,600 UG and PG students**, Central Library with **UGC-INFONET** access to 5,000+ e-journals, Computer Centre, Health Centre, sports facilities, and a Foreign Languages Department (Russian, German, French).',
        sourceUrls: [
          'https://www.kud.ac.in/about-kud.php',
          'https://www.kud.ac.in/academic.php',
          'https://www.kud.ac.in/deans-of-faculty.php',
          'https://www.kud.ac.in/telephone-directory.php',
        ],
      },
      {
        headingEn: 'PG and Ph.D. notifications, NEP-2020/ABC regulations, and international support',
        bodyEn:
          'Admissions follow published university circulars and Karnataka State regulations:\n\n- **PG & Ph.D. admission cycles:** Prospective postgraduate and doctoral applicants track **kud.ac.in/academic.php**, where KUD publishes annual **PG Notification and Application Form** notices (such as the 2026–27 cycle), online full-time **Ph.D. application circulars** (e.g., Full-Time Ph.D. in Science and Technology 2026–2027), and **University Research Scholarship (URS)** selection lists. Seats follow Karnataka Government reservation policies for SC/ST, Cat-I, Minorities, OBC, and BC categories alongside designated seats for ex-servicemen’s children, freedom fighters, persons with disabilities, and sportspersons.\n- **Academic rules & international students:** Degree progression follows KUD’s **NEP-2020** and **CBCS** UG regulations, **Academic Bank of Credits (ABC)** framework, lateral-entry rules, and **Ph.D. Regulations**. KUD enrols international students and maintains a nominated **International Student Advisor** (general registrar contact: **registrar@kud.ac.in**, **+91-0836-2447750 / 2215201**).\n\nThis guide provides general educational information, not legal or Indian visa advice — verify active PG/Ph.D. prospectuses, entrance test schedules, and Karnataka state counselling rules directly on kud.ac.in.',
        sourceUrls: [
          'https://www.kud.ac.in/about-kud.php',
          'https://www.kud.ac.in/academic.php',
          'https://www.kud.ac.in/regulations.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where does Karnatak University, Dharwad publish PG and Ph.D. admission notices?',
        answerEn:
          'Karnatak University publishes official PG admission notifications, application forms, full-time Ph.D. online application circulars, and University Research Scholarship lists on its Academic Notifications portal (kud.ac.in/academic.php).',
        sourceUrls: ['https://www.kud.ac.in/academic.php'],
      },
      {
        questionEn: 'Does Karnatak University, Dharwad provide on-campus hostels and international student support?',
        answerEn:
          'Yes. KUD’s About page lists 21 hostels (including ladies and working women’s hostels) accommodating 2,600 UG and PG students, and notes a nominated International Student Advisor for overseas students.',
        sourceUrls: ['https://www.kud.ac.in/about-kud.php'],
      },
    ],
    relatedExamSlugs: ['cuet-pg', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['karnatak-university-dharwad', 'university-of-agricultural-sciences-dharwad', 'iit-dharwad'],
    relatedGuideSlugs: ['uas-dharwad-admission-guide', 'how-to-get-admission-in-iit-dharwad'],
    sources: [
      { label: 'Karnatak University, Dharwad — About KUD', url: 'https://www.kud.ac.in/about-kud.php' },
      { label: 'Karnatak University, Dharwad — Academic Notifications', url: 'https://www.kud.ac.in/academic.php' },
      { label: 'Karnatak University, Dharwad — Deans of Faculties', url: 'https://www.kud.ac.in/deans-of-faculty.php' },
      { label: 'Karnatak University, Dharwad — Regulations & Ordinances', url: 'https://www.kud.ac.in/regulations.php' },
      { label: 'Karnatak University, Dharwad — Telephone Directory', url: 'https://www.kud.ac.in/telephone-directory.php' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Karnatak University Dharwad admission', 'KUD Pavate Nagar PG PhD notifications', 'KUD Karnataka NEP 2020 regulations'],
  },

  // ── 16. India — Dharwad, Karnataka (University of Agricultural Sciences, Dharwad) ──
  {
    slug: 'uas-dharwad-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'University of Agricultural Sciences, Dharwad Admission Guide',
    descriptionEn:
      'Official guide to UAS Dharwad in Karnataka: 5 colleges, 30 research stations, 160-credit B.Tech. Food Technology, academic rules, and Registrar contacts.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Headquarters & founding', value: 'Krishi Nagar, Dharwad – 580 005, Karnataka (established 1 October 1986; +91-836-2214420, registrar@uasd.in)' },
      { label: 'Regional network', value: '5 colleges, 30 research stations, 6 extension education units & 5 Krishi Vigyan Kendras across 7 northern Karnataka districts' },
      { label: 'Programme levels', value: 'Undergraduate, postgraduate, and diploma programmes under published UAS Dharwad academic regulations' },
      { label: 'B.Tech. Food Technology', value: '4-year (8-semester), 160-credit degree combining 20 credits of campus Hands-on Training and 20 credits of In-Plant Training & RAWE' },
    ],
    sections: [
      {
        headingEn: 'Krishi Nagar headquarters, statutory mandate, and northern Karnataka jurisdiction',
        bodyEn:
          'Established on **1 October 1986** and governed under the **Karnataka Universities of Agricultural Sciences Act, 1963** (**Karnataka Act 22 of 1963**, with the **UAS Act 2009** also published on uasd.edu), the **University of Agricultural Sciences, Dharwad (UASD)** is headquartered at **Krishi Nagar, Dharwad – 580 005, Karnataka**.\n\n- **Tripartite mandate & footprint:** Through its **Director of Education**, UASD integrates agricultural teaching, research, and extension across **5 colleges**, **30 research stations** (including the Main Agricultural Research Station, Dharwad), **6 extension education units**, **5 Krishi Vigyan Kendras (KVKs)**, and an Agricultural Technology Information Centre (ATIC), serving **7 districts** in northern Karnataka (**Bagalkot, Belgaum, Bijapur, Dharwad, Gadag, Haveri, and Uttara Kannada**).',
        sourceUrls: [
          'https://uasd.edu/en/history-genesis/',
          'https://uasd.edu/en/university-establishment/',
          'https://uasd.edu/en/director-of-education/',
          'https://uasd.edu/en/contact-us/',
        ],
      },
      {
        headingEn: 'B.Tech. (Food Technology) curriculum, academic regulations, and Registrar enquiries',
        bodyEn:
          'UASD publishes separate **Undergraduate**, **Postgraduate**, and **Diploma** academic regulations on **uasd.edu/en/academic-regulation/** alongside detailed degree frameworks:\n\n- **B.Tech. (Food Technology) (4 years / 8 semesters, 160 credits):** Structured across **5 major departments** — **Food Processing and Technology** (38 credits), **Food Engineering** (27 credits), **Food Science and Nutrition** (14 credits), **Food and Industrial Microbiology** (12 credits), and **Food Trade and Business Management** (8 credits) — together with **Basic Sciences & Humanities** (14 credits), **Supporting Courses** (7 credits), **20 credits of campus Hands-on Training**, and **20 credits of 7th/8th-semester off-campus In-Plant Training and RAWE**. UASD also lists international academic MOUs with **Cornell University**, **Texas A&M University**, **Iowa State University**, and the **University of Manitoba**.\n- **Official contacts:** Prospective applicants verify active UG/PG/diploma admission notifications, eligibility rules, and seat quotas directly with the **Office of the Registrar, University of Agricultural Sciences, Dharwad – 580 005** (**+91-836-2214420**, **registrar@uasd.in**).\n\nThis guide provides general educational information, not Indian legal or admissions-counselling advice — confirm active academic regulations, entrance notifications, and fee schedules directly on uasd.edu.',
        sourceUrls: [
          'https://uasd.edu/en/academic-regulation/',
          'https://uasd.edu/en/b-tech-degree-program/',
          'https://uasd.edu/en/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the B.Tech. (Food Technology) degree structured at UAS Dharwad?',
        answerEn:
          'UAS Dharwad structures B.Tech. (Food Technology) as a 4-year (8-semester), 160-credit programme spanning five food-science/engineering departments plus 20 credits of on-campus Hands-on Training and 20 credits of In-Plant Training and RAWE in the 7th and 8th semesters.',
        sourceUrls: ['https://uasd.edu/en/b-tech-degree-program/'],
      },
      {
        questionEn: 'Which districts fall under the territorial jurisdiction of UAS Dharwad?',
        answerEn:
          'UAS Dharwad’s History & Genesis page states that the university’s jurisdiction covers 7 districts in northern Karnataka: Bagalkot, Belgaum, Bijapur, Dharwad, Gadag, Haveri, and Uttara Kannada.',
        sourceUrls: ['https://uasd.edu/en/history-genesis/'],
      },
    ],
    relatedExamSlugs: ['kcet', 'icar-aieea-pg'],
    relatedCollegeSlugs: ['university-of-agricultural-sciences-dharwad', 'karnatak-university-dharwad', 'iit-dharwad'],
    relatedGuideSlugs: ['karnatak-university-dharwad-admission-guide', 'how-to-get-admission-in-iit-dharwad'],
    sources: [
      { label: 'UAS Dharwad — History & Genesis', url: 'https://uasd.edu/en/history-genesis/' },
      { label: 'UAS Dharwad — University Establishment', url: 'https://uasd.edu/en/university-establishment/' },
      { label: 'UAS Dharwad — Director of Education', url: 'https://uasd.edu/en/director-of-education/' },
      { label: 'UAS Dharwad — Academic Regulations', url: 'https://uasd.edu/en/academic-regulation/' },
      { label: 'UAS Dharwad — B.Tech. (Food Technology) Degree Programme', url: 'https://uasd.edu/en/b-tech-degree-program/' },
      { label: 'UAS Dharwad — Contact Us', url: 'https://uasd.edu/en/contact-us/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UAS Dharwad admission guide', 'University of Agricultural Sciences Dharwad BTech Food Technology', 'Krishi Nagar Dharwad agricultural university'],
  },
];
