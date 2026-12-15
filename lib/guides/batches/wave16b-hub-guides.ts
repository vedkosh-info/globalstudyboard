import type { Guide } from '@/lib/guides';

/**
 * Wave 16B — 16 Dedicated 1:1 University Admission Guides Across 7 Peer Destinations
 * Paired with WAVE16B_CITY_HUBS_BATCH (unlocking 8 brand-new regional city directories:
 * Norwich, Freiburg, Bologna, Hamilton, San Antonio, Sapporo, Bukhara, Dhanbad).
 *
 * Every fact, academic unit, deadline, portal, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false) official institutional pages on 2026-12-13.
 */
export const WAVE16B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Norwich, England (Norwich University of the Arts) ───
  {
    slug: 'norwich-university-of-the-arts-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Norwich University of the Arts Admission Guide',
    descriptionEn:
      'Official guide to Norwich University of the Arts (UCAS code N39): 13 Jan 2027 UG deadline, portfolio/interview review, direct MA/MSc/MArch filing (25 Aug recommended), and 50 creative/computing courses.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & UCAS code', value: 'Norwich, England, UK — UCAS institution code N39 (up to 5 choices; international students may also apply directly)' },
      { label: '2027 UCAS milestones', value: 'Equal consideration deadline: Wednesday 13 January 2027; UCAS Extra opens Thursday 25 February 2027' },
      { label: 'Postgraduate entry', value: '2:1 UK BA/BSc (Hons) or equivalent for MA, MSc or MArch; direct form emailed to admissions@norwichuni.ac.uk (recommended by 25 August)' },
      { label: 'Course portfolio (50)', value: 'Fine Art, Animation, VFX, Architecture/MArch, Fashion, Film, Games Development, Computer Science, AI & Robotics, UX Design & Psychology' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate UCAS N39 filing, 13 January 2027 deadline, and studio portfolios',
        bodyEn:
          '**Norwich University of the Arts** admits UK and overseas undergraduate applicants to BA (Hons), BSc (Hons), and Integrated Foundation (Year 0) degrees primarily through **UCAS** using institution code **N39**. For **2027 entry**, Norwich publishes a UCAS equal-consideration deadline of **Wednesday 13 January 2027**, with **UCAS Extra** opening on **Thursday 25 February 2027** for candidates holding no offers or declining earlier offers. Late submissions remain subject to remaining course capacity.\n\nInternational applicants may apply either through UCAS or directly to Norwich (enquiries route to international@norwichuni.ac.uk), while candidates seeking Year 2 or Year 3 advanced entry are assessed under the university’s **Accreditation of Prior Learning Policy**. Across its **50 published courses** — spanning Fine Art, Acting, Film and Moving Image Production, Animation and VFX, Games Art and Development, Architecture, Computer Science, AI and Robotics, Creative Computing, Data Science and AI in Creative Industries, UX Design, Psychology, and Business Management — selected studio programmes require a **portfolio submission or interview** alongside qualifications, a personal statement, and an academic reference.',
        sourceUrls: [
          'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/',
          'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/',
          'https://norwichuni.ac.uk/courses/find-your-course/',
        ],
      },
      {
        headingEn: 'Direct MA, MSc and MArch postgraduate applications and 25 August target',
        bodyEn:
          'Postgraduate taught degrees (**MA**, **MSc**, and **MArch**) are applied for **directly** to Norwich University of the Arts rather than through UCAS. Applicants typically hold a **2:1 UK Honours degree** (or international equivalent) in a related field, complete the downloadable Postgraduate Application Form, arrange for a nominated referee to submit the detached reference form separately, and email their application to **admissions@norwichuni.ac.uk**. Norwich aims to respond within **two weeks** of receiving both the completed form and the referee’s reference.\n\nWhile there is no formal postgraduate closing date, Norwich recommends applying by **25 August** in the entry year (and as early as possible for international applicants who require UK Student visa sponsorship and English-language verification). This guide is general educational information, not UKVI immigration or financial advice — confirm course-specific portfolio briefs, tuition tariffs, and English score rules on norwichuni.ac.uk.',
        sourceUrls: [
          'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the UCAS institution code and 2027 equal-consideration deadline for Norwich University of the Arts?',
        answerEn:
          'Norwich University of the Arts uses UCAS institution code N39, with a 2027 undergraduate equal-consideration deadline of Wednesday 13 January 2027 and UCAS Extra opening on Thursday 25 February 2027.',
        sourceUrls: ['https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/'],
      },
      {
        questionEn: 'How do applicants submit postgraduate MA, MSc or MArch applications to Norwich University of the Arts?',
        answerEn:
          'Postgraduate candidates submit the university’s direct Postgraduate Application Form by email to admissions@norwichuni.ac.uk alongside an independent referee form; Norwich recommends filing by 25 August (earlier for visa-requiring students).',
        sourceUrls: ['https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['norwich-university-of-the-arts', 'city-college-norwich', 'university-of-east-anglia'],
    relatedGuideSlugs: ['city-college-norwich-admission-guide', 'university-of-east-anglia-admission-guide'],
    sources: [
      { label: 'Norwich University of the Arts — How to Apply for Undergraduate Study (UCAS N39 & 2027 Dates)', url: 'https://norwichuni.ac.uk/courses/undergraduate/how-to-apply/' },
      { label: 'Norwich University of the Arts — How to Apply for Postgraduate Study (MA, MSc, MArch)', url: 'https://norwichuni.ac.uk/courses/postgraduate/how-to-apply-pg/' },
      { label: 'Norwich University of the Arts — Official Course Search Directory', url: 'https://norwichuni.ac.uk/courses/find-your-course/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Norwich University of the Arts UCAS N39', 'Norwich arts creative computing admission 2027', 'NUA postgraduate MA MArch application'],
  },

  // ── 2. UK & Ireland — Norwich, England (City College Norwich) ─────────────
  {
    slug: 'city-college-norwich-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'City College Norwich Admission Guide',
    descriptionEn:
      'Official guide to City College Norwich: Ipswich Road main site, Norfolk House Higher Education hub on Exchange Street, A-Levels, T Levels, V Levels (Sep 2027), HNCs, and degree apprenticeships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Two Norwich sites', value: 'Main campus on Ipswich Road plus dedicated city-centre Higher Education hub at Norfolk House, Exchange Street' },
      { label: 'Higher education offers', value: 'Degrees, HNCs, professional CPD, and Chartered Management Institute (CMI) Degree & Higher Apprenticeships' },
      { label: 'Level 3 & 2027 V Levels', value: 'Sixth Form A-Levels, BTECs, T Levels (~45-day industry placement), and new September 2027 V Levels (Digital, Early Years, Finance)' },
      { label: 'Progression bridges', value: 'Academic Progression GCSE resits, Aspire Skills Academy, Inclusive Learning/MINT, and EMSOL English & Maths' },
    ],
    sections: [
      {
        headingEn: 'Norfolk House Higher Education hub and employer-sponsored degree pathways',
        bodyEn:
          '**City College Norwich** separates its university-level provision from its main Ipswich Road campus inside **Norfolk House** on Exchange Street in central Norwich — a building reserved solely for Degree and Higher Education students with its own library, computer rooms, classrooms, and social spaces. Alongside main-campus workshops, studios, labs, kitchens, and Platform Theatre on Ipswich Road, the broader college group links with **Easton College**, **Paston College**, and the **International Aviation Academy Norwich (IAAN)**.\n\nThrough its employer partnerships arm, City College Norwich delivers **employer-sponsored degrees**, **HNCs**, professional continuing development (CPD), and **Chartered Management Institute (CMI) Degree and Higher Apprenticeships** designed for working learners advancing into management or specialist roles. Apprentices usually spend one day a week at college and the rest of the week with their employer across pathways stretching from Level 2 up to degree level.',
        sourceUrls: [
          'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/',
          'https://www.ccn.ac.uk/employers/employer-sponsored-degrees-and-higher-education-courses/',
        ],
      },
      {
        headingEn: 'Sixth Form A-Levels, T Levels, September 2027 V Levels, and EMSOL bridges',
        bodyEn:
          'Post-16 and pre-degree learners choose from distinct qualification structures on City College Norwich’s study-options framework:\n\n- **A-Levels (Sixth Form Centre):** Two-year exam-assessed Level 3 programmes combining three subjects toward UCAS university progression.\n- **BTECs & T Levels:** Career-focused full-time pathways across engineering, construction, hospitality and catering, and performing arts; **T Levels** carry the UCAS equivalence of three A-Levels and embed roughly **45 days of industry placement** plus employer-set projects.\n- **V Levels (launching September 2027):** New vocational qualifications equivalent to one A-Level each — launching in **Digital**, **Education and Early Years**, and **Finance and Accounting** — stackable alongside A-Levels or additional V Levels.\n- **Progression programmes:** **Academic Progression** (GCSE English/maths resits), **Aspire Skills Academy**, **Inclusive Learning and MINT**, and **EMSOL** (English and Maths for Speakers of Other Languages).\n\nFree impartial finance, careers, and enrolment advice is available via the on-campus **Advice Shop** and the college’s **Advice and Guidance team** (**information@ccn.ac.uk** or **01603 773773**). This guide is general educational information, not financial or UK immigration advice — verify course entry criteria, Student Finance England eligibility, and right-to-study rules directly on ccn.ac.uk.',
        sourceUrls: [
          'https://www.ccn.ac.uk/support-and-advice/study-options/',
          'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Higher Education courses delivered at City College Norwich?',
        answerEn:
          'City College Norwich delivers its university-level degrees and Higher Education programmes at Norfolk House on Exchange Street in Norwich city centre, dedicated exclusively to HE students alongside its main Ipswich Road campus.',
        sourceUrls: ['https://www.ccn.ac.uk/our-college/city-college-norwich-campus/'],
      },
      {
        questionEn: 'Which V Level subjects is City College Norwich launching in September 2027?',
        answerEn:
          'City College Norwich’s Study Options guide states it will offer new September 2027 V Levels (each equivalent to one A-Level) in Digital, Education and Early Years, and Finance and Accounting.',
        sourceUrls: ['https://www.ccn.ac.uk/support-and-advice/study-options/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'ielts'],
    relatedCollegeSlugs: ['city-college-norwich', 'norwich-university-of-the-arts', 'university-of-east-anglia'],
    relatedGuideSlugs: ['norwich-university-of-the-arts-admission-guide', 'university-of-east-anglia-admission-guide'],
    sources: [
      { label: 'City College Norwich — Ipswich Road Campus & Norfolk House Higher Education Hub', url: 'https://www.ccn.ac.uk/our-college/city-college-norwich-campus/' },
      { label: 'City College Norwich — Employer-Sponsored Degrees, HNCs & CMI Apprenticeships', url: 'https://www.ccn.ac.uk/employers/employer-sponsored-degrees-and-higher-education-courses/' },
      { label: 'City College Norwich — Your Study Options (A-Levels, BTECs, T Levels, V Levels & EMSOL)', url: 'https://www.ccn.ac.uk/support-and-advice/study-options/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['City College Norwich Norfolk House HE', 'City College Norwich V Levels 2027 T Levels', 'Norwich CMI degree apprenticeships'],
  },

  // ── 3. Europe — Freiburg, Germany (University of Education Freiburg) ──────
  {
    slug: 'university-of-education-freiburg-ph-freiburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Education Freiburg (PH Freiburg) Admission Guide',
    descriptionEn:
      'Official guide to Pädagogische Hochschule Freiburg: Baden-Württemberg teacher-training Bachelor’s/Master’s, Franco-German Alsace tracks, joint Offenburg engineering education, MA E-LINGO, and PhD rights.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Academic status', value: 'Public university of education in Freiburg, Baden-Württemberg, with full doctoral (PhD) and post-doctoral awarding rights' },
      { label: 'Instruction language', value: 'All Bachelor’s & consecutive Master’s are taught in German; continuing-education MA E-LINGO is offered in English' },
      { label: 'Cross-border & joint tracks', value: 'Integrated Freiburg–Alsace primary/secondary tracks, FACE School of Education (Gymnasium w/ Univ. of Freiburg), and Offenburg UAS vocational engineering' },
      { label: 'Research centres', value: 'CIRDE (Digital Education), ZfdC (Educational Computer Game Research), BiwAk Graduate Academy, ZELF & FINK Inclusion Research Group' },
    ],
    sections: [
      {
        headingEn: 'Teacher-training Bachelor’s, bilingual European pathways, and German-language rules',
        bodyEn:
          'The **University of Education Freiburg (Pädagogische Hochschule Freiburg)** is a state-funded Baden-Württemberg university holding full **doctoral and post-doctoral degree-awarding authority** in educational science. Entry to undergraduate Bachelor’s degrees requires a general German university entrance qualification (Abitur or recognised equivalent), and PH Freiburg stresses that **all Bachelor’s programmes are taught exclusively in German**, making certified German proficiency mandatory before enrolment.\n\nUndergraduate pathways cover **Primary School teaching** (ages 5–10), **Lower Secondary teaching** (ages 11–16), **Special Educational Needs** (inclusive and specialist schools), **European bilingual tracks** pairing English or French with a bilingual subject such as Biology plus a compulsory semester abroad, and **integrated binational Freiburg–Alsace primary and secondary tracks** combining coursework and school internships across Germany and France. Students aiming for **Gymnasium** secondary teaching take a versatile 2-subject Bachelor’s with teaching option progressing into the joint **FACE School of Education** Master of Education with the **University of Freiburg**, while internationally trained teachers have a dedicated qualification-integration track.',
        sourceUrls: [
          'https://www.ph-freiburg.de/en/index.html',
          'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html',
        ],
      },
      {
        headingEn: 'Consecutive Master’s, Offenburg Engineering Education, English MA E-LINGO, and doctoral research',
        bodyEn:
          'At the Master’s level, PH Freiburg distinguishes between **consecutive Master’s programmes** (entered directly after a relevant Bachelor’s) and **continuing-education Master’s programmes** (requiring at least one year of professional experience). All standard Master’s degrees are taught in German — including joint consecutive vocational teacher-training Master’s degrees run with **Offenburg University of Applied Sciences** in **Engineering Education** (**Electrical Engineering/Information Technology** and **Mechatronics**) — with one explicit English-taught exception: the continuing-education **MA E-LINGO**.\n\nResearch and doctoral progression run through the **Graduate Academy of Education (BiwAk)**, **CIRDE** (Center for Interdisciplinary Research on Digital Education), **ZfdC** (Centre for Educational Computer Game Research), and the **Inclusion Research Group (FINK)**, alongside **Erasmus+**, **DAAD**, and **Baden-Württemberg STIPENDIUM** mobility coordinated by the International Office. This guide is general educational information, not financial or German residence-permit advice — verify current Baden-Württemberg non-EU tuition liability, semester cutoffs, and German-language certificates directly on ph-freiburg.de.',
        sourceUrls: [
          'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html',
          'https://www.ph-freiburg.de/en/university/topics-in-focus.html',
          'https://www.ph-freiburg.de/en/international/international-office.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students study an English-taught degree at the University of Education Freiburg?',
        answerEn:
          'PH Freiburg states that all Bachelor’s programmes and nearly all Master’s programmes are taught solely in German; the continuing-education MA E-LINGO is the published exception offered in English.',
        sourceUrls: [
          'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html',
          'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html',
        ],
      },
      {
        questionEn: 'How does PH Freiburg cooperate with the University of Freiburg and Offenburg UAS?',
        answerEn:
          'PH Freiburg partners with the University of Freiburg through the FACE School of Education for Gymnasium teacher training, and with Offenburg University of Applied Sciences on consecutive Engineering Education Master’s degrees for vocational schools.',
        sourceUrls: [
          'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html',
          'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html',
        ],
      },
    ],
    relatedExamSlugs: ['testdaf', 'dsh'],
    relatedCollegeSlugs: ['university-of-education-freiburg', 'university-of-music-freiburg', 'university-of-freiburg'],
    relatedGuideSlugs: ['university-of-music-freiburg-hfm-admission-guide', 'university-of-freiburg-admission-guide'],
    sources: [
      { label: 'University of Education Freiburg — Institutional Profile & Research Centres', url: 'https://www.ph-freiburg.de/en/index.html' },
      { label: 'University of Education Freiburg — Bachelor’s Degree Programmes & Teacher Training', url: 'https://www.ph-freiburg.de/en/studies/bachelors-degree-programmes.html' },
      { label: 'University of Education Freiburg — Master’s Degree Programmes & MA E-LINGO', url: 'https://www.ph-freiburg.de/en/studies/masters-degree-programmes.html' },
      { label: 'University of Education Freiburg — Topics in Focus (CIRDE, BiwAk & FINK)', url: 'https://www.ph-freiburg.de/en/university/topics-in-focus.html' },
      { label: 'University of Education Freiburg — International Office & Mobility Grants', url: 'https://www.ph-freiburg.de/en/international/international-office.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['PH Freiburg admission guide', 'University of Education Freiburg MA E-LINGO', 'Freiburg Alsace teacher training Germany'],
  },

  // ── 4. Europe — Freiburg, Germany (University of Music Freiburg) ──────────
  {
    slug: 'university-of-music-freiburg-hfm-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Music Freiburg (HfM) Admission Guide',
    descriptionEn:
      'Official guide to Hochschule für Musik Freiburg: 8-semester BMus & 4-semester MMus across 35 major fields, 1 April / 1 Nov–1 Dec audition deadlines, €50 exam fee, Concert Exam, and PhD research.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Scale & founding', value: 'Founded 1946 in Freiburg, Germany (~700 students, 60+ doctoral candidates, ~450–600 public concerts/year)' },
      { label: 'Degree architecture', value: '8-semester Bachelor of Music (28 fields), 4-semester Master of Music, 2–4 sem Concert Exam, School Music & PhD (35 major fields total)' },
      { label: 'Entrance audition rules', value: '€50 registration fee; ~15–20 min major-field audition (3–4 works + etude), ~10 min mandatory piano (most fields), ear training & theory' },
      { label: 'Published deadlines', value: 'Winter semester: 1 April (date of receipt); Summer semester: 1 November / 1 December (verify exact Matriculation Regulations per major)' },
    ],
    sections: [
      {
        headingEn: 'Conservatory structure, 35 major fields, and tri-border research alliances',
        bodyEn:
          'Founded in **1946** in the Germany–France–Switzerland border triangle, the **University of Music Freiburg (Hochschule für Musik Freiburg)** enrols roughly **700 degree students** and **more than 60 doctoral researchers** across **35 major fields** spanning classical instruments, voice, choral and orchestral conducting, composition, electronic media, historical performance practice, film music, music theory, elemental music pedagogy, and jazz and pop. Gifted pre-university musicians from age **12** may also enter the **Freiburg Pre-College Academy (FAB)**, whose credits count toward later degree study.\n\nThe conservatory maintains formal institutional alliances across the city and Rhine region: it co-operates the **Freiburg Centre for Music Research and Teaching (FZM)** (around 20 professorships) and the **Institute for Musicians’ Medicine (FIM)** (since 2005) with the **University of Freiburg** and University Hospital, runs joint music-pedagogy Bachelor’s/Master’s degrees with **PH Freiburg** inside the **FACE School of Education**, and co-founded the German–French doctoral programme **Collège Glarean** (2020) with the University of Strasbourg and HEAR alongside joint Swiss doctoral partnerships in Bern and Lucerne.',
        sourceUrls: [
          'https://www.mh-freiburg.de/en/university/general-information/about-the-university',
          'https://www.mh-freiburg.de/en/study/international/welcome',
        ],
      },
      {
        headingEn: 'Audition structure, €50 registration fee, and consecutive vs non-consecutive Master’s fees',
        bodyEn:
          'Admission to the **8-semester Bachelor of Music** (with an optional 40-ECTS minor field starting in Semester 3 via an internal exam) and **4-semester Master of Music** depends on passing a rigorous artistic and theoretical **entrance examination** carrying a **€50 registration fee**:\n\n- **Practical audition:** Typically **15 minutes** (Bachelor) or **15–20 minutes** (Master) presenting three to four works in contrasting styles plus an etude where specified, supplemented for most non-keyboard/guitar/lute/accordion Bachelor majors by a **10-minute mandatory piano test** (two contrasting pieces), plus **ear training and music theory** (including melodic dictation).\n- **Deadlines:** Winter-semester applications close on **1 April** (Music Pedagogy and Elemental Music Pedagogy Master’s start in winter semester only); summer-semester audition pages list **1 November** in the summary box and **1 December** under receipt notes — always confirm the legally binding Matriculation Regulations for your exact instrument before filing.\n- **Master’s fee note:** HfM Freiburg notes that consecutive Master’s programmes carry no programme tuition fee (beyond semester Studierendenwerk social/registration fees), whereas **non-consecutive Master’s programmes** charge **€500 per semester**, and non-EU applicants should verify current Baden-Württemberg state tuition statutes.\n\nThis guide is general educational information, not financial or German immigration advice — verify exact German-language certificates, repertoire appendices, and Baden-Württemberg fee statutes on mh-freiburg.de.',
        sourceUrls: [
          'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music',
          'https://www.mh-freiburg.de/en/study/courses/master-of-music',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the main components of the University of Music Freiburg Bachelor entrance exam?',
        answerEn:
          'Bachelor candidates pay a €50 registration fee and complete a ~15-minute major-field audition (typically three to four contrasting works plus an etude where required), a ~10-minute required piano test (except specified keyboard/plucked/accordion majors), and ear-training and music-theory tests.',
        sourceUrls: ['https://www.mh-freiburg.de/en/study/courses/bachelor-of-music'],
      },
      {
        questionEn: 'How long are the Bachelor of Music, Master of Music, and Concert Exam programmes at HfM Freiburg?',
        answerEn:
          'HfM Freiburg publishes an 8-semester Bachelor of Music, a 4-semester Master of Music (consecutive or non-consecutive), and a 2- to 4-semester postgraduate Concert Exam / Master Class, alongside PhDs in musicology and music education.',
        sourceUrls: ['https://www.mh-freiburg.de/en/study/international/welcome'],
      },
    ],
    relatedExamSlugs: ['testdaf', 'dsh'],
    relatedCollegeSlugs: ['university-of-music-freiburg', 'university-of-education-freiburg', 'university-of-freiburg'],
    relatedGuideSlugs: ['university-of-education-freiburg-ph-freiburg-admission-guide', 'university-of-freiburg-admission-guide'],
    sources: [
      { label: 'University of Music Freiburg — About the University & Partner Alliances', url: 'https://www.mh-freiburg.de/en/university/general-information/about-the-university' },
      { label: 'University of Music Freiburg — International Welcome & Degree Overview', url: 'https://www.mh-freiburg.de/en/study/international/welcome' },
      { label: 'University of Music Freiburg — Bachelor of Music Major Fields & Audition Rules', url: 'https://www.mh-freiburg.de/en/study/courses/bachelor-of-music' },
      { label: 'University of Music Freiburg — Master of Music Audition Deadlines & Fee Rules', url: 'https://www.mh-freiburg.de/en/study/courses/master-of-music' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Music Freiburg audition', 'Hochschule für Musik Freiburg Bachelor Master', 'HfM Freiburg Concert Exam Germany'],
  },

  // ── 5. Europe — Bologna, Italy (Accademia di Belle Arti di Bologna) ───────
  {
    slug: 'accademia-di-belle-arti-di-bologna-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Accademia di Belle Arti di Bologna (ABABO) Admission Guide',
    descriptionEn:
      'Official guide to Italy’s state Accademia di Belle Arti di Bologna (est. 1804): Triennio & Biennio fine-arts/design diplomas, 5-year Restoration, AFAM doctoral tracks (DM 1366/2024), and Italian B1 test.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Heritage & Bologna sites', value: 'Inaugurated 1804 at Via delle Belle Arti 54, Bologna, with additional facilities at Via del Guasto 7/A & Villa Salina (Castel Maggiore)' },
      { label: 'AFAM degree levels', value: '3-year First-Cycle (Triennio), 2-year Second-Cycle (Biennio), 5-year single-cycle Conservation & Restoration, and PhD (DM 1366, 27 Aug 2024)' },
      { label: 'Studio disciplines', value: 'Painting, Sculpture, Decoration, Scenography, Printmaking, Comics & Illustration, Graphic/Product/Fashion Design, Cinema, Photography & Art Pedagogy' },
      { label: 'Admission prerequisites', value: 'Secondary-school diploma (Triennio) or Bachelor’s/Triennio (Biennio), Academy admission test, and Italian B1 language assessment for international entrants' },
    ],
    sections: [
      {
        headingEn: 'Historic AFAM fine-arts academy, 5-year Restoration, and 2024 doctoral authorization',
        bodyEn:
          'Inaugurated in **1804** in its original historic complex at **Via delle Belle Arti 54** in central Bologna (now complemented by teaching spaces at **Via del Guasto 7/A** and **Villa Salina** in Castel Maggiore), the **Accademia di Belle Arti di Bologna (ABABO)** is a state higher-education institution within Italy’s **AFAM** (Alta Formazione Artistica, Musicale e Coreutica) sector. Alongside traditional visual-arts studios in **Painting, Sculpture, Decoration, and Scenography**, ABABO awards reformed First-Cycle (**Triennio**, 3 years) and Second-Cycle (**Biennio**, 2 years) academic diplomas in **Printmaking (Grafica d’arte)**, **Comics and Illustration**, **Graphic Design**, **Product Design**, **Fashion Design**, **Cinema and Audiovisual Languages**, **Photography**, and **Art Communication and Pedagogy**.\n\nABABO also runs regulated **five-year single-cycle degrees in Conservation and Restoration**, and activated experimental **PhD (dottorato di ricerca)** programmes under Italian Ministerial Decree **No. 1366 (27 August 2024)**.',
        sourceUrls: [
          'https://www.ababo.it/academy-of-arts',
          'https://www.ababo.it/courses-and-subjects',
        ],
      },
      {
        headingEn: 'Admission test registration, minimum credentials, and B1 Italian language rules',
        bodyEn:
          'Before registering for ABABO’s mandatory **admission test (test di ammissione)** via the online portal on ababo.it (orientation queries route to **orientamento@ababo.it**), applicants must verify that they meet the legal academic floor: an upper-secondary school diploma for **Triennio** / single-cycle degrees, or a Bachelor’s / Triennio diploma for **Biennio** admission. Where seats remain after the main autumn testing window, ABABO publishes reopened autumn test registrations (for example, the 2026/2027 cycle reopened test registration from **19 to 26 October 2026**).\n\nBecause studio coursework and critiques run predominantly in Italian, international and non-EU applicants must satisfy ABABO’s **Italian language requirement (Level B1)** — passing either an approved certification or the academy’s language assessment / B1 make-up exam — alongside official Italian pre-enrolment and visa procedures where applicable. This guide is general educational information, not Italian immigration or financial advice — confirm current admission calls (bandi), portfolio rules, and tuition/scholarship guidelines directly on ababo.it.',
        sourceUrls: ['https://www.ababo.it/courses-and-subjects'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Accademia di Belle Arti di Bologna offer doctoral (PhD) programmes?',
        answerEn:
          'Yes. ABABO’s official study page documents experimental research doctoral courses (dottorati di ricerca) authorised under Italian Ministerial Decree No. 1366 of 27 August 2024 alongside its 3-year Triennio, 2-year Biennio, and 5-year Restoration diplomas.',
        sourceUrls: ['https://www.ababo.it/courses-and-subjects'],
      },
      {
        questionEn: 'What Italian language level does ABABO require for international applicants?',
        answerEn:
          'ABABO publishes Italian language requirements referencing Level B1 proficiency (including a dedicated Italian language exam for non-EU foreign applicants and a Level B1 language-deficit make-up examination).',
        sourceUrls: ['https://www.ababo.it/courses-and-subjects'],
      },
    ],
    relatedExamSlugs: ['cils', 'tolc'],
    relatedCollegeSlugs: ['accademia-di-belle-arti-di-bologna', 'conservatorio-di-musica-di-bologna', 'university-of-bologna'],
    relatedGuideSlugs: ['conservatorio-di-musica-bologna-admission-guide', 'how-to-get-admission-in-university-of-bologna'],
    sources: [
      { label: 'Accademia di Belle Arti di Bologna — Institutional History, Heritage & Bologna Campuses', url: 'https://www.ababo.it/academy-of-arts' },
      { label: 'Accademia di Belle Arti di Bologna — Studiare, Admission Tests, PhD & B1 Italian Rules', url: 'https://www.ababo.it/courses-and-subjects' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Accademia di Belle Arti di Bologna admission', 'ABABO Triennio Biennio Restoration Italy', 'Bologna state art academy B1 Italian'],
  },

  // ── 6. Europe — Bologna, Italy (Conservatorio di Musica G.B. Martini) ─────
  {
    slug: 'conservatorio-di-musica-bologna-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Conservatorio di Musica G.B. Martini Bologna Guide',
    descriptionEn:
      'Official guide to Bologna’s state AFAM music conservatoire at Piazza Rossini 2: 3-year First-Cycle Bachelor, 2-year Second-Cycle Master, First-Level Master courses, 11 discipline areas, and ECTS catalogue.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & sector', value: 'Piazza Rossini 2, 40126 Bologna, Italy — Italian state AFAM higher-education conservatoire (tel. +39 051 221483)' },
      { label: 'Academic degree tiers', value: 'First-Cycle 3-year Academic Degree (Bachelor), Second-Cycle 2-year Academic Degree (Master), and First-Level Master courses' },
      { label: 'Eleven musical departments', value: 'Voice & Musical Theatre, Early Music, Jazz, Electronic Music, Applied Music, Strings, Winds, Keyboard/Percussion, Chamber, Theory/Composition/Conducting & Pedagogy' },
      { label: 'Academic year rhythm', value: 'Runs early November to end of October (e.g., 3 Nov 2025 – 31 Oct 2026) with a late-February/early-March examination session' },
    ],
    sections: [
      {
        headingEn: 'Piazza Rossini state conservatoire, three AFAM tiers, and 11 musical disciplines',
        bodyEn:
          'Headquartered at **Piazza Rossini 2** in Bologna’s historic centre, the **Conservatorio di Musica Giovan Battista Martini** operates as a public Italian **AFAM** higher-education conservatoire holding an Erasmus+ ECHE charter. Its official ECTS course catalogue spans three formal higher-education tiers:\n\n- **First-Cycle Academic Degree (Triennio — 3 years, Bachelor equivalent)**\n- **Second-Cycle Academic Degree (Biennio — 2 years, Master equivalent)**\n- **First-Level Master Courses (postgraduate specialist programmes)**\n\nInstruction spans **eleven discipline groups** bridging historical repertoire and contemporary audio technologies: **Voice and Musical Theatre**, **Early Music (Musica antica)**, **Jazz**, **Electronic Music**, **Applied Music**, **Ensemble Music**, **Strings and Plucked Instruments**, **Wind Instruments**, **Keyboard and Percussion**, **Theory, Analysis, Composition and Conducting**, and **Music Pedagogy (Didattica della musica)**.',
        sourceUrls: [
          'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/',
          'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/',
        ],
      },
      {
        headingEn: 'Academic calendar, international mobility, and Bologna student logistics',
        bodyEn:
          'The conservatoire’s academic year runs from **early November through the end of October** (for instance, **3 November 2025 to 31 October 2026**), incorporating a dedicated winter examination pause in late February and early March (excluding the Department of New Musical Technologies and Languages) alongside standard Italian civic holidays and an August summer break. Prospective full-degree students sit instrument- or discipline-specific **entrance auditions** alongside upper-secondary or First-Cycle credential verification, while **Erasmus+ incoming exchange students** coordinate learning agreements and ECTS credits through the **Ufficio International**.\n\nInternational applicants planning relocation to Bologna can consult the conservatoire’s Practical Information hub covering arrival, cost of living, accommodation search, and medical assistance, alongside official Italian pre-enrolment and visa rules for non-EU nationals. This guide is general educational information, not Italian immigration or financial advice — verify current audition calls, Italian language bars, and tuition brackets directly on consbo.it.',
        sourceUrls: [
          'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/',
          'https://consbo.it/international/students-guide-course-catalogue/practical-information/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree cycles does the Conservatorio di Musica G.B. Martini di Bologna award?',
        answerEn:
          'Its official ECTS course catalogue lists First-Cycle 3-year Academic Degrees (Bachelor), Second-Cycle 2-year Academic Degrees (Master), and First-Level Master courses across eleven classical, early-music, jazz, electronic, and pedagogy disciplines.',
        sourceUrls: ['https://consbo.it/international/students-guide-course-catalogue/course-catalogue/'],
      },
      {
        questionEn: 'When does the academic year run at Conservatorio di Bologna?',
        answerEn:
          'The conservatoire’s academic calendar runs from early November to the end of October (3 November 2025 to 31 October 2026 in the published schedule), with a late-February to early-March exam session and August summer break.',
        sourceUrls: ['https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/'],
      },
    ],
    relatedExamSlugs: ['cils'],
    relatedCollegeSlugs: ['conservatorio-di-musica-di-bologna', 'accademia-di-belle-arti-di-bologna', 'university-of-bologna'],
    relatedGuideSlugs: ['accademia-di-belle-arti-di-bologna-admission-guide', 'how-to-get-admission-in-university-of-bologna'],
    sources: [
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — About Our Conservatoire & Calendar', url: 'https://consbo.it/international/students-guide-course-catalogue/about-our-conservatoire/' },
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — Course Catalogue & ECTS Tiers', url: 'https://consbo.it/international/students-guide-course-catalogue/course-catalogue/' },
      { label: 'Conservatorio di Musica G.B. Martini di Bologna — Practical Information for International Students', url: 'https://consbo.it/international/students-guide-course-catalogue/practical-information/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Conservatorio di Musica Bologna admission', 'G.B. Martini Bologna ECTS Bachelor Master', 'Italy AFAM music conservatoire Bologna'],
  },

  // ── 7. Canada — Hamilton, Ontario (triOS College — Hamilton Campus) ───────
  {
    slug: 'trios-college-hamilton-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'triOS College (Hamilton, Ontario) Admission Guide',
    descriptionEn:
      'Official guide to triOS College in Hamilton, Ontario (est. 1992, Ontario Career Colleges Act 2005): 37 career diplomas across 6 faculties, half-day classes, internships, and 20 Hughson St. S. campus.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Hamilton campus & registration', value: '20 Hughson Street South, Suite 800, Hamilton, ON L8N 2A1 (tel. 905-528-8972); registered under the Ontario Career Colleges Act, 2005 (est. 1992)' },
      { label: 'Six academic faculties', value: '37 diploma programmes across Business, Education, Technology, Healthcare, Law, and Supply Chain (on-campus, hybrid, remote & self-study)' },
      { label: 'Schedule & internships', value: 'Half-day class scheduling designed for work-study balance, paired with built-in workplace internships (e.g., 8-week Accounting; 12-week Addiction & Mental Health)' },
      { label: 'Campus clinical & test hubs', value: 'On-site Student Massage Clinic in downtown Hamilton plus Prometric and Pearson VUE testing centres across most triOS campuses' },
    ],
    sections: [
      {
        headingEn: 'Ontario Career College registration, downtown Hamilton campus, and six faculties',
        bodyEn:
          'Founded in **1992** across Ontario, **triOS College Business Technology Healthcare** is registered as a private career college under the **Ontario Career Colleges Act, 2005** and operates campuses in nine Ontario cities — including its downtown **Hamilton campus at 20 Hughson Street South, Suite 800** (steps from Gore Park), featuring classrooms, a **Student Massage Clinic**, and **Prometric and Pearson VUE** certification testing facilities offered at most triOS campuses.\n\nAcross **six faculties**, triOS offers **37 career-focused diploma programmes** spanning **Business** (Accounting and Payroll, Business Administration, Digital Marketing, Graphic Design), **Technology** (Cloud Administrator, Cybersecurity, Data Analysis and AI, Web/Mobile Development), **Healthcare** (Addiction and Mental Health Worker, Massage Therapy, Pharmacy Assistant, Personal Support Worker, Acupuncture Practitioner), **Law** (Paralegal, Law Clerk, Legal Assistant, Police Foundations), **Education** (Early Childhood Education), and **Supply Chain** (Logistics and Operations Management). Programmes run on **half-day schedules** across rolling start dates (on-campus, hybrid, remote online, or self-study) and embed workplace internships such as **8-week** accounting placements and **12-week** addiction and mental health internships.',
        sourceUrls: [
          'https://www.trios.com/about/',
          'https://www.trios.com/locations/hamilton/',
          'https://www.trios.com/programs-courses/',
        ],
      },
      {
        headingEn: 'Domestic vs international intake forms, OSAP updates, and Canadian regulatory checks',
        bodyEn:
          'triOS College separates prospective-student inquiries and admission workflows for **Canadian citizens and permanent residents** versus **international applicants** across its programme pages (general toll-free line **1-877-297-0777**; Hamilton campus **905-528-8972**). Certain regulated diplomas link directly to external professional registries — for instance, triOS notes that graduates of its **Acupuncture Practitioner for Healthcare Professionals** diploma are eligible to register with the **College of Traditional Chinese Medicine Practitioners and Acupuncturists of Ontario (CTCMPAO)**, and accounting diplomas connect to Canada’s bookkeeping certification pathway.\n\nBecause Ontario student-aid policy and federal Canadian international-student rules evolve frequently — triOS itself posted a student notice regarding **OSAP changes on 9 October 2026** — domestic learners should confirm current **OSAP** and bursary eligibility, and international applicants must verify current **Designated Learning Institution (DLI)** status, **IRCC study-permit rules**, and **Post-Graduation Work Permit (PGWP)** eligibility for private career colleges directly on canada.ca before signing an enrolment contract. This guide is general educational information, not financial or Canadian immigration advice.',
        sourceUrls: [
          'https://www.trios.com/about/',
          'https://www.trios.com/programs-courses/',
          'https://www.trios.com/programs-courses/business/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is triOS College’s Hamilton campus located and how is it regulated?',
        answerEn:
          'triOS College’s Hamilton campus sits in downtown Hamilton at 20 Hughson Street South, Suite 800, ON L8N 2A1; triOS College Business Technology Healthcare is registered as a career college under the Ontario Career Colleges Act, 2005.',
        sourceUrls: [
          'https://www.trios.com/about/',
          'https://www.trios.com/locations/hamilton/',
        ],
      },
      {
        questionEn: 'What study formats and faculties does triOS College offer?',
        answerEn:
          'triOS College publishes 37 career-focused diploma programmes across six faculties — Business, Education, Technology, Healthcare, Law, and Supply Chain — delivered via on-campus, hybrid, online remote, and online self-study formats with half-day classes and internships.',
        sourceUrls: ['https://www.trios.com/programs-courses/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['trios-college-hamilton', 'mcmaster-university', 'mohawk-college'],
    relatedGuideSlugs: ['mcmaster-university-admission-guide', 'mohawk-college-hamilton-admission-guide'],
    sources: [
      { label: 'triOS College — About Us & Ontario Career Colleges Act, 2005 Registration', url: 'https://www.trios.com/about/' },
      { label: 'triOS College — Hamilton Campus (20 Hughson St. S., Clinic & Testing Centres)', url: 'https://www.trios.com/locations/hamilton/' },
      { label: 'triOS College — 37 Career Diploma Programmes & Six Faculties', url: 'https://www.trios.com/programs-courses/' },
      { label: 'triOS College — Business Diploma Programmes & Domestic/International Inquiry Channels', url: 'https://www.trios.com/programs-courses/business/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['triOS College Hamilton Ontario admission', 'triOS College 20 Hughson Street South diplomas', 'Ontario career college Hamilton Canada'],
  },

  // ── 8. USA — San Antonio, Texas (The University of Texas at San Antonio) ──
  {
    slug: 'university-of-texas-at-san-antonio-utsa-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Texas at San Antonio (UTSA) Admission Guide',
    descriptionEn:
      'Official guide to The University of Texas at San Antonio (UT San Antonio): Texas’s 3rd-largest public research university, rolling UG admissions, AI/cybersecurity hubs, and its 6 Health Science Center schools.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institutional scale', value: 'Texas’s third-largest public research university (Tier One research) uniting UTSA colleges with UT Health San Antonio’s academic health center' },
      { label: 'Undergraduate timeline', value: 'Rolling admissions (no Early Decision or Early Action); applying by the priority deadline aligns with financial-aid & scholarship priority' },
      { label: 'Six Health Science schools', value: 'Long School of Medicine, Nursing, Dentistry, Graduate School of Biomedical Sciences, Health Professions (7 disciplines) & Kate Marmion Public Health' },
      { label: 'Research pillars', value: 'AI, cybersecurity & cybersecure manufacturing, energy security, sustainability, and biomedical discovery ($436.2M+ annual biomedical portfolio)' },
    ],
    sections: [
      {
        headingEn: 'Integrated Tier One public research university and six Health Science Center schools',
        bodyEn:
          '**The University of Texas at San Antonio (UT San Antonio)** is **Texas’s third-largest public research university**, combining comprehensive undergraduate and graduate colleges (spanning AI, cybersecurity, cybersecure manufacturing, energy security, sustainability, and liberal/professional degrees) with its integrated academic health center, **UT Health San Antonio**.\n\nWithin the Health Science Center, **six professional schools** offer nearly **70 degree specialties** plus pre- and post-baccalaureate certificates: the **Joe R. & Teresa Lozano Long School of Medicine**, **School of Nursing** (established 1969), **School of Dentistry**, **Graduate School of Biomedical Sciences** (anchored by the South Texas Research Facility), **School of Health Professions** (covering seven allied-health disciplines including Emergency Health Sciences, Medical Laboratory Sciences, Occupational Therapy, Physical Therapy, Physician Assistant Studies, Respiratory Care, Medical/Imaging Sciences, and Speech-Language Pathology), and the **Kate Marmion School of Public Health**.',
        sourceUrls: [
          'https://www.utsa.edu/about/',
          'https://uthscsa.edu/academics',
          'https://uthscsa.edu/university/about-us',
        ],
      },
      {
        headingEn: 'Rolling undergraduate admissions vs separate Health Science Center school portals',
        bodyEn:
          'Admission timelines at UT San Antonio split into three clear lanes:\n\n- **Undergraduate programmes (Freshman, Transfer, International, Returning, UT San Antonio Online):** Use **rolling admissions**, reviewing completed applications as received rather than holding decisions for a single release date. UT San Antonio does **not** offer Early Decision or Early Action, but strongly advises submitting by the **priority deadline** aligned with financial-aid and scholarship consideration.\n- **General Graduate programmes:** Timelines vary by department — some operate rolling review while others enforce fixed cohort deadlines published under each programme’s Application Deadlines tab.\n- **Health Science Center schools:** Each of the six health schools (Medicine, Nursing, Dentistry, Biomedical Sciences, Health Professions, and Public Health) operates its **own separate application and admissions process** with distinct prerequisites and clinical requirements.\n\nThis guide is general educational information, not financial, medical, or U.S. F-1/J-1 immigration advice — verify current application deadlines, Texas residency rules, and test policies directly on future.utsa.edu and uthscsa.edu.',
        sourceUrls: [
          'https://future.utsa.edu/admissions/',
          'https://uthscsa.edu/academics',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UT San Antonio offer Early Decision or Early Action for undergraduates?',
        answerEn:
          'No. UT San Antonio’s admissions FAQ confirms that undergraduate programmes use rolling admissions with no Early Decision or Early Action, though applying by the priority deadline maximises scholarship and financial-aid consideration.',
        sourceUrls: ['https://future.utsa.edu/admissions/'],
      },
      {
        questionEn: 'How do applicants apply to UT San Antonio’s Medicine, Dentistry, or Nursing programmes?',
        answerEn:
          'UT San Antonio states that each of its six Health Science Center schools (Long School of Medicine, Nursing, Dentistry, Biomedical Sciences, Health Professions, and Public Health) manages its own separate application and admissions process.',
        sourceUrls: ['https://future.utsa.edu/admissions/', 'https://uthscsa.edu/academics'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-texas-at-san-antonio', 'texas-a-and-m-university-san-antonio', 'san-antonio-college'],
    relatedGuideSlugs: ['texas-am-university-san-antonio-admission-guide', 'san-antonio-college-alamo-admission-guide'],
    sources: [
      { label: 'UT San Antonio — Admissions Overview, Rolling Timeline & Health Science Schools', url: 'https://future.utsa.edu/admissions/' },
      { label: 'UT San Antonio — About UT San Antonio & Institutional Research Mission', url: 'https://www.utsa.edu/about/' },
      { label: 'UT Health San Antonio — Six Health Science Schools & Degree Specialties', url: 'https://uthscsa.edu/academics' },
      { label: 'UT Health San Antonio — Academic Health Center Overview', url: 'https://uthscsa.edu/university/about-us' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UT San Antonio UTSA admission guide', 'UTSA rolling admissions Health Science Center', 'San Antonio Texas public research university'],
  },

  // ── 9. USA — San Antonio, Texas (Texas A&M University–San Antonio) ────────
  {
    slug: 'texas-am-university-san-antonio-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Texas A&M University–San Antonio Admission Guide',
    descriptionEn:
      'Official guide to Texas A&M University–San Antonio (A&M–SA): automatic first-year admission (top 35% rank or 3.0 GPA, test-free), transfer 2.0 GPA bar, $30 ApplyTexas fee, PSA pathway, and 63 programmes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Automatic first-year entry', value: 'Accredited U.S. high school graduates in the top 35% of class OR with >= 3.0/4.0 cumulative GPA qualify automatically (no SAT/ACT required)' },
      { label: 'Automatic transfer entry', value: '30+ transferable credits with >= 2.0/4.0 cumulative GPA and good standing at prior institutions (<= 29 credits also meet first-year criteria)' },
      { label: 'Application fee & PSA', value: '$30 first-year/transfer fee (waivers via ApplyTexas with documentation); participates in Texas A&M Program for System Admission (PSA)' },
      { label: 'Academic structure (63)', value: '39 undergraduate + 24 graduate programmes (incl. Ed.D. Educational Leadership) across Arts & Sciences, Business, Education & Graduate Studies' },
    ],
    sections: [
      {
        headingEn: 'Automatic first-year and transfer thresholds, $30 ApplyTexas fee, and PSA pathway',
        bodyEn:
          '**Texas A&M University–San Antonio (A&M–SA)** publishes transparent automatic-admission thresholds for undergraduate applicants filing through **ApplyTexas** (carrying a **$30** first-year and transfer application fee, with documented fee waivers accepted via ApplyTexas):\n\n- **First-Year automatic admission (SAT/ACT not required):** Graduates of an accredited U.S. high school who rank in the **top 35% of their graduating class** or achieve a **cumulative GPA of at least 3.0 on a 4.0 scale** qualify for automatic admission without submitting SAT or ACT scores. Applicants outside those bars can still be reviewed through alternative admissions pathways.\n- **Transfer automatic admission:** Applicants holding **30 or more transferable college credits** with a minimum **2.0/4.0 cumulative GPA** and eligibility to return to all prior institutions qualify automatically; students with **29 or fewer credits** must additionally satisfy first-year criteria.\n- **Program for System Admission (PSA):** Eligible freshmen may spend one year enrolled at A&M–SA under the Texas A&M System PSA track toward structured transfer progression into **Texas A&M University in College Station** upon fulfilling all programme milestones.',
        sourceUrls: ['https://www.tamusa.edu/admissions/index.html'],
      },
      {
        headingEn: 'Four academic colleges, 63 degree programmes, and Jaguar Promise planning',
        bodyEn:
          'A&M–SA organises its **39 undergraduate** and **24 graduate** programmes across four academic units: the **College of Arts and Sciences** (science, mathematics, social sciences, language, literature, and arts), the **College of Business** (housing bachelor’s degrees in accounting, **computer science**, **computer information systems**, finance, management, and marketing plus the **MBA** and **Master of Professional Accounting**), the **College of Education and Human Development** (baccalaureate, master’s, teacher certification, and a **Doctor of Education in Educational Leadership**), and the **College of Graduate Studies**.\n\nSelected programmes (including graduate degrees) offer online or hybrid formats alongside in-person San Antonio campus study, and eligible incoming students can explore institutional support such as **Jaguar Promise** alongside federal/Texas aid. International applicants follow dedicated documentation, credential-evaluation, and English-proficiency steps listed under A&M–SA International Admissions. This guide is general educational information, not financial or U.S. immigration advice — confirm current Spring, Summer, and Fall deadlines directly on tamusa.edu.',
        sourceUrls: [
          'https://www.tamusa.edu/academics/index.html',
          'https://www.tamusa.edu/admissions/index.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Texas A&M University–San Antonio require SAT or ACT scores for automatic admission?',
        answerEn:
          'No. A&M–SA’s Admissions FAQ confirms that SAT or ACT scores are not required for first-year applicants from accredited U.S. high schools who qualify automatically via top-35% class rank or a 3.0/4.0 cumulative GPA.',
        sourceUrls: ['https://www.tamusa.edu/admissions/index.html'],
      },
      {
        questionEn: 'What is the undergraduate application fee and GPA requirement for transfer students at A&M–SA?',
        answerEn:
          'The first-year and transfer application fee is $30 (fee waivers accepted through ApplyTexas with documentation), and transfer applicants with 30+ transferable credits qualify automatically with a 2.0/4.0 GPA and eligibility to return to prior schools.',
        sourceUrls: ['https://www.tamusa.edu/admissions/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['texas-a-and-m-university-san-antonio', 'university-of-texas-at-san-antonio', 'san-antonio-college'],
    relatedGuideSlugs: ['university-of-texas-at-san-antonio-utsa-admission-guide', 'san-antonio-college-alamo-admission-guide'],
    sources: [
      { label: 'Texas A&M University–San Antonio — Admissions Pathways, Automatic Bars & PSA', url: 'https://www.tamusa.edu/admissions/index.html' },
      { label: 'Texas A&M University–San Antonio — Four Academic Colleges & 63 Degree Programmes', url: 'https://www.tamusa.edu/academics/index.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Texas A&M San Antonio automatic admission 3.0 GPA', 'TAMUSA ApplyTexas $30 PSA pathway', 'San Antonio public state university'],
  },

  // ── 10. USA — San Antonio, Texas (San Antonio College — Alamo Colleges) ───
  {
    slug: 'san-antonio-college-alamo-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'San Antonio College (Alamo Colleges) Admission Guide',
    descriptionEn:
      'Official guide to San Antonio College (est. 1925, Aspen Prize winner): free GoApplyTexas.org filing, ACES registration across 3- to 16-week sessions, transfer core, Dual Credit, and AlamoONLINE.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Heritage & recognition', value: 'Founded 1925 (Alamo Colleges District) — oldest continually operating two-year college in Texas; 2021 Aspen Prize winner & 2025 Seal of Excelencia' },
      { label: 'Free filing & portal', value: 'Free online application via GoApplyTexas.org, followed by Certified Enrollment Coaches, academic advising, and ACES self-registration' },
      { label: 'Flexible session formats', value: '3-week to 16-week sessions delivered in person, online (AlamoONLINE), or Zoom across associate degrees, certificates & digital badges' },
      { label: 'Special populations', value: 'Dual Credit (ECHS, P-TECH, Alamo Academies), Early Admit (post-sophomore), Transient students, largest student-veteran body in Texas & F-1 track' },
    ],
    sections: [
      {
        headingEn: 'Texas’s oldest two-year public college, transfer core, and workforce credentials',
        bodyEn:
          'Founded in **1925** within the **Alamo Colleges District**, **San Antonio College (SAC)** is the oldest continually operating two-year public college in Texas and one of the largest single-campus community colleges in the United States. Nationally recognised with the **2021 Aspen Prize for Community College Excellence** and **2025 Seal of Excelencia recertification**, SAC also serves the **largest student-veteran population in Texas** (earning the Texas Veterans Commission Veteran Education Excellence Recognition Gold Award).\n\nAcademic pathways span **university-transfer core curricula** in the arts and sciences (supported by published Core Curriculum pathways and course-equivalency tools for transfer planning toward Texas public universities), career and technical associate degrees, workforce certificates, **digital badges**, **AlamoONLINE** distance learning, developmental college-readiness courses, and continuing education.',
        sourceUrls: [
          'https://www.alamo.edu/sac/about-sac/',
          'https://www.alamo.edu/sac/academics/',
        ],
      },
      {
        headingEn: 'Free GoApplyTexas.org filing, ACES registration, and payment deadlines',
        bodyEn:
          'Enrolling at San Antonio College starts with a **free online application at GoApplyTexas.org** (with a dedicated separate link on the enrollment hub for **international students**). New students work with **Certified Enrollment Coaches** and **Certified Academic Advisors** — or attend Tuesday 5:30 p.m. **Ace Your Journey** workshops in the Fletcher Administration Building (FAB) Welcome Center — before logging into the **ACES** portal to register for classes using their degree GPS/ISP plans across **3-week to 16-week terms** (avoiding CE/COM non-credit term codes for degree credit).\n\nSAC also runs formal pathways for **Dual Credit** high-school learners (ECHS, P-TECH, Alamo Academies), **Early Admit** students who have finished Grade 10 (sophomore year), and **Transient** university students taking single courses. Students must confirm financial aid coverage or make payment by the **2026–2027 Payment Calendar** deadlines to prevent automated class drops. This guide is general educational information, not financial or U.S. F-1 visa advice — verify current tuition rates, placement checks, and international enrolment rules on alamo.edu/sac.',
        sourceUrls: ['https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there an application fee to apply to San Antonio College?',
        answerEn:
          'No. San Antonio College’s enrollment guide states that applying via GoApplyTexas.org is free, after which students complete enrollment coaching, advising, and ACES course registration.',
        sourceUrls: ['https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/'],
      },
      {
        questionEn: 'What part-of-term session lengths does San Antonio College offer in ACES?',
        answerEn:
          'San Antonio College runs flexible parts of term ranging from 3-week to 16-week sessions in in-person, online (AlamoONLINE), and live-Zoom formats.',
        sourceUrls: [
          'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/',
          'https://www.alamo.edu/sac/academics/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts'],
    relatedCollegeSlugs: ['san-antonio-college', 'university-of-texas-at-san-antonio', 'texas-a-and-m-university-san-antonio'],
    relatedGuideSlugs: ['university-of-texas-at-san-antonio-utsa-admission-guide', 'texas-am-university-san-antonio-admission-guide'],
    sources: [
      { label: 'San Antonio College — About SAC (Founded 1925, Aspen Prize & Veterans)', url: 'https://www.alamo.edu/sac/about-sac/' },
      { label: 'San Antonio College — Academics, Core Curriculum & AlamoONLINE', url: 'https://www.alamo.edu/sac/academics/' },
      { label: 'San Antonio College — How to Enroll, GoApplyTexas & ACES Registration', url: 'https://www.alamo.edu/sac/admissions-aid/enrollment-checklists/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['San Antonio College Alamo Colleges enrollment', 'SAC GoApplyTexas ACES Texas transfer', 'Aspen Prize community college San Antonio'],
  },

  // ── 11. East & SE Asia — Sapporo, Japan (Sapporo City University) ─────────
  {
    slug: 'sapporo-city-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Sapporo City University Admission Guide',
    descriptionEn:
      'Official guide to municipal Sapporo City University (opened 2006): School of Design & School of Nursing interdisciplinary model, Master’s/PhD cohorts, 2026 Public Health/Midwifery course, and AIT Center.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Municipal founding', value: 'Opened April 2006 as a Sapporo municipal public university corporation (succeeding nursing [1965] and design [1991] colleges)' },
      { label: 'Two core faculties', value: 'School of Design (intake 90/yr; 381 UG students) & School of Nursing (intake 85/yr; 352 UG students — 733 UG total as of 1 May 2026)' },
      { label: 'Graduate & 2026 expansion', value: 'Master’s (36 intake/yr) & Doctoral (6/yr) Schools of Design & Nursing, AIT Center, plus April 2026 Public Health Nursing & Midwifery courses' },
      { label: 'Instruction & screening', value: 'Japanese-taught municipal public university admitting via SCU entrance examinations (verify current handbooks on scu.ac.jp)' },
    ],
    sections: [
      {
        headingEn: 'Interdisciplinary Design and Nursing mission in Sapporo’s municipal university',
        bodyEn:
          'Established as a public university corporation in **April 2006** by merging Sapporo’s municipal nursing college (1965) and municipal college of design/technology (1991), **Sapporo City University (SCU)** anchors its academic identity around a deliberate **Design × Nursing collaboration** rooted in human-centred living environments, healthcare innovation, and civic partnership with the City of Sapporo.\n\nAs of **1 May 2026**, official institutional disclosures report **733 undergraduate students** across its two schools — **School of Design** (annual intake **90**, plus selective Year-3 transfers; **381** enrolled) and **School of Nursing** (annual intake **85**; **352** enrolled) — backed by **82 full-time faculty** across Design, Nursing, and the **AIT Center** (established April 2022 to expand AI and information-technology integration), alongside a **Liberal Arts Center** opened in November 2024.',
        sourceUrls: [
          'https://www.scu.ac.jp/about/outline/feature/',
          'https://www.scu.ac.jp/about/outline/history/',
          'https://www.scu.ac.jp/about/outline/organization/',
        ],
      },
      {
        headingEn: 'Master’s, Doctoral, and 2026 Public Health / Midwifery admission pathways',
        bodyEn:
          'Beyond four-year bachelor’s degrees, SCU operates **Graduate Schools of Design and Nursing** at both **Master’s** (annual intake **18** each; 54 enrolled as of May 2026) and **Doctoral** levels (annual intake **3** each; 21 enrolled), promoting joint interdisciplinary research across aging-society welfare, community health, and urban design. In **April 2026**, following national public-health nursing school designation in September 2025, SCU launched a combined **Post-Graduate Nursing Specialised Course** offering both **Public Health Nursing** (intake 15) and **Midwifery** (intake 10) tracks.\n\nBecause undergraduate, graduate, and clinical nursing instruction runs in **Japanese**, applicants should verify current **Admissions Center** selection guidelines, entrance-examination schedules, Japanese-proficiency expectations, and fee tables directly on scu.ac.jp (SCU also publishes annual entrance-selection results in its yearly institutional report). This guide is general educational information, not financial or Japanese visa advice.',
        sourceUrls: [
          'https://www.scu.ac.jp/about/outline/history/',
          'https://www.scu.ac.jp/about/outline/organization/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which faculties and graduate schools operate at Sapporo City University?',
        answerEn:
          'Sapporo City University operates two undergraduate faculties — School of Design and School of Nursing — plus Master’s and Doctoral Graduate Schools in Design and Nursing, the AIT Center, and Post-Graduate Nursing Specialised tracks in Public Health Nursing and Midwifery.',
        sourceUrls: ['https://www.scu.ac.jp/about/outline/organization/'],
      },
      {
        questionEn: 'What are Sapporo City University’s published undergraduate annual intake capacities?',
        answerEn:
          'Official 1 May 2026 disclosures list annual undergraduate intakes of 90 students in the School of Design (plus limited Year-3 transfers) and 85 students in the School of Nursing (175 total).',
        sourceUrls: ['https://www.scu.ac.jp/about/outline/organization/'],
      },
    ],
    relatedExamSlugs: ['common-test-japan', 'jlpt', 'eju'],
    relatedCollegeSlugs: ['sapporo-city-university', 'sapporo-medical-university', 'hokkaido-university'],
    relatedGuideSlugs: ['sapporo-medical-university-admission-guide', 'hokkaido-kyushu-and-tsukuba-admission-guide'],
    sources: [
      { label: 'Sapporo City University — Philosophy, Design × Nursing Features & Graduate Mission', url: 'https://www.scu.ac.jp/about/outline/feature/' },
      { label: 'Sapporo City University — University History & 2026 Nursing Specialised Course', url: 'https://www.scu.ac.jp/about/outline/history/' },
      { label: 'Sapporo City University — Organisation, Intake Quotas & 1 May 2026 Enrolment Data', url: 'https://www.scu.ac.jp/about/outline/organization/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Sapporo City University Design Nursing', 'SCU Sapporo municipal university Japan', 'Sapporo City University graduate AIT Center'],
  },

  // ── 12. East & SE Asia — Sapporo, Japan (Sapporo Medical University) ──────
  {
    slug: 'sapporo-medical-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Sapporo Medical University Admission Guide',
    descriptionEn:
      'Official guide to Hokkaido’s sole public medical university (est. 1950): 6-year Medicine + Year-2 MD-PhD track, Health Sciences (Nursing, PT, OT), attached University Hospital, and central Sapporo campus.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Prefectural public identity', value: 'Hokkaido Public University Corporation Sapporo Medical University — Hokkaido’s sole public medical university (1945 predecessor; 1950 founding)' },
      { label: 'Two faculties, four tracks', value: 'School of Medicine (6-year MD + Year-2 MD-PhD research track) & School of Health Sciences (est. 1993: Nursing, Physical Therapy, Occupational Therapy)' },
      { label: 'Teaching hospital & campus', value: 'Ministry-designated Special Functioning Hospital (Hokkaido’s sole Advanced Critical Care Center); 2022 new campus, 3 min from Nishi-18-chome Station' },
      { label: 'International & language', value: 'Japanese-taught clinical medical/health curricula; overseas exchange partnerships across the USA, Canada, South Korea, China & Finland' },
    ],
    sections: [
      {
        headingEn: 'Hokkaido’s sole public medical university: 6-year Medicine, MD-PhD, and Health Sciences',
        bodyEn:
          'Tracing its roots to the **Hokkaido Prefectural Women’s Medical College (1945)** and opening in **1950** as Japan’s first post-war new-system medical university, **Sapporo Medical University** is **Hokkaido’s only public medical university**. In **1993**, it became the first university in Japan to establish a dedicated **School of Health Sciences**, and today it operates two faculties spanning **four interprofessional tracks**:\n\n- **School of Medicine (6-year curriculum):** Integrates early foundational sciences, clinical clerkships, and an optional **MD-PhD Programme** letting undergraduates launch graduate-level basic medical research starting in **Year 2**.\n- **School of Health Sciences (4-year curricula):** Trains future clinicians in **Nursing**, **Physical Therapy**, and **Occupational Therapy**, using joint four-department team-medicine curricula.\n\nLocated three minutes on foot from **Nishi-18-chome Subway Station** in central Sapporo (with a new main educational campus completed in **2022** featuring a 9-storey atrium, simulation centre, nursing labs, and 24-hour library), the university is paired directly with **Sapporo Medical University Hospital** — a Ministry-designated Special Functioning Hospital operating Hokkaido’s sole Advanced Critical Care Center and regional remote-ICU network.',
        sourceUrls: [
          'https://web.sapmed.ac.jp/jp/aboutus/',
          'https://web.sapmed.ac.jp/jp/school/medicine/index.html',
        ],
      },
      {
        headingEn: 'Entrance examination framework, clinical Japanese requirements, and global exchanges',
        bodyEn:
          'Admission into Sapporo Medical University’s undergraduate medical and allied-health programmes and graduate research schools follows the university’s published Japanese entrance-examination handbooks. Because patient clerkships and clinical medical/health curricula are conducted in **Japanese**, high-level academic and clinical Japanese fluency is indispensable for prospective applicants.\n\nEnrolled students also have access to international exchange and clinical-training agreements with partner universities in the **United States, Canada, South Korea, China, and Finland**. This guide is general educational information, not medical, licensing, or Japanese visa advice — verify current admission quotas, tuition fees, and exam handbooks directly on web.sapmed.ac.jp.',
        sourceUrls: [
          'https://web.sapmed.ac.jp/jp/aboutus/',
          'https://web.sapmed.ac.jp/jp/info/about.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate faculties and departments exist at Sapporo Medical University?',
        answerEn:
          'Sapporo Medical University comprises two faculties and four departments: the School of Medicine (6-year Medical Course, with an MD-PhD track starting in Year 2) and the School of Health Sciences (Nursing, Physical Therapy, and Occupational Therapy).',
        sourceUrls: [
          'https://web.sapmed.ac.jp/jp/aboutus/',
          'https://web.sapmed.ac.jp/jp/school/medicine/index.html',
        ],
      },
      {
        questionEn: 'Where is Sapporo Medical University located and what hospital is attached to it?',
        answerEn:
          'The university sits in central Sapporo three minutes on foot from Nishi-18-chome Subway Station alongside its attached Ministry-designated Sapporo Medical University Hospital, which houses Hokkaido’s sole Advanced Critical Care Center.',
        sourceUrls: ['https://web.sapmed.ac.jp/jp/aboutus/'],
      },
    ],
    relatedExamSlugs: ['common-test-japan', 'jlpt'],
    relatedCollegeSlugs: ['sapporo-medical-university', 'sapporo-city-university', 'hokkaido-university'],
    relatedGuideSlugs: ['sapporo-city-university-admission-guide', 'hokkaido-kyushu-and-tsukuba-admission-guide'],
    sources: [
      { label: 'Sapporo Medical University — Institutional Profile, Hospital, MD-PhD & 2022 Campus', url: 'https://web.sapmed.ac.jp/jp/aboutus/' },
      { label: 'Sapporo Medical University — School of Medicine 6-Year Curriculum Overview', url: 'https://web.sapmed.ac.jp/jp/school/medicine/index.html' },
      { label: 'Sapporo Medical University — Official Website & Institutional Governance Notice', url: 'https://web.sapmed.ac.jp/jp/info/about.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Sapporo Medical University Hokkaido', 'Sapporo Medical University MD-PhD Health Sciences', 'Japan public medical university Sapporo'],
  },

  // ── 13. Russia & CIS — Bukhara, Uzbekistan (Bukhara State University) ─────
  {
    slug: 'bukhara-state-university-bsu-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Bukhara State University (BSU) Admission Guide',
    descriptionEn:
      'Official guide to Bukhara State University (BukhSU) in Uzbekistan: two specialized research institutes, seven faculties (Law, Economics & Tourism, Philology, Languages, Audit), joint foreign programmes, and 2027 PhD intake.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & sector', value: 'Bukhara, Uzbekistan — multidisciplinary public state university (buxdu.uz) with Karakul Academic Lyceum & Center for Digital Learning' },
      { label: 'Two research institutes', value: 'Research Institute of Exact Sciences & Intelligent Engineering Technologies; Research Institute of Natural Sciences & Agro-Innovations' },
      { label: 'Seven academic faculties', value: 'Philology, Foreign Languages, Economics & Tourism, History, Law, Public Audit, and Sports & Arts' },
      { label: 'Degree & PhD pathways', value: 'Bachelor’s, Master’s (Magistracy), extramural/distance tracks, joint foreign university programmes, and 2027 Doctoral filing via daraja.ilmiy.uz' },
    ],
    sections: [
      {
        headingEn: 'Research institutes, seven faculties, and joint international degree programmes at BSU',
        bodyEn:
          '**Bukhara State University (BSU / BukhSU)** anchors multidisciplinary public higher education in Bukhara alongside specialist medical and pedagogical institutions. Its institutional structure combines **two dedicated research institutes** — the **Research Institute of Exact Sciences and Intelligent Engineering Technologies** (incorporating physics, mathematics, and information technologies) and the **Research Institute of Natural Sciences and Agro-Innovations** — with **seven teaching faculties**: **Philology**, **Foreign Languages**, **Economics and Tourism**, **History**, **Law**, **Public Audit**, and **Sports and Arts**.\n\nBSU also operates a dedicated **Department coordinating joint educational programmes with foreign higher education institutions**, an **Extramural Department**, a **Department of Magistracy (Master’s)**, a **Center for Digital Learning Technologies**, and the **Karakul Academic Lyceum**, alongside institutional sustainability and Net-Zero campus initiatives.',
        sourceUrls: [
          'https://buxdu.uz/en/about/',
          'https://buxdu.uz/en/4-faculties/78/78-faculty-of-physics-mathematics-and-information-technologies/',
          'https://buxdu.uz/en/14-faculty-of-economics-and-tourism/91/91-faculty-of-economics-and-tourism/',
          'https://buxdu.uz/en/4-faculties/9102/9102-faculty-of-law/',
        ],
      },
      {
        headingEn: 'Uzbekistan Bachelor’s/Master’s admissions, 2027 doctoral portal, and grant redistribution',
        bodyEn:
          'Domestic undergraduate and Master’s applicants enter BSU through **Uzbekistan’s national higher-education admission system**, competing for state-grant or contract-tuition seats across full-time, extramural, and distance tracks, with enrolled students subject to Uzbekistan’s published **Education Grant Redistribution Parameters** based on academic achievement index. For postgraduate research, BSU lists **Admission 2027** doctoral applications centrally through **daraja.ilmiy.uz** alongside university qualification-exam syllabi.\n\nInternational applicants pursuing regular or joint-degree tracks should coordinate foreign-credential recognition, language-of-instruction placement (Uzbek, Russian, or foreign-language philology/joint tracks), and Uzbekistan student-visa invitations through BSU’s **Department of International Cooperation**. This guide is general educational information, not financial or Uzbek immigration advice — verify current admission quotas, tuition contract rates, and daraja.ilmiy.uz closing dates directly on buxdu.uz.',
        sourceUrls: ['https://buxdu.uz/en/about/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which research institutes and faculties operate inside Bukhara State University?',
        answerEn:
          'BSU’s official structure lists two research institutes (Exact Sciences & Intelligent Engineering Technologies; Natural Sciences & Agro-Innovations) and seven faculties: Philology, Foreign Languages, Economics & Tourism, History, Law, Public Audit, and Sports & Arts.',
        sourceUrls: ['https://buxdu.uz/en/about/'],
      },
      {
        questionEn: 'Where are 2027 doctoral applications submitted for Bukhara State University?',
        answerEn:
          'BSU’s official site directs prospective doctoral candidates for Admission 2027 to Uzbekistan’s national doctoral portal at daraja.ilmiy.uz alongside university qualification exam programmes.',
        sourceUrls: ['https://buxdu.uz/en/about/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['bukhara-state-university', 'bukhara-state-pedagogical-institute', 'bukhara-state-medical-institute'],
    relatedGuideSlugs: ['bukhara-state-pedagogical-institute-buxdpi-admission-guide', 'bukhara-state-medical-institute-admission-guide'],
    sources: [
      { label: 'Bukhara State University — Institutional Structure, Faculties & 2027 Doctoral Admission', url: 'https://buxdu.uz/en/about/' },
      { label: 'Bukhara State University — Research Institute of Exact Sciences & Intelligent Engineering Technologies', url: 'https://buxdu.uz/en/4-faculties/78/78-faculty-of-physics-mathematics-and-information-technologies/' },
      { label: 'Bukhara State University — Faculty of Economics and Tourism', url: 'https://buxdu.uz/en/14-faculty-of-economics-and-tourism/91/91-faculty-of-economics-and-tourism/' },
      { label: 'Bukhara State University — Faculty of Law', url: 'https://buxdu.uz/en/4-faculties/9102/9102-faculty-of-law/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Bukhara State University admission Uzbekistan', 'BSU BukhSU faculties daraja.ilmiy.uz 2027', 'Uzbekistan public university Bukhara'],
  },

  // ── 14. Russia & CIS — Bukhara, Uzbekistan (Bukhara State Pedagogical Inst.)
  {
    slug: 'bukhara-state-pedagogical-institute-buxdpi-admission-guide',
    category: 'admissions',
    region: 'russia',
    audience: 'common',
    titleEn: 'Bukhara State Pedagogical Institute (BuxDPI) Guide',
    descriptionEn:
      'Official guide to Bukhara State Pedagogical Institute (BuxDPI) in Uzbekistan: six teacher-training faculties, HEMIS distance/academic management, 2026/27 educational grants, and 2027 PhD/DSc tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Specialist profile', value: 'Public teacher-training and pedagogical higher-education institute in Bukhara, Uzbekistan (buxdpi.uz/en/)' },
      { label: 'Six academic faculties', value: 'Exact & Natural Sciences, Preschool & Primary Education, Pedagogy & Social Sciences, Languages, Physical Culture, and Military Education' },
      { label: 'Academic & digital systems', value: 'Bachelor’s, Master’s, Basic Doctoral (PhD), Doctoral (DSc), HEMIS distance/monitoring system, Unilibrary & Academic Lyceum' },
      { label: '2026/27 grants & PhD 2027', value: 'Publishes 2026/2027 educational grant competition results/appeals and 2027 PhD/DSc entrance examination programmes under OAK norms' },
    ],
    sections: [
      {
        headingEn: 'Six pedagogical faculties bridging STEM teaching, early childhood, and language methodology',
        bodyEn:
          '**Bukhara State Pedagogical Institute (BuxDPI)** focuses exclusively on educator preparation and pedagogical research in Bukhara, distinct from Bukhara State University’s broad humanities, law, and audit portfolio. Its academic structure spans **six specialist faculties**:\n\n- **Faculty of Exact and Natural Sciences:** Chemistry, Mathematics & Informatics, Physics & Technological Education, and Biology & Geography.\n- **Faculty of Preschool and Primary Education:** Primary Education and Preschool Education pedagogy.\n- **Faculty of Pedagogy and Social Sciences:** General Pedagogy, Psychology, Social Sciences, and Music & Fine Arts.\n- **Faculty of Languages:** Uzbek Language & Literature, Russian Language & Literature, English Language & Literature, and Foreign Language Teaching Methodology.\n- **Faculty of Physical Culture** (Physical Education, Sports & Methodology) and **Faculty of Military Education** (Pre-Conscription Military Education).\n\nBuxDPI also runs an affiliated **Academic Lyceum** and integrates student records, distance learning, exam testing, and academic-transfer tracking inside Uzbekistan’s **HEMIS** digital platform alongside the national **Unilibrary** e-library.',
        sourceUrls: [
          'https://buxdpi.uz/en/',
          'https://buxdpi.uz/en/structure/department/7cb4d906-4780-4639-b6cf-2d758333e7d3/detail',
        ],
      },
      {
        headingEn: 'Educational grant competitions, Master’s study, and 2027 PhD / DSc doctoral admission',
        bodyEn:
          'Undergraduate and Master’s entrants apply through Uzbekistan’s centralised state university admission cycle and compete in institutional **Educational Grant Competitions** (with published **2026/2027** preliminary/final grant outcomes and an online grant-allocation appeal mechanism on buxdpi.uz). For research scholars, BuxDPI publishes **2027 Basic Doctoral (PhD) and Doctoral (DSc) entrance examination programmes** and scientific-council regulations aligned with Uzbekistan’s Supreme Attestation Commission (**OAK**).\n\nProspective international students and academic-transfer applicants should check teaching-language availability, foreign-diploma recognition rules, student-residence options, and Uzbek visa documentation directly with BuxDPI’s **International Cooperation Department** and Registrar’s Office. This guide is general educational information, not financial or Uzbek immigration advice — verify current admission dates and grant criteria directly on buxdpi.uz/en/.',
        sourceUrls: ['https://buxdpi.uz/en/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Bukhara State Pedagogical Institute differ academically from Bukhara State University?',
        answerEn:
          'BuxDPI specialises specifically in teacher training and educational sciences across six pedagogical faculties (Exact & Natural Sciences, Preschool & Primary, Pedagogy & Social Sciences, Languages, Physical Culture, and Pre-Conscription Military Education), whereas BSU is Bukhara’s multidisciplinary university covering Law, Audit, Tourism, and Engineering Research Institutes.',
        sourceUrls: ['https://buxdpi.uz/en/'],
      },
      {
        questionEn: 'Does BuxDPI offer doctoral (PhD and DSc) programmes in 2027?',
        answerEn:
          'Yes. BuxDPI’s official English portal publishes Basic Doctoral (PhD) and Doctoral (DSc) entrance exam programmes and commission conclusions for 2027 doctoral admission under OAK regulatory frameworks.',
        sourceUrls: ['https://buxdpi.uz/en/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['bukhara-state-pedagogical-institute', 'bukhara-state-university', 'bukhara-state-medical-institute'],
    relatedGuideSlugs: ['bukhara-state-university-bsu-admission-guide', 'bukhara-state-medical-institute-admission-guide'],
    sources: [
      { label: 'Bukhara State Pedagogical Institute — Official English Portal, Six Faculties, Grants & 2027 PhD/DSc', url: 'https://buxdpi.uz/en/' },
      { label: 'Bukhara State Pedagogical Institute — Institutional Structure & Administration', url: 'https://buxdpi.uz/en/structure/department/7cb4d906-4780-4639-b6cf-2d758333e7d3/detail' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Bukhara State Pedagogical Institute BuxDPI', 'Uzbekistan pedagogical university HEMIS grants', 'BuxDPI 2027 PhD DSc Bukhara'],
  },

  // ── 15. India — Dhanbad, Jharkhand (BIT Sindri) ───────────────────────────
  {
    slug: 'bit-sindri-dhanbad-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'BIT Sindri (Dhanbad) Admission Guide',
    descriptionEn:
      'Official guide to BIT Sindri, Jharkhand’s state engineering institute in Dhanbad: JCECEB B.Tech & 10% Lateral Entry counselling, 10 engineering branches, M.Tech GATE/non-GATE & Ph.D. written test/interview rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & governance', value: 'Sindri, Dhanbad, Jharkhand, India — Government of Jharkhand public engineering institute (AICTE/NBA/UGC approved)' },
      { label: 'B.Tech & Lateral Entry', value: 'All B.Tech seats allotted via JCECEB (Jharkhand Combined Entrance Competitive Examination Board); 10% lateral-entry seats in Semester 3 for diploma holders' },
      { label: 'Ten engineering branches', value: 'Mechanical, Production & Industrial, Electrical, Metallurgical, Chemical, Civil, ECE, Mining, Computer Science & Engineering, and IT' },
      { label: 'M.Tech & Ph.D. criteria', value: '60% marks/CGPA (55% SC/ST) in relevant B.E./B.Tech (M.Tech) or M.E./M.Tech (Ph.D.) + institute written test/interview; valid GATE gets AICTE/Govt stipend' },
    ],
    sections: [
      {
        headingEn: 'JCECEB B.Tech counselling, 10% Lateral Entry, and ten core engineering departments',
        bodyEn:
          '**BIT Sindri** is the Government of Jharkhand’s public engineering institute in Sindri, Dhanbad, organised across **ten engineering departments** — **Mechanical**, **Production & Industrial**, **Electrical**, **Metallurgical**, **Chemical**, **Civil**, **Electronics & Communication**, **Mining**, **Computer Science & Engineering**, and **Information Technology** — backed by five science and humanities departments (**Physics**, **Chemistry**, **Mathematics**, **Geology**, and **Humanities**).\n\nUnder BIT Sindri’s published admission procedure, **all B.Tech first-semester admissions** are allotted through **JCECEB** (Jharkhand Combined Entrance Competitive Examination Board, Ranchi), including multi-round and special-round counselling sessions (for example, Session 2026–27 special-round counselling in September 2026). Engineering diploma holders compete separately through JCECEB **3rd-semester Lateral Entry** counselling, where lateral-entry intake equals **10% of normal seats** across branches.',
        sourceUrls: [
          'https://www.bitsindri.ac.in/admission-procedure/',
          'https://www.bitsindri.ac.in/admission/',
        ],
      },
      {
        headingEn: 'M.Tech and Ph.D. (Engineering) GATE stipend priority and annual fee notices',
        bodyEn:
          'Postgraduate **M.Tech** and **Ph.D. (Engineering)** admissions are administered directly by BIT Sindri via an **institute written test and interview**:\n\n- **Minimum academic bar:** **60% marks or equivalent CGPA** (**55%** for SC/ST candidates) in a recognised **B.E./B.Tech** (for M.Tech) or **M.E./M.Tech** (for Ph.D.) in a relevant discipline.\n- **GATE stipend & non-GATE fallback:** Candidates holding a **valid GATE score** qualify for the monthly **AICTE / Government-approved stipend**. For M.Tech, if seats remain unfilled after GATE-qualified counselling, BIT Sindri explicitly considers **waiting-list non-GATE candidates** on merit without the monthly stipend.\n\nBIT Sindri publishes official annual **B.Tech & M.Tech Fee Structure** schedules (including Session **2026–27**) on bitsindri.ac.in/fee-structure/. This guide is general educational information, not financial or state-counselling advice — verify current JCECEB counselling rules, reservation criteria, and semester fee circulars directly on bitsindri.ac.in and the official JCECEB portal.',
        sourceUrls: [
          'https://www.bitsindri.ac.in/admission-procedure/',
          'https://www.bitsindri.ac.in/admission/',
          'https://www.bitsindri.ac.in/fee-structure/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are B.Tech and Lateral Entry seats filled at BIT Sindri?',
        answerEn:
          'BIT Sindri fills all B.Tech first-semester seats and 3rd-semester diploma Lateral Entry seats (10% of normal branch intake) through counselling conducted by the Jharkhand Combined Entrance Competitive Examination Board (JCECEB).',
        sourceUrls: ['https://www.bitsindri.ac.in/admission-procedure/'],
      },
      {
        questionEn: 'Can non-GATE applicants be admitted to M.Tech at BIT Sindri?',
        answerEn:
          'Yes. While valid GATE holders receive priority and AICTE/Government monthly stipends, BIT Sindri’s admission procedure states that unfilled M.Tech seats may be offered to non-GATE candidates on merit without a monthly stipend.',
        sourceUrls: [
          'https://www.bitsindri.ac.in/admission-procedure/',
          'https://www.bitsindri.ac.in/admission/',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['bit-sindri', 'iit-ism-dhanbad', 'binod-bihari-mahto-koyalanchal-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-ism-dhanbad', 'bbmku-dhanbad-admission-guide'],
    sources: [
      { label: 'BIT Sindri — Official B.Tech, Lateral Entry, M.Tech & Ph.D. Admission Procedure', url: 'https://www.bitsindri.ac.in/admission-procedure/' },
      { label: 'BIT Sindri — Admissions & JCECEB 2026–27 Counselling Notices', url: 'https://www.bitsindri.ac.in/admission/' },
      { label: 'BIT Sindri — B.Tech & M.Tech Fee Structure Archive (incl. 2026–27)', url: 'https://www.bitsindri.ac.in/fee-structure/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['BIT Sindri Dhanbad JCECEB admission', 'BIT Sindri M.Tech GATE non-GATE Jharkhand', 'BIT Sindri 10 percent lateral entry'],
  },

  // ── 16. India — Dhanbad, Jharkhand (BBMKU Dhanbad) ────────────────────────
  {
    slug: 'bbmku-dhanbad-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Binod Bihari Mahto Koyalanchal University (BBMKU) Guide',
    descriptionEn:
      'Official guide to Binod Bihari Mahto Koyalanchal University (BBMKU), Dhanbad (est. 2017): 28 PG departments, 60+ constituent & affiliated colleges across Dhanbad & Bokaro, M.Sc/M.Com intakes, and Ph.D. rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Statutory founding', value: 'Established by Jharkhand Govt. Notification (23 Mar 2017; Gazette No. 216, 11 Apr 2017), headquartered in Dhanbad, Jharkhand' },
      { label: 'Affiliated network', value: '13 Constituent Colleges, 23 Affiliated Colleges, 23 B.Ed. Colleges, 3 Law, 2 Nursing, 1 Medical & 1 Pharmacy College across Dhanbad & Bokaro' },
      { label: 'Student & PG scale', value: '30,000+ annual UG & PG enrolments, 28 Postgraduate Departments, and 200+ active Ph.D. research scholars' },
      { label: 'Published PG & Ph.D. rules', value: '2-year (4-sem) M.Sc (e.g., Math 192, Physics 112, Chem 96, Botany 56, Geology/Env Sci 32) & M.Com (240); Ph.D. via NET or Entrance Test' },
    ],
    sections: [
      {
        headingEn: 'Dhanbad and Bokaro state university network across 28 postgraduate departments',
        bodyEn:
          'Created by **Government of Jharkhand Gazette Notification No. 216 (11 April 2017)** with its campus headquarters in **Dhanbad**, **Binod Bihari Mahto Koyalanchal University (BBMKU)** serves as the comprehensive affiliating public state university for **Dhanbad and Bokaro districts**. Unlike Dhanbad’s dedicated engineering institutes (IIT ISM and BIT Sindri), BBMKU enrols **more than 30,000 students annually** across general arts, sciences, commerce, education, law, and healthcare.\n\nIts academic network encompasses **28 university Postgraduate Departments** alongside **13 constituent colleges**, **23 affiliated colleges**, **23 B.Ed. teacher-education colleges**, **3 law colleges**, **2 nursing colleges**, **1 medical college**, and **1 pharmacy college**, together with **over 200 Ph.D. research scholars**.',
        sourceUrls: ['https://bbmku.ac.in/about'],
      },
      {
        headingEn: 'Published M.Sc / M.Com department intakes, eligibility, and NET / Ph.D. entrance routes',
        bodyEn:
          'BBMKU’s faculty disclosures detail exact **two-year (four-semester)** postgraduate capacities and prerequisites across its Science and Commerce & Management faculties:\n\n- **Faculty of Science (M.Sc):** **Mathematics** (intake **192**, B.Sc Math Hons), **Physics** (intake **112**, B.Sc Physics Hons), **Chemistry** (intake **96**, B.Sc Chemistry Hons), **Botany** (intake **56**, B.Sc Botany Hons), **Life Science** (intake **48**), **Geology** (intake **32**, B.Sc Geology), and **Environmental Science & Disaster Management** (intake **32**, B.Sc in basic science such as Zoology, Botany, Physics, or Chemistry).\n- **Faculty of Commerce & Management:** **M.Com** (intake **240**, requiring B.Com Honours).\n- **Doctoral (Ph.D.) eligibility:** Across Science and Commerce departments, candidates qualify via **NET qualification** or BBMKU’s university **Ph.D. Entrance Test**.\n\nProspective undergraduate, postgraduate, and doctoral applicants should follow BBMKU’s official admission notices on bbmku.ac.in. This guide is general educational information, not financial or counselling advice — confirm current eligibility rules, seat intakes, reservation rosters, and admission schedules directly on bbmku.ac.in.',
        sourceUrls: [
          'https://bbmku.ac.in/faculty_details/Science',
          'https://bbmku.ac.in/faculty_details/Commerce',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which districts and colleges fall under Binod Bihari Mahto Koyalanchal University?',
        answerEn:
          'Headquartered in Dhanbad, BBMKU spans Dhanbad and Bokaro districts of Jharkhand with 28 postgraduate departments plus 13 constituent, 23 affiliated, 23 B.Ed., 3 law, 2 nursing, 1 medical, and 1 pharmacy college.',
        sourceUrls: ['https://bbmku.ac.in/about'],
      },
      {
        questionEn: 'How do candidates qualify for Ph.D. admission at BBMKU Dhanbad?',
        answerEn:
          'BBMKU’s official Science and Commerce faculty pages specify Ph.D. eligibility through national NET qualification or BBMKU’s Ph.D. Entrance Test.',
        sourceUrls: [
          'https://bbmku.ac.in/faculty_details/Science',
          'https://bbmku.ac.in/faculty_details/Commerce',
        ],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'ugc-net'],
    relatedCollegeSlugs: ['binod-bihari-mahto-koyalanchal-university', 'bit-sindri', 'iit-ism-dhanbad'],
    relatedGuideSlugs: ['bit-sindri-dhanbad-admission-guide', 'how-to-get-admission-in-iit-ism-dhanbad'],
    sources: [
      { label: 'BBMKU Dhanbad — About University, Gazette Notification 2017 & College Network', url: 'https://bbmku.ac.in/about' },
      { label: 'BBMKU Dhanbad — Faculty of Science M.Sc Intakes, Eligibility & Ph.D. Criteria', url: 'https://bbmku.ac.in/faculty_details/Science' },
      { label: 'BBMKU Dhanbad — Faculty of Commerce & Management M.Com Intake & Ph.D. Criteria', url: 'https://bbmku.ac.in/faculty_details/Commerce' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['BBMKU Dhanbad admission guide', 'Binod Bihari Mahto Koyalanchal University PG M.Sc M.Com', 'Jharkhand state university Dhanbad Bokaro'],
  },
];
