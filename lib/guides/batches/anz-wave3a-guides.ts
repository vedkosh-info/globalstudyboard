import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3A — Close-Out Dedicated Admission Guides for Australia & New Zealand (18 guides)
// (Completes 54/56 = 96.4% guided in australia-nz; Torrens & Le Cordon Bleu NZ 403 withheld)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const ANZ_WAVE3A_GUIDES: Guide[] = [
  // ─────────────────────────── New Zealand (10) ───────────────────────────
  {
    slug: 'eastern-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Eastern Institute of Technology (EIT) Admission Guide',
    descriptionEn:
      'Applying to Eastern Institute of Technology across Hawke’s Bay (Napier), Tairāwhiti (Gisborne) & Auckland: Viticulture, Nursing, RealMe & NZ visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Hawke’s Bay (Ōtatara), Tairāwhiti & Auckland campuses (opened 1975)',
        bodyEn:
          'Opened in 1975 at Ōtatara in Taradale, Napier and extending to Tairāwhiti (Gisborne) plus an international graduate campus on Queen Street in Auckland, Eastern Institute of Technology (EIT) groups teaching across Commerce & Technology and Education/Humanities & Health Science — featuring its School of Viticulture & Wine Science, IDEAschool (art & design), Nursing, Health & Sport Science, Computing, Business, Primary Industries, and Te Ūranga Waka.',
        sourceUrls: [
          'https://www.eit.ac.nz/news/otatara-chronology/',
          'https://www.eit.ac.nz/about/history/',
          'https://www.eit.ac.nz/about/ourpeople/',
        ],
      },
      {
        headingEn: 'NZ domestic enrolment with RealMe identity & University Entrance',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and permanent residents apply directly through EIT’s online domestic enrolment portal (`eit.ac.nz/students/futurestudents/enrolment-information/`), optionally verifying identity digitally via **RealMe** alongside NCEA Level 3 University Entrance (for bachelor’s degrees), discretionary adult entry, or clinical safety checks for Nursing.',
        sourceUrls: ['https://www.eit.ac.nz/students/futurestudents/enrolment-information/'],
      },
      {
        headingEn: 'International Application Form, Offer of Place & fee receipt',
        audience: 'international',
        bodyEn:
          'Overseas candidates complete EIT’s online International Application Form with academic transcripts and NZQA-aligned IELTS / TOEFL / PTE scores to obtain an **Offer of Place** and tuition invoice, transfer fees to receive an official EIT receipt, and submit that receipt to Immigration New Zealand for a Fee Paying Student Visa. Confirm Hawke’s Bay vs Auckland campus availability and current INZ visa rules before acting.',
        sourceUrls: ['https://www.eit.ac.nz/campus/international-students/application-guide/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which wine and primary-industry specialty is EIT Hawke’s Bay known for?',
        answerEn:
          'Situated in the Hawke’s Bay wine region, EIT runs a dedicated School of Viticulture and Wine Science alongside Primary Industries, Computing, Business, Nursing, and IDEAschool.',
        sourceUrls: ['https://www.eit.ac.nz/about/ourpeople/'],
      },
      {
        questionEn: 'Can domestic applicants use RealMe when enrolling at EIT?',
        answerEn:
          'Yes. EIT’s domestic online enrolment portal supports verified RealMe login to streamline citizenship and identity confirmation.',
        sourceUrls: ['https://www.eit.ac.nz/students/futurestudents/enrolment-information/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['eastern-institute-of-technology', 'nelson-marlborough-institute-of-technology', 'wintec-waikato-institute-of-technology'],
    relatedGuideSlugs: [
      'wintec-waikato-institute-of-technology-admission-guide',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'Ōtatara Chronology (1975) — Eastern Institute of Technology', url: 'https://www.eit.ac.nz/news/otatara-chronology/' },
      { label: 'History — Eastern Institute of Technology', url: 'https://www.eit.ac.nz/about/history/' },
      { label: 'Faculties & Schools — Eastern Institute of Technology', url: 'https://www.eit.ac.nz/about/ourpeople/' },
      { label: 'Domestic & International Enrolment — EIT', url: 'https://www.eit.ac.nz/students/futurestudents/enrolment-information/' },
      { label: 'International Application Guide — EIT', url: 'https://www.eit.ac.nz/campus/international-students/application-guide/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['EIT Hawke’s Bay admission', 'Eastern Institute of Technology Napier Auckland', 'EIT Viticulture Wine Science', 'EIT NZ international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'nelson-marlborough-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Nelson Marlborough Institute of Technology (NMIT) Guide',
    descriptionEn:
      'Step-by-step guide to NMIT across Nelson, Blenheim & Woodbourne (since 1905): Aquaculture, Viticulture, Aviation Engineering, CGI & NZ student visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Top-of-the-South campuses in Nelson, Blenheim & Woodbourne (1905)',
        bodyEn:
          'Operating at the top of New Zealand’s South Island since 1905 across its Nelson campus, Marlborough campus in Blenheim, and RNZAF Base Woodbourne aviation training hangar, Nelson Marlborough Institute of Technology (NMIT) specialises in Aquaculture & Marine Conservation, Viticulture & Winemaking, Aviation Engineering, Civil Engineering, Maritime, Computer Generated Imagery (CGI), IT, Nursing, and Applied Business.',
        sourceUrls: [
          'https://www.nmit.ac.nz/about/our-history',
          'https://www.nmit.ac.nz/study/our-study-areas',
        ],
      },
      {
        headingEn: 'Year-round domestic portal applications & StudyLink support',
        audience: 'domestic',
        bodyEn:
          'Domestic learners apply online at any point in the year via `nmit.ac.nz/study/apply`, uploading certified citizenship/residency ID and NCEA Level 3 University Entrance (or trade/portfolio prerequisites for Aviation, Maritime, Nursing, and CGI) before finalising StudyLink funding.',
        sourceUrls: ['https://www.nmit.ac.nz/study/apply'],
      },
      {
        headingEn: 'International academic & NZQA English entry across Levels 5–9',
        audience: 'international',
        bodyEn:
          'International students apply directly online or via an NMIT-approved representative for English-language, diploma, bachelor’s, postgraduate diploma, and master’s programmes in Nelson or Blenheim, meeting country-specific academic and IELTS / TOEFL / PTE bands published on `nmit.ac.nz/international/entry-requirements` before lodging a Fee Paying Student Visa with Immigration New Zealand. Rules change frequently — verify current entry, fee, and visa requirements on `nmit.ac.nz` and Immigration New Zealand before acting.',
        sourceUrls: ['https://www.nmit.ac.nz/international/entry-requirements'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which coastal and aviation fields are distinctive to NMIT?',
        answerEn:
          'NMIT teaches Aquaculture and Marine Conservation in Nelson alongside Marlborough Viticulture in Blenheim and Aviation Engineering near Woodbourne.',
        sourceUrls: ['https://www.nmit.ac.nz/study/our-study-areas'],
      },
      {
        questionEn: 'Where does NMIT list academic and English entry thresholds by qualification level?',
        answerEn:
          'Level-by-level international academic and NZQA English proficiency tables are published on `nmit.ac.nz/international/entry-requirements`.',
        sourceUrls: ['https://www.nmit.ac.nz/international/entry-requirements'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['nelson-marlborough-institute-of-technology', 'ara-institute-of-canterbury', 'eastern-institute-of-technology'],
    relatedGuideSlugs: [
      'ara-institute-of-canterbury-admission-guide',
      'marine-science-and-oceanography-degrees-australia-new-zealand',
    ],
    sources: [
      { label: 'Our History (since 1905) — NMIT', url: 'https://www.nmit.ac.nz/about/our-history' },
      { label: 'Study Areas — Nelson Marlborough Institute of Technology', url: 'https://www.nmit.ac.nz/study/our-study-areas' },
      { label: 'Apply Online — NMIT', url: 'https://www.nmit.ac.nz/study/apply' },
      { label: 'International Entry Requirements — NMIT', url: 'https://www.nmit.ac.nz/international/entry-requirements' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NMIT Nelson admission', 'Nelson Marlborough Institute of Technology Aquaculture Aviation', 'NMIT Blenheim Viticulture', 'NMIT international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'whitireia-and-weltec-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Whitireia and WelTec Wellington Region Admission Guide',
    descriptionEn:
      'Applying to Whitireia and WelTec across Porirua, Petone & Te Auaha (Wellington CBD): Paramedicine, Nursing, Engineering, Creative Arts & NZ visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Porirua, Petone & Te Auaha creative campus across Greater Wellington',
        bodyEn:
          'Combining Wellington Institute of Technology (WelTec, founded 1904 in Petone) and Whitireia Community Polytechnic (founded 1985 in Porirua, partnered since 2012) plus **Te Auaha** (New Zealand Institute of Creativity on Cuba/Dixon Street in central Wellington), Whitireia and WelTec teach Paramedicine, Nursing, Social & Community Work, Engineering, Built Environment, IT, Business, Creative & Film, and Performing Arts.',
        sourceUrls: [
          'https://www.whitireiaweltec.ac.nz/about-us/who-we-are/our-history',
          'https://www.whitireiaweltec.ac.nz/programme-search',
        ],
      },
      {
        headingEn: 'Domestic online application, verified ID & clinical/audition steps',
        audience: 'domestic',
        bodyEn:
          'Domestic learners choose their programme via `whitireiaweltec.ac.nz/enrolment-information/enrolment-process/how-to-apply` and submit a verified copy of their NZ passport or birth certificate plus NCEA transcripts — completing safety checks/interviews for Paramedicine and Nursing or portfolios/auditions at Te Auaha.',
        sourceUrls: ['https://www.whitireiaweltec.ac.nz/enrolment-information/enrolment-process/how-to-apply'],
      },
      {
        headingEn: 'International Enrolments portal & Wellington Student Visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online via `whitireiaweltec.ac.nz/enrolment-information/international-enrolments` (or through an authorised agent) for Porirua, Petone, or Wellington City qualifications, meeting academic and IELTS / TOEFL / PTE English thresholds before applying to Immigration New Zealand for a Fee Paying Student Visa. Confirm current visa and clinical-placement rules before acting.',
        sourceUrls: ['https://www.whitireiaweltec.ac.nz/enrolment-information/international-enrolments'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Whitireia and WelTec’s main campuses in the Wellington region?',
        answerEn:
          'Teaching spans Porirua (harbourside health and community hub), Petone in Lower Hutt (engineering, trades, IT, hospitality), and Te Auaha in central Wellington (creative, film, and performing arts).',
        sourceUrls: [
          'https://www.whitireiaweltec.ac.nz/about-us/who-we-are/our-history',
          'https://www.whitireiaweltec.ac.nz/programme-search',
        ],
      },
      {
        questionEn: 'Does Whitireia offer a Bachelor of Health Science in Paramedicine?',
        answerEn:
          'Yes. Paramedicine and Nursing are established undergraduate health-degree streams delivered at Whitireia’s Porirua campus.',
        sourceUrls: ['https://www.whitireiaweltec.ac.nz/programme-search'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['whitireia-and-weltec', 'open-polytechnic-of-new-zealand', 'ucol-universal-college-of-learning'],
    relatedGuideSlugs: [
      'paramedicine-degrees-in-australia-and-new-zealand',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'Our History (1904 & 1985) — Whitireia and WelTec', url: 'https://www.whitireiaweltec.ac.nz/about-us/who-we-are/our-history' },
      { label: 'Programme Search & Subject Areas — Whitireia and WelTec', url: 'https://www.whitireiaweltec.ac.nz/programme-search' },
      { label: 'How to Apply (Domestic) — Whitireia and WelTec', url: 'https://www.whitireiaweltec.ac.nz/enrolment-information/enrolment-process/how-to-apply' },
      { label: 'International Enrolments — Whitireia and WelTec', url: 'https://www.whitireiaweltec.ac.nz/enrolment-information/international-enrolments' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Whitireia and WelTec admission', 'Te Auaha Wellington creative', 'Whitireia Paramedicine Nursing Porirua', 'WelTec Petone Engineering'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'media-design-school-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Media Design School Auckland Admission Guide: VFX & Games',
    descriptionEn:
      'Joining Media Design School in Auckland’s Wynyard Quarter (est. 1998): 3D Animation & VFX, Game Art/Programming, AI/Software, portfolios & NZ visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Wynyard Quarter digital-technology & studio campus in Auckland (1998)',
        bodyEn:
          'Founded in 1998 and housed in Auckland’s Wynyard Quarter innovation precinct, Media Design School (MDS) is an NZQA Category 1 private tertiary studio specialising in three-year Bachelor’s degrees (3D Animation & VFX, Game Art, Game Programming, Media Design, Software Engineering / AI), foundation certificates, graduate diplomas, and the Master of Design.',
        sourceUrls: [
          'https://www.mediadesignschool.com/about/our-story',
          'https://www.mediadesignschool.com/about/our-campus',
          'https://www.mediadesignschool.com/courses',
        ],
      },
      {
        headingEn: 'Creative portfolio vs technical programming screening for NZ students',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply directly to Media Design School (`mediadesignschool.com/courses`): visual degrees (3D Animation & VFX, Game Art, Media Design, Master of Design) evaluate a creative **portfolio** alongside NCEA University Entrance, whereas Bachelor of Software Engineering (Game Programming / AI) evaluates mathematics/coding readiness.',
        sourceUrls: ['https://www.mediadesignschool.com/courses'],
      },
      {
        headingEn: 'International students: portfolios, IELTS/Cambridge & Auckland visas',
        audience: 'international',
        bodyEn:
          'International applicants apply via `mediadesignschool.com/international-students` with certified transcripts, creative portfolios (where required), and NZQA-approved English proficiency (such as IELTS Academic or Cambridge English) before applying to Immigration New Zealand for a Fee Paying Student Visa. Confirm current portfolio guidelines and INZ rules before acting.',
        sourceUrls: ['https://www.mediadesignschool.com/international-students'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all Media Design School bachelor’s degrees require an art portfolio?',
        answerEn:
          'Visual studio degrees (3D Animation & VFX, Game Art, Media Design) require a creative portfolio, whereas technical Software Engineering / Game Programming tracks assess academic/mathematics criteria instead.',
        sourceUrls: ['https://www.mediadesignschool.com/courses'],
      },
      {
        questionEn: 'Where in Auckland is Media Design School situated?',
        answerEn:
          'Media Design School operates in Wynyard Quarter near Auckland’s waterfront technology hub.',
        sourceUrls: ['https://www.mediadesignschool.com/about/our-campus'],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['media-design-school', 'yoobee-colleges', 'university-of-auckland'],
    relatedGuideSlugs: [
      'new-zealand-studylink-student-allowance-and-loan-explained',
      'new-zealand-student-visa-online-application-immionline-walkthrough',
    ],
    sources: [
      { label: 'Our Story (since 1998) — Media Design School', url: 'https://www.mediadesignschool.com/about/our-story' },
      { label: 'Wynyard Quarter Campus — Media Design School', url: 'https://www.mediadesignschool.com/about/our-campus' },
      { label: 'Courses & Degrees — Media Design School', url: 'https://www.mediadesignschool.com/courses' },
      { label: 'International Students — Media Design School', url: 'https://www.mediadesignschool.com/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Media Design School Auckland admission', 'MDS Wynyard Quarter 3D Animation VFX', 'Media Design School Game Programming', 'MDS NZ international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'toi-ohomai-institute-of-technology-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Toi Ohomai Institute of Technology (Rotorua & Tauranga)',
    descriptionEn:
      'Step-by-step guide to Toi Ohomai across Rotorua (Mokoia) & Tauranga (Windermere): Forestry, Marine, Nursing, Hospitality, Business & NZ student visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Bay of Plenty & South Waikato network (Mokoia & Windermere)',
        bodyEn:
          'Serving the Bay of Plenty and South Waikato across main campuses at **Mokoia in Rotorua** and **Windermere in Tauranga** (plus regional sites in Taupō, Tokoroa, and Whakatāne), Toi Ohomai Institute of Technology teaches Forestry & Timber, Marine & Environmental Science, Nursing, Hospitality & Tourism, Applied Management, Computing, Creative Arts, and Trades from foundation certificates through bachelor’s and master’s degrees.',
        sourceUrls: [
          'https://www.toiohomai.ac.nz/about',
          'https://www.toiohomai.ac.nz/locations/our-campuses',
          'https://www.toiohomai.ac.nz/study',
        ],
      },
      {
        headingEn: 'Domestic online applications across Bay of Plenty campuses',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and residents select their qualification and campus on `toiohomai.ac.nz/how-apply-toi-ohomai` and upload verified birth/passport documentation plus NCEA transcripts (and clinical referee/safety disclosures for Nursing and Teaching).',
        sourceUrls: ['https://www.toiohomai.ac.nz/how-apply-toi-ohomai'],
      },
      {
        headingEn: 'International Centres at Rotorua & Tauranga and NZ visas',
        audience: 'international',
        bodyEn:
          'International students study at the **Rotorua (Mokoia)** or **Tauranga (Windermere)** campuses, applying directly online or via an authorised agent (`toiohomai.ac.nz/study/studying-new-zealand`) with verified transcripts and NZQA-accepted English proficiency to obtain an Offer of Place for their Immigration New Zealand Fee Paying Student Visa. Confirm current intake dates and INZ rules before acting.',
        sourceUrls: ['https://www.toiohomai.ac.nz/study/studying-new-zealand'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two Toi Ohomai campuses host international degree and diploma students?',
        answerEn:
          'International students enrol primarily at the Mokoia campus in Rotorua and the Windermere campus in Tauranga.',
        sourceUrls: ['https://www.toiohomai.ac.nz/study/studying-new-zealand'],
      },
      {
        questionEn: 'What regional industries shape Toi Ohomai’s programmes?',
        answerEn:
          'Alongside Nursing, IT, and Management, Toi Ohomai reflects the Bay of Plenty economy across Forestry (Rotorua), Marine/Logistics & Horticulture (Tauranga), and Geothermal/Tourism.',
        sourceUrls: ['https://www.toiohomai.ac.nz/study'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['toi-ohomai-institute-of-technology', 'university-of-waikato', 'wintec-waikato-institute-of-technology'],
    relatedGuideSlugs: [
      'wintec-waikato-institute-of-technology-admission-guide',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'About Toi Ohomai — Toi Ohomai Institute of Technology', url: 'https://www.toiohomai.ac.nz/about' },
      { label: 'Our Campuses (Rotorua, Tauranga, Taupō, Tokoroa, Whakatāne) — Toi Ohomai', url: 'https://www.toiohomai.ac.nz/locations/our-campuses' },
      { label: 'Study Subjects & Programmes — Toi Ohomai', url: 'https://www.toiohomai.ac.nz/study' },
      { label: 'How to Apply — Toi Ohomai Institute of Technology', url: 'https://www.toiohomai.ac.nz/how-apply-toi-ohomai' },
      { label: 'Studying in New Zealand (International) — Toi Ohomai', url: 'https://www.toiohomai.ac.nz/study/studying-new-zealand' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Toi Ohomai admission', 'Toi Ohomai Rotorua Tauranga', 'Toi Ohomai Nursing Forestry Marine', 'Toi Ohomai international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'open-polytechnic-of-new-zealand-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Open Polytechnic of New Zealand Online Enrolment Guide',
    descriptionEn:
      'Applying to Open Polytechnic of New Zealand (Lower Hutt HQ): specialist online distance Level 7 Bachelor’s & diplomas, NZ domestic vs studying from overseas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'New Zealand’s specialist online & distance tertiary provider',
        bodyEn:
          'Headquartered in Waterloo, Lower Hutt and delivering courses online through its iQualify digital learning platform rather than traditional classroom lectures, Open Polytechnic of New Zealand awards NZQA certificates, diplomas, **Level 7 Bachelor’s degrees** (Business, Accounting, Applied Science, Information Technology, Library & Information Studies, Early Childhood Education, Social Health & Wellbeing), and graduate diplomas.',
        sourceUrls: [
          'https://www.openpolytechnic.ac.nz/about-us/',
          'https://www.openpolytechnic.ac.nz/qualifications-and-courses/',
          'https://www.openpolytechnic.ac.nz/study-with-us/distance-learning-with-us/about-our-qualifications/',
        ],
      },
      {
        headingEn: 'Domestic online enrolment by trimester or monthly roll-on',
        audience: 'domestic',
        bodyEn:
          'Domestic learners in New Zealand check course prerequisites (including NCEA University Entrance or adult 20+ entry for Level 7 degrees and practicum checks for Teaching/Social Work) and enrol online via `openpolytechnic.ac.nz/study-with-us/how-to-apply/how-to-apply/`.',
        sourceUrls: ['https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/how-to-apply/'],
      },
      {
        headingEn: 'International learners & studying online from overseas (no NZ visa)',
        audience: 'international',
        bodyEn:
          'Because Open Polytechnic is a distance-learning provider (not an on-campus classroom sponsor for full-time onshore Student Visas), it publishes specific rules on `international-and-studying-from-overseas` distinguishing international visa holders already lawfully in New Zealand from offshore learners studying eligible online qualifications **from overseas**.\n\nNon-native English speakers provide accepted IELTS, TOEFL, PTE Academic, Cambridge English, or OET scores (`english-language-requirements`). Check course availability for offshore vs onshore residents before applying.',
        sourceUrls: [
          'https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/international-and-studying-from-overseas/',
          'https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/english-language-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Open Polytechnic sponsor onshore New Zealand Student Visas?',
        answerEn:
          'Because Open Polytechnic delivers online distance learning rather than full-time on-campus attendance, overseas learners must review the specific onshore-visa vs studying-from-overseas eligibility rules on `openpolytechnic.ac.nz` before applying.',
        sourceUrls: ['https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/international-and-studying-from-overseas/'],
      },
      {
        questionEn: 'Which English language tests are accepted by Open Polytechnic NZ?',
        answerEn:
          'Published options include IELTS Academic, TOEFL iBT, PTE Academic, Cambridge English, and OET (where applicable) at the NZQA band for the qualification level.',
        sourceUrls: ['https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/english-language-requirements/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['open-polytechnic-of-new-zealand', 'whitireia-and-weltec', 'southern-institute-of-technology'],
    relatedGuideSlugs: [
      'southern-institute-of-technology-admission-guide',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'About Us — Open Polytechnic of New Zealand', url: 'https://www.openpolytechnic.ac.nz/about-us/' },
      { label: 'Qualifications & Courses — Open Polytechnic NZ', url: 'https://www.openpolytechnic.ac.nz/qualifications-and-courses/' },
      { label: 'About Our Qualifications — Open Polytechnic NZ', url: 'https://www.openpolytechnic.ac.nz/study-with-us/distance-learning-with-us/about-our-qualifications/' },
      { label: 'How to Apply to Enrol — Open Polytechnic NZ', url: 'https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/how-to-apply/' },
      { label: 'International & Studying from Overseas — Open Polytechnic', url: 'https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/international-and-studying-from-overseas/' },
      { label: 'English Language Requirements — Open Polytechnic NZ', url: 'https://www.openpolytechnic.ac.nz/study-with-us/how-to-apply/english-language-requirements/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Open Polytechnic NZ admission', 'Open Polytechnic online degrees NZ', 'Open Polytechnic studying from overseas', 'iQualify Lower Hutt'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'ucol-universal-college-of-learning-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'UCOL (Universal College of Learning) Admission Guide',
    descriptionEn:
      'Step-by-step guide to UCOL across Palmerston North, Whanganui, Masterton & Levin (since 1892): Medical Imaging, Nursing, ICT, Creative & NZ student visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four lower-North-Island campuses centred on Palmerston North (1892)',
        bodyEn:
          'Tracing its technical-school origins to 1892, UCOL (Universal College of Learning) serves the Manawatū, Whanganui, Wairarapa, and Horowhenua regions across campuses in **Palmerston North**, **Whanganui**, **Masterton** (Wairarapa), and **Levin** — delivering certificates, diplomas, bachelor’s degrees (including Medical Imaging, Nursing, Exercise & Sport Science, Information & Communications Technology, Applied Business, Design & Arts), and master’s programmes.',
        sourceUrls: [
          'https://www.ucol.ac.nz/about-ucol',
          'https://www.ucol.ac.nz/study-at-ucol/ucol-campuses',
          'https://www.ucol.ac.nz/programmes',
        ],
      },
      {
        headingEn: 'Domestic online enrolment & clinical selection for Medical Imaging/Nursing',
        audience: 'domestic',
        bodyEn:
          'Domestic learners submit applications via `ucol.ac.nz/study-at-ucol/apply-now` with certified NZ citizenship/residency ID and NCEA Level 3 University Entrance — noting competitive earlier cut-offs, science prerequisites, interviews, and Children’s Act vetting for UCOL’s Bachelor of Applied Science (Medical Imaging Technology) and Bachelor of Nursing.',
        sourceUrls: ['https://www.ucol.ac.nz/study-at-ucol/apply-now'],
      },
      {
        headingEn: 'International admissions in Palmerston North / Whanganui & visas',
        audience: 'international',
        bodyEn:
          'International applicants apply via `ucol.ac.nz/study-at-ucol/international-students` with verified academic transcripts and NZQA-aligned IELTS or TOEFL scores to obtain an Offer of Place before applying to Immigration New Zealand for a Fee Paying Student Visa. Confirm international seat availability (especially on capped health courses) before applying.',
        sourceUrls: ['https://www.ucol.ac.nz/study-at-ucol/international-students'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four New Zealand towns host UCOL campuses?',
        answerEn:
          'UCOL operates campuses in Palmerston North (Manawatū), Whanganui, Masterton (Wairarapa), and Levin (Horowhenua).',
        sourceUrls: ['https://www.ucol.ac.nz/study-at-ucol/ucol-campuses'],
      },
      {
        questionEn: 'Does UCOL offer a clinical radiography / Medical Imaging bachelor’s degree?',
        answerEn:
          'Yes. UCOL delivers the three-year Bachelor of Applied Science (Medical Imaging Technology) in Palmerston North alongside Bachelor of Nursing and ICT degrees.',
        sourceUrls: ['https://www.ucol.ac.nz/programmes'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ucol-universal-college-of-learning', 'massey-university', 'whitireia-and-weltec'],
    relatedGuideSlugs: [
      'medical-imaging-and-radiography-degrees-in-australia-and-new-zealand',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'About UCOL (since 1892) — UCOL', url: 'https://www.ucol.ac.nz/about-ucol' },
      { label: 'UCOL Campuses (Palmerston North, Whanganui, Masterton, Levin)', url: 'https://www.ucol.ac.nz/study-at-ucol/ucol-campuses' },
      { label: 'Programmes (Certificates to Masters) — UCOL', url: 'https://www.ucol.ac.nz/programmes' },
      { label: 'Apply Now — UCOL', url: 'https://www.ucol.ac.nz/study-at-ucol/apply-now' },
      { label: 'International Students — UCOL', url: 'https://www.ucol.ac.nz/study-at-ucol/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UCOL Palmerston North admission', 'Universal College of Learning Medical Imaging', 'UCOL Whanganui Nursing ICT', 'UCOL NZ international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'northtec-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'NorthTec (Tai Tokerau Wānanga) Whangārei Admission Guide',
    descriptionEn:
      'Applying to NorthTec in Whangārei & Northland (est. 1978): Nursing, Social Services, Environmental Management, Applied Business, Forestry & NZ visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Northland’s polytechnic hub on Raumanga Valley Road, Whangārei (1978)',
        bodyEn:
          'Established in 1978 in Whangārei to serve Te Tai Tokerau (Northland, with main facilities on Raumanga Valley Road and Future Trades on Dyer Street), NorthTec delivers vocational certificates, diplomas, and Level 7 bachelor’s degrees across Nursing, Social Work / Social Services, Environmental Management, Applied Management, Sport & Recreation, Civil Engineering, Forestry, Agriculture, and Hospitality.',
        sourceUrls: [
          'https://www.northtec.ac.nz/about',
          'https://www.northtec.ac.nz/study',
        ],
      },
      {
        headingEn: 'Domestic Course Finder application & interview steps',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and residents choose their programme on NorthTec’s Course Finder (`northtec.ac.nz/info/how-to-apply`) and submit the online application with verified identity and NCEA transcripts (completing pre-entry interviews and safety checks for Nursing and Social Work) to receive an Offer of Place.',
        sourceUrls: ['https://www.northtec.ac.nz/info/how-to-apply'],
      },
      {
        headingEn: 'International study at Whangārei & Immigration NZ Student Visas',
        audience: 'international',
        bodyEn:
          'International applicants apply via `northtec.ac.nz/explore/international` for NZQA-approved programmes at the Whangārei campus, satisfying academic equivalence and NZQA English proficiency requirements before applying to Immigration New Zealand for a Fee Paying Student Visa. Rules change frequently — verify open international intakes and visa conditions on `northtec.ac.nz` and Immigration New Zealand before acting.',
        sourceUrls: ['https://www.northtec.ac.nz/explore/international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Where in New Zealand is NorthTec located?',
        answerEn:
          'NorthTec is based in Whangārei in the Northland (Te Tai Tokerau) region north of Auckland.',
        sourceUrls: ['https://www.northtec.ac.nz/about'],
      },
      {
        questionEn: 'Which degree-level subjects are taught at NorthTec Whangārei?',
        answerEn:
          'Bachelor’s degree areas at NorthTec include Nursing, Applied Management, Social Work, Sport & Recreation, and Environmental Management alongside trades and primary industries.',
        sourceUrls: ['https://www.northtec.ac.nz/study'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['northtec', 'manukau-institute-of-technology-and-unitec', 'toi-ohomai-institute-of-technology'],
    relatedGuideSlugs: [
      'mit-and-unitec-auckland-admission-guide',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'About NorthTec (1978 Whangārei)', url: 'https://www.northtec.ac.nz/about' },
      { label: 'Courses & Study Areas — NorthTec', url: 'https://www.northtec.ac.nz/study' },
      { label: 'How to Enrol — NorthTec Whangārei', url: 'https://www.northtec.ac.nz/info/how-to-apply' },
      { label: 'International Students — NorthTec', url: 'https://www.northtec.ac.nz/explore/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['NorthTec Whangarei admission', 'NorthTec Nursing Environmental Management', 'Northland polytechnic NZ', 'NorthTec international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'witt-western-institute-of-technology-at-taranaki-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'WITT (Western Institute of Technology at Taranaki) Guide',
    descriptionEn:
      'Step-by-step guide to WITT in New Plymouth & Hāwera (Taranaki, NZ): NZIHT Engineering/Energy, Nursing, Applied Management, Hospitality & NZ visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'New Plymouth & Hāwera campuses and NZIHT engineering in Taranaki',
        bodyEn:
          'Located on Bell Street overlooking the coast in **New Plymouth** (with a South Taranaki campus in **Hāwera** and incorporating the New Zealand Institute of Highway Technology, NZIHT), Western Institute of Technology at Taranaki (WITT) delivers diplomas, graduate diplomas, and bachelor’s degrees across Engineering (Highway, Civil, Mechanical, Energy), Nursing, Applied Management, IT, Cookery/Hospitality, Agriculture, and Creative Arts.',
        sourceUrls: [
          'https://www.witt.ac.nz/about-us',
          'https://www.witt.ac.nz/study',
        ],
      },
      {
        headingEn: 'Domestic online enrolment & New Plymouth campus support',
        audience: 'domestic',
        bodyEn:
          'Domestic learners submit applications through WITT’s online enrolment portal (`witt.ac.nz/information-and-enrolment/domestic/how-to-apply-and-enrol`) with NCEA transcripts and verified NZ citizenship/residency documentation (plus Nursing safety checks where applicable).',
        sourceUrls: ['https://www.witt.ac.nz/information-and-enrolment/domestic/how-to-apply-and-enrol'],
      },
      {
        headingEn: 'International online form, NZIHT graduate diplomas & NZ visas',
        audience: 'international',
        bodyEn:
          'International applicants select eligible New Plymouth programmes on `international-study-programmes` and apply via WITT’s online international form (`how-to-apply-2`), providing degree/school transcripts and NZQA-approved English proficiency evidence to secure an Offer of Place for an Immigration New Zealand Fee Paying Student Visa. Rules change frequently — confirm current entry, fee, and INZ visa rules on `witt.ac.nz` before acting.',
        sourceUrls: [
          'https://www.witt.ac.nz/international-students/international-study-programmes',
          'https://www.witt.ac.nz/international-students/international-support-and-resources/how-to-apply-2',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What engineering institute operates within WITT in New Plymouth?',
        answerEn:
          'WITT incorporates the New Zealand Institute of Highway Technology (NZIHT), offering civil, highway, water, and engineering diplomas and graduate diplomas.',
        sourceUrls: ['https://www.witt.ac.nz/international-students/international-study-programmes'],
      },
      {
        questionEn: 'Where are WITT’s campuses situated?',
        answerEn:
          'WITT’s main campus is in New Plymouth alongside its South Taranaki campus in Hāwera on New Zealand’s west coast.',
        sourceUrls: ['https://www.witt.ac.nz/about-us'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['witt-western-institute-of-technology-at-taranaki', 'ucol-universal-college-of-learning', 'wintec-waikato-institute-of-technology'],
    relatedGuideSlugs: [
      'ucol-universal-college-of-learning-admission-guide',
      'new-zealand-studylink-student-allowance-and-loan-explained',
    ],
    sources: [
      { label: 'About WITT (New Plymouth & Hāwera) — WITT', url: 'https://www.witt.ac.nz/about-us' },
      { label: 'Programmes & Courses — WITT', url: 'https://www.witt.ac.nz/study' },
      { label: 'Domestic How to Apply & Enrol — WITT', url: 'https://www.witt.ac.nz/information-and-enrolment/domestic/how-to-apply-and-enrol' },
      { label: 'International Study Programmes — WITT', url: 'https://www.witt.ac.nz/international-students/international-study-programmes' },
      { label: 'International How to Apply — WITT', url: 'https://www.witt.ac.nz/international-students/international-support-and-resources/how-to-apply-2' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['WITT New Plymouth admission', 'Western Institute of Technology Taranaki NZIHT', 'WITT Nursing Engineering', 'WITT international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },
  {
    slug: 'yoobee-colleges-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Yoobee College of Creative Innovation Admission Guide',
    descriptionEn:
      'Joining Yoobee College of Creative Innovation (Auckland, Wellington, Christchurch & Online): Animation, Design, Film & Software Engineering degrees & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four creative-tech faculties across Auckland, Wellington & Christchurch',
        bodyEn:
          'Operating campuses in **Auckland** (City Road), **Wellington**, **Christchurch**, and Rotorua alongside Yoobee Online, Yoobee College of Creative Innovation is an NZQA-accredited specialist creative and technology private tertiary provider — teaching NZQA Certificates, Diplomas, Bachelor’s degrees (Animation, Digital Innovation, Software Engineering), and Master of Software Engineering across its Faculties of Animation, Design, Film, and Technology.',
        sourceUrls: [
          'https://www.yoobee.ac.nz/about',
          'https://www.yoobee.ac.nz/yoobee-faculties',
        ],
      },
      {
        headingEn: 'Domestic online enrolment for studio & online cohorts',
        audience: 'domestic',
        bodyEn:
          'New Zealand citizens and resident-visa holders submit Yoobee’s online enrolment form (`yoobee.ac.nz/about/enrolment`) with verified ID, NCEA University Entrance (for bachelor’s entry), and creative portfolios where specified for studio animation/design tracks.',
        sourceUrls: ['https://www.yoobee.ac.nz/about/enrolment'],
      },
      {
        headingEn: 'International students: NZQA-accredited study & Student Visas',
        audience: 'international',
        bodyEn:
          'International applicants apply online or via an authorised agent (`yoobee.ac.nz/international-students`) for on-campus diplomas, bachelor’s, and postgraduate software/creative degrees in Auckland, Wellington, or Christchurch, demonstrating NZQA-aligned English proficiency before applying to Immigration New Zealand for a Fee Paying Student Visa. Rules change frequently — verify current entry, fee, and visa requirements on `yoobee.ac.nz` and Immigration New Zealand before acting.',
        sourceUrls: ['https://www.yoobee.ac.nz/international-students'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which four faculties structure Yoobee College of Creative Innovation?',
        answerEn:
          'Yoobee organises qualifications under the Faculty of Animation, Faculty of Design, Faculty of Film, and Faculty of Technology.',
        sourceUrls: ['https://www.yoobee.ac.nz/yoobee-faculties'],
      },
      {
        questionEn: 'In which New Zealand cities can international students study on campus at Yoobee?',
        answerEn:
          'Yoobee’s main metropolitan studio campuses operate in Auckland, Wellington, and Christchurch.',
        sourceUrls: [
          'https://www.yoobee.ac.nz/about',
          'https://www.yoobee.ac.nz/international-students',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['yoobee-colleges', 'media-design-school', 'whitireia-and-weltec'],
    relatedGuideSlugs: [
      'media-design-school-admission-guide',
      'new-zealand-student-visa-online-application-immionline-walkthrough',
    ],
    sources: [
      { label: 'About Yoobee — Yoobee College of Creative Innovation', url: 'https://www.yoobee.ac.nz/about' },
      { label: 'Four Faculties (Animation, Design, Film & Technology) — Yoobee', url: 'https://www.yoobee.ac.nz/yoobee-faculties' },
      { label: 'Start Your Enrolment — Yoobee Colleges', url: 'https://www.yoobee.ac.nz/about/enrolment' },
      { label: 'International Students — Yoobee College of Creative Innovation', url: 'https://www.yoobee.ac.nz/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Yoobee Colleges admission', 'Yoobee Auckland Wellington Christchurch', 'Yoobee Software Engineering Animation', 'Yoobee NZ international'],
    tags: ['anz-admissions', 'anz-universities', 'new-zealand-admissions-in-depth'],
  },

  // ─────────────────────────── Australia (8) ───────────────────────────
  {
    slug: 'tafe-queensland-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'TAFE Queensland Admission Guide: Degrees, QTAC & VET',
    descriptionEn:
      'Applying to TAFE Queensland across Brisbane, Gold Coast, Sunshine Coast & Cairns: Institute of Higher Education (PRV13003) degrees, QTAC, VET & Subclass 500.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Statewide Queensland campuses & Institute of Higher Education (PRV13003)',
        bodyEn:
          'Queensland’s public vocational provider and TEQSA-registered Institute of Higher Education (PRV13003) across 60+ locations from South Bank (Brisbane), Gold Coast, and Sunshine Coast up to Townsville and Cairns, TAFE Queensland delivers Certificates, Diplomas, Associate Degrees, Bachelor’s degrees (such as Dental Prosthetics, Cyber Security, Nursing, Creative Industries), and postgraduate courses.',
        sourceUrls: [
          'https://tafeqld.edu.au/about',
          'https://tafeqld.edu.au/about/who-we-are',
          'https://tafeqld.edu.au/courses/course-types/degrees',
          'https://tafeqld.edu.au/courses/study-areas',
        ],
      },
      {
        headingEn: 'Domestic Student Portal vs QTAC higher-education applications',
        audience: 'domestic',
        bodyEn:
          'Australian/NZ citizens and Australian permanent residents apply directly through the **TAFE Queensland Student Portal** (with a Unique Student Identifier, USI) for vocational diplomas/certificates, or apply via **QTAC** where specified for higher-education degrees and university partner dual awards (checking FEE-HELP / VET Student Loans eligibility).',
        sourceUrls: [
          'https://tafeqld.edu.au/courses/course-types/degrees',
          'https://tafeqld.edu.au/courses/apply-and-enrol/how-to-apply',
        ],
      },
      {
        headingEn: 'TAFE Queensland International (CRICOS) & Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International applicants select CRICOS-registered courses across Brisbane, Gold Coast, Sunshine Coast, Darling Downs, Wide Bay, or Far North Queensland on `tafeqld.edu.au/international` and apply directly or via a registered agent with academic transcripts and published English proficiency evidence to obtain a CoE for the Australian Student Visa (Subclass 500). Rules change frequently — verify Genuine Student, fee, and visa rules on `tafeqld.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://tafeqld.edu.au/international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does TAFE Queensland award its own accredited Bachelor’s degrees?',
        answerEn:
          'Yes. TAFE Queensland is registered with TEQSA as an Institute of Higher Education (PRV13003) and delivers both its own higher-education degrees and university-partnered degrees.',
        sourceUrls: [
          'https://tafeqld.edu.au/about/who-we-are',
          'https://tafeqld.edu.au/courses/course-types/degrees',
        ],
      },
      {
        questionEn: 'When do domestic students use QTAC for TAFE Queensland?',
        answerEn:
          'Designated higher-education bachelor’s degrees and university dual-offer pathways accept domestic applications through QTAC alongside direct portal options.',
        sourceUrls: ['https://tafeqld.edu.au/courses/apply-and-enrol/how-to-apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tafe-queensland', 'university-of-queensland', 'endeavour-college-of-natural-health'],
    relatedGuideSlugs: [
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About Us — TAFE Queensland', url: 'https://tafeqld.edu.au/about' },
      { label: 'Who We Are (TEQSA PRV13003) — TAFE Queensland', url: 'https://tafeqld.edu.au/about/who-we-are' },
      { label: 'Higher Education Degrees — TAFE Queensland', url: 'https://tafeqld.edu.au/courses/course-types/degrees' },
      { label: 'Study Areas — TAFE Queensland', url: 'https://tafeqld.edu.au/courses/study-areas' },
      { label: 'How to Apply — TAFE Queensland', url: 'https://tafeqld.edu.au/courses/apply-and-enrol/how-to-apply' },
      { label: 'International Students — TAFE Queensland', url: 'https://tafeqld.edu.au/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['TAFE Queensland admission', 'TAFE QLD Bachelor degrees QTAC', 'TAFE Queensland South Bank Gold Coast', 'TAFE QLD international'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
  {
    slug: 'endeavour-college-of-natural-health-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Endeavour College of Natural Health Admission Guide',
    descriptionEn:
      'Step-by-step guide to Endeavour College of Natural Health (Brisbane HQ & 6 Australian campuses): Naturopathy, Clinical Nutrition, Chinese Medicine & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six Australian clinic campuses in Naturopathy, Clinical Nutrition & Acupuncture',
        bodyEn:
          'Tracing its natural-medicine heritage to 1975 and accredited by TEQSA across six capital/metro campuses (**Brisbane**, **Sydney**, **Melbourne**, **Adelaide**, **Perth**, and **Gold Coast**), Endeavour College of Natural Health delivers Bachelor of Health Science degrees in Naturopathy, Clinical Nutrition (plus Bachelor of Nutrition), Acupuncture Therapies, and Chinese Medicine alongside diplomas in Health Science.',
        sourceUrls: [
          'https://www.endeavour.edu.au/about-us',
          'https://www.endeavour.edu.au/about-us/campuses',
          'https://www.endeavour.edu.au/about-us/college-profile',
          'https://www.endeavour.edu.au/courses/bachelor-degrees',
        ],
      },
      {
        headingEn: 'Direct monthly/semester domestic entry (no ATAR cut-off required)',
        audience: 'domestic',
        bodyEn:
          'Australian domestic applicants apply **directly online** (`endeavour.edu.au/apply-to-study/domestic-students`) rather than through state TACs, qualifying with Australian Year 12 completion (without a minimum ATAR score), a Certificate IV or higher, or mature-age pathways and accessing FEE-HELP where eligible.',
        sourceUrls: ['https://www.endeavour.edu.au/apply-to-study/domestic-students'],
      },
      {
        headingEn: 'CRICOS-registered natural-health degrees for Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International Student Visa (Subclass 500) applicants apply directly via `endeavour.edu.au/apply-to-study/international-students` for Endeavour’s **CRICOS-registered** courses at designated campuses (including Bachelor of Health Science streams in Acupuncture Therapies, Chinese Medicine, Naturopathy, and Clinical Nutrition as listed on Endeavour’s CRICOS profile), meeting Year 12 equivalence, Endeavour’s course English entry standards, and Ahpra/CMBA English registration standards where applicable before CoE issuance. Rules change frequently — verify active CRICOS course-campus listings, fees, and visa requirements on `endeavour.edu.au` and Home Affairs before acting.',
        sourceUrls: [
          'https://www.endeavour.edu.au/about-us/college-profile',
          'https://www.endeavour.edu.au/apply-to-study/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do domestic Year 12 students need a specific ATAR for Endeavour College?',
        answerEn:
          'Endeavour assesses domestic bachelor’s entry on Year 12 senior secondary completion (or Cert IV+/mature-age pathways) via direct application rather than competitive ATAR cut-offs.',
        sourceUrls: ['https://www.endeavour.edu.au/apply-to-study/domestic-students'],
      },
      {
        questionEn: 'Can onshore international Student Visa holders study every Endeavour course?',
        answerEn:
          'No. Onshore Student Visa (Subclass 500) holders may only enrol in Endeavour courses and campus locations carrying active CRICOS registration (check `endeavour.edu.au/apply-to-study/international-students`).',
        sourceUrls: ['https://www.endeavour.edu.au/apply-to-study/international-students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['endeavour-college-of-natural-health', 'tafe-queensland', 'southern-cross-university'],
    relatedGuideSlugs: [
      'dietetics-and-nutrition-degrees-in-australia-and-new-zealand',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About Us — Endeavour College of Natural Health', url: 'https://www.endeavour.edu.au/about-us' },
      { label: 'Six Australian Campuses — Endeavour College', url: 'https://www.endeavour.edu.au/about-us/campuses' },
      { label: 'College Profile (TEQSA & CRICOS) — Endeavour College', url: 'https://www.endeavour.edu.au/about-us/college-profile' },
      { label: 'Bachelor Degrees — Endeavour College of Natural Health', url: 'https://www.endeavour.edu.au/courses/bachelor-degrees' },
      { label: 'Domestic Students — Endeavour College of Natural Health', url: 'https://www.endeavour.edu.au/apply-to-study/domestic-students' },
      { label: 'International Students (CRICOS) — Endeavour College', url: 'https://www.endeavour.edu.au/apply-to-study/international-students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Endeavour College Natural Health admission', 'Endeavour Naturopathy Acupuncture Chinese Medicine', 'Endeavour Brisbane Sydney Melbourne', 'Endeavour CRICOS'],
    tags: ['anz-admissions', 'allied-health-and-professional-degrees-anz', 'anz-universities'],
  },
  {
    slug: 'tafe-nsw-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'TAFE NSW Admission Guide: Higher Education Degrees & VET',
    descriptionEn:
      'Applying to TAFE NSW across Sydney (Ultimo, St Leonards, Meadowbank) & regional NSW: Associate & Bachelor degrees, VET diplomas, USI & Subclass 500 visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sydney & regional NSW campuses and TAFE NSW Higher Education',
        bodyEn:
          'Operating across 130+ campuses in Sydney (including Ultimo, St Leonards, Randwick, Design Centre Enmore, Meadowbank, and Parramatta) and regional New South Wales (Newcastle, Wollongong, Coffs Harbour, Wagga Wagga), TAFE NSW delivers vocational certificates/diplomas alongside TEQSA-accredited **Associate Degrees and Bachelor’s degrees** in Information Technology (Cyber & Network Security, Data Engineering), 3D Art & Animation, Interior/Fashion Design, Applied Commerce, Property Valuation, and Early Childhood Education.',
        sourceUrls: [
          'https://www.tafensw.edu.au/about',
          'https://www.tafensw.edu.au/degrees',
          'https://cd.tafensw.edu.au/api/-/media/Files/PDFs/About/Fees/TAFE-NSW-HE-FEES-2026.pdf?hash=EE51E86212574E2CA001FBD5B73F537D&rev=b5fe5e59f274401192820e4b57d44235&sc_lang=en',
        ],
      },
      {
        headingEn: 'Direct online TAFE NSW enrolment (no UAC needed for degrees)',
        audience: 'domestic',
        bodyEn:
          'Domestic NSW learners select their campus and course directly on `tafensw.edu.au/study/enrol-apply/how-to` with a Unique Student Identifier (USI) — applying directly to TAFE NSW for both Smart and Skilled VET courses and TAFE NSW Higher Education degrees (without needing an ATAR on most direct degree entries, and with FEE-HELP available on eligible degrees).',
        sourceUrls: [
          'https://www.tafensw.edu.au/degrees',
          'https://www.tafensw.edu.au/study/enrol-apply/how-to',
        ],
      },
      {
        headingEn: 'TAFE NSW International portal, packaged pathways & Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants browse CRICOS-approved Sydney and regional NSW courses on `tafensw.edu.au/international` and apply online directly or through a registered TAFE NSW agent (including Diploma-to-Degree packages), submitting Year 12/equivalent transcripts and published English proficiency evidence to obtain a CoE for the Subclass 500 Student Visa. Rules change frequently — verify current entry, fee, and visa requirements on `tafensw.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://www.tafensw.edu.au/international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do domestic students apply through UAC or directly to TAFE NSW for Bachelor’s degrees?',
        answerEn:
          'Applicants apply directly online through the TAFE NSW website for TAFE NSW Higher Education associate and bachelor’s degrees.',
        sourceUrls: [
          'https://www.tafensw.edu.au/degrees',
          'https://www.tafensw.edu.au/study/enrol-apply/how-to',
        ],
      },
      {
        questionEn: 'Can international students package a TAFE NSW Diploma with a Bachelor’s degree?',
        answerEn:
          'Yes. TAFE NSW International offers Diploma-to-Degree packaged pathways (both into TAFE NSW degrees and partner NSW universities) under a packaged Confirmation of Enrolment.',
        sourceUrls: ['https://www.tafensw.edu.au/international'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tafe-nsw', 'university-of-technology-sydney', 'western-sydney-university'],
    relatedGuideSlugs: [
      'western-sydney-university-admission-guide',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About TAFE NSW', url: 'https://www.tafensw.edu.au/about' },
      { label: 'Higher Education Degrees — TAFE NSW', url: 'https://www.tafensw.edu.au/degrees' },
      { label: '2026 Higher Education Course Schedule — TAFE NSW', url: 'https://cd.tafensw.edu.au/api/-/media/Files/PDFs/About/Fees/TAFE-NSW-HE-FEES-2026.pdf?hash=EE51E86212574E2CA001FBD5B73F537D&rev=b5fe5e59f274401192820e4b57d44235&sc_lang=en' },
      { label: 'Apply, Enrol or Register — TAFE NSW', url: 'https://www.tafensw.edu.au/study/enrol-apply/how-to' },
      { label: 'TAFE NSW International', url: 'https://www.tafensw.edu.au/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['TAFE NSW admission', 'TAFE NSW Higher Education Cyber Security 3D Animation', 'TAFE Ultimo Design Enmore', 'TAFE NSW international'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
  {
    slug: 'melbourne-polytechnic-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Melbourne Polytechnic Admission Guide: VTAC, Degrees & VET',
    descriptionEn:
      'Step-by-step guide to Melbourne Polytechnic (Preston, Fairfield, Prahran, Collingwood & Epping, since 1912): Associate, Bachelor & Master degrees, VTAC & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Seven Melbourne campuses from Preston & Prahran to Epping (1912)',
        bodyEn:
          'Founded in 1912 (formerly NMIT Victoria) across Preston, Collingwood, Fairfield, Fitzroy, Greensborough, Heidelberg, Prahran, and Epping (including Northern Lodge equine/viticulture land), Melbourne Polytechnic is both a Victorian TAFE and a TEQSA Higher Education provider awarding Associate Degrees, **Bachelor’s degrees** (Accounting, Agriculture & Technology, Built Environment, Early Years/Primary Education, Engineering Technology, Hospitality, Illustration, IT, Music, Viticulture & Winemaking), and **Master’s degrees** (Creative Industries, Professional & Practising Accounting).',
        sourceUrls: [
          'https://www.melbournepolytechnic.edu.au/about-us/',
          'https://www.melbournepolytechnic.edu.au/study/higher-education/',
          'https://www.melbournepolytechnic.edu.au/study/qualifications/bachelor-master-degrees/',
        ],
      },
      {
        headingEn: 'Year 12 VTAC entry vs direct local applications & Free TAFE',
        audience: 'domestic',
        bodyEn:
          'Current Victorian Year 12 students apply to participating bachelor’s and associate degrees via **VTAC**, while non-Year-12 degree applicants and all vocational/apprenticeship/Victorian Free TAFE learners apply directly via `melbournepolytechnic.edu.au/study/how-to-enrol/local-students/` (completing auditions/portfolios or teacher-education entry requirements where specified by the course).',
        sourceUrls: [
          'https://www.melbournepolytechnic.edu.au/study/how-to-enrol/',
          'https://www.melbournepolytechnic.edu.au/study/how-to-enrol/local-students/',
        ],
      },
      {
        headingEn: 'International Students portal & Melbourne Subclass 500 visas',
        audience: 'international',
        bodyEn:
          'International applicants apply via `melbournepolytechnic.edu.au/students/international-students/` (directly or through an authorised agent) for CRICOS-registered ELICOS, VET diplomas, bachelor’s, and master’s degrees in Melbourne, meeting course academic and English proficiency requirements prior to CoE issuance for the Australian Subclass 500 Student Visa. Rules change frequently — verify current entry, fee, and visa requirements on `melbournepolytechnic.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://www.melbournepolytechnic.edu.au/students/international-students/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Melbourne Polytechnic offer accredited Master’s degrees as well as TAFE diplomas?',
        answerEn:
          'Yes. Melbourne Polytechnic awards TEQSA-accredited Associate, Bachelor’s, and Master’s degrees alongside Victorian TAFE certificates and diplomas.',
        sourceUrls: ['https://www.melbournepolytechnic.edu.au/study/qualifications/bachelor-master-degrees/'],
      },
      {
        questionEn: 'When should Victorian applicants use VTAC vs direct Melbourne Polytechnic enrolment?',
        answerEn:
          'Current Year 12 applicants for participating higher-education courses apply via VTAC, whereas non-school-leaver higher-education and VET applicants apply directly to Melbourne Polytechnic.',
        sourceUrls: ['https://www.melbournepolytechnic.edu.au/study/how-to-enrol/local-students/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['melbourne-polytechnic', 'rmit-university', 'swinburne-university-of-technology'],
    relatedGuideSlugs: [
      'swinburne-university-of-technology-admission-guide',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About Melbourne Polytechnic (since 1912)', url: 'https://www.melbournepolytechnic.edu.au/about-us/' },
      { label: 'Higher Education Degrees — Melbourne Polytechnic', url: 'https://www.melbournepolytechnic.edu.au/study/higher-education/' },
      { label: 'Bachelor, Associate & Master Degrees — Melbourne Polytechnic', url: 'https://www.melbournepolytechnic.edu.au/study/qualifications/bachelor-master-degrees/' },
      { label: 'How to Enrol — Melbourne Polytechnic', url: 'https://www.melbournepolytechnic.edu.au/study/how-to-enrol/' },
      { label: 'Local Students (VTAC & Direct) — Melbourne Polytechnic', url: 'https://www.melbournepolytechnic.edu.au/study/how-to-enrol/local-students/' },
      { label: 'International Students — Melbourne Polytechnic', url: 'https://www.melbournepolytechnic.edu.au/students/international-students/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Melbourne Polytechnic admission', 'Melbourne Polytechnic Preston Prahran Bachelor Master', 'Melbourne Polytechnic VTAC', 'Melbourne Polytechnic international'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
  {
    slug: 'tafe-sa-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'TAFE SA Adelaide Admission Guide: SATAC, Degrees & Pathways',
    descriptionEn:
      'Applying to TAFE SA across Adelaide (City, Regency Park, Tonsley) & South Australia: SATAC degrees, packaged SA university pathways, VET & Subclass 500 visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Adelaide City, Regency Park & Tonsley innovation campuses',
        bodyEn:
          'South Australia’s statutory public training provider across metropolitan Adelaide (Adelaide City, Adelaide College of the Arts, Regency Park Hospitality/Food/Automotive, Tonsley Advanced Manufacturing & Electronics, Gilles Plains Veterinary/Dental) and regional South Australia, TAFE SA delivers VET qualifications, higher-education degrees, and formal credit-transfer pathways into South Australia’s public universities.',
        sourceUrls: [
          'https://www.tafesa.edu.au/about-tafesa',
          'https://www.tafesa.edu.au/courses/degrees-at-tafe-sa',
        ],
      },
      {
        headingEn: 'Direct VET applications vs SATAC for Degrees & Dual Offers',
        audience: 'domestic',
        bodyEn:
          'Domestic South Australian learners apply directly on `tafesa.edu.au/apply-enrol/how-to-apply` (with a USI and Upfront Assessment of Need where subsidised) for standard VET courses, whereas **TAFE SA Higher Education degrees** and **University Dual Offer** diploma-to-degree packages apply through **SATAC**.',
        sourceUrls: [
          'https://www.tafesa.edu.au/courses/degrees-at-tafe-sa',
          'https://www.tafesa.edu.au/apply-enrol/how-to-apply',
        ],
      },
      {
        headingEn: 'TAFE SA International packaged university offers & Subclass 500',
        audience: 'international',
        bodyEn:
          'International applicants apply via `tafesa.edu.au/international` for standalone CRICOS diplomas/degrees in Adelaide or **packaged TAFE SA + South Australian public university** dual CoE pathways, meeting published academic and English language requirements for the Australian Subclass 500 Student Visa. Rules change frequently — verify current entry, fee, and visa requirements on `tafesa.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://www.tafesa.edu.au/international'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which admissions centre processes TAFE SA Higher Education degrees and University Dual Offers?',
        answerEn:
          'Domestic applications for TAFE SA Higher Education degrees and University Dual Offer pathways are submitted through the South Australian Tertiary Admissions Centre (SATAC).',
        sourceUrls: ['https://www.tafesa.edu.au/courses/degrees-at-tafe-sa'],
      },
      {
        questionEn: 'Can international students combine a TAFE SA Diploma with an Adelaide university degree?',
        answerEn:
          'Yes. TAFE SA International issues packaged pathways granting credit into partner South Australian public university bachelor’s degrees.',
        sourceUrls: ['https://www.tafesa.edu.au/international'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tafe-sa', 'flinders-university', 'university-of-adelaide'],
    relatedGuideSlugs: [
      'flinders-university-admission-guide',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About Us — TAFE SA', url: 'https://www.tafesa.edu.au/about-tafesa' },
      { label: 'Degrees & University Pathways (SATAC) — TAFE SA', url: 'https://www.tafesa.edu.au/courses/degrees-at-tafe-sa' },
      { label: 'How to Apply & Enrol — TAFE SA', url: 'https://www.tafesa.edu.au/apply-enrol/how-to-apply' },
      { label: 'TAFE SA International Education', url: 'https://www.tafesa.edu.au/international' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['TAFE SA admission', 'TAFE SA SATAC Dual Offer Adelaide', 'TAFE SA Regency Park Tonsley', 'TAFE SA international'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
  {
    slug: 'academy-of-interactive-entertainment-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'Academy of Interactive Entertainment (AIE) Admission Guide',
    descriptionEn:
      'Joining Academy of Interactive Entertainment (Canberra HQ, Sydney, Melbourne & Adelaide, est. 1996): Game Programming, Game Art, 3D Animation/VFX & CRICOS.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Specialist non-profit game development & 3D VFX studios (1996)',
        bodyEn:
          'Founded in 1996 at Canberra Technology Park in Watson, ACT with Australian studio campuses in **Canberra**, **Sydney**, **Melbourne**, **Adelaide**, and Online, the Academy of Interactive Entertainment (AIE, RTO 88021, CRICOS 02406F) delivers vocational Certificates and two-year Advanced Diplomas, while its subsidiary **AIE Institute** (TEQSA PRV14333, CRICOS 03986F in Sydney and Canberra) delivers higher-education Bachelor’s degrees and Graduate Diplomas across 3D Animation & VFX, Game Art, Game Programming, and Game Design & Production.',
        sourceUrls: [
          'https://aie.edu.au/about-us/about-aie/',
          'https://aie.edu.au/courses/',
        ],
      },
      {
        headingEn: 'Direct portfolio / coding interview admission (no ATAR cut-off)',
        audience: 'domestic',
        bodyEn:
          'Australian and New Zealand residents apply **directly online** via `aie.edu.au/apply/` rather than through state TACs: Art, Animation, VFX, and Design applicants present a creative **portfolio** at an AIE interview, while Game Programming applicants complete a C++/mathematics readiness task and interview (with VET Student Loans on Advanced Diplomas and FEE-HELP on Bachelor’s degrees).',
        sourceUrls: ['https://aie.edu.au/apply/'],
      },
      {
        headingEn: 'CRICOS 02406F (VET) & 03986F (Higher Ed) international entry',
        audience: 'international',
        bodyEn:
          'International applicants aged **18 or older** apply via `aie.edu.au/student-information/international-students/` — under **CRICOS 02406F** for AIE vocational courses or **CRICOS 03986F** (Sydney and Canberra) for AIE Institute higher-education degrees — completing the online portfolio/programming interview and meeting AIE’s published English language requirements (for 2026 vocational entry, IELTS 6.0 overall with minimum 5.5 Writing and 6.0 Listening, or higher where specified for degree tracks) before CoE issuance for the Australian Subclass 500 Student Visa. Rules change frequently — verify active CRICOS campus/course codes, English bands, and visa rules on `aie.edu.au` and Home Affairs before acting.',
        sourceUrls: [
          'https://aie.edu.au/about-us/about-aie/',
          'https://aie.edu.au/student-information/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does AIE use ATAR scores or portfolio/programming interviews?',
        answerEn:
          'AIE selects applicants directly through a studio portfolio review (for Art, Animation, VFX, and Design) or a mathematics/programming assessment and interview (for Game Programming), rather than ATAR cut-offs.',
        sourceUrls: ['https://aie.edu.au/apply/'],
      },
      {
        questionEn: 'How do CRICOS registrations differ between AIE vocational courses and AIE Institute degrees?',
        answerEn:
          'Applicants aged 18+ enrol under AIE (RTO 88021, CRICOS 02406F) for vocational Advanced Diplomas or under AIE Institute (PRV14333, CRICOS 03986F in Sydney and Canberra) for higher-education degrees.',
        sourceUrls: [
          'https://aie.edu.au/about-us/about-aie/',
          'https://aie.edu.au/student-information/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['academy-of-interactive-entertainment', 'university-of-canberra', 'media-design-school'],
    relatedGuideSlugs: [
      'university-of-canberra-admission-guide',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About AIE & AIE Institute (RTO 88021, PRV14333, CRICOS 02406F & 03986F)', url: 'https://aie.edu.au/about-us/about-aie/' },
      { label: 'Courses & Specialisations — AIE', url: 'https://aie.edu.au/courses/' },
      { label: 'Apply to Study at AIE — Academy of Interactive Entertainment', url: 'https://aie.edu.au/apply/' },
      { label: 'International Students Entry Requirements — AIE', url: 'https://aie.edu.au/student-information/international-students/' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['AIE Canberra Sydney Melbourne admission', 'Academy of Interactive Entertainment Game Programming VFX', 'AIE portfolio interview', 'AIE CRICOS 02406F'],
    tags: ['anz-admissions', 'anz-universities'],
  },
  {
    slug: 'north-metropolitan-tafe-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'North Metropolitan TAFE Perth Admission Guide (TIWA)',
    descriptionEn:
      'Step-by-step guide to North Metropolitan TAFE across Perth (Northbridge, East Perth, Joondalup, Subiaco): WA TAFE Admissions, USI & TIWA international visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Nine metropolitan Perth campuses from Northbridge to Joondalup',
        bodyEn:
          'A metropolitan public TAFE across nine Perth campuses — **Northbridge** (Perth cultural & creative precinct), **East Perth** (mining, engineering & surveying), **Joondalup** (health, cyber security, hospitality & police precinct), **Leederville**, **Midland**, **Mount Lawley**, **Balga**, **Clarkson**, and **Oral Health Centre Subiaco** — North Metropolitan TAFE delivers Certificates, Diplomas, and Advanced Diplomas across Cyber/IT, Engineering, Mining, Nursing/Dental, Creative Industries, Building, and Business.',
        sourceUrls: [
          'https://www.northmetrotafe.wa.edu.au/about-us',
          'https://www.northmetrotafe.wa.edu.au/courses',
        ],
      },
      {
        headingEn: 'WA TAFE Admissions for full-time competitive courses & USI',
        audience: 'domestic',
        bodyEn:
          'Local Western Australian residents obtain a **Unique Student Identifier (USI)** and submit full-time competitive course applications centrally through **WA TAFE Admissions** (`tasonline.tafe.wa.edu.au`, linked from `northmetrotafe.wa.edu.au/apply-and-enrol`) or enrol directly online for non-competitive/part-time and Fee-Free / Lower-Fees WA skill courses.',
        sourceUrls: ['https://www.northmetrotafe.wa.edu.au/apply-and-enrol'],
      },
      {
        headingEn: 'Centralized international admission via TAFE International WA (TIWA)',
        audience: 'international',
        bodyEn:
          'All international Student Visa (Subclass 500) applications for North Metropolitan TAFE are managed centrally by the WA Government’s **TAFE International Western Australia (TIWA)** (`tafeinternational.wa.edu.au/about-tiwa`), which assesses Year 11/12 academic equivalence, published English proficiency requirements, and university-pathway packages before issuing the Confirmation of Enrolment (CoE). Rules change frequently — verify current entry, fee, and visa requirements on `tafeinternational.wa.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://www.tafeinternational.wa.edu.au/about-tiwa'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students apply directly to North Metropolitan TAFE or through TIWA?',
        answerEn:
          'International Student Visa applicants apply centrally through TAFE International Western Australia (TIWA), the official international admissions agency for all WA public TAFE colleges.',
        sourceUrls: ['https://www.tafeinternational.wa.edu.au/about-tiwa'],
      },
      {
        questionEn: 'What identifier do domestic Australian students need before enrolling at North Metro TAFE?',
        answerEn:
          'Domestic applicants must hold a federal Unique Student Identifier (USI) to enrol in nationally recognised vocational courses.',
        sourceUrls: ['https://www.northmetrotafe.wa.edu.au/apply-and-enrol'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['north-metropolitan-tafe', 'south-regional-tafe', 'murdoch-university'],
    relatedGuideSlugs: [
      'murdoch-university-admission-guide',
      'subclass-500-visa-conditions-after-grant-explained',
    ],
    sources: [
      { label: 'About Us — North Metropolitan TAFE Perth', url: 'https://www.northmetrotafe.wa.edu.au/about-us' },
      { label: 'Courses & Industry Training Areas — North Metro TAFE', url: 'https://www.northmetrotafe.wa.edu.au/courses' },
      { label: 'Apply & Enrol (WA TAFE Admissions) — North Metro TAFE', url: 'https://www.northmetrotafe.wa.edu.au/apply-and-enrol' },
      { label: 'About TIWA — TAFE International Western Australia', url: 'https://www.tafeinternational.wa.edu.au/about-tiwa' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['North Metropolitan TAFE Perth admission', 'TIWA Perth TAFE international', 'Northbridge Joondalup TAFE WA', 'WA TAFE Admissions'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
  {
    slug: 'south-regional-tafe-admission-guide',
    category: 'admissions',
    region: 'australia-nz',
    titleEn: 'South Regional TAFE WA Guide: Albany, Bunbury & TIWA',
    descriptionEn:
      'Applying to South Regional TAFE across South West & Great Southern WA (Albany, Bunbury, Busselton, Margaret River): regional study, USI & TIWA Subclass 500.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Twelve South West, Great Southern & Wheatbelt campuses in WA',
        bodyEn:
          'Spanning southern regional Western Australia across **Albany**, **Bunbury**, **Busselton**, **Margaret River**, **Collie**, **Esperance**, **Harvey**, **Katanning**, **Manjimup**, **Mount Barker**, **Narrogin**, and **Denmark**, South Regional TAFE delivers hands-on qualifications in Nursing, Early Childhood, Hospitality & Commercial Cookery, Viticulture, Forestry & Conservation, Agriculture, Automotive/Engineering Trades, IT, and Business.',
        sourceUrls: [
          'https://www.southregionaltafe.wa.edu.au/info/about-us',
          'https://www.southregionaltafe.wa.edu.au/courses',
        ],
      },
      {
        headingEn: 'Domestic WA enrolment, USI & VET Student Loans',
        audience: 'domestic',
        bodyEn:
          'Regional WA and Australian domestic learners apply via `southregionaltafe.wa.edu.au/apply-and-enrol` (through WA TAFE Admissions for competitive full-time intakes or direct campus enrolment for non-competitive courses), supplying a **USI** and checking Lower Fees, Local Skills or federal VET Student Loan eligibility on approved diplomas.',
        sourceUrls: ['https://www.southregionaltafe.wa.edu.au/apply-and-enrol'],
      },
      {
        headingEn: 'Regional WA international study (Albany, Bunbury & Margaret River) via TIWA',
        audience: 'international',
        bodyEn:
          'International applicants seeking designated **regional WA** vocational study (primarily at CRICOS-approved **Albany**, **Bunbury**, and **Margaret River** campuses) apply centrally through **TAFE International Western Australia (TIWA)** (`tafeinternational.wa.edu.au/about-tiwa`), satisfying academic and published English proficiency criteria for CoE issuance and the Australian Subclass 500 Student Visa. Rules change frequently — verify active CRICOS campus/course availability, fees, and visa rules on `tafeinternational.wa.edu.au` and Home Affairs before acting.',
        sourceUrls: ['https://www.tafeinternational.wa.edu.au/about-tiwa'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which South Regional TAFE towns host CRICOS courses for international students?',
        answerEn:
          'International courses administered by TIWA at South Regional TAFE focus on designated regional hubs such as Bunbury, Albany, and Margaret River (confirm active CRICOS course-campus pairings on TIWA before applying).',
        sourceUrls: ['https://www.tafeinternational.wa.edu.au/about-tiwa'],
      },
      {
        questionEn: 'How do international students submit an application to South Regional TAFE?',
        answerEn:
          'All international Student Visa applications for South Regional TAFE are lodged through TAFE International Western Australia (TIWA) or a TIWA-registered agent.',
        sourceUrls: ['https://www.tafeinternational.wa.edu.au/about-tiwa'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['south-regional-tafe', 'north-metropolitan-tafe', 'murdoch-university'],
    relatedGuideSlugs: [
      'north-metropolitan-tafe-admission-guide',
      'subclass-494-skilled-employer-sponsored-regional-visa-guide',
    ],
    sources: [
      { label: 'About Us (12 Regional WA Campuses) — South Regional TAFE', url: 'https://www.southregionaltafe.wa.edu.au/info/about-us' },
      { label: 'Courses & Training Areas — South Regional TAFE', url: 'https://www.southregionaltafe.wa.edu.au/courses' },
      { label: 'Apply & Enrol — South Regional TAFE', url: 'https://www.southregionaltafe.wa.edu.au/apply-and-enrol' },
      { label: 'About TIWA — TAFE International Western Australia', url: 'https://www.tafeinternational.wa.edu.au/about-tiwa' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['South Regional TAFE admission', 'Bunbury Albany Margaret River TAFE TIWA', 'regional WA TAFE international', 'South Regional TAFE Nursing Cookery'],
    tags: ['anz-admissions', 'anz-universities', 'qualification-recognition-and-pathways-anz'],
  },
];
