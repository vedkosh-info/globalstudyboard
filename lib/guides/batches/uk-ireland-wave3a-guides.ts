import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Close-Out Dedicated Admission Guides for UK & Ireland (18 guides)
// (Completes 64/66 = 97.0% guided in uk-ireland; UCD & Durham withheld under WAF 403)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const UK_IRELAND_WAVE3A_GUIDES: Guide[] = [
  {
    slug: 'glasgow-school-of-art-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'The Glasgow School of Art (GSA) Admission Guide',
    descriptionEn:
      'Applying to The Glasgow School of Art in Garnethill, Scotland: UCAS & GSA Digital Portfolio uploads, Mackintosh Architecture, direct PG & UK Student visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four specialist studio schools in Garnethill, Glasgow (1845)',
        bodyEn:
          'Founded in 1845 in central Glasgow (with an additional Highlands & Islands studio campus in Forres), The Glasgow School of Art (GSA) delivers University of Glasgow-validated honours, master’s, and doctoral degrees across the School of Fine Art, School of Design, Mackintosh School of Architecture, and School of Innovation and Technology.',
        sourceUrls: [
          'https://www.gsa.ac.uk/about/about-the-gsa',
          'https://www.gsa.ac.uk/study-at-the-gsa/international',
        ],
      },
      {
        headingEn: 'UK undergraduate UCAS entry & the GSA Digital Portfolio portal',
        audience: 'domestic',
        bodyEn:
          'Scottish and rest-of-UK undergraduate applicants submit their UCAS form using Scottish Highers, A-Levels, Foundation Diplomas, or IB scores, then upload a curated Digital Portfolio and Portfolio Statement to GSA’s separate Digital Portfolio portal for studio degrees (Product Design Engineering — delivered jointly with the University of Glasgow — is assessed without a studio portfolio).',
        sourceUrls: ['https://www.gsa.ac.uk/study-at-the-gsa/undergraduate-degrees/how-to-apply'],
      },
      {
        headingEn: 'Direct rolling postgraduate applications, UKVI SELT & CAS',
        bodyEn:
          'Applicants for MLitt, MDes, MRes, MSc, MArch, and PhD study apply directly online to GSA on a rolling basis, supplying transcripts, references, a Digital Portfolio, and a 500-word Portfolio Statement where required.\n\nInternational undergraduates apply via UCAS and postgraduates apply directly to GSA, providing UKVI-approved English test scores (such as IELTS for UKVI SELT) prior to CAS issuance for the UK Student visa. Rules change frequently — verify portfolio specifications and visa rules on `gsa.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.gsa.ac.uk/study-at-the-gsa/postgraduate-degrees/how-to-apply',
          'https://www.gsa.ac.uk/study-at-the-gsa/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which GSA undergraduate degree does not require a studio Digital Portfolio?',
        answerEn:
          'BEng/MEng Product Design Engineering does not require a GSA Digital Portfolio upload; all other undergraduate studio courses assess both UCAS credentials and the Digital Portfolio + Statement.',
        sourceUrls: ['https://www.gsa.ac.uk/study-at-the-gsa/undergraduate-degrees/how-to-apply'],
      },
      {
        questionEn: 'How do postgraduate applicants submit work to The Glasgow School of Art?',
        answerEn:
          'Postgraduate taught and research candidates apply directly through GSA’s online portal (not UCAS) and upload a Digital Portfolio plus a 500-word Portfolio Statement where specified.',
        sourceUrls: ['https://www.gsa.ac.uk/study-at-the-gsa/postgraduate-degrees/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['scottish-highers', 'a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['glasgow-school-of-art', 'university-of-glasgow', 'royal-conservatoire-of-scotland'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-glasgow',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'About the GSA & Four Schools — The Glasgow School of Art', url: 'https://www.gsa.ac.uk/about/about-the-gsa' },
      { label: 'Undergraduate How to Apply & Digital Portfolio — GSA', url: 'https://www.gsa.ac.uk/study-at-the-gsa/undergraduate-degrees/how-to-apply' },
      { label: 'Postgraduate Taught How to Apply — GSA', url: 'https://www.gsa.ac.uk/study-at-the-gsa/postgraduate-degrees/how-to-apply' },
      { label: 'International Study (1845) — The Glasgow School of Art', url: 'https://www.gsa.ac.uk/study-at-the-gsa/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Glasgow School of Art admission', 'GSA Digital Portfolio UCAS', 'Mackintosh School of Architecture entry', 'GSA postgraduate'],
    tags: ['studying-art-design-and-architecture-uk-ireland', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'royal-conservatoire-of-scotland-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Royal Conservatoire of Scotland (RCS) Admission Guide',
    descriptionEn:
      'Step-by-step guide to the Royal Conservatoire of Scotland in Glasgow: UCAS Conservatoires vs UCAS Undergraduate routes, auditions & international visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Music, Drama, Dance, Production & Screen in Glasgow (1847)',
        bodyEn:
          'Tracing its heritage to the Glasgow Athenaeum founded in 1847 across Renfrew Street and Wallace Studios in central Glasgow, the Royal Conservatoire of Scotland (RCS) trains performers and production artists across Music, Musical Theatre, Acting, Modern Ballet, Contemporary Performance, Production Arts & Design, Filmmaking, and BEd (Music) with Honours.',
        sourceUrls: [
          'https://www.rcs.ac.uk/about/our-history/',
          'https://www.rcs.ac.uk/study/',
        ],
      },
      {
        headingEn: 'Choosing UCAS Conservatoires vs UCAS Undergraduate & auditions',
        audience: 'domestic',
        bodyEn:
          'Application platform depends on discipline: Music (BMus, MMus, MA) and Drama/Dance performance programmes generally apply through **UCAS Conservatoires** (whose main music deadline falls in early October), whereas selected production, screen, or BEd pathways use **UCAS Undergraduate** as listed on each course page — every track centres selection on a practical audition, portfolio, or interview alongside Scottish Highers / A-Levels.',
        sourceUrls: ['https://www.rcs.ac.uk/study/how-to-apply/'],
      },
      {
        headingEn: 'Overseas / recorded auditions, English standards & UK Student visa',
        audience: 'international',
        bodyEn:
          'International performers apply via UCAS Conservatoires / RCS portals and complete auditions in Glasgow, at RCS international audition hubs, or by digital video upload via Acceptd.\n\nAdmitted overseas students satisfy programme-specific IELTS / UKVI SELT thresholds and financial documentation to receive a CAS for the UK Student visa. Rules change frequently — verify October/January audition deadlines on `rcs.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.rcs.ac.uk/study/how-to-apply/',
          'https://www.rcs.ac.uk/study/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all Royal Conservatoire of Scotland degrees use the January UCAS deadline?',
        answerEn:
          'No. Programmes routed through UCAS Conservatoires (particularly Music) close earlier in October, whereas Drama/Dance/Production/Film deadlines vary by course on `rcs.ac.uk/study/how-to-apply/`.',
        sourceUrls: ['https://www.rcs.ac.uk/study/how-to-apply/'],
      },
      {
        questionEn: 'Can international applicants audition for RCS without flying to Scotland?',
        answerEn:
          'Yes. Depending on discipline, RCS offers recorded video submissions (Acceptd) and selected overseas audition centres alongside live Glasgow auditions.',
        sourceUrls: ['https://www.rcs.ac.uk/study/international-students/'],
      },
    ],
    relatedExamSlugs: ['scottish-highers', 'a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['royal-conservatoire-of-scotland', 'glasgow-school-of-art', 'royal-northern-college-of-music'],
    relatedGuideSlugs: [
      'glasgow-school-of-art-admission-guide',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Our History (1847) — Royal Conservatoire of Scotland', url: 'https://www.rcs.ac.uk/about/our-history/' },
      { label: 'Study Here: Music, Drama, Dance, Production & Screen — RCS', url: 'https://www.rcs.ac.uk/study/' },
      { label: 'How to Apply — Royal Conservatoire of Scotland', url: 'https://www.rcs.ac.uk/study/how-to-apply/' },
      { label: 'International Students — Royal Conservatoire of Scotland', url: 'https://www.rcs.ac.uk/study/international-students/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Royal Conservatoire of Scotland admission', 'RCS UCAS Conservatoires audition', 'RCS Musical Theatre Music Glasgow', 'RCS international'],
    tags: ['scotland-wales-northern-ireland-study', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'royal-northern-college-of-music-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Royal Northern College of Music (RNCM) Admission Guide',
    descriptionEn:
      'Joining the Royal Northern College of Music on Manchester’s Oxford Road: two-part UCAS Conservatoires + Acceptd audition process, Popular Music & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Conservatoire schools along Manchester’s Oxford Road corridor',
        bodyEn:
          'Situated on Oxford Road in Manchester, the Royal Northern College of Music (RNCM) organises performance and composition training across Composition, Keyboard Studies, Strings, Vocal Studies & Opera, Wind, Brass & Percussion, Popular Music, Conducting, Chamber Music, and Music Education.',
        sourceUrls: [
          'https://www.rncm.ac.uk/about/',
          'https://www.rncm.ac.uk/study/schools-and-departments/',
        ],
      },
      {
        headingEn: 'Mandatory two-step application: UCAS Conservatoires + Acceptd',
        audience: 'domestic',
        bodyEn:
          'Both undergraduate (BMus Honours, four-year BA Popular Music, Joint MusB/BMus with the University of Manchester) and graduate (MMus, MPerf, PGDip) applicants complete **two linked submissions**: first registering on **UCAS Conservatoires** (opening in July, with the main Conservatoires deadline in early October) and second uploading audition materials / booking their live Manchester audition on **Acceptd**.',
        sourceUrls: ['https://www.rncm.ac.uk/study/apply/how-to-apply/'],
      },
      {
        headingEn: 'Doctoral research, recorded overseas auditions & UKVI requirements',
        audience: 'international',
        bodyEn:
          'International musicians submit via UCAS Conservatoires plus Acceptd, choosing between live Manchester auditions, international audition venues, or full video auditions (doctoral MPhil/PhD applicants submit research proposals as specified on RNCM’s research pages).\n\nNon-UK offer-holders meet RNCM’s CEFR B2 / IELTS for UKVI SELT requirements to obtain a CAS for the UK Student visa. Verify annual repertoire lists on `rncm.ac.uk` before recording.',
        sourceUrls: [
          'https://www.rncm.ac.uk/study/apply/how-to-apply/',
          'https://www.rncm.ac.uk/study/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is submitting on UCAS Conservatoires alone enough to apply to RNCM?',
        answerEn:
          'No. Every RNCM applicant must submit both a UCAS Conservatoires application and a separate audition/portfolio registration on Acceptd.',
        sourceUrls: ['https://www.rncm.ac.uk/study/apply/how-to-apply/'],
      },
      {
        questionEn: 'When does the main UCAS Conservatoires window close for RNCM?',
        answerEn:
          'Applications open in July and the main UCAS Conservatoires music deadline falls in early October of the year preceding entry.',
        sourceUrls: ['https://www.rncm.ac.uk/study/apply/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['royal-northern-college-of-music', 'university-of-manchester', 'royal-conservatoire-of-scotland'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-manchester',
      'royal-conservatoire-of-scotland-admission-guide',
    ],
    sources: [
      { label: 'About the RNCM — Royal Northern College of Music', url: 'https://www.rncm.ac.uk/about/' },
      { label: 'Schools of Study & Departments — RNCM', url: 'https://www.rncm.ac.uk/study/schools-and-departments/' },
      { label: 'How to Apply (UCAS Conservatoires & Acceptd) — RNCM', url: 'https://www.rncm.ac.uk/study/apply/how-to-apply/' },
      { label: 'International Students — Royal Northern College of Music', url: 'https://www.rncm.ac.uk/study/international-students/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['RNCM admission guide', 'Royal Northern College of Music Acceptd', 'RNCM Popular Music Manchester', 'RNCM UCAS Conservatoires'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'university-academy-92-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'University Academy 92 (UA92) Manchester Admission Guide',
    descriptionEn:
      'Applying to University Academy 92 (UA92) at Old Trafford, Manchester: Lancaster University-awarded degrees, multiple annual start dates, UCAS & international routes.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Old Trafford campus & Lancaster University-awarded degrees',
        bodyEn:
          'Co-founded in Old Trafford, Manchester by Lancaster University and the Class of ’92, University Academy 92 (UA92) delivers undergraduate degrees, accelerated two-year honours tracks, and Certificates of Higher Education awarded academically by **Lancaster University** across four Worlds: Business, Digital (Computer Science, Cyber Security, Data), Media, and Sport — structured in fixed morning-or-afternoon block timetables with no traditional end-of-year exams on most modules.',
        sourceUrls: [
          'https://ua92.ac.uk/about-ua92/our-founders/lancaster-university/',
          'https://ua92.ac.uk/study-with-us/undergraduate/courses/',
        ],
      },
      {
        headingEn: 'UK UCAS applications & multiple start dates across the year',
        audience: 'domestic',
        bodyEn:
          'UK home students apply via UCAS using A-Levels, BTECs, T-Levels, or Access qualifications — choosing between UA92’s multiple intake points across the academic year (such as September, November, January, or Spring cohorts depending on the course) and accessing Student Finance England tuition/maintenance loans.',
        sourceUrls: ['https://ua92.ac.uk/study-with-us/undergraduate/apply-to-ua92/how-to-apply/'],
      },
      {
        headingEn: 'International UCAS / pathway entry, multiple intakes & Student visas',
        audience: 'international',
        bodyEn:
          'International school-leavers apply via UCAS or UA92’s international route for direct Year 1 entry (across UA92’s multiple annual start dates where eligible for visa sponsorship) or join UA92 Global’s International Foundation / Integrated Year One pathways at Old Trafford, culminating in a Lancaster University bachelor’s award.\n\nApplicants provide country-equivalent high-school transcripts (such as A-Levels or the IB Diploma) and IELTS / UKVI-accepted English scores to receive a CAS for the UK Student visa. Rules change frequently — confirm intake availability and Student visa requirements on `ua92.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://ua92.ac.uk/study-with-us/undergraduate/apply-to-ua92/how-to-apply/',
          'https://ua92.ac.uk/study-with-us/undergraduate/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which university awards degrees studied at University Academy 92?',
        answerEn:
          'All undergraduate degrees and CertHE qualifications taught at UA92 in Old Trafford are validated and awarded by co-founder Lancaster University.',
        sourceUrls: ['https://ua92.ac.uk/about-ua92/our-founders/lancaster-university/'],
      },
      {
        questionEn: 'Does UA92 only enrol students in September?',
        answerEn:
          'No. UA92’s modular block calendar supports multiple start dates across the year (verify eligible domestic vs international intake months on `ua92.ac.uk`).',
        sourceUrls: ['https://ua92.ac.uk/study-with-us/undergraduate/apply-to-ua92/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['university-academy-92', 'lancaster-university', 'manchester-metropolitan-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-lancaster-university',
      'manchester-metropolitan-university-admission-guide',
    ],
    sources: [
      { label: 'Degrees Awarded by Lancaster University — UA92', url: 'https://ua92.ac.uk/about-ua92/our-founders/lancaster-university/' },
      { label: 'Undergraduate Courses (Business, Digital, Media & Sport) — UA92', url: 'https://ua92.ac.uk/study-with-us/undergraduate/courses/' },
      { label: 'How to Apply & Multiple Intakes — UA92', url: 'https://ua92.ac.uk/study-with-us/undergraduate/apply-to-ua92/how-to-apply/' },
      { label: 'International Students — University Academy 92', url: 'https://ua92.ac.uk/study-with-us/undergraduate/international-students/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UA92 admission guide', 'University Academy 92 Lancaster degree', 'UA92 Old Trafford Manchester', 'UA92 multiple intakes'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'leeds-beckett-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Leeds Beckett University Guide: City, Headingley & Carnegie',
    descriptionEn:
      'Joining Leeds Beckett University in West Yorkshire: Rose Bowl & Broadcasting Place studios, Headingley Carnegie Sport & Education, SQE Law & UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Rose Bowl, Broadcasting Place & historic Headingley parkland in Leeds',
        bodyEn:
          'Divided between contemporary architectural landmarks on its central Leeds **City Campus** (the Rose Bowl business hub, Leeds School of Arts’ creative studios, and Clinical Skills suites) and its 100-acre wooded **Headingley Campus**, Leeds Beckett University comprises Leeds Business School, Leeds Law School, Leeds School of Arts, Built Environment/Engineering & Computing, Health, **Carnegie School of Sport**, and **Carnegie School of Education**.',
        sourceUrls: [
          'https://www.leedsbeckett.ac.uk/leeds-business-school/',
          'https://www.leedsbeckett.ac.uk/leeds-law-school/',
          'https://www.leedsbeckett.ac.uk/leeds-school-of-arts/',
          'https://www.leedsbeckett.ac.uk/school-of-built-environment-engineering-and-computing/',
          'https://www.leedsbeckett.ac.uk/school-of-health/',
          'https://www.leedsbeckett.ac.uk/carnegie-school-of-education/',
        ],
      },
      {
        headingEn: 'West Yorkshire undergraduate UCAS routes, portfolios & NHS vetting',
        audience: 'domestic',
        bodyEn:
          'UK school-leavers and mature learners apply via UCAS with A-Levels, BTECs, T-Levels, or Access to HE points; Performing Arts, Filmmaking, Fashion, and Architecture selectors review creative portfolios or showreels, whereas Physiotherapy, Dietetics, Speech Therapy, and Nursing selectors conduct values interviews alongside enhanced DBS and occupational-health sign-off.',
        sourceUrls: ['https://www.leedsbeckett.ac.uk/undergraduate/applying-to-university/'],
      },
      {
        headingEn: 'Online postgraduate portal, SQE/LLM law & international admissions',
        bodyEn:
          'Graduates targeting MSc, MA, MBA, Solicitors Qualifying Examination (SQE) preparation, or doctoral study submit directly via Leeds Beckett’s postgraduate portal (initial teacher training uses DfE Apply).\n\nOverseas applicants submit either through UCAS (undergraduate, with A-Levels, IB, or equivalent credentials) or directly through Leeds Beckett’s online international portal (`leedsbeckett.ac.uk/international-students/application-process/`), providing IELTS Academic, TOEFL iBT, or PTE Academic evidence ahead of CAS issuance for the UK Student visa. Rules change frequently — verify current entry, fee, and visa requirements on `leedsbeckett.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.leedsbeckett.ac.uk/postgraduate/how-to-apply/',
          'https://www.leedsbeckett.ac.uk/international-students/application-process/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Carnegie schools at Leeds Beckett’s Headingley Campus?',
        answerEn:
          'Headingley Campus hosts the Carnegie School of Sport (sport science, coaching, physical education, athletics facilities) and the Carnegie School of Education.',
        sourceUrls: ['https://www.leedsbeckett.ac.uk/carnegie-school-of-education/'],
      },
      {
        questionEn: 'Is there an application fee on Leeds Beckett’s direct international portal?',
        answerEn:
          'International candidates can submit undergraduate or postgraduate applications directly through Leeds Beckett’s online international portal (alongside the standard UCAS undergraduate option).',
        sourceUrls: ['https://www.leedsbeckett.ac.uk/international-students/application-process/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['leeds-beckett-university', 'university-of-leeds', 'leeds-arts-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-leeds',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Leeds Business School — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/leeds-business-school/' },
      { label: 'Leeds Law School — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/leeds-law-school/' },
      { label: 'Leeds School of Arts — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/leeds-school-of-arts/' },
      { label: 'Built Environment, Engineering & Computing — Leeds Beckett', url: 'https://www.leedsbeckett.ac.uk/school-of-built-environment-engineering-and-computing/' },
      { label: 'School of Health — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/school-of-health/' },
      { label: 'Carnegie School of Education — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/carnegie-school-of-education/' },
      { label: 'Undergraduate Applying to University — Leeds Beckett', url: 'https://www.leedsbeckett.ac.uk/undergraduate/applying-to-university/' },
      { label: 'Postgraduate How to Apply — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/postgraduate/how-to-apply/' },
      { label: 'International Application Process — Leeds Beckett University', url: 'https://www.leedsbeckett.ac.uk/international-students/application-process/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Leeds Beckett University admission', 'Carnegie School of Sport Leeds Beckett', 'Leeds Beckett UCAS', 'Leeds Beckett international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'leeds-arts-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Leeds Arts University Admission Guide: UCAS L28 & Portfolio',
    descriptionEn:
      'Applying to Leeds Arts University (Blenheim Walk, 1846 heritage): UCAS code L28, 10–15 piece digital portfolio or music audition, direct MA & UKVI visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Specialist arts university in northern England (1846 heritage)',
        bodyEn:
          'Founded in 1846 as the Leeds School of Art and teaching across Blenheim Walk and Vernon Street in central Leeds, Leeds Arts University is a dedicated creative-arts institution spanning Fine Art, Illustration, Animation, Comic & Concept Art, Graphic Design, Fashion, Textiles, Photography, Filmmaking, Creative Writing, Acting, and Popular Music Performance.',
        sourceUrls: ['https://www.leeds-art.ac.uk/about-us/our-story'],
      },
      {
        headingEn: 'UCAS code L28 & 10–15 piece digital portfolio or audition',
        audience: 'domestic',
        bodyEn:
          'UK undergraduate applicants apply through UCAS using institution code **L28** (with A-Levels, BTEC/UAL Extended Diplomas, Foundation Diploma in Art & Design, or IB), then log in to the Leeds Arts University applicant portal when invited to upload **10–15 examples** of visual/written work or complete a music/acting audition.',
        sourceUrls: ['https://www.leeds-art.ac.uk/apply/how-to-apply-undergraduate'],
      },
      {
        headingEn: 'Direct MA portal, international portfolios & UK Student visas',
        bodyEn:
          'Postgraduate MA applicants apply directly via Leeds Arts University’s online portal accompanied by a 10–15 piece digital portfolio and study statement.\n\nInternational undergraduate candidates apply via UCAS (code L28, presenting A-Levels, IB Diploma, Foundation Diploma, or country-equivalent qualifications) and MA candidates apply directly online, submitting 10–15 digital portfolio pieces/auditions alongside IELTS for UKVI SELT or accepted English credentials before receiving a CAS for the UK Student visa. Rules change frequently — verify current portfolio briefs and visa rules on `leeds-art.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.leeds-art.ac.uk/apply/how-to-apply-postgraduate',
          'https://www.leeds-art.ac.uk/international/information-for-international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Leeds Arts University’s UCAS institution code and portfolio size?',
        answerEn:
          'Its UCAS code is L28, and studio courses typically request 10–15 digital portfolio pieces uploaded through the Leeds Arts applicant portal.',
        sourceUrls: ['https://www.leeds-art.ac.uk/apply/how-to-apply-undergraduate'],
      },
      {
        questionEn: 'How do international MA students apply to Leeds Arts University?',
        answerEn:
          'International postgraduate applicants apply directly through the Leeds Arts University online portal with transcripts, 10–15 portfolio pieces, and English language credentials.',
        sourceUrls: [
          'https://www.leeds-art.ac.uk/apply/how-to-apply-postgraduate',
          'https://www.leeds-art.ac.uk/international/information-for-international-students',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts'],
    relatedCollegeSlugs: ['leeds-arts-university', 'leeds-beckett-university', 'glasgow-school-of-art'],
    relatedGuideSlugs: [
      'glasgow-school-of-art-admission-guide',
      'leeds-beckett-university-admission-guide',
    ],
    sources: [
      { label: 'Our Story (1846 Heritage) — Leeds Arts University', url: 'https://www.leeds-art.ac.uk/about-us/our-story' },
      { label: 'How to Apply: Undergraduate (UCAS L28) — Leeds Arts University', url: 'https://www.leeds-art.ac.uk/apply/how-to-apply-undergraduate' },
      { label: 'How to Apply: Postgraduate — Leeds Arts University', url: 'https://www.leeds-art.ac.uk/apply/how-to-apply-postgraduate' },
      { label: 'Information for International Students — Leeds Arts University', url: 'https://www.leeds-art.ac.uk/international/information-for-international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Leeds Arts University admission', 'UCAS L28 portfolio', 'Leeds Arts Animation Illustration MA', 'Leeds Arts international'],
    tags: ['studying-art-design-and-architecture-uk-ireland', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'liverpool-john-moores-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Liverpool John Moores University (LJMU) Admission Guide',
    descriptionEn:
      'Step-by-step guide to Liverpool John Moores University: 10 specialist schools across City & Mount Pleasant campuses, UCAS, Pharmacy/Nursing & UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ten academic schools across Liverpool’s City & Mount Pleasant hubs',
        bodyEn:
          'Tracing its mechanics-institute and maritime roots in central Liverpool, Liverpool John Moores University (LJMU) teaches across Liverpool Business School, Liverpool School of Art & Creative Industries, Law & Justice Studies, Education, Humanities & Social Science, Engineering & Built Environment, Computer Science & Mathematics, Biological & Environmental Sciences, Nursing/Public & Allied Health, and Pharmacy & Biomolecular Sciences.',
        sourceUrls: ['https://www.ljmu.ac.uk/about-us/faculties'],
      },
      {
        headingEn: 'UK full-time undergraduate UCAS entry & clinical/studio reviews',
        audience: 'domestic',
        bodyEn:
          'Home undergraduate applicants apply via UCAS by the January equal-consideration deadline using A-Levels, BTEC Extended Diplomas, T-Levels, or Access courses — completing interviews and health/DBS checks for Nursing, Paramedic, and MPharm Pharmacy tracks or portfolio reviews for Art & Architecture.',
        sourceUrls: ['https://www.ljmu.ac.uk/study/undergraduate-students/how-to-apply'],
      },
      {
        headingEn: 'Postgraduate online portal & international CAS pathway',
        bodyEn:
          'Taught master’s (MSc, MA, LLM, MBA) and MPhil/PhD research candidates apply directly through LJMU’s postgraduate application portal (PGCE initial teacher education uses DfE Apply).\n\nInternational students apply via UCAS or directly to LJMU (including International Study Centre foundation/year-one routes), meeting IELTS / TOEFL / PTE requirements prior to CAS issuance for the UK Student visa. Confirm country-specific entry grades on `ljmu.ac.uk/international` before applying.',
        sourceUrls: [
          'https://www.ljmu.ac.uk/study/postgraduate-students/how-to-apply',
          'https://www.ljmu.ac.uk/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply for postgraduate degrees at LJMU?',
        answerEn:
          'Applicants for taught master’s and doctoral programmes apply directly online via LJMU’s postgraduate application portal on the relevant course page.',
        sourceUrls: ['https://www.ljmu.ac.uk/study/postgraduate-students/how-to-apply'],
      },
      {
        questionEn: 'Which health and science schools operate at Liverpool John Moores University?',
        answerEn:
          'LJMU houses dedicated Schools of Pharmacy & Biomolecular Sciences, Nursing/Public & Allied Health, and Biological & Environmental Sciences alongside Sport & Exercise Sciences.',
        sourceUrls: ['https://www.ljmu.ac.uk/about-us/faculties'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['liverpool-john-moores-university', 'university-of-liverpool', 'liverpool-school-of-tropical-medicine'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-liverpool',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Faculties & Schools — Liverpool John Moores University', url: 'https://www.ljmu.ac.uk/about-us/faculties' },
      { label: 'Undergraduate How to Apply — LJMU', url: 'https://www.ljmu.ac.uk/study/undergraduate-students/how-to-apply' },
      { label: 'Postgraduate How to Apply — LJMU', url: 'https://www.ljmu.ac.uk/study/postgraduate-students/how-to-apply' },
      { label: 'International Students — Liverpool John Moores University', url: 'https://www.ljmu.ac.uk/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['LJMU admission guide', 'Liverpool John Moores University UCAS', 'LJMU Pharmacy Sport Science', 'LJMU international students'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'liverpool-school-of-tropical-medicine-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Liverpool School of Tropical Medicine (LSTM) Guide',
    descriptionEn:
      'Applying to Liverpool School of Tropical Medicine (founded 1898): MyLSTM portal for MSc Global Health/Infectious Diseases, DTM&H diploma, PhD & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Postgraduate-only global health & infectious-disease institution (1898)',
        bodyEn:
          'Founded in 1898 on Pembroke Place in Liverpool as the world’s first institution dedicated to tropical medicine (holding independent higher-education degree-awarding powers), Liverpool School of Tropical Medicine (LSTM) focuses exclusively on postgraduate master’s degrees, professional clinical diplomas (such as the Diploma in Tropical Medicine & Hygiene, DTM&H), short courses, and MPhil/PhD research — it does not offer undergraduate bachelor’s degrees.',
        sourceUrls: [
          'https://lstmed.ac.uk/about-us/',
          'https://lstmed.ac.uk/study/',
        ],
      },
      {
        headingEn: 'Applying directly via the MyLSTM portal for MSc, DTM&H & PhD',
        bodyEn:
          'Clinicians, bioscientists, and public-health practitioners apply directly online through the **MyLSTM** admissions portal (`lstmed.ac.uk/study/how-to-apply/`), uploading medical or honours degree transcripts, two academic/clinical references, and a personal statement (or supervisor-aligned research proposal for MPhil/PhD fellowships).',
        sourceUrls: ['https://lstmed.ac.uk/study/how-to-apply/'],
      },
      {
        headingEn: 'International clinicians, scholarships, ATAS/English & UK visas',
        audience: 'international',
        bodyEn:
          'International applicants choose between full-time Liverpool campus degrees and online global-health tracks via MyLSTM, demonstrating IELTS Academic or TOEFL iBT proficiency at the band specified for clinical vs non-clinical programmes.\n\nCampus students receive a CAS for the UK Student visa (or Standard Visitor route for short diplomas like the 3-month DTM&H where applicable). Rules change frequently — verify visa subtype and funding deadlines on `lstmed.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://lstmed.ac.uk/study/how-to-apply/',
          'https://lstmed.ac.uk/study/fees-and-funding-international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Liverpool School of Tropical Medicine offer undergraduate MBBS or BSc courses?',
        answerEn:
          'No. LSTM is a specialist postgraduate and research institution admitting graduates and qualified clinicians into MSc, DTM&H/PGDip, and MPhil/PhD programmes via MyLSTM.',
        sourceUrls: ['https://lstmed.ac.uk/study/'],
      },
      {
        questionEn: 'Which portal is used to apply to LSTM?',
        answerEn:
          'All master’s, professional diploma, and doctoral applications are submitted directly through the online MyLSTM portal.',
        sourceUrls: ['https://lstmed.ac.uk/study/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['liverpool-school-of-tropical-medicine', 'university-of-liverpool', 'liverpool-john-moores-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-liverpool',
      'indian-three-year-bachelors-for-uk-ireland-masters-entry',
    ],
    sources: [
      { label: 'About LSTM (1898) — Liverpool School of Tropical Medicine', url: 'https://lstmed.ac.uk/about-us/' },
      { label: 'Study at LSTM: MSc, Diplomas & Research — LSTM', url: 'https://lstmed.ac.uk/study/' },
      { label: 'How to Apply (MyLSTM) — Liverpool School of Tropical Medicine', url: 'https://lstmed.ac.uk/study/how-to-apply/' },
      { label: 'International Fees & Funding — LSTM', url: 'https://lstmed.ac.uk/study/fees-and-funding-international/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['LSTM admission guide', 'Liverpool School of Tropical Medicine MyLSTM', 'DTMH Liverpool diploma', 'LSTM MSc Tropical Medicine'],
    tags: ['postgraduate-and-research-study-uk-ireland', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'uwe-bristol-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'UWE Bristol Admission Guide: Frenchay, Bower Ashton & UCAS',
    descriptionEn:
      'Step-by-step guide to UWE Bristol (University of the West of England): Frenchay, Bower Ashton & Glenside campuses, UCAS sandwich degrees, PG & UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Frenchay, Bower Ashton & Glenside campuses across Bristol',
        bodyEn:
          'University of the West of England (UWE Bristol) distributes teaching across three distinctive Bristol sites: **Frenchay Campus** (Bristol Business School, Bristol Law School, Engineering, Computing, Architecture, Biosciences), **Bower Ashton Studios** on the edge of Ashton Court (Creative Industries, Filmmaking, Animation, Design), and **Glenside Campus** (Nursing, Midwifery, Optometry, Physiotherapy, Allied Health).',
        sourceUrls: ['https://www.uwe.ac.uk/about/colleges-and-schools'],
      },
      {
        headingEn: 'UK undergraduate UCAS entry, contextual offers & sandwich placements',
        audience: 'domestic',
        bodyEn:
          'Home undergraduate applicants apply through UCAS using A-Levels, T-Levels, BTECs, or Access diplomas, benefiting from UWE Bristol’s contextual tariff policy and four-year sandwich placement pathways with Bristol aerospace, tech, creative, and NHS employers.',
        sourceUrls: ['https://www.uwe.ac.uk/courses/applying/undergraduate-applications'],
      },
      {
        headingEn: 'Direct postgraduate portal, International College & UK Student visas',
        bodyEn:
          'Applicants for MSc, MA, MBA, Bar/SQE law training, PGCE (via DfE Apply), and PhD/Professional Doctorates submit online via UWE Bristol’s postgraduate pages.\n\nInternational applicants apply via UCAS or directly to UWE Bristol (or UWE Bristol’s on-campus International College for foundation and International Year One pathways), providing IELTS, TOEFL, or PTE scores before CAS issuance. Verify course campus locations and visa rules on `uwe.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.uwe.ac.uk/courses/applying/postgraduate-applications',
          'https://www.uwe.ac.uk/courses/international-study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which UWE Bristol campus hosts Nursing and Allied Health vs Creative Arts?',
        answerEn:
          'Health and nursing professions are taught at Glenside Campus, creative and film studios sit at City Campus (Bower Ashton), and Engineering, Business, Law, and Computing sit at Frenchay Campus.',
        sourceUrls: ['https://www.uwe.ac.uk/about/colleges-and-schools'],
      },
      {
        questionEn: 'Does UWE Bristol offer on-campus pathway preparation for international students?',
        answerEn:
          'Yes. UWE Bristol’s International College on Frenchay Campus offers foundation certificates, International Year One, and pre-master’s progression routes.',
        sourceUrls: ['https://www.uwe.ac.uk/courses/international-study'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['uwe-bristol', 'university-of-bristol', 'university-of-bath'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-bristol',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Colleges & Schools — UWE Bristol', url: 'https://www.uwe.ac.uk/about/colleges-and-schools' },
      { label: 'Undergraduate Applications — UWE Bristol', url: 'https://www.uwe.ac.uk/courses/applying/undergraduate-applications' },
      { label: 'Postgraduate Applications — UWE Bristol', url: 'https://www.uwe.ac.uk/courses/applying/postgraduate-applications' },
      { label: 'International Study — UWE Bristol', url: 'https://www.uwe.ac.uk/courses/international-study' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UWE Bristol admission', 'UWE Frenchay Glenside Bower Ashton', 'UWE Bristol UCAS placement', 'UWE international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'sheffield-hallam-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Sheffield Hallam University Admission Guide: Applied Degrees',
    descriptionEn:
      'Applying to Sheffield Hallam University (City & Collegiate campuses): applied work-experience degrees, UCAS Hub, DfE Apply PGCE, direct Master’s & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Three colleges across Sheffield’s City & Collegiate campuses',
        bodyEn:
          'Operating across City Campus (opposite Sheffield railway station) and leafy Collegiate Campus (plus Sheffield Olympic Legacy Park research facilities), Sheffield Hallam University groups teaching into Sheffield Business School, Computing & Digital Technologies, Engineering & Built Environment, Sheffield Creative Industries Institute, Law & Social Sciences, Sheffield Institute of Education, Health & Social Care, Sport & Physical Activity, and Biosciences & Chemistry.',
        sourceUrls: ['https://www.shu.ac.uk/about-us/academic-departments'],
      },
      {
        headingEn: 'UK full-time undergraduate UCAS Hub & integrated work placements',
        audience: 'domestic',
        bodyEn:
          'Home undergraduate applicants submit via UCAS Hub using A-Levels, BTECs, T-Levels, or Access diplomas — with embedded consultancy projects and optional paid placement years built across business, engineering, computing, and hospitality degrees, plus NHS placement vetting for nursing, radiography, physiotherapy, and paramedic science.',
        sourceUrls: ['https://www.shu.ac.uk/study-here/apply'],
      },
      {
        headingEn: 'September/January Master’s, DfE PGCE & international pathways',
        bodyEn:
          'Taught master’s (including two-year work-experience MSc options), online master’s, and PhD applicants apply directly online on Sheffield Hallam’s course pages, whereas PGCE teacher-training candidates apply via DfE Apply.\n\nInternational applicants submit via UCAS or directly to Sheffield Hallam, meeting IELTS, TOEFL, or PTE English thresholds prior to CAS issuance for the UK Student visa. Check January vs September intake availability on `shu.ac.uk` before applying.',
        sourceUrls: [
          'https://www.shu.ac.uk/study-here/postgraduate',
          'https://www.shu.ac.uk/study-here/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply for PGCE vs MSc courses at Sheffield Hallam?',
        answerEn:
          'MSc, MA, MBA, and PhD applicants apply directly online to Sheffield Hallam University, while PGCE teacher-education applicants apply through the UK Government’s DfE Apply portal.',
        sourceUrls: ['https://www.shu.ac.uk/study-here/postgraduate'],
      },
      {
        questionEn: 'Can international students apply directly to Sheffield Hallam without UCAS?',
        answerEn:
          'International postgraduate applicants always apply directly online, and international undergraduates can apply either via UCAS or directly through Sheffield Hallam’s international admissions route.',
        sourceUrls: ['https://www.shu.ac.uk/study-here/international'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['sheffield-hallam-university', 'university-of-sheffield', 'leeds-beckett-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-sheffield',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Three Colleges & Schools — Sheffield Hallam University', url: 'https://www.shu.ac.uk/about-us/academic-departments' },
      { label: 'How to Apply — Sheffield Hallam University', url: 'https://www.shu.ac.uk/study-here/apply' },
      { label: 'Postgraduate Study — Sheffield Hallam University', url: 'https://www.shu.ac.uk/study-here/postgraduate' },
      { label: 'International Students — Sheffield Hallam University', url: 'https://www.shu.ac.uk/study-here/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Sheffield Hallam University admission', 'SHU work experience MSc', 'Sheffield Business School UCAS', 'Sheffield Hallam international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'northumbria-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Northumbria University Newcastle Admission Guide',
    descriptionEn:
      'Step-by-step guide to Northumbria University (Newcastle City, Coach Lane & London campuses): Newcastle Business School, Law, Design, UCAS, PG & UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Newcastle City, Coach Lane & London campuses across 11 schools',
        bodyEn:
          'Anchored on City Campus East & West and Coach Lane Campus in Newcastle upon Tyne (plus industry-focused master’s/top-up campuses in London and Amsterdam), Northumbria University spans Newcastle Business School, Northumbria School of Law, Design/Arts & Creative Industries, Computer Science, Engineering/Physics & Mathematics, Architecture & Built Environment, Geography & Natural Sciences, Healthcare & Nursing, Psychology, Humanities, and Education.',
        sourceUrls: [
          'https://www.northumbria.ac.uk/about-us/our-schools/',
          'https://www.northumbria.ac.uk/study-at-northumbria/',
        ],
      },
      {
        headingEn: 'UK undergraduate UCAS, Extra & Clearing entry',
        audience: 'domestic',
        bodyEn:
          'Home undergraduate applicants apply via UCAS for honours, foundation-year, and integrated master’s degrees (including Northumbria Law School’s clinical Student Law Office MLaw/LLB routes), with remaining places offered during UCAS Extra and summer Clearing.',
        sourceUrls: ['https://www.northumbria.ac.uk/study-at-northumbria/ucas-clearing-confirmation-adjustment-and-extra/'],
      },
      {
        headingEn: 'Applicant Portal Master’s/PhD & Newcastle/London international intakes',
        bodyEn:
          'Postgraduate applicants apply directly through Northumbria’s online Applicant Portal for September and selected January intakes across Newcastle and London campuses.\n\nInternational applicants submit via UCAS or directly to Northumbria, providing IELTS, TOEFL, or PTE scores and financial documents to secure a CAS for the UK Student visa. Verify Newcastle vs London campus course listings on `northumbria.ac.uk` before applying.',
        sourceUrls: [
          'https://www.northumbria.ac.uk/study-at-northumbria/postgraduate-study/application-guide/',
          'https://www.northumbria.ac.uk/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Northumbria University offer January postgraduate intakes?',
        answerEn:
          'Yes. Northumbria offers both September and selected January master’s intakes across its Newcastle upon Tyne and London campuses.',
        sourceUrls: ['https://www.northumbria.ac.uk/international/'],
      },
      {
        questionEn: 'How do applicants submit a Master’s application to Northumbria University?',
        answerEn:
          'Applicants create an account and apply directly through Northumbria’s online Applicant Portal linked from each postgraduate course page.',
        sourceUrls: ['https://www.northumbria.ac.uk/study-at-northumbria/postgraduate-study/application-guide/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['northumbria-university', 'newcastle-university', 'sheffield-hallam-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-newcastle-university',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Our Faculties & Schools — Northumbria University', url: 'https://www.northumbria.ac.uk/about-us/our-schools/' },
      { label: 'Study at Northumbria — Northumbria University', url: 'https://www.northumbria.ac.uk/study-at-northumbria/' },
      { label: 'UCAS, Extra & Clearing — Northumbria University', url: 'https://www.northumbria.ac.uk/study-at-northumbria/ucas-clearing-confirmation-adjustment-and-extra/' },
      { label: 'Masters Application Guide — Northumbria University', url: 'https://www.northumbria.ac.uk/study-at-northumbria/postgraduate-study/application-guide/' },
      { label: 'International Students — Northumbria University', url: 'https://www.northumbria.ac.uk/international/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Northumbria University admission', 'Newcastle Business School Northumbria', 'Northumbria London campus MSc', 'Northumbria UCAS'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'oxford-brookes-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Oxford Brookes University Admission Guide: Headington & UCAS',
    descriptionEn:
      'Applying to Oxford Brookes University on Headington Hill in Oxford: 12 specialist schools (Architecture, Motorsport/Engineering, Business, Nursing), UCAS & PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Headington Hill campuses & 12 specialist schools in Oxford',
        bodyEn:
          'Centred on its Headington campus in Oxford (incorporating Gipsy Lane, Headington Hill Hall, and Marston Road health facilities, plus Harcourt Hill), Oxford Brookes University teaches across 12 schools — including Oxford School of Architecture, Engineering/Computing & Mathematics (known for Motorsport Engineering), Oxford Brookes Business School (including Hospitality Management), Law, Built Environment, Arts, Biological & Medical Sciences, and Oxford School of Nursing & Midwifery.',
        sourceUrls: ['https://www.brookes.ac.uk/about-brookes/structure-and-governance/faculties-and-schools'],
      },
      {
        headingEn: 'UK undergraduate UCAS entry, Architecture portfolios & Foundation Years',
        audience: 'domestic',
        bodyEn:
          'Home undergraduate applicants apply via UCAS for three-year honours, four-year placement degrees, and integrated foundation-year courses — with digital portfolios requested for Architecture and Fine Art and interviews/DBS vetting required for Nursing, Midwifery, Occupational Therapy, and Physiotherapy.',
        sourceUrls: ['https://www.brookes.ac.uk/study/courses/undergraduate'],
      },
      {
        headingEn: 'Direct Master’s, Pre-Master’s pathways & UK Student visas',
        bodyEn:
          'Taught master’s, pre-master’s certificates, MBA, and PhD research candidates apply directly online via Oxford Brookes’ postgraduate portal across September and selected January intakes.\n\nInternational students apply via UCAS, International Pathway courses, or directly online, fulfilling IELTS, TOEFL, or PTE Academic standards prior to CAS issuance. Check current entry tariffs and visa guidance on `brookes.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.brookes.ac.uk/study/courses/postgraduate',
          'https://www.brookes.ac.uk/study/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Oxford Brookes University part of the collegiate University of Oxford?',
        answerEn:
          'No. Oxford Brookes University is a separate, independent public university in Oxford with its own UCAS code, 12 academic schools, and Headington campus.',
        sourceUrls: ['https://www.brookes.ac.uk/about-brookes/structure-and-governance/faculties-and-schools'],
      },
      {
        questionEn: 'Does Oxford Brookes offer Pre-Master’s and International Foundation pathways?',
        answerEn:
          'Yes. Oxford Brookes runs its own university-taught International Foundation and Pre-Master’s pathway courses on campus in Oxford.',
        sourceUrls: [
          'https://www.brookes.ac.uk/study/courses/postgraduate',
          'https://www.brookes.ac.uk/study/international-students',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['oxford-brookes-university', 'university-of-reading', 'uwe-bristol'],
    relatedGuideSlugs: [
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
      'uwe-bristol-admission-guide',
    ],
    sources: [
      { label: 'Faculties & 12 Schools — Oxford Brookes University', url: 'https://www.brookes.ac.uk/about-brookes/structure-and-governance/faculties-and-schools' },
      { label: 'Undergraduate Courses & Application Stages — Oxford Brookes', url: 'https://www.brookes.ac.uk/study/courses/undergraduate' },
      { label: 'Postgraduate Study — Oxford Brookes University', url: 'https://www.brookes.ac.uk/study/courses/postgraduate' },
      { label: 'International Students — Oxford Brookes University', url: 'https://www.brookes.ac.uk/study/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Oxford Brookes University admission', 'Oxford School of Architecture Brookes', 'Oxford Brookes Motorsport Engineering', 'Oxford Brookes international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'anglia-ruskin-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Anglia Ruskin University (ARU) Admission Guide: UCAT & UCAS',
    descriptionEn:
      'Step-by-step guide to Anglia Ruskin University across Cambridge, Chelmsford, Peterborough & Writtle: UCAT MBChB Medicine, Cambridge School of Art, UCAS & PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Cambridge, Chelmsford, Peterborough & Writtle campuses (1858 roots)',
        bodyEn:
          'Growing out of the Cambridge School of Art founded by John Ruskin in 1858, Anglia Ruskin University (ARU) operates across four East of England campuses: **Cambridge** (Art, Optometry, Computing, Psychology, Humanities), **Chelmsford** (School of Medicine, SuperLab sciences, Engineering, Law, Policing), **ARU Peterborough**, and **ARU Writtle** (Agriculture, Equine, Animal & Horticulture).',
        sourceUrls: [
          'https://www.aru.ac.uk/about-us/our-history',
          'https://www.aru.ac.uk/study/undergraduate',
        ],
      },
      {
        headingEn: 'UCAS undergraduate entry & Chelmsford School of Medicine (UCAT)',
        bodyEn:
          'Undergraduate candidates (UK and international) apply through UCAS using A-Levels, IB, BTECs, or equivalent international qualifications across September and selected January intakes. Applicants to ARU’s five-year MBChB Medicine degree in Chelmsford must sit the **UCAT**, apply by the October UCAS Medicine deadline, and complete Multiple Mini Interviews (MMIs) — verify on ARU’s Medicine course page whether international fee-status seats are open in your cycle.',
        sourceUrls: ['https://www.aru.ac.uk/study/undergraduate'],
      },
      {
        headingEn: 'Direct online Master’s/PhD & international admissions rules',
        bodyEn:
          'Postgraduate taught and research applicants apply directly online via ARU’s course pages.\n\nInternational applicants submit via UCAS or ARU’s international portal (noting country-specific approved-representative guidance published on `aru.ac.uk/international/how-to-apply`), satisfying IELTS / TOEFL / PTE Academic standards before CAS issuance for the UK Student visa. Rules change frequently — verify current entry, fee, and visa requirements on `aru.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.aru.ac.uk/study/postgraduate',
          'https://www.aru.ac.uk/international/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which campuses belong to Anglia Ruskin University?',
        answerEn:
          'ARU teaches across Cambridge, Chelmsford, ARU Peterborough, and ARU Writtle (plus ARU London partner provision).',
        sourceUrls: ['https://www.aru.ac.uk/study/undergraduate'],
      },
      {
        questionEn: 'Which admission test is used by ARU’s School of Medicine in Chelmsford?',
        answerEn:
          'Applicants to ARU’s MBChB Medicine degree sit the UCAT prior to the October UCAS Medicine deadline.',
        sourceUrls: ['https://www.aru.ac.uk/study/undergraduate'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['anglia-ruskin-university', 'university-of-east-anglia', 'oxford-brookes-university'],
    relatedGuideSlugs: [
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
      'how-to-study-optometry-in-the-uk-and-ireland',
    ],
    sources: [
      { label: 'Our History (1858 Cambridge School of Art) — ARU', url: 'https://www.aru.ac.uk/about-us/our-history' },
      { label: 'Undergraduate Study & Campuses — Anglia Ruskin University', url: 'https://www.aru.ac.uk/study/undergraduate' },
      { label: 'Postgraduate Degrees — Anglia Ruskin University', url: 'https://www.aru.ac.uk/study/postgraduate' },
      { label: 'International Students: How to Apply — ARU', url: 'https://www.aru.ac.uk/international/how-to-apply' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Anglia Ruskin University admission', 'ARU Chelmsford Medicine UCAT', 'ARU Cambridge Peterborough Writtle', 'ARU international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'university-of-east-anglia-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'University of East Anglia (UEA) Norwich Admission Guide',
    descriptionEn:
      'Applying to the University of East Anglia on Norwich Research Park: Creative Writing, Climate/Environmental Sciences, Norwich Medical School (UCAT), UCAS & PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Norwich Research Park campus, Creative Writing & Climate Sciences',
        bodyEn:
          'Set on 360 acres of parkland inside the Norwich Research Park (alongside the John Innes Centre, Quadram Institute, Earlham Institute, and Sainsbury Centre), the University of East Anglia (UEA) organises teaching across four faculties: Arts & Humanities (home to UEA’s Creative Writing programmes), Medicine & Health Sciences, Science (including Environmental Sciences and Computing), and Social Sciences (including Norwich Business School and International Development).',
        sourceUrls: ['https://www.uea.ac.uk/about/faculties-and-schools'],
      },
      {
        headingEn: 'UCAS undergraduate entry & Norwich Medical School (UCAT)',
        bodyEn:
          'Undergraduate applicants (UK and international) apply via UCAS using A-Levels, IB, BTECs, or country-equivalent qualifications across three-year honours, year-in-industry, and year-abroad formats; candidates for Norwich Medical School’s five-year MBBS must sit the **UCAT**, apply by the October UCAS Medicine deadline, and attend interview stations.',
        sourceUrls: ['https://www.uea.ac.uk/study/undergraduate'],
      },
      {
        headingEn: 'Direct MA/MSc (including Creative Writing & Placement MSc) & visas',
        bodyEn:
          'Postgraduate candidates apply directly online to UEA for one-year MA/MSc degrees (with Creative Writing MA tracks requiring a creative writing sample), two-year Master’s with Placement Year tracks, and PhD research.\n\nInternational students apply via UCAS (UG), INTO UEA on-campus pathways, or directly online (PG), providing IELTS, TOEFL, or PTE scores before CAS issuance for the UK Student visa. Confirm current tariffs and visa rules on `uea.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.uea.ac.uk/study/postgraduate',
          'https://www.uea.ac.uk/study/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which admissions test is required for Norwich Medical School at UEA?',
        answerEn:
          'All MBBS Medicine applicants at UEA’s Norwich Medical School must sit the UCAT in the summer/autumn of the application cycle.',
        sourceUrls: ['https://www.uea.ac.uk/study/undergraduate'],
      },
      {
        questionEn: 'What extra material is required for UEA’s MA Creative Writing?',
        answerEn:
          'Alongside transcripts and references on UEA’s direct postgraduate portal, MA Creative Writing applicants submit a portfolio sample of original prose, poetry, or scriptwriting.',
        sourceUrls: ['https://www.uea.ac.uk/study/postgraduate'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-east-anglia', 'anglia-ruskin-university', 'university-of-york'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-york',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Four Faculties & Schools — University of East Anglia', url: 'https://www.uea.ac.uk/about/faculties-and-schools' },
      { label: 'Undergraduate Study at UEA — University of East Anglia', url: 'https://www.uea.ac.uk/study/undergraduate' },
      { label: 'Postgraduate Study at UEA — University of East Anglia', url: 'https://www.uea.ac.uk/study/postgraduate' },
      { label: 'International Students — University of East Anglia', url: 'https://www.uea.ac.uk/study/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UEA Norwich admission', 'Norwich Medical School UCAT', 'UEA Creative Writing Environmental Science', 'UEA international'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities', 'uk-ireland-medicine-competitive'],
  },
  {
    slug: 'university-of-reading-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'University of Reading & Henley Business School Guide',
    descriptionEn:
      'Step-by-step guide to the University of Reading (Whiteknights parkland): Henley Business School, Meteorology/Climate, Agriculture, Architecture, UCAS & PG.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Whiteknights parkland, Henley Business School & Climate Science',
        bodyEn:
          'Set on its 130-hectare Whiteknights campus and historic London Road campus in Reading, Berkshire (plus Greenlands on the Thames), the University of Reading is home to **Henley Business School** (Finance/ICMA Centre, Real Estate & Planning, Management), Meteorology & Climate Science, Agriculture/Food & Nutritional Sciences, Typography & Graphic Communication, Architecture, Computing, and Pharmacy.',
        sourceUrls: [
          'https://www.reading.ac.uk/about/',
          'https://www.reading.ac.uk/ready-to-study/',
        ],
      },
      {
        headingEn: 'UCAS undergraduate entry (honours, placement & Foundation Years)',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants apply via UCAS for up to five choices across three-year bachelor’s, four-year placement/study-abroad degrees, integrated master’s (MEng/MChem/MPharm/MMet), and Year 0 integrated foundation routes.',
        sourceUrls: ['https://www.reading.ac.uk/ready-to-study/study/how-to-apply/how-to-apply-ug'],
      },
      {
        headingEn: 'International UCAS / IFP entry, Master’s portal & UK Student visas',
        bodyEn:
          'Master’s (MSc, MA, LLM, Henley MBA) and doctoral candidates submit applications directly through the University of Reading postgraduate portal (`reading.ac.uk/ready-to-study/study/how-to-apply/masters-how-to-apply`).\n\nInternational and EU undergraduates with A-Levels, IB, or direct Year 1 equivalence apply via **UCAS**, while school-leavers needing a bridge year can join Reading’s in-house **International Foundation Programme (IFP)**; offer-holders satisfy IELTS, TOEFL, or PTE Academic thresholds to obtain a CAS for the UK Student visa. Rules change frequently — verify current tariffs, fees, and visa requirements on `reading.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/how-to-apply-ug',
          'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/masters-how-to-apply',
          'https://www.reading.ac.uk/ready-to-study/international-and-eu',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply to Henley Business School undergraduate vs MSc degrees?',
        answerEn:
          'Undergraduate Henley Business School degrees (Accounting, Finance, Real Estate, Business) apply via UCAS, while MSc and MBA programmes apply directly via the University of Reading postgraduate portal.',
        sourceUrls: [
          'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/how-to-apply-ug',
          'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/masters-how-to-apply',
        ],
      },
      {
        questionEn: 'Does the University of Reading run its own International Foundation Programme?',
        answerEn:
          'Yes. Reading teaches its International Foundation Programme (IFP) directly on the Whiteknights campus for progression to Reading and Henley bachelor’s degrees.',
        sourceUrls: ['https://www.reading.ac.uk/ready-to-study/international-and-eu'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-reading', 'university-of-bath', 'oxford-brookes-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-bath',
      'studying-accounting-and-finance-in-the-uk-and-ireland',
    ],
    sources: [
      { label: 'About the University of Reading', url: 'https://www.reading.ac.uk/about/' },
      { label: 'Subject Areas & Henley Business School — Reading', url: 'https://www.reading.ac.uk/ready-to-study/' },
      { label: 'How to Apply: Undergraduate — University of Reading', url: 'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/how-to-apply-ug' },
      { label: 'How to Apply: Master’s — University of Reading', url: 'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/masters-how-to-apply' },
      { label: 'International & EU Students — University of Reading', url: 'https://www.reading.ac.uk/ready-to-study/international-and-eu' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Reading admission', 'Henley Business School ICMA Real Estate', 'Reading Meteorology IFP', 'Reading UCAS'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'goldsmiths-university-of-london-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Goldsmiths, University of London Admission Guide (UCAS G56)',
    descriptionEn:
      'Applying to Goldsmiths, University of London in New Cross: Fine Art, Media, Design, Music, Creative Computing, Anthropology, UCAS G56, direct PG & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Single-site creative, computing & social-science campus in New Cross',
        bodyEn:
          'A constituent college of the federal University of London situated on a single campus in New Cross, South East London, Goldsmiths organises departments into the School of Art, Design, Media/Communications & Cultural Studies, Music/English & Theatre, Computing (Creative Computing, Games, AI), Global Change (Anthropology, Politics, Sociology), Mind/Body & Society (Psychology, Law, Social Work), and Creative Management (ICCE).',
        sourceUrls: [
          'https://www.gold.ac.uk/about/',
          'https://www.gold.ac.uk/schools/',
        ],
      },
      {
        headingEn: 'UCAS code G56, Fine Art/Design portfolios & music auditions',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants submit via UCAS under code **G56** (`GOLD`) using A-Levels, UAL/BTEC Extended Diplomas, Foundation Art Diplomas, or IB — uploading digital portfolios and attending online/campus interviews where requested by Art, Design, Curating, or Music.',
        sourceUrls: ['https://www.gold.ac.uk/apply/'],
      },
      {
        headingEn: 'Direct MA/MFA/MSc applications, PGCE & UK Student visas',
        bodyEn:
          'Applicants for MA, MFA, MSc, MMus, and MPhil/PhD degrees apply directly online to Goldsmiths (whereas PGCE teacher-education candidates apply via DfE Apply).\n\nInternational undergraduates apply via UCAS (`G56`) or Goldsmiths International Pathways, and postgraduates apply directly online, meeting IELTS / TOEFL / PTE standards prior to CAS issuance. Verify portfolio deadlines and visa rules on `gold.ac.uk` and GOV.UK before acting.',
        sourceUrls: [
          'https://www.gold.ac.uk/apply/',
          'https://www.gold.ac.uk/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Goldsmiths, University of London’s UCAS code?',
        answerEn:
          'Goldsmiths’ UCAS institution code is G56 (short code GOLD).',
        sourceUrls: ['https://www.gold.ac.uk/apply/'],
      },
      {
        questionEn: 'Where in London is Goldsmiths located?',
        answerEn:
          'Goldsmiths occupies a single urban campus in New Cross, South East London (Zone 2 Overground / National Rail).',
        sourceUrls: ['https://www.gold.ac.uk/about/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['goldsmiths-university-of-london', 'soas-university-of-london', 'leeds-arts-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-soas-university-of-london',
      'leeds-arts-university-admission-guide',
    ],
    sources: [
      { label: 'About Goldsmiths — Goldsmiths, University of London', url: 'https://www.gold.ac.uk/about/' },
      { label: 'Faculties & Schools — Goldsmiths, University of London', url: 'https://www.gold.ac.uk/schools/' },
      { label: 'How to Apply (UCAS G56 & Direct PG) — Goldsmiths', url: 'https://www.gold.ac.uk/apply/' },
      { label: 'Information for International Students — Goldsmiths', url: 'https://www.gold.ac.uk/international/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Goldsmiths admission guide', 'Goldsmiths Fine Art Media Computing', 'UCAS G56 Goldsmiths', 'Goldsmiths New Cross London'],
    tags: ['studying-art-design-and-architecture-uk-ireland', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'munster-technological-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Munster Technological University (MTU) Cork & Kerry Guide',
    descriptionEn:
      'Applying to Munster Technological University in south-west Ireland: CAO Level 6/7/8 (Cork, Kerry, Crawford Art, Cork Music & NMCI), Non-EU portal & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six campuses across Cork & Kerry including NMCI, Music & Art',
        bodyEn:
          'Spanning south-west Ireland across Bishopstown in Cork, Kerry North & South campuses in Tralee, **MTU Crawford College of Art & Design**, **MTU Cork School of Music**, and the **National Maritime College of Ireland (NMCI)** in Ringaskiddy, Munster Technological University delivers NFQ Level 6, Level 7, and Level 8 bachelor’s degrees alongside taught Master’s and PhD research.',
        sourceUrls: [
          'https://www.mtu.ie/about-mtu/our-campuses/',
          'https://www.mtu.ie/courses/',
        ],
      },
      {
        headingEn: 'Irish, UK & EU undergraduate entry through the CAO',
        audience: 'domestic',
        bodyEn:
          'Irish, UK, and EU school-leavers and QQI-FET learners apply through Ireland’s **Central Applications Office (CAO)** using Leaving Certificate points, QQI awards, A-Levels, or IB — noting early restricted-application CAO portfolio/audition deadlines in February for selected Crawford Art & Design and Cork School of Music courses.',
        sourceUrls: ['https://www.mtu.ie/admissions/'],
      },
      {
        headingEn: 'Direct Postgraduate applications & Non-EU International Office',
        bodyEn:
          'Taught postgraduate (NFQ Level 9) and Graduate Research School Master’s/PhD candidates apply directly online via mtu.ie/study/postgraduate/.\n\nNon-EU international students (both undergraduate and postgraduate) bypass the CAO and apply **directly online** through MTU’s International Office (mtu.ie/international/non-eu/), submitting secondary/degree transcripts and IELTS, TOEFL, or Duolingo English Test scores before applying for an Irish Study (D) visa where visa-required. Verify current Irish Immigration rules on official government portals before acting.',
        sourceUrls: [
          'https://www.mtu.ie/study/postgraduate/',
          'https://www.mtu.ie/international/non-eu/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Non-EU international undergraduate students apply to MTU through the CAO?',
        answerEn:
          'No. Non-EU applicants apply directly online through Munster Technological University’s International Office rather than the CAO.',
        sourceUrls: ['https://www.mtu.ie/international/non-eu/'],
      },
      {
        questionEn: 'Which specialist maritime, music, and art colleges are part of MTU?',
        answerEn:
          'MTU incorporates the National Maritime College of Ireland (NMCI), MTU Cork School of Music, and MTU Crawford College of Art & Design alongside its Bishopstown and Kerry campuses.',
        sourceUrls: ['https://www.mtu.ie/about-mtu/our-campuses/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['munster-technological-university', 'university-college-cork', 'atlantic-technological-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-college-cork',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'Cork & Kerry Campuses — Munster Technological University', url: 'https://www.mtu.ie/about-mtu/our-campuses/' },
      { label: 'Courses at MTU — Munster Technological University', url: 'https://www.mtu.ie/courses/' },
      { label: 'MTU Admissions (CAO & Advanced Entry) — MTU', url: 'https://www.mtu.ie/admissions/' },
      { label: 'Postgraduate Study & Research — MTU', url: 'https://www.mtu.ie/study/postgraduate/' },
      { label: 'Non-EU International Applicants — MTU', url: 'https://www.mtu.ie/international/non-eu/' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-13',
    keywords: ['Munster Technological University admission', 'MTU Cork Kerry CAO', 'National Maritime College Ireland MTU', 'MTU Non EU international'],
    tags: ['ireland-cao-and-leaving-cert-in-depth', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'atlantic-technological-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'Atlantic Technological University (ATU) Admission Guide',
    descriptionEn:
      'Step-by-step guide to Atlantic Technological University across Galway, Mayo, Sligo & Donegal: CAO Level 6/7/8, Postgraduate Hub, ATU Global Non-EU & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Multi-campus technological university across West & North-West Ireland',
        bodyEn:
          'Serving Ireland’s Atlantic corridor across campuses in **Galway City** (Dublin Road & Wellpark Road), **Connemara** (Letterfrack Furniture Design), **Mountbellew**, **Mayo** (Castlebar), **Sligo** (plus St Angela’s), and **Donegal** (Letterkenny & Killybegs), Atlantic Technological University (ATU) teaches across Business, Design/Education & Social Science, Engineering & Computing, and Science & Health.',
        sourceUrls: [
          'https://www.atu.ie/about',
          'https://www.atu.ie/courses',
        ],
      },
      {
        headingEn: 'CAO undergraduate entry for Irish, UK & EU students',
        audience: 'domestic',
        bodyEn:
          'Irish, UK, and EU first-year undergraduate applicants submit via the **Central Applications Office (CAO)** across NFQ Level 6 Higher Certificates, Level 7 Ordinary Bachelor’s, and Level 8 Honours Bachelor’s degrees (allowing progression ladders from Level 6/7 into Level 8 honours).',
        sourceUrls: ['https://www.atu.ie/study/how-to-apply'],
      },
      {
        headingEn: 'ATU Postgraduate Hub & ATU Global Non-EU direct portal',
        bodyEn:
          'Applicants for full-time, part-time, and online NFQ Level 9 Master’s and Level 10 PhD programmes apply directly through ATU’s Postgraduate Hub (`atu.ie/study/postgraduate`).\n\nNon-EU international undergraduate and postgraduate students apply **directly through ATU Global** (`atu.ie/study/global`) rather than the CAO, providing school/degree transcripts and IELTS, TOEFL, or Duolingo English Test scores before lodging an Irish Study visa application where required. Rules change frequently — confirm current Irish visa and Stamp 2/1G conditions on official government websites before acting.',
        sourceUrls: [
          'https://www.atu.ie/study/postgraduate',
          'https://www.atu.ie/study/global',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Irish counties host Atlantic Technological University campuses?',
        answerEn:
          'ATU operates campuses across Galway (City, Letterfrack, Mountbellew), Mayo (Castlebar), Sligo, and Donegal (Letterkenny and Killybegs).',
        sourceUrls: ['https://www.atu.ie/about'],
      },
      {
        questionEn: 'How do Non-EU students apply to ATU in Galway, Sligo, Mayo, or Donegal?',
        answerEn:
          'Non-EU international applicants apply directly online through ATU Global (`atu.ie/study/global`) for both undergraduate and postgraduate degrees.',
        sourceUrls: ['https://www.atu.ie/study/global'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['atlantic-technological-university', 'university-of-galway', 'munster-technological-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-galway',
      'munster-technological-university-admission-guide',
    ],
    sources: [
      { label: 'About ATU & Campuses — Atlantic Technological University', url: 'https://www.atu.ie/about' },
      { label: 'Courses & Four Faculties — Atlantic Technological University', url: 'https://www.atu.ie/courses' },
      { label: 'How to Apply (CAO & Advanced Entry) — ATU', url: 'https://www.atu.ie/study/how-to-apply' },
      { label: 'Postgraduate Hub — Atlantic Technological University', url: 'https://www.atu.ie/study/postgraduate' },
      { label: 'ATU Global: Non-EU Applicants — ATU', url: 'https://www.atu.ie/study/global' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Atlantic Technological University admission', 'ATU Galway Sligo Donegal Mayo', 'ATU Global Non EU', 'ATU CAO'],
    tags: ['ireland-cao-and-leaving-cert-in-depth', 'uk-ireland-admissions', 'uk-ireland-universities'],
  },
];
