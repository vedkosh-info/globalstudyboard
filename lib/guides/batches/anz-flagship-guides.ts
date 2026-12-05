import type { Guide } from '@/lib/guides';

const AU_SUBCLASS_500 = 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500';
const NZ_STUDY_VISA = 'https://www.immigration.govt.nz/study/study-visas/';
const NZ_STUDYLINK = 'https://www.studylink.govt.nz/';
const UAC_URL = 'https://uac.edu.au/';
const VTAC_URL = 'https://vtac.edu.au/';
const QTAC_URL = 'https://www.qtac.edu.au/';
const SATAC_URL = 'https://www.satac.edu.au/';
const TISC_URL = 'https://www.tisc.edu.au/static/home.tisc';

export const ANZ_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'swinburne-university-of-technology-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Swinburne University of Technology Admission: VTAC, Direct & Visas',
    descriptionEn:
      'Step-by-step admissions guide to Swinburne University of Technology in Melbourne: six schools, dual-sector TAFE-to-degree pathways, VTAC vs direct applications, and Subclass 500 rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Main campus & roots', value: 'Hawthorn, Melbourne, Victoria (est. 1908; dual-sector university & TAFE)' },
      { label: 'Six academic schools', value: 'Business/Law, Design/Architecture, Engineering, Health, Science/Computing, Social Sciences/Media' },
      { label: 'Domestic undergrad routes', value: 'VTAC or Swinburne direct portal (postgraduate applies direct)' },
      { label: 'International channel', value: 'Swinburne online portal or approved agent (VTAC if Australian Year 12)' },
    ],
    sections: [
      {
        headingEn: 'Melbourne dual-sector structure across six industry-aligned schools',
        bodyEn:
          'Founded in Melbourne’s eastern suburb of Hawthorn in 1908, Swinburne University of Technology operates as one of Victoria’s dual-sector universities — delivering vocational certificates and diplomas alongside bachelor’s, honours, master’s, and doctoral programmes across six schools: Business, Law and Entrepreneurship; Design and Architecture; Engineering; Health Sciences; Science, Computing and Emerging Technologies; and Social Sciences, Media, Film and Education.\n\nStudents who do not meet direct bachelor’s prerequisites frequently use Swinburne’s UniLink diplomas or TAFE pathways for structured credit transfer into second-year degree study.',
        sourceUrls: [
          'https://www.swinburne.edu.au/about/our-university/',
          'https://www.swinburne.edu.au/about/our-structure/organisational-structure/schools-departments/',
        ],
      },
      {
        headingEn: 'Australian & NZ domestic applications via VTAC or Swinburne Direct',
        audience: 'domestic',
        bodyEn:
          'Australian citizens, permanent residents, and New Zealand citizens apply for undergraduate bachelor’s and vocational courses either through the Victorian Tertiary Admissions Centre (VTAC) — mandatory when ranking multiple Victorian institutions during Year 12 — or directly via Swinburne’s online portal where direct entry is open.\n\nDomestic applicants for graduate certificates, graduate diplomas, and coursework master’s degrees apply directly through Swinburne’s portal and check Commonwealth Supported Place (CSP) and HECS-HELP / FEE-HELP eligibility.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/applying/how-to-apply-local-undergraduate/',
          'https://www.swinburne.edu.au/courses/applying/how-to-apply-local-postgraduate/',
          VTAC_URL,
        ],
      },
      {
        headingEn: 'International portal, onshore Year 12 VTAC rule & Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International applicants residing offshore (or transferring tertiary study onshore) submit undergraduate or postgraduate coursework applications through Swinburne’s international portal or an approved Swinburne representative with certified transcripts and IELTS, TOEFL iBT, or PTE Academic results; international students completing Australian Year 12 in Victoria apply via VTAC.\n\nOnce you accept an unconditional offer and receive your Confirmation of Enrolment (CoE) with Overseas Student Health Cover (OSHC), lodge an Australian Student visa (subclass 500) addressing the Genuine Student requirement; always verify current visa rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.swinburne.edu.au/courses/applying/how-to-apply-international/',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When should domestic Swinburne undergraduate applicants use VTAC instead of applying direct?',
        answerEn:
          'Current Year 12 students and applicants comparing preferences across multiple Victorian universities apply via VTAC; non-Year-12 domestic candidates targeting eligible single-institution courses or vocational tracks can apply directly on swinburne.edu.au.',
        sourceUrls: ['https://www.swinburne.edu.au/courses/applying/how-to-apply-local-undergraduate/', VTAC_URL],
      },
      {
        questionEn: 'How do international Year 12 students in Australia apply to Swinburne?',
        answerEn:
          'International students currently completing an Australian Year 12 qualification apply through VTAC rather than the offshore international portal.',
        sourceUrls: ['https://www.swinburne.edu.au/courses/applying/how-to-apply-international/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic', 'stat'],
    relatedCollegeSlugs: ['swinburne-university-of-technology', 'rmit-university', 'deakin-university', 'victoria-university'],
    relatedGuideSlugs: [
      'australian-technology-network-atn-universities-guide',
      'diploma-to-degree-pathways-australia-new-zealand',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'Swinburne University of Technology — About Our University', url: 'https://www.swinburne.edu.au/about/our-university/' },
      { label: 'Swinburne — Academic Schools & Departments', url: 'https://www.swinburne.edu.au/about/our-structure/organisational-structure/schools-departments/' },
      { label: 'Swinburne — How to Apply: Local Undergraduate', url: 'https://www.swinburne.edu.au/courses/applying/how-to-apply-local-undergraduate/' },
      { label: 'Swinburne — How to Apply: Local Postgraduate', url: 'https://www.swinburne.edu.au/courses/applying/how-to-apply-local-postgraduate/' },
      { label: 'Swinburne — How to Apply: International Students', url: 'https://www.swinburne.edu.au/courses/applying/how-to-apply-international/' },
      { label: 'VTAC — Victorian Tertiary Admissions Centre', url: VTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Swinburne University admission', 'Swinburne Hawthorn VTAC international', 'Swinburne TAFE pathways'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'flinders-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Flinders University Adelaide Admission: SATAC, Medicine & Visas',
    descriptionEn:
      'Admissions guide to Flinders University in Adelaide, South Australia: five colleges (including Flinders Medical Centre teaching), SATAC vs direct MD/Psychology entry, STAT/GAMSAT/UCAT ANZ, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Adelaide campuses', value: 'Bedford Park, Tonsley innovation district & Adelaide Festival Plaza City Campus (est. 1966)' },
      { label: 'Five academic colleges', value: 'Business/Law/Arts, Human Sciences, Health/Enablement, Medicine/Public Health, Science/Engineering' },
      { label: 'Domestic channel', value: 'SATAC for most degrees; direct Flinders application for MD, MPsych & Honours' },
      { label: 'Clinical & mature tests', value: 'GAMSAT (graduate MD), UCAT ANZ (undergrad medical pathway) & STAT' },
    ],
    sections: [
      {
        headingEn: 'Five Adelaide colleges & hospital-integrated medical campus at Bedford Park',
        bodyEn:
          'Established in Adelaide in 1966, Flinders University organises all teaching and research across five colleges — Business, Creative Arts, Law and Social Sciences; Human Sciences and Culture; Health and Enablement; Medicine and Public Health (co-located with Flinders Medical Centre at Bedford Park); and Science and Engineering (anchored at Tonsley) — alongside its vertical Adelaide City Campus at Festival Plaza.',
        sourceUrls: [
          'https://www.flinders.edu.au/about/history',
          'https://www.flinders.edu.au/about/structure/colleges',
        ],
      },
      {
        headingEn: 'Domestic SATAC applications vs direct Doctor of Medicine & Honours entry',
        audience: 'domestic',
        bodyEn:
          'Australian and New Zealand citizens and permanent residents apply for the vast majority of Flinders undergraduate and coursework postgraduate degrees through the South Australian Tertiary Admissions Centre (SATAC), where non-school-leaver candidates can also present STAT scores or Flinders Foundation Studies results.\n\nWatch the important exceptions: Flinders handles direct online applications (rather than standard SATAC preferences) for specific tracks including the Doctor of Medicine (MD, using GAMSAT), Master of Psychology, one-year Honours degrees, and Flinders Online courses.',
        sourceUrls: [
          'https://www.flinders.edu.au/study/apply',
          SATAC_URL,
        ],
      },
      {
        headingEn: 'International direct/agent applications, clinical quotas & Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants apply directly online to Flinders University or through a registered Flinders agent (unless currently completing Australian Year 12, which routes via SATAC), attaching academic transcripts, IELTS/TOEFL/PTE English proof, and ISAT/GAMSAT/MCAT where required for clinical medicine quotas.\n\nAdelaide’s regional classification under Australian migration policy makes campus verification important: once Flinders issues a CoE, lodge a Subclass 500 Student visa addressing Genuine Student criteria and verify current regional post-study work settings on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.flinders.edu.au/international/apply',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do domestic Doctor of Medicine (MD) applicants at Flinders apply only via SATAC?',
        answerEn:
          'Flinders specifies direct Flinders application procedures for several specialist degrees — including the Doctor of Medicine, Master of Psychology, one-year Honours, and Flinders Online — whereas standard bachelor’s degrees route through SATAC.',
        sourceUrls: ['https://www.flinders.edu.au/study/apply'],
      },
      {
        questionEn: 'Where are Flinders University’s engineering and city teaching spaces located?',
        answerEn:
          'Alongside its main Bedford Park campus, Flinders runs engineering and innovation labs at Tonsley and metropolitan classes at its Adelaide City Campus next to Adelaide Railway Station.',
        sourceUrls: ['https://www.flinders.edu.au/about/history', 'https://www.flinders.edu.au/about/structure/colleges'],
      },
    ],
    relatedExamSlugs: ['gamsat', 'ucat-anz', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['flinders-university', 'university-of-adelaide', 'torrens-university-australia', 'charles-darwin-university'],
    relatedGuideSlugs: [
      'studying-in-adelaide-student-guide',
      'acer-isat-and-stat-admission-tests-australia-explained',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'Flinders University — History', url: 'https://www.flinders.edu.au/about/history' },
      { label: 'Flinders University — Five Colleges Structure', url: 'https://www.flinders.edu.au/about/structure/colleges' },
      { label: 'Flinders University — Domestic How to Apply', url: 'https://www.flinders.edu.au/study/apply' },
      { label: 'Flinders University — International Applications', url: 'https://www.flinders.edu.au/international/apply' },
      { label: 'SATAC — South Australian Tertiary Admissions Centre', url: SATAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Flinders University admission', 'Flinders Adelaide SATAC MD', 'study in Adelaide Flinders'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'western-sydney-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Western Sydney University Admission: UAC, True Reward & Visas',
    descriptionEn:
      'Complete admissions guide to Western Sydney University (WSU): three multi-campus Greater Western Sydney faculties, UAC vs direct portal, LANTITE/UCAT ANZ rules, and Subclass 500 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus network', value: 'Parramatta, Campbelltown, Penrith, Liverpool, Bankstown, Hawkesbury & Sydney City (est. 1989)' },
      { label: 'Faculty clusters', value: 'Health; Engineering, Computing & Science; Social Sciences, Arts, Business, Education & Law' },
      { label: 'Domestic channels', value: 'WSU free direct portal (incl. HSC True Reward) or UAC' },
      { label: 'Professional benchmarks', value: 'UCAT ANZ (Doctor of Medicine) & LANTITE (Initial Teacher Education)' },
    ],
    sections: [
      {
        headingEn: 'Multi-campus Greater Western Sydney network & three broad faculties',
        bodyEn:
          'Created in 1989 to serve Greater Western Sydney across Parramatta, Campbelltown, Penrith, Bankstown, Liverpool, and Hawkesbury, Western Sydney University (WSU) consolidates its schools into three faculties: Health (including Medicine and Nursing); Engineering, Computing and Science; and Social Sciences, Arts, Business, Education and Law.\n\nBecause clinical, agricultural, and computing labs sit on specific suburban campuses, applicants select both course code and campus location when applying.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/rams/archives/historyhistory',
          'https://www.westernsydney.edu.au/faculties',
        ],
      },
      {
        headingEn: 'Domestic applications via WSU Direct (HSC True Reward) vs UAC',
        audience: 'domestic',
        bodyEn:
          'Australian and New Zealand citizens, permanent residents, and humanitarian visa holders can apply free of charge directly through WSU’s online application portal (including NSW/ACT Year 12 subject-band consideration under HSC True Reward) or rank preferences via the Universities Admissions Centre (UAC).\n\nApplicants targeting WSU’s Joint Medical Program (Doctor of Medicine) sit UCAT ANZ and adhere to strict autumn UAC/WSU medical deadlines, while teacher-education students complete LANTITE during their degree.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/future/study/how-to-apply',
          UAC_URL,
        ],
      },
      {
        headingEn: 'International online portal, The College pathways & Subclass 500',
        audience: 'international',
        bodyEn:
          'International candidates apply online through WSU’s international portal or via an authorised agent, uploading secondary or bachelor’s transcripts and IELTS, TOEFL iBT, or PTE Academic scores (with diploma-to-degree pathway options through Western Sydney University The College when direct entry is narrowly missed).\n\nAfter accepting your offer and receiving a CoE, apply for a Subclass 500 Student visa addressing Genuine Student criteria; verify current financial capacity and English rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.westernsydney.edu.au/international/applying',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do domestic students pay an application fee when applying directly to Western Sydney University?',
        answerEn:
          'WSU allows eligible domestic undergraduate and postgraduate applicants to apply directly through its own portal without a processing fee, whereas multi-university NSW rankings through UAC incur UAC’s standard processing charge.',
        sourceUrls: ['https://www.westernsydney.edu.au/future/study/how-to-apply', UAC_URL],
      },
      {
        questionEn: 'Which admission test is used for Western Sydney University’s Doctor of Medicine?',
        answerEn:
          'Domestic undergraduate-entry Medicine candidates sit UCAT ANZ alongside academic threshold and MMI interview stages; check annual international medical criteria on westernsydney.edu.au.',
        sourceUrls: ['https://www.westernsydney.edu.au/future/study/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ucat-anz', 'lantite', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['western-sydney-university', 'macquarie-university', 'university-of-technology-sydney', 'university-of-wollongong'],
    relatedGuideSlugs: [
      'strong-non-go8-universities-in-australia-by-city',
      'teaching-and-education-degrees-in-australia-and-new-zealand',
      'packaged-offers-and-pathway-programs-australia-new-zealand',
    ],
    sources: [
      { label: 'Western Sydney University — History', url: 'https://www.westernsydney.edu.au/rams/archives/historyhistory' },
      { label: 'Western Sydney University — Faculties and Schools', url: 'https://www.westernsydney.edu.au/faculties' },
      { label: 'Western Sydney University — Domestic How to Apply', url: 'https://www.westernsydney.edu.au/future/study/how-to-apply' },
      { label: 'Western Sydney University — International Applying', url: 'https://www.westernsydney.edu.au/international/applying' },
      { label: 'UAC — Universities Admissions Centre (NSW & ACT)', url: UAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Western Sydney University admission', 'WSU Parramatta UAC HSC True Reward', 'WSU international application'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'murdoch-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Murdoch University Perth Admission: TISC, Veterinary Science & Visas',
    descriptionEn:
      'Step-by-step admissions guide to Murdoch University in Perth, Western Australia: five colleges (including WA’s Veterinary School), TISC Year-12/Vet rules vs direct portal, STAT, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Location & founding', value: 'Perth, Western Australia (est. 1973; regional migration setting)' },
      { label: 'Five colleges', value: 'Business; Environmental & Life Sciences; Health & Education; Law/Arts/Social Sciences; STEM' },
      { label: 'When TISC is mandatory', value: 'Current WA Year 12 school leavers & domestic Veterinary Science applicants' },
      { label: 'Alternative aptitude route', value: 'STAT (booked via TISC in metro Perth) or Murdoch enabling pathways' },
    ],
    sections: [
      {
        headingEn: 'Five Perth colleges & Western Australia’s veterinary clinical school',
        bodyEn:
          'Founded in 1973 as Perth’s second university, Murdoch University structures teaching across five colleges: Business; Environmental and Life Sciences (home to Western Australia’s accredited five-year BSc/DVM Veterinary Science programme and on-campus animal hospital); Health and Education; Law, Arts and Social Sciences; and Science, Technology, Engineering and Mathematics.',
        sourceUrls: [
          'https://www.murdoch.edu.au/explore/about-murdoch/our-history',
          'https://www.murdoch.edu.au/explore/about-murdoch/our-colleges',
        ],
      },
      {
        headingEn: 'When domestic students use TISC vs Murdoch Direct (plus STAT in Perth)',
        audience: 'domestic',
        bodyEn:
          'Murdoch splits domestic admissions cleanly into two channels: current Year 12 students and all domestic Veterinary Science applicants must apply through Western Australia’s Tertiary Institutions Service Centre (TISC), whereas non-school-leavers applying to other bachelor’s, honours, or postgraduate courses apply directly online to Murdoch.\n\nMature-age applicants in metropolitan Perth sitting the Skills for Tertiary Admissions Test (STAT) book their sitting through TISC.',
        sourceUrls: [
          'https://www.murdoch.edu.au/study/how-to-apply',
          TISC_URL,
        ],
      },
      {
        headingEn: 'International direct/agent route, Casper for Vet & Perth Subclass 500',
        audience: 'international',
        bodyEn:
          'International students apply directly through Murdoch’s online portal or via Murdoch’s authorised agent network, submitting transcripts, English scores (IELTS, TOEFL iBT, or PTE Academic), and situational judgement / animal-handling evidence where required for Veterinary Science.\n\nPerth holds regional city status under Australian student migration settings; after receiving your Murdoch CoE, submit a Subclass 500 visa application and verify current Temporary Graduate (subclass 485) Perth settings on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.murdoch.edu.au/study/international-students',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why must domestic Veterinary Science applicants at Murdoch apply via TISC?',
        answerEn:
          'Even if you have already left high school or hold prior university credits, Murdoch routes competitive domestic five-year Veterinary Science selection centrally through TISC alongside current WA Year 12 school leavers.',
        sourceUrls: ['https://www.murdoch.edu.au/study/how-to-apply', TISC_URL],
      },
      {
        questionEn: 'Can non-Year-12 domestic students apply directly to Murdoch for other degrees?',
        answerEn:
          'Yes. Non-school-leavers applying for most non-veterinary undergraduate, honours, and postgraduate courses apply free directly via Murdoch’s online system.',
        sourceUrls: ['https://www.murdoch.edu.au/study/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['stat', 'casper', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['murdoch-university', 'university-of-western-australia', 'curtin-university', 'north-metropolitan-tafe'],
    relatedGuideSlugs: [
      'veterinary-science-degrees-in-australia-and-new-zealand-for-international-students',
      'acer-isat-and-stat-admission-tests-australia-explained',
      'temporary-graduate-visa-485',
    ],
    sources: [
      { label: 'Murdoch University — Our History (1973)', url: 'https://www.murdoch.edu.au/explore/about-murdoch/our-history' },
      { label: 'Murdoch University — Five Academic Colleges', url: 'https://www.murdoch.edu.au/explore/about-murdoch/our-colleges' },
      { label: 'Murdoch University — Domestic How to Apply', url: 'https://www.murdoch.edu.au/study/how-to-apply' },
      { label: 'Murdoch University — International Students', url: 'https://www.murdoch.edu.au/study/international-students' },
      { label: 'TISC — Tertiary Institutions Service Centre (WA)', url: TISC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Murdoch University admission', 'Murdoch Veterinary Science TISC', 'study in Perth Murdoch'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'bond-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Bond University Admission: 3 Semesters, Direct Portal & Law/MD',
    descriptionEn:
      'Admissions guide to Bond University on Queensland’s Gold Coast: private non-profit three-semester-per-year calendar, free direct domestic/international portal, QTAC Medical Program, and FEE-HELP/visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Governance & calendar', value: 'Private not-for-profit Gold Coast university (est. 1989); 3 full semesters/year' },
      { label: 'Four faculties', value: 'Bond Business School; Health Sciences & Medicine; Law; Society & Design' },
      { label: 'Standard application', value: 'Free direct Bond online portal year-round (Jan, May & Sep intakes)' },
      { label: 'Domestic fee model', value: 'Full-fee private tuition (eligible domestic students use FEE-HELP, not CSP/HECS)' },
    ],
    sections: [
      {
        headingEn: 'Three-semester accelerated degrees on the Gold Coast across four faculties',
        bodyEn:
          'Founded in 1989 on Queensland’s Gold Coast as Australia’s first private not-for-profit university, Bond University runs three full teaching semesters every calendar year (January, May, and September) across Bond Business School, the Faculty of Health Sciences & Medicine, the Faculty of Law, and the Faculty of Society & Design.\n\nBecause students complete three semesters a year rather than two, standard six-semester Australian bachelor’s degrees (including the Bachelor of Laws) finish in two calendar years.',
        sourceUrls: [
          'https://bond.edu.au/our-university/our-history',
          'https://bond.edu.au/our-university/our-faculties-and-academic-units',
        ],
      },
      {
        headingEn: 'Direct domestic portal vs QTAC Medical Program & FEE-HELP distinction',
        audience: 'domestic',
        bodyEn:
          'Unlike Queensland’s public universities that route most Year 12 preferences through QTAC, domestic applicants to almost all Bond undergraduate and postgraduate degrees apply free directly on Bond’s online portal at any time of year (the notable exception is Bond’s Medical Program, which coordinates domestic applications through QTAC plus psychometric and interview stages).\n\nBecause Bond is a private university without Commonwealth Supported Places, eligible Australian citizens finance tuition through federal FEE-HELP loans (mindful of statutory lifetime HELP borrowing limits) alongside Bond merit scholarships.',
        sourceUrls: [
          'https://bond.edu.au/entry-to-bond/how-to-apply',
          QTAC_URL,
        ],
      },
      {
        headingEn: 'International Jan/May/Sep intakes, Canadian/global JD Law & Subclass 500',
        audience: 'international',
        bodyEn:
          'International candidates apply directly via Bond’s free online portal or through an approved Bond agent for January, May, or September entry (including Bond’s Juris Doctor track popular with international and Canadian law students, business degrees, and allied health).\n\nVerify CRICOS course duration carefully — a two-calendar-year accelerated degree affects Australian post-study work academic-year rules — and lodge your Subclass 500 Student visa once your CoE is issued; confirm current Subclass 500 and 485 rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://bond.edu.au/study/bond-for-international-students',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Bond University offer HECS-HELP Commonwealth Supported Places?',
        answerEn:
          'As a private university, Bond charges private domestic tuition rather than CSP rates; eligible Australian citizens and qualifying humanitarian visa holders instead defer tuition up to the federal FEE-HELP cap.',
        sourceUrls: ['https://bond.edu.au/entry-to-bond/how-to-apply'],
      },
      {
        questionEn: 'Do international students completing a 2-year accelerated Bachelor’s at Bond meet Australia’s 2-year study rule?',
        answerEn:
          'Home Affairs assesses both CRICOS registered weeks (minimum 92 CRICOS weeks) and at least 16 calendar months of physical study in Australia; verify each accelerated Bond degree’s CRICOS week count on bond.edu.au and immi.homeaffairs.gov.au.',
        sourceUrls: ['https://bond.edu.au/study/bond-for-international-students', AU_SUBCLASS_500],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['bond-university', 'griffith-university', 'university-of-queensland', 'southern-cross-university'],
    relatedGuideSlugs: [
      'strong-non-go8-universities-in-australia-by-city',
      'temporary-graduate-visa-485',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'Bond University — Our History (1989)', url: 'https://bond.edu.au/our-university/our-history' },
      { label: 'Bond University — Faculties and Academic Units', url: 'https://bond.edu.au/our-university/our-faculties-and-academic-units' },
      { label: 'Bond University — How to Apply', url: 'https://bond.edu.au/entry-to-bond/how-to-apply' },
      { label: 'Bond University — International Students', url: 'https://bond.edu.au/study/bond-for-international-students' },
      { label: 'QTAC — Queensland Tertiary Admissions Centre', url: QTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Bond University admission', 'Bond Gold Coast 3 semesters', 'Bond Law Medicine QTAC FEE-HELP'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'university-of-canberra-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'University of Canberra (UC) Admission: Direct Portal, UAC & ACT Visas',
    descriptionEn:
      'Step-by-step admissions guide to the University of Canberra in Bruce, ACT: five faculties, direct portal vs UAC Year-12/Clinical Psychology rule, LANTITE, and Canberra regional Subclass 500 settings.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & territory', value: 'Bruce, Canberra, Australian Capital Territory (est. 1989 / 1967 origins)' },
      { label: 'Five faculties', value: 'Arts & Design; Business, Government & Law; Education; Health; Science & Technology' },
      { label: 'When UAC is used', value: 'Non-Early-Offer Year 12 school leavers, Master of Clinical Psychology & onshore Year 12 internationals' },
      { label: 'Direct UC portal', value: 'Most non-school-leaver diplomas, bachelor’s & postgraduate coursework' },
    ],
    sections: [
      {
        headingEn: 'Five Canberra faculties shaped around public policy, health, design & tech',
        bodyEn:
          'Located in the Canberra suburb of Bruce in the Australian Capital Territory, the University of Canberra (UC) organises teaching across five faculties: Arts and Design; Business, Government and Law; Education; Health (including UC Hospital clinical placements); and Science and Technology.\n\nWork Integrated Learning (internships, clinical practicums, and federal/ACT public-sector projects) is embedded into UC degree structures.',
        sourceUrls: [
          'https://www.canberra.edu.au/about-uc/governance/',
          'https://www.canberra.edu.au/about-uc/faculties',
        ],
      },
      {
        headingEn: 'Domestic direct applications vs UAC Year-12 & Clinical Psychology tracks',
        audience: 'domestic',
        bodyEn:
          'Most domestic non-school-leaver undergraduate and postgraduate coursework applicants apply free directly through UC’s online application portal (including eligible Year 12 Early Offer Scheme candidates).\n\nHowever, current Australian Year 12 school leavers outside the Early Offer round and all Master of Clinical Psychology applicants apply through the Universities Admissions Centre (UAC), while Initial Teacher Education students complete LANTITE.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/apply-to-uc/domestic-student-applications',
          UAC_URL,
        ],
      },
      {
        headingEn: 'International portal, onshore IB/Year-12 UAC rule & Canberra visa status',
        audience: 'international',
        bodyEn:
          'Offshore and tertiary-transfer international applicants apply via the University of Canberra online portal or through UC’s agent network (with UC College pathway diplomas available in Bruce), whereas international students currently completing Australian Year 12, IB, or NCEA Level 3 inside Australia apply via UAC.\n\nCanberra is classified as a Category 2 Regional City for migration purposes; after receiving your CoE, lodge a Subclass 500 Student visa and verify current Canberra regional post-study work rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/apply-to-uc/international-student-applications',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which University of Canberra applicants must use UAC instead of UC’s direct portal?',
        answerEn:
          'Current domestic Year 12 school leavers (outside UC’s Early Offer round), Master of Clinical Psychology candidates, and international students completing Australian Year 12 / IB / NCEA Level 3 onshore in Australia apply via UAC.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/apply-to-uc/domestic-student-applications',
          'https://www.canberra.edu.au/future-students/apply-to-uc/international-student-applications',
        ],
      },
      {
        questionEn: 'How does UC differ from ANU in Canberra?',
        answerEn:
          'While ANU is a Group of Eight research-intensive national university in Acton, UC focuses heavily on applied professions — health, nursing, sports science, education, design, IT, and public-sector management — on its Bruce campus.',
        sourceUrls: ['https://www.canberra.edu.au/about-uc/faculties'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-canberra', 'australian-national-university', 'academy-of-interactive-entertainment', 'university-of-wollongong'],
    relatedGuideSlugs: [
      'studying-in-canberra-student-guide',
      'regional-universities-in-australia-guide',
      'teaching-and-education-degrees-in-australia-and-new-zealand',
    ],
    sources: [
      { label: 'University of Canberra — Governance & Overview', url: 'https://www.canberra.edu.au/about-uc/governance/' },
      { label: 'University of Canberra — Five Faculties', url: 'https://www.canberra.edu.au/about-uc/faculties' },
      { label: 'University of Canberra — Domestic Student Applications', url: 'https://www.canberra.edu.au/future-students/apply-to-uc/domestic-student-applications' },
      { label: 'University of Canberra — International Student Applications', url: 'https://www.canberra.edu.au/future-students/apply-to-uc/international-student-applications' },
      { label: 'UAC — Universities Admissions Centre', url: UAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['University of Canberra admission', 'UC Bruce Canberra UAC', 'study in Canberra regional visa'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'university-of-southern-queensland-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'UniSQ (Southern Queensland) Admission: QTAC, Online & Visas',
    descriptionEn:
      'Admissions guide to the University of Southern Queensland (UniSQ) across Toowoomba, Springfield & Ipswich: five schools, QTAC vs direct entry, online flexibility, and Subclass 500 GS rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Queensland campuses', value: 'Toowoomba, Springfield & Ipswich (est. 1967) + large online cohort' },
      { label: 'Five schools', value: 'Business/Law/Pathways; Education/Creative Arts; Health/Psych/Medical; Nursing/Midwifery; Science/Engineering/IT' },
      { label: 'Domestic channels', value: 'QTAC or UniSQ Direct depending on undergraduate/postgraduate pathway' },
      { label: 'International checks', value: 'UniSQ portal/agent + Genuine Student (GS) & English verification' },
    ],
    sections: [
      {
        headingEn: 'Toowoomba, Springfield & Ipswich campuses across five UniSQ schools',
        bodyEn:
          'Founded in Toowoomba in 1967, the University of Southern Queensland (UniSQ) operates three south-east Queensland campuses — Toowoomba, Springfield, and Ipswich — across five schools: Business, Law, Humanities and Pathways; Education and Creative Arts; Health, Psychological and Medical Sciences; Nursing and Midwifery; and Science, Engineering and Digital Technologies.\n\nUniSQ is known nationally both for regional on-campus degrees (such as surveying, agricultural engineering, aviation, and nursing) and externally delivered online degrees for working domestic learners.',
        sourceUrls: [
          'https://www.unisq.edu.au/international',
          'https://www.unisq.edu.au/about-unisq/schools',
        ],
      },
      {
        headingEn: 'Domestic undergraduate & postgraduate entry via QTAC or UniSQ Direct',
        audience: 'domestic',
        bodyEn:
          'Domestic school leavers and applicants ranking multiple Queensland preferences apply through the Queensland Tertiary Admissions Centre (QTAC), while mature-age, UniSQ pathway, and most postgraduate coursework candidates apply free directly online to UniSQ (except specific capped health/psychology tracks routed via QTAC).\n\nEligible Australian students access Commonwealth Supported Places, HECS-HELP, and free Tertiary Preparation Pathway (TPP) bridging options.',
        sourceUrls: [
          'https://www.unisq.edu.au/study/apply/undergraduate-study',
          'https://www.unisq.edu.au/study/apply/postgraduate-study',
          QTAC_URL,
        ],
      },
      {
        headingEn: 'On-campus CRICOS study for internationals, GS assessment & Subclass 500',
        audience: 'international',
        bodyEn:
          'Student-visa holders must enrol in full-time CRICOS-registered on-campus programmes at Toowoomba, Springfield, or Ipswich (external online-only modes do not qualify for an Australian student visa) via the UniSQ International portal or an approved UniSQ education agent.\n\nApplicants complete academic equivalence, IELTS/TOEFL/PTE checks, and UniSQ’s Genuine Student (GS) screening before receiving a CoE for Subclass 500 filing; verify current regional Queensland visa settings on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.unisq.edu.au/international/apply',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international Subclass 500 students study UniSQ’s external online degrees inside Australia?',
        answerEn:
          'No. Student visa holders in Australia must enrol in CRICOS-registered on-campus courses at Toowoomba, Springfield, or Ipswich and comply with federal limits on online unit share; offshore students studying from their home country do not use a student visa.',
        sourceUrls: ['https://www.unisq.edu.au/international/apply', AU_SUBCLASS_500],
      },
      {
        questionEn: 'Where are UniSQ’s three Queensland campuses situated?',
        answerEn:
          'UniSQ teaches across Toowoomba on the Darling Downs and Springfield and Ipswich in the western Greater Brisbane corridor.',
        sourceUrls: ['https://www.unisq.edu.au/international'],
      },
    ],
    relatedExamSlugs: ['stat', 'lantite', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-southern-queensland', 'cquniversity-australia', 'university-of-the-sunshine-coast', 'griffith-university'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'writing-genuine-student-gs-responses-for-subclass-500',
      'destination-australia-scholarship-guide',
    ],
    sources: [
      { label: 'UniSQ — International & Campuses Overview', url: 'https://www.unisq.edu.au/international' },
      { label: 'UniSQ — Five Academic Schools', url: 'https://www.unisq.edu.au/about-unisq/schools' },
      { label: 'UniSQ — Apply for Undergraduate Study', url: 'https://www.unisq.edu.au/study/apply/undergraduate-study' },
      { label: 'UniSQ — Apply for Postgraduate Study', url: 'https://www.unisq.edu.au/study/apply/postgraduate-study' },
      { label: 'UniSQ — International How to Apply', url: 'https://www.unisq.edu.au/international/apply' },
      { label: 'QTAC — Queensland Tertiary Admissions Centre', url: QTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['UniSQ admission guide', 'University of Southern Queensland Toowoomba QTAC', 'UniSQ Springfield international'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'charles-darwin-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Charles Darwin University (CDU) Admission: SATAC, CDU TAFE & NT Visas',
    descriptionEn:
      'Step-by-step admissions guide to Charles Darwin University in Darwin, Northern Territory: dual-sector faculties + CDU TAFE, SATAC domestic entry, International College pathways, and NT visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Home jurisdiction', value: 'Casuarina & Darwin Waterfront, Northern Territory (est. 2003) + Sydney campus' },
      { label: 'Academic structure', value: 'Arts & Society; Health; Science & Technology; CDU TAFE; CDU International College' },
      { label: 'Domestic TAC', value: 'SATAC (South Australia & Northern Territory shared admissions centre)' },
      { label: 'International channel', value: 'CDU online international portal or authorised CDU agent' },
    ],
    sections: [
      {
        headingEn: 'Northern Territory’s dual-sector university across Darwin, Alice Springs & Sydney',
        bodyEn:
          'Formed in 2003 in Darwin, Charles Darwin University (CDU) is the Northern Territory’s dual-sector public university, combining higher-education degrees in Arts and Society, Health, and Science and Technology with vocational training through CDU TAFE and pathway preparation through CDU International College (alongside a metropolitan CDU Sydney campus).',
        sourceUrls: [
          'https://www.cdu.edu.au/about-cdu/history-cdu',
          'https://www.cdu.edu.au/faculties',
        ],
      },
      {
        headingEn: 'Domestic applications via SATAC (NT’s shared TAC) & CDU TAFE',
        audience: 'domestic',
        bodyEn:
          'Because the Northern Territory shares tertiary admissions administration with South Australia, domestic undergraduate and coursework postgraduate applicants apply primarily through the South Australian Tertiary Admissions Centre (SATAC), whereas CDU TAFE vocational certificates, free Tertiary Enabling Program (TEP) courses, and Higher Degrees by Research follow CDU’s domestic enrolment steps.',
        sourceUrls: [
          'https://www.cdu.edu.au/study/essentials/how-to-apply',
          SATAC_URL,
        ],
      },
      {
        headingEn: 'International Darwin vs Sydney campus choice & Subclass 500 rules',
        audience: 'international',
        bodyEn:
          'International applicants filter CRICOS-available courses on CDU’s course catalogue and apply directly online or via an authorised CDU agent (checking whether CDU International College foundation/diploma packaging applies).\n\nPay close attention to campus location: CDU’s Darwin campuses sit in a regional Northern Territory postcode whereas CDU Sydney is metropolitan — a distinction that affects Australian regional post-study work rules. Always verify Subclass 500 and 485 settings on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.cdu.edu.au/international/how-apply',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Northern Territory domestic applicants apply to CDU via SATAC?',
        answerEn:
          'South Australia and the Northern Territory operate a joint tertiary admissions centre (SATAC), which processes undergraduate and coursework postgraduate offers for Charles Darwin University alongside South Australian universities.',
        sourceUrls: ['https://www.cdu.edu.au/study/essentials/how-to-apply', SATAC_URL],
      },
      {
        questionEn: 'Does studying at CDU Sydney count as studying in regional Northern Territory?',
        answerEn:
          'No. Regional migration incentives depend on the physical campus postcode where you live and study (such as Darwin in the Northern Territory), not the university’s head-office state; verify campus eligibility on immi.homeaffairs.gov.au.',
        sourceUrls: ['https://www.cdu.edu.au/international/how-apply', AU_SUBCLASS_500],
      },
    ],
    relatedExamSlugs: ['stat', 'lantite', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['charles-darwin-university', 'flinders-university', 'cquniversity-australia', 'southern-cross-university'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'destination-australia-scholarship-guide',
      'temporary-graduate-visa-485',
    ],
    sources: [
      { label: 'Charles Darwin University — History (2003)', url: 'https://www.cdu.edu.au/about-cdu/history-cdu' },
      { label: 'Charles Darwin University — Faculties & CDU TAFE', url: 'https://www.cdu.edu.au/faculties' },
      { label: 'Charles Darwin University — Domestic How to Apply', url: 'https://www.cdu.edu.au/study/essentials/how-to-apply' },
      { label: 'Charles Darwin University — International How to Apply', url: 'https://www.cdu.edu.au/international/how-apply' },
      { label: 'SATAC — South Australian & NT Tertiary Admissions Centre', url: SATAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Charles Darwin University admission', 'CDU Darwin SATAC TAFE', 'study in Darwin NT Australia'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'southern-cross-university-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Southern Cross University (SCU) Admission: UAC, QTAC & 6-Week Terms',
    descriptionEn:
      'Admissions guide to Southern Cross University across Lismore, Coffs Harbour & the Gold Coast: six-week focused term model, UAC/QTAC vs direct Early Offer, agent requirements, and Subclass 500.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Cross-border campuses', value: 'Lismore & Coffs Harbour (NSW) + Gold Coast (QLD border; est. 1994)' },
      { label: 'Teaching model', value: 'Southern Cross Model (six-week terms focusing on 1–2 units at a time)' },
      { label: 'Domestic channels', value: 'SCU Direct (incl. Early Offer), UAC (NSW) or QTAC (QLD)' },
      { label: 'International channel', value: 'SCU Online Application or registered SCU agent (mandatory in specified countries)' },
    ],
    sections: [
      {
        headingEn: 'Cross-border NSW/Queensland campuses & the six-week Southern Cross Model',
        bodyEn:
          'Established in 1994 across Northern New South Wales and south-east Queensland, Southern Cross University (SCU) teaches across Lismore, Coffs Harbour (including the National Marine Science Centre), and its Gold Coast campus beside Coolangatta Airport through faculties in Business, Law and Arts; Education; Health; Science and Engineering; Gnibi College of Indigenous Australian Peoples; and SCU College.\n\nInstead of traditional 13-week four-subject semesters, SCU delivers courses in intensive six-week terms where full-time students take just two units per term.',
        sourceUrls: [
          'https://www.scu.edu.au/about/our-history/',
          'https://www.scu.edu.au/about/faculties-and-colleges/',
        ],
      },
      {
        headingEn: 'Domestic applications via SCU Direct, Early Offer, UAC & QTAC',
        audience: 'domestic',
        bodyEn:
          'Because SCU straddles the NSW–Queensland border, domestic applicants can apply free directly online to SCU (including Year 12 school-recommendation Early Offer entry and SCU College Preparing for Success pathways) or list preferences through either NSW’s UAC or Queensland’s QTAC.\n\nTeacher-education students complete LANTITE alongside NSW/QLD placement clearances.',
        sourceUrls: [
          'https://www.scu.edu.au/study/how-to-apply/',
          'https://www.scu.edu.au/study/high-school-students/how-to-apply/',
          UAC_URL,
          QTAC_URL,
        ],
      },
      {
        headingEn: 'International online vs mandatory-agent rules & regional Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants apply online via SCU’s portal or through a registered SCU education agent — note that SCU requires applicants residing in designated countries to lodge through an approved SCU agent for Genuine Student document verification alongside academic transcripts and IELTS/TOEFL/PTE scores.\n\nLismore, Coffs Harbour, and Gold Coast hold regional classifications under Australian student-visa policy; confirm campus CoE details and Subclass 500 requirements on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why can domestic students apply to SCU through both UAC and QTAC?',
        answerEn:
          'SCU’s main campuses span Northern NSW (Lismore and Coffs Harbour) and the Gold Coast on the NSW–Queensland border, so courses are listed in both UAC and QTAC alongside SCU’s free direct portal.',
        sourceUrls: ['https://www.scu.edu.au/study/how-to-apply/', UAC_URL, QTAC_URL],
      },
      {
        questionEn: 'Must some international applicants use a registered SCU agent?',
        answerEn:
          'Yes. SCU specifies that applicants from designated passport/residence countries must submit through a registered SCU education agent rather than self-lodging; check the current country list on scu.edu.au.',
        sourceUrls: ['https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['southern-cross-university', 'bond-university', 'university-of-the-sunshine-coast', 'griffith-university'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'using-an-education-agent-for-australia-and-new-zealand',
      'writing-genuine-student-gs-responses-for-subclass-500',
    ],
    sources: [
      { label: 'Southern Cross University — Our History', url: 'https://www.scu.edu.au/about/our-history/' },
      { label: 'Southern Cross University — Faculties and Colleges', url: 'https://www.scu.edu.au/about/faculties-and-colleges/' },
      { label: 'Southern Cross University — Domestic How to Apply', url: 'https://www.scu.edu.au/study/how-to-apply/' },
      { label: 'Southern Cross University — High School How to Apply', url: 'https://www.scu.edu.au/study/high-school-students/how-to-apply/' },
      { label: 'Southern Cross University — International How to Apply', url: 'https://www.scu.edu.au/study/international-study/how-to-apply-international-future-students/' },
      { label: 'UAC — Universities Admissions Centre', url: UAC_URL },
      { label: 'QTAC — Queensland Tertiary Admissions Centre', url: QTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Southern Cross University admission', 'SCU Gold Coast Lismore UAC QTAC', 'Southern Cross Model 6 week terms'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'university-of-the-sunshine-coast-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'University of the Sunshine Coast (UniSC) Admission: QTAC & ApplyUniSC',
    descriptionEn:
      'Step-by-step admissions guide to the University of the Sunshine Coast (UniSC) across Sippy Downs, Moreton Bay & Fraser Coast: five schools, QTAC vs ApplyUniSC, TPP pathways, and Subclass 500.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus corridor', value: 'Sunshine Coast (Sippy Downs), Moreton Bay, Caboolture, Gympie & Fraser Coast (est. 1996)' },
      { label: 'Five schools', value: 'Business/Creative Industries; Education/Tertiary Access; Health; Law/Society; Science/Tech/Engineering' },
      { label: 'Domestic channels', value: 'QTAC (most undergrads) or ApplyUniSC (TPP, recent grads & most postgrads)' },
      { label: 'International channel', value: 'UniSC international portal or authorised UniSC agent' },
    ],
    sections: [
      {
        headingEn: 'Five UniSC schools from Moreton Bay north to the Sunshine & Fraser Coasts',
        bodyEn:
          'Opened in 1996 at Sippy Downs on Queensland’s Sunshine Coast, UniSC now spans campuses in Moreton Bay (Petrie), Caboolture, Sunshine Coast, Gympie, and Fraser Coast across five schools: Business and Creative Industries; Education and Tertiary Access; Health; Law and Society; and Science, Technology and Engineering.',
        sourceUrls: [
          'https://www.unisc.edu.au/community/anniversary',
          'https://www.unisc.edu.au/about/structure/schools',
        ],
      },
      {
        headingEn: 'Domestic QTAC undergraduate ranking vs ApplyUniSC direct categories',
        audience: 'domestic',
        bodyEn:
          'Most domestic undergraduate applicants apply through the Queensland Tertiary Admissions Centre (QTAC), while UniSC opens direct fee-free ApplyUniSC submission to specific cohorts — including students completing UniSC’s Tertiary Preparation Pathway (TPP), recent UniSC graduates, and most coursework postgraduate applicants.',
        sourceUrls: [
          'https://www.unisc.edu.au/study/how-to-apply',
          QTAC_URL,
        ],
      },
      {
        headingEn: 'International campus selection, English entry & Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International student-visa applicants apply directly through UniSC’s international portal or via an authorised UniSC representative, verifying academic equivalence, IELTS/TOEFL/PTE thresholds, and which UniSC campus (such as Sunshine Coast vs Moreton Bay) hosts their chosen CRICOS course.\n\nNote that regional postcode classification differs between Sunshine Coast/Fraser Coast and parts of Greater Brisbane; verify current regional visa boundaries and Subclass 500 rules on immi.homeaffairs.gov.au before accepting an offer.',
        sourceUrls: [
          'https://www.unisc.edu.au/international/international-students',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who can use ApplyUniSC directly instead of QTAC as a domestic student?',
        answerEn:
          'UniSC permits eligible direct cohorts — such as current Tertiary Preparation Pathway (TPP) students, recent graduates, and most postgraduate coursework candidates — to apply via ApplyUniSC, while standard domestic bachelor’s applicants apply through QTAC.',
        sourceUrls: ['https://www.unisc.edu.au/study/how-to-apply', QTAC_URL],
      },
      {
        questionEn: 'Where is UniSC’s main Sunshine Coast campus located?',
        answerEn:
          'UniSC’s foundation campus is in Sippy Downs on the Sunshine Coast, complemented by campuses in Moreton Bay, Caboolture, Gympie, and Fraser Coast.',
        sourceUrls: ['https://www.unisc.edu.au/community/anniversary'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-the-sunshine-coast', 'university-of-southern-queensland', 'cquniversity-australia', 'griffith-university'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'foundation-and-pathway-programs-australia-new-zealand',
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
    ],
    sources: [
      { label: 'UniSC — Anniversary & History (1996)', url: 'https://www.unisc.edu.au/community/anniversary' },
      { label: 'UniSC — Academic Schools', url: 'https://www.unisc.edu.au/about/structure/schools' },
      { label: 'UniSC — Domestic How to Apply (QTAC & ApplyUniSC)', url: 'https://www.unisc.edu.au/study/how-to-apply' },
      { label: 'UniSC — International Students', url: 'https://www.unisc.edu.au/international/international-students' },
      { label: 'QTAC — Queensland Tertiary Admissions Centre', url: QTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['UniSC admission guide', 'University of the Sunshine Coast QTAC ApplyUniSC', 'Sippy Downs Moreton Bay UniSC'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'federation-university-australia-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Federation University Australia Admission: VTAC, Direct & Agent Rules',
    descriptionEn:
      'Step-by-step admissions guide to Federation University Australia (Ballarat, Gippsland & Berwick): three institutes + Federation TAFE, VTAC vs single-preference direct entry, mandatory agent countries, and visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Victorian campuses', value: 'Ballarat (Mt Helen/SMB), Berwick, Gippsland (Churchill) & Wimmera (1870 origins)' },
      { label: 'Dual-sector units', value: 'Education/Arts/Community; Health/Wellbeing; Innovation/Science/Sustainability; Federation TAFE' },
      { label: 'Domestic split', value: 'VTAC (Year 12 or multi-uni) vs Federation Direct (non-Year-12 applying only to Federation)' },
      { label: 'Mandatory agent rule', value: 'Required for applicants from India, Nepal, Pakistan, Lebanon, Nigeria, Kenya, Uganda or Ghana' },
    ],
    sections: [
      {
        headingEn: 'Regional Victoria’s 1870-origin dual-sector university & co-operative model',
        bodyEn:
          'Tracing its Ballarat School of Mines origins to 1870, Federation University Australia operates across Ballarat, Gippsland (Churchill), Berwick, and the Wimmera through three institutes — Education, Arts and Community; Health and Wellbeing; and Innovation, Science and Sustainability — alongside a dedicated School of Medicine, Graduate Research School, and Federation TAFE.',
        sourceUrls: [
          'https://www.federation.edu.au/about/',
          'https://www.federation.edu.au/about/structure/institutes-and-schools/',
        ],
      },
      {
        headingEn: 'Domestic Year-12 VTAC vs single-institution Federation Direct',
        audience: 'domestic',
        bodyEn:
          'Current Year 12 students and any domestic undergraduate applicant ranking more than one Victorian institution apply through the Victorian Tertiary Admissions Centre (VTAC).\n\nNon-Year-12 domestic undergraduates applying solely to Federation University — together with domestic postgraduate coursework and Federation TAFE applicants — apply free directly via Federation’s online portal.',
        sourceUrls: [
          'https://www.federation.edu.au/apply/how-to-apply/undergraduate/',
          'https://www.federation.edu.au/apply/how-to-apply/postgraduate/',
          VTAC_URL,
        ],
      },
      {
        headingEn: 'International StudyLink portal, compulsory agent nationalities & Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants submit applications via Federation’s StudyLink international portal or through an approved education agent; note Federation’s explicit compliance rule that applicants from India, Nepal, Pakistan, Lebanon, Nigeria, Kenya, Uganda, or Ghana must apply through a registered Federation University education agent.\n\nNotice campus regional differences too: Ballarat and Gippsland sit in regional Victoria whereas Berwick sits on Greater Melbourne’s outer fringe — verify postcode status and Subclass 500 Genuine Student criteria on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.federation.edu.au/apply/how-to-apply/international/',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which international applicants are required to use a registered Federation University agent?',
        answerEn:
          'Federation University requires applicants from India, Nepal, Pakistan, Lebanon, Nigeria, Kenya, Uganda, or Ghana to lodge through a registered Federation University agent; check current nationality policies on federation.edu.au before applying.',
        sourceUrls: ['https://www.federation.edu.au/apply/how-to-apply/international/'],
      },
      {
        questionEn: 'When can domestic undergraduate students skip VTAC at Federation University?',
        answerEn:
          'Non-Year-12 domestic candidates applying exclusively to Federation University (not ranking other Victorian universities) can apply directly online without VTAC fees.',
        sourceUrls: ['https://www.federation.edu.au/apply/how-to-apply/undergraduate/'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['federation-university-australia', 'deakin-university', 'victoria-university', 'swinburne-university-of-technology'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'using-an-education-agent-for-australia-and-new-zealand',
      'writing-genuine-student-gs-responses-for-subclass-500',
    ],
    sources: [
      { label: 'Federation University Australia — About (1870 Origins)', url: 'https://www.federation.edu.au/about/' },
      { label: 'Federation University — Institutes, Schools & TAFE', url: 'https://www.federation.edu.au/about/structure/institutes-and-schools/' },
      { label: 'Federation University — Undergraduate How to Apply', url: 'https://www.federation.edu.au/apply/how-to-apply/undergraduate/' },
      { label: 'Federation University — Postgraduate How to Apply', url: 'https://www.federation.edu.au/apply/how-to-apply/postgraduate/' },
      { label: 'Federation University — International How to Apply', url: 'https://www.federation.edu.au/apply/how-to-apply/international/' },
      { label: 'VTAC — Victorian Tertiary Admissions Centre', url: VTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Federation University admission', 'Federation Ballarat Berwick VTAC', 'Federation University agent countries'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'victoria-university-melbourne-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Victoria University (VU) Melbourne Admission: VU Block Model & VTAC',
    descriptionEn:
      'Step-by-step admissions guide to Victoria University (VU) in Melbourne: single-unit four-week VU Block Model, First Year College, TAFE at VU, VTAC vs direct applications, and Subclass 500.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Signature pedagogy', value: 'VU Block Model (one unit studied at a time in 4-week workshop blocks)' },
      { label: 'Melbourne footprint', value: 'Footscray Park, City Tower, Sunshine, St Albans & Werribee + VU Sydney/Brisbane' },
      { label: 'Colleges & TAFE', value: 'Arts/Business/Law/Ed/IT; Sport/Health/Engineering; First Year College; TAFE at VU' },
      { label: 'Domestic channels', value: 'VTAC (Year 12 / multi-choice) or VU Direct (eligible undergrad, postgrad & TAFE)' },
    ],
    sections: [
      {
        headingEn: 'Melbourne’s VU Block Model, First Year College & dual-sector TAFE at VU',
        bodyEn:
          'Granted university status in 1990 in western Melbourne (with technical roots back to 1916), Victoria University (VU) teaches through a distinctive VU Block Model: instead of juggling four subjects and simultaneous end-of-semester exams, students complete one intensive subject every four weeks in small workshop classes.\n\nAcademic units span the VU First Year College, College of Arts, Business, Law, Education and IT, College of Sport, Health and Engineering, School for the Visitor Economy, and TAFE at VU.',
        sourceUrls: [
          'https://www.vu.edu.au/about-vu/leadership-governance/provider-registration',
          'https://www.vu.edu.au/about-vu/teaching-colleges-schools',
        ],
      },
      {
        headingEn: 'Domestic VTAC vs direct undergraduate, postgraduate & TAFE enrolment',
        audience: 'domestic',
        bodyEn:
          'Domestic Year 12 applicants and candidates holding an active VTAC account apply for VU bachelor’s degrees, diplomas, and undergraduate certificates via VTAC, whereas eligible non-Year-12 undergraduates, all coursework postgraduates, and TAFE at VU vocational learners apply directly online to VU.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/how-to-apply/apply-for-undergraduate-courses',
          'https://www.vu.edu.au/apply-to-study/how-to-apply/apply-for-postgraduate-courses',
          VTAC_URL,
        ],
      },
      {
        headingEn: 'International applications, compulsory-agent regions & Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants apply online directly to VU or via a VU-approved education agent (VU mandates applying through an approved agent for candidates from specified countries), submitting transcripts and IELTS/TOEFL/PTE results across Melbourne, VU Sydney, or VU Brisbane CRICOS offerings.\n\nOnce you receive your CoE and arrange OSHC, lodge a Subclass 500 Student visa addressing Genuine Student criteria; verify current rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.vu.edu.au/apply-to-study/how-to-apply/international-applicants',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the VU Block Model work for first-year students?',
        answerEn:
          'Under the VU Block Model in VU’s First Year College and upper years, students focus on one unit over a four-week block with interactive small-group workshops and receive final unit grades before moving to the next block.',
        sourceUrls: ['https://www.vu.edu.au/about-vu/teaching-colleges-schools'],
      },
      {
        questionEn: 'Do domestic Master’s coursework students at VU apply via VTAC?',
        answerEn:
          'No. Domestic graduate certificate, graduate diploma, and coursework master’s candidates apply directly through Victoria University’s online portal.',
        sourceUrls: ['https://www.vu.edu.au/apply-to-study/how-to-apply/apply-for-postgraduate-courses'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['victoria-university', 'swinburne-university-of-technology', 'rmit-university', 'melbourne-polytechnic'],
    relatedGuideSlugs: [
      'strong-non-go8-universities-in-australia-by-city',
      'diploma-to-degree-pathways-australia-new-zealand',
      'using-an-education-agent-for-australia-and-new-zealand',
    ],
    sources: [
      { label: 'Victoria University — Provider Registration & History', url: 'https://www.vu.edu.au/about-vu/leadership-governance/provider-registration' },
      { label: 'Victoria University — Teaching Colleges, Schools & TAFE', url: 'https://www.vu.edu.au/about-vu/teaching-colleges-schools' },
      { label: 'Victoria University — Apply for Undergraduate Courses', url: 'https://www.vu.edu.au/apply-to-study/how-to-apply/apply-for-undergraduate-courses' },
      { label: 'Victoria University — Apply for Postgraduate Courses', url: 'https://www.vu.edu.au/apply-to-study/how-to-apply/apply-for-postgraduate-courses' },
      { label: 'Victoria University — International Applicants', url: 'https://www.vu.edu.au/apply-to-study/how-to-apply/international-applicants' },
      { label: 'VTAC — Victorian Tertiary Admissions Centre', url: VTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Victoria University Melbourne admission', 'VU Block Model Footscray', 'VU Melbourne VTAC international'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'cquniversity-australia-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'CQUniversity Australia Admission: ApplyCQU, QTAC & National Campuses',
    descriptionEn:
      'Complete admissions guide to CQUniversity Australia (Rockhampton, Mackay, Cairns, Townsville, Brisbane, Sydney & Melbourne): six schools, ApplyCQU vs state TACs, STEPS, and Subclass 500.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Headquarters & footprint', value: 'Rockhampton (QLD) + regional QLD & metro Brisbane, Sydney, Melbourne, Adelaide, Perth' },
      { label: 'Six academic schools', value: 'Access Education; Business/Law; Education/Arts; Engineering/Tech; Health/Medical; Nursing/Midwifery' },
      { label: 'Domestic portals', value: 'ApplyCQU direct portal or relevant state TAC (QTAC / VTAC / UAC)' },
      { label: 'Enabling route', value: 'Skills for Tertiary Education Preparatory Studies (STEPS)' },
    ],
    sections: [
      {
        headingEn: 'Rockhampton headquarters, regional Queensland & multi-state metro campuses',
        bodyEn:
          'Headquartered in Rockhampton in Central Queensland, CQUniversity Australia maintains campuses across every mainland Australian state — linking regional Queensland hubs (Rockhampton, Mackay, Bundaberg, Gladstone, Emerald, Cairns, and Townsville) with metropolitan campuses in Brisbane, Sydney, Melbourne, and Adelaide across six schools: Access Education; Business and Law; Education and the Arts; Engineering and Technology; Health, Medical and Applied Sciences; and Nursing, Midwifery and Social Sciences.',
        sourceUrls: [
          'https://www.cqu.edu.au/about-us',
          'https://www.cqu.edu.au/about-us/our-schools',
          'https://www.cqu.edu.au/about-us/locations',
        ],
      },
      {
        headingEn: 'Domestic entry via ApplyCQU vs state TACs (plus Master of Teaching check)',
        audience: 'domestic',
        bodyEn:
          'Depending on course quota and school-leaver status, domestic undergraduate applicants apply either directly through ApplyCQU (including fee-free STEPS enabling courses and CQU TAFE) or via the relevant state TAC such as QTAC.\n\nMost domestic postgraduate coursework candidates apply directly from the course page via ApplyCQU, checking specific QTAC/LANTITE instructions published for the Master of Teaching.',
        sourceUrls: [
          'https://www.cqu.edu.au/apply',
          'https://www.cqu.edu.au/apply/undergraduate-degrees',
          'https://www.cqu.edu.au/apply/postgraduate-degrees',
          QTAC_URL,
        ],
      },
      {
        headingEn: 'International campus selection (regional vs metro) & Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International students apply online through CQUniversity’s iStart portal or via an approved CQU representative for undergraduate, coursework master’s, or Higher Degree by Research tracks.\n\nBecause CQUniversity runs both regional Queensland campuses (such as Rockhampton and Cairns) and major-city campuses (Sydney, Melbourne, Brisbane), verify your exact campus on your CoE before lodging a Subclass 500 Student visa; check regional migration rules on immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.cqu.edu.au/study/international',
          'https://www.cqu.edu.au/research/higher-degree',
          AU_SUBCLASS_500,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all CQUniversity campuses count as regional Australia for post-study work visas?',
        answerEn:
          'No. Regional visa eligibility depends on physical campus postcode: Rockhampton, Cairns, Mackay, Townsville, Bundaberg, and Adelaide qualify under regional categories, whereas Sydney, Melbourne, and Brisbane are major cities. Always confirm on immi.homeaffairs.gov.au.',
        sourceUrls: ['https://www.cqu.edu.au/about-us/locations', AU_SUBCLASS_500],
      },
      {
        questionEn: 'What is STEPS at CQUniversity?',
        answerEn:
          'STEPS (Skills for Tertiary Education Preparatory Studies), run by CQU’s School of Access Education, is a tuition-free enabling pathway preparing domestic adults without ATAR prerequisites for bachelor’s entry.',
        sourceUrls: ['https://www.cqu.edu.au/about-us/our-schools', 'https://www.cqu.edu.au/apply/undergraduate-degrees'],
      },
    ],
    relatedExamSlugs: ['lantite', 'stat', 'ucat-anz', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['cquniversity-australia', 'university-of-southern-queensland', 'university-of-the-sunshine-coast', 'tafe-queensland'],
    relatedGuideSlugs: [
      'regional-universities-in-australia-guide',
      'foundation-and-pathway-programs-australia-new-zealand',
      'teaching-and-education-degrees-in-australia-and-new-zealand',
    ],
    sources: [
      { label: 'CQUniversity — About Us', url: 'https://www.cqu.edu.au/about-us' },
      { label: 'CQUniversity — Six Academic Schools', url: 'https://www.cqu.edu.au/about-us/our-schools' },
      { label: 'CQUniversity — Campus Locations Across Australia', url: 'https://www.cqu.edu.au/about-us/locations' },
      { label: 'CQUniversity — How to Apply Overview', url: 'https://www.cqu.edu.au/apply' },
      { label: 'CQUniversity — Apply for Undergraduate Degrees', url: 'https://www.cqu.edu.au/apply/undergraduate-degrees' },
      { label: 'CQUniversity — Apply for Postgraduate Degrees', url: 'https://www.cqu.edu.au/apply/postgraduate-degrees' },
      { label: 'CQUniversity — International Students', url: 'https://www.cqu.edu.au/study/international' },
      { label: 'CQUniversity — Higher Degrees by Research', url: 'https://www.cqu.edu.au/research/higher-degree' },
      { label: 'QTAC — Queensland Tertiary Admissions Centre', url: QTAC_URL },
      { label: 'Department of Home Affairs — Student Visa (Subclass 500)', url: AU_SUBCLASS_500 },
    ],
    lastVerified: '2026-12-01',
    keywords: ['CQUniversity admission guide', 'ApplyCQU Rockhampton Sydney Melbourne', 'CQU international admission'],
    tags: ['anz-admissions', 'anz-universities', 'australian-universities-beyond-the-go8'],
  },
  {
    slug: 'ara-institute-of-canterbury-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Ara Institute of Canterbury Admission: Christchurch, NZBS & Visas',
    descriptionEn:
      'Step-by-step admissions guide to Ara Institute of Canterbury in Christchurch & Timaru, New Zealand: applied degrees, New Zealand Broadcasting School (NZBS), StudyLink, and NZ student visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'South Island campuses', value: 'Christchurch (Madras St, Manawa health & Woolston) + Timaru (formed 2016; 1906 roots)' },
      { label: 'Applied degree fields', value: 'Architecture/Construction, Art/Design, Business, NZ Broadcasting School, ICT, Engineering, Health' },
      { label: 'Domestic funding', value: 'StudyLink Student Allowance & Student Loan + final-year Fees Free' },
      { label: 'International visa', value: 'Immigration New Zealand Fee-Paying Student Visa' },
    ],
    sections: [
      {
        headingEn: 'Christchurch & Timaru campuses and New Zealand Broadcasting School',
        bodyEn:
          'Formed in 2016 from the merger of Christchurch Polytechnic Institute of Technology (CPIT) and Aoraki Polytechnic, Ara Institute of Canterbury teaches certificates, diplomas, applied bachelor’s degrees, graduate diplomas, and master’s programmes across Christchurch (including the Manawa health precinct beside Christchurch Hospital) and Timaru.\n\nSignature divisions span Architectural Studies and Construction Management, Art and Design, Business, Computing and ICT, Engineering, Nursing/Midwifery/Medical Imaging, Science, and the nationally recognised New Zealand Broadcasting School (NZBS).',
        sourceUrls: [
          'https://www.ara.ac.nz/about-us/our-story/',
          'https://www.ara.ac.nz/study/priority-learner-groups/international/mainstream-programmes/',
        ],
      },
      {
        headingEn: 'New Zealand domestic enrolment, portfolios/clinical checks & StudyLink',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and qualifying resident-visa holders select an intake using View Dates & Apply on their chosen Ara programme page (or lodge the Domestic Application Form), preparing NCEA Level 3 University Entrance (for Level 7 degrees), creative portfolios/auditions (for NZBS and Art/Design), or health/safety vetting (for nursing and medical imaging).\n\nEligible local learners arrange weekly Student Allowances or Student Loans via StudyLink.',
        sourceUrls: [
          'https://www.ara.ac.nz/student-services/how-to-apply/',
          NZ_STUDYLINK,
        ],
      },
      {
        headingEn: 'International applications, NZQA Level 7–9 pathways & NZ student visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online from the Ara programme page or through a registered Ara agent, uploading certified secondary/tertiary transcripts and NZQA-aligned IELTS Academic, TOEFL iBT, or PTE Academic scores.\n\nAfter paying tuition noted on your Offer of Place, apply to Immigration New Zealand for a Fee-Paying Student Visa and review NZQF Level 7 bachelor’s vs Graduate Diploma post-study work settings; always confirm current visa rules on immigration.govt.nz.',
        sourceUrls: [
          'https://www.ara.ac.nz/study/priority-learner-groups/international/international-how-to-apply/',
          NZ_STUDY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Ara Institute of Canterbury differ from the University of Canterbury in Christchurch?',
        answerEn:
          'Ara is Canterbury’s applied institute of technology focused on studio, clinical, trades, ICT, construction, and New Zealand Broadcasting School qualifications, whereas the University of Canterbury in Ilam is a traditional research-intensive university.',
        sourceUrls: ['https://www.ara.ac.nz/about-us/our-story/'],
      },
      {
        questionEn: 'Do domestic Ara students apply through a central admissions centre?',
        answerEn:
          'No. Like all New Zealand tertiary institutions, Ara accepts applications directly online through its programme pages rather than a state TAC.',
        sourceUrls: ['https://www.ara.ac.nz/student-services/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['ara-institute-of-canterbury', 'university-of-canterbury', 'southern-institute-of-technology', 'manukau-institute-of-technology-and-unitec'],
    relatedGuideSlugs: [
      'studying-in-christchurch-student-guide',
      'nzqf-new-zealand-qualifications-framework-explained',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'Ara Institute of Canterbury — Our Story', url: 'https://www.ara.ac.nz/about-us/our-story/' },
      { label: 'Ara — International Mainstream Programmes', url: 'https://www.ara.ac.nz/study/priority-learner-groups/international/mainstream-programmes/' },
      { label: 'Ara — Domestic How to Apply', url: 'https://www.ara.ac.nz/student-services/how-to-apply/' },
      { label: 'Ara — International How to Apply', url: 'https://www.ara.ac.nz/study/priority-learner-groups/international/international-how-to-apply/' },
      { label: 'StudyLink NZ — Student Financial Support', url: NZ_STUDYLINK },
      { label: 'Immigration New Zealand — Study Visas', url: NZ_STUDY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Ara Institute of Canterbury admission', 'Christchurch Polytechnic Ara NZBS', 'study in Christchurch Ara'],
    tags: ['anz-admissions', 'new-zealand-universities-in-depth', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'mit-and-unitec-auckland-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'MIT & Unitec Auckland Admission: Applied Degrees, Campuses & Visas',
    descriptionEn:
      'Complete admissions guide to Manukau Institute of Technology (MIT) and Unitec in Auckland: Mt Albert, Waitākere & Manukau campuses, certificates to Doctor of Computing, StudyLink, and NZ visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Auckland campuses', value: 'Unitec (Mt Albert & Waitākere) + MIT (Manukau, Ōtara, TechPark & NZ Maritime School)' },
      { label: 'NZQF range', value: 'Certificates & Diplomas (Levels 1–6) to Bachelor’s, Master’s & Doctor of Computing (Level 10)' },
      { label: 'Domestic portals', value: 'Direct online via unitec.ac.nz or manukau.ac.nz + RealMe / StudyLink' },
      { label: 'International portals', value: 'Dedicated Unitec & MIT international offices + Immigration NZ Student Visa' },
    ],
    sections: [
      {
        headingEn: 'Auckland’s combined public institute of technology across West & South Auckland',
        bodyEn:
          'Operating together as Auckland’s combined public institute of technology, Unitec (anchored in Mt Albert and Waitākere) and Manukau Institute of Technology — MIT (anchored in Manukau, Ōtara, TechPark, and the New Zealand Maritime School in central Auckland) deliver industry-embedded NZQF qualifications from foundation trades to Bachelor’s degrees, Master’s degrees, and Unitec’s professional Doctor of Computing.\n\nProspective students choose the specific campus brand (Unitec vs MIT) hosting their target discipline — such as architecture, construction management, cybersecurity, osteopathy, nursing, engineering, or maritime studies.',
        sourceUrls: [
          'https://www.unitec.ac.nz/about-us/manukau-institute-of-technology-and-unitec/',
          'https://www.unitec.ac.nz/career-and-study-options/',
          'https://www.unitec.ac.nz/career-and-study-options/computing-and-information-technology/doctor-of-computing/',
          'https://www.manukau.ac.nz/study/areas-of-study/',
        ],
      },
      {
        headingEn: 'New Zealand domestic applications, NCEA UE / mature entry & StudyLink',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and resident-visa holders apply directly online on unitec.ac.nz or manukau.ac.nz depending on campus, presenting NCEA University Entrance (for under-20 degree applicants), trade/diploma articulation, or mature-applicant work experience.\n\nDomestic learners connect their RealMe account with StudyLink early for Student Allowance, Student Loan, or Targeted Training and Apprenticeship funding.',
        sourceUrls: [
          'https://www.unitec.ac.nz/application-and-funding/',
          'https://www.manukau.ac.nz/study/apply-and-enrol/',
          NZ_STUDYLINK,
        ],
      },
      {
        headingEn: 'International Offer of Place workflow & Immigration New Zealand visas',
        audience: 'international',
        bodyEn:
          'International candidates apply online through Unitec International or MIT International (or via authorised education agents), submitting certified academic records and NZQA-approved IELTS Academic, TOEFL iBT, or PTE Academic scores.\n\nUpon accepting your Offer of Place, paying tuition, and arranging approved medical and travel insurance, apply to Immigration New Zealand for a Fee-Paying Student Visa; verify current work-rights and Green List / post-study work rules on immigration.govt.nz.',
        sourceUrls: [
          'https://www.unitec.ac.nz/international/application-process-for-international-students/',
          'https://www.manukau.ac.nz/study/international-students/',
          NZ_STUDY_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do applicants submit one form for both MIT and Unitec, or apply on the campus website?',
        answerEn:
          'While MIT and Unitec operate as one combined Auckland public institution, programmes remain listed and applied for on their respective campus portals (unitec.ac.nz for Mt Albert/Waitākere courses and manukau.ac.nz for South Auckland/Maritime courses).',
        sourceUrls: [
          'https://www.unitec.ac.nz/about-us/manukau-institute-of-technology-and-unitec/',
          'https://www.unitec.ac.nz/application-and-funding/',
          'https://www.manukau.ac.nz/study/apply-and-enrol/',
        ],
      },
      {
        questionEn: 'Does Unitec offer doctoral-level study?',
        answerEn:
          'Yes. Alongside certificates, diplomas, bachelor’s, and master’s programmes, Unitec offers a professional NZQF Level 10 Doctor of Computing.',
        sourceUrls: ['https://www.unitec.ac.nz/career-and-study-options/computing-and-information-technology/doctor-of-computing/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['manukau-institute-of-technology-and-unitec', 'university-of-auckland', 'ara-institute-of-canterbury', 'yoobee-colleges'],
    relatedGuideSlugs: [
      'studying-in-auckland-student-guide',
      'nzqf-new-zealand-qualifications-framework-explained',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'MIT and Unitec — Combined Institution & Campuses', url: 'https://www.unitec.ac.nz/about-us/manukau-institute-of-technology-and-unitec/' },
      { label: 'Unitec — Career and Study Options', url: 'https://www.unitec.ac.nz/career-and-study-options/' },
      { label: 'Unitec — Doctor of Computing (NZQF Level 10)', url: 'https://www.unitec.ac.nz/career-and-study-options/computing-and-information-technology/doctor-of-computing/' },
      { label: 'MIT — Study Areas', url: 'https://www.manukau.ac.nz/study/areas-of-study/' },
      { label: 'Unitec — Application and Funding', url: 'https://www.unitec.ac.nz/application-and-funding/' },
      { label: 'MIT — Apply and Enrol', url: 'https://www.manukau.ac.nz/study/apply-and-enrol/' },
      { label: 'Unitec — Application Process for International Students', url: 'https://www.unitec.ac.nz/international/application-process-for-international-students/' },
      { label: 'MIT — International Students', url: 'https://www.manukau.ac.nz/study/international-students/' },
      { label: 'StudyLink NZ — Student Financial Support', url: NZ_STUDYLINK },
      { label: 'Immigration New Zealand — Study Visas', url: NZ_STUDY_VISA },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Unitec Auckland admission', 'Manukau Institute of Technology MIT admission', 'Doctor of Computing Unitec'],
    tags: ['anz-admissions', 'new-zealand-universities-in-depth', 'new-zealand-admissions-in-depth'],
  },
];
