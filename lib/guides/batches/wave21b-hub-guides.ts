import type { Guide } from '@/lib/guides';

/**
 * Wave 21B — 15 Net-New Dedicated Admission Guides Paired 1:1 with Wave 21B Institutions
 * (+ canonical merge-first pairing of `shanghai-jiao-tong-university` with pre-existing
 * `shanghai-jiao-tong-university-admission-for-international-students` per §11.1a).
 *
 * Every fact, date, fee, campus, academic division, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE21B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. UK & Ireland — University of Cumbria (Lancaster) ───────────────────
  {
    slug: 'university-of-cumbria-lancaster-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of Cumbria Lancaster Admission Guide',
    descriptionEn:
      'University of Cumbria (Lancaster): undergraduate, PG, PGCE and international routes, IELTS 6.0 / Password English Test, and CAS steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & location', value: 'University of Cumbria — Lancaster campus (plus Carlisle, Ambleside, Barrow-in-Furness, Workington & London), UK' },
      { label: 'Faculties & institutes', value: 'Business, Industry & Leadership; Science, Environment, Education & Art; Engineering, Computing & Advanced Manufacturing; Health; Graduate School' },
      { label: 'International English', value: 'Generally IELTS 6.0 equivalent for undergraduate Level 4–6 entry, or Cumbria online Password English Test' },
      { label: 'Application routes', value: 'Direct online UG/PG/international portals on cumbria.ac.uk; PGCE via UK Department for Education' },
    ],
    sections: [
      {
        headingEn: 'Lancaster campus setting, academic faculties, and career-linked study',
        bodyEn:
          'Established in **2007** from legacy institutions tracing back to **1882**, the **University of Cumbria** operates its **Lancaster campus** a 10-minute walk from Lancaster city centre alongside campuses in Carlisle, Ambleside, Barrow-in-Furness, Workington, and London.\n\n- **Academic faculties:** Study spans the **Faculty of Business, Industry and Leadership**, the **Institute of Engineering, Computing and Advanced Manufacturing**, the **Faculty of Science, Environment, Education and Art**, the **Faculty of Health**, and the **Graduate School**.\n- **Applied employer links:** Programmes partner with regional NHS Trusts, schools and colleges, police forces, law firms, youth centres, and practising artists; the University reports that **92% of graduates** enter employment or further study within 15 months of graduation.\n- **Regional transport access:** From Lancaster, road connections via the M6 reach Manchester or Liverpool in just over an hour and rail connections reach London in around 2.5 hours.',
        sourceUrls: [
          'https://www.cumbria.ac.uk/about/',
          'https://www.cumbria.ac.uk/student-life/locations/lancaster/',
        ],
      },
      {
        headingEn: 'Domestic and international application steps, Password English Test, and CAS',
        bodyEn:
          'The University of Cumbria separates admissions across undergraduate (including foundation years and top-up degrees), postgraduate taught, **PGCE** teacher training, apprenticeships, and postgraduate research.\n\n- **International 7-step workflow:** International undergraduate and postgraduate candidates apply **directly online** via cumbria.ac.uk: choose a course, verify country- and course-specific entry requirements, submit the online application, receive a conditional or unconditional offer, satisfy offer conditions and pay the deposit, receive a **Confirmation of Acceptance for Studies (CAS)** letter, and apply for a UK Student visa and accommodation.\n- **English proficiency options:** International applicants generally require the equivalent of **IELTS 6.0** for undergraduate Level 4–6 study (exemptions apply for UKVI-approved majority English-speaking countries or eligible UK school English qualifications started under age 18). Cumbria also offers its own online **Password English Test** alongside pre-sessional and in-sessional English programmes. International PGCE candidates apply via the UK **Department for Education** website.\n\nThis guide provides general educational information, not financial or UK immigration advice — verify active course fees, deposit rules, and UKVI Student visa requirements directly on cumbria.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.cumbria.ac.uk/study/how-to-apply/',
          'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What English language test does the University of Cumbria accept for international undergraduates?',
        answerEn:
          'The University of Cumbria generally requires the equivalent of IELTS 6.0 for undergraduate Level 4–6 entry (with UKVI majority English-speaking country exemptions), and also offers its own online Password English Test plus pre-sessional English courses.',
        sourceUrls: [
          'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        ],
      },
      {
        questionEn: 'How do international applicants apply for PGCE teacher training at the University of Cumbria?',
        answerEn:
          'While international undergraduate and postgraduate taught applicants apply directly online through cumbria.ac.uk, applicants to PGCE teacher-training courses follow the UK Department for Education application process.',
        sourceUrls: [
          'https://www.cumbria.ac.uk/study/international-students/how-to-apply/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['university-of-cumbria', 'lancaster-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-lancaster-university',
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
    ],
    sources: [
      { label: 'University of Cumbria — About Us', url: 'https://www.cumbria.ac.uk/about/' },
      { label: 'University of Cumbria — Student Life in Lancaster', url: 'https://www.cumbria.ac.uk/student-life/locations/lancaster/' },
      { label: 'University of Cumbria — How to Apply', url: 'https://www.cumbria.ac.uk/study/how-to-apply/' },
      { label: 'University of Cumbria — International Students: How to Apply', url: 'https://www.cumbria.ac.uk/study/international-students/how-to-apply/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Cumbria Lancaster admission',
      'University of Cumbria IELTS Password English Test',
      'University of Cumbria international CAS application',
    ],
  },

  // ── 2. UK & Ireland — Lancaster & Morecambe College ───────────────────────
  {
    slug: 'lancaster-and-morecambe-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Lancaster & Morecambe College Admission Guide',
    descriptionEn:
      'Lancaster & Morecambe College: Level 4–5 Pearson HNC/HND courses (£5,750/course via The Lakes College), T Levels, and apprenticeships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Institution & campus', value: 'Lancaster & Morecambe College, Morecambe Road, Lancaster, LA1 2TY, England, UK' },
      { label: 'Higher Education (HNC/HND)', value: 'Level 4/5 Pearson-awarded courses delivered with The Lakes College at £5,750.00 per course' },
      { label: 'Apprenticeship network', value: 'Links to 700+ regional employers across 30 occupational areas (Levels 2–4)' },
      { label: 'Progression & partnerships', value: 'Over 90% positive progression to work or higher study; Morecambe Bay Curriculum with Lancaster University' },
    ],
    sections: [
      {
        headingEn: 'Higher Education HNC/HND routes, Pearson validation, and published £5,750 fee',
        bodyEn:
          'Operating from **Morecambe Road, Lancaster (LA1 2TY)** with more than 50 years of technical, professional, and creative training, **Lancaster & Morecambe College (LMC)** provides local Higher Education alongside vocational and T Level pathways.\n\n- **Level 4–5 HNC/HND provision:** LMC partners with **The Lakes College** to deliver **Pearson**-awarded Higher Education courses at a published fee of **£5,750.00 per course**.\n- **Published HE subjects (September 2027 intake):** Offerings include full-time 1-year **Business HNC (Level 4)**, **Fine Art HNC (Level 4)**, **Fine Art HND (Level 5)**, **Public Services HNC (Level 4)**, and **Community Sport & Physical Activity HNC (Level 4)**, plus 2-year **Sport HND (Level 5)** and 2-year part-time **Engineering HNC (Level 4)**.\n- **Regional collaboration:** LMC collaborates with **Lancaster University** on the place-based **Morecambe Bay Curriculum** and reports that more than 90% of learners progress positively into work or further and higher study.',
        sourceUrls: [
          'https://www.lmc.ac.uk/about',
          'https://www.lmc.ac.uk/courses/higher-education',
        ],
      },
      {
        headingEn: 'Apprenticeship tracks, employer matching, and residency verification',
        bodyEn:
          'Beyond classroom-based Higher Education and full-time technical courses, LMC runs **Level 2, Level 3, and Level 4 Apprenticeships** linked with over **700 local employers** across **30 occupational areas**.\n\n- **Two ways to apply for apprenticeships:** Candidates can either apply for a listed apprenticeship programme (such as **AAT Accounting Levels 2–4**, **Business Administrator Level 3**, **Carpentry & Joinery Levels 2–3**, **Early Years Levels 2–3**, **Engineering Maintenance Technician Level 3**, or **Fire Emergency & Security Systems Technician Level 3**) so LMC’s Engagement Team can match them with a local employer, or apply directly to an advertised employer vacancy.\n- **UK residency & funding:** Full-time FE, apprenticeship, and partner-validated HE routes primarily serve UK-eligible learners; prospective overseas applicants should confirm UK residency status, Student Finance eligibility, and whether visa sponsorship applies directly with LMC before submitting an enquiry.\n\nThis guide provides general educational information, not financial or UK immigration advice — verify active start dates, Pearson course entry rules, and fee funding directly on lmc.ac.uk.',
        sourceUrls: [
          'https://www.lmc.ac.uk/about',
          'https://www.lmc.ac.uk/courses/apprenticeship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much do Higher Education HNC and HND courses cost at Lancaster & Morecambe College?',
        answerEn:
          'Lancaster & Morecambe College publishes a fee of £5,750.00 per course for its Pearson-awarded Higher Education HNC (Level 4) and HND (Level 5) programmes delivered in partnership with The Lakes College.',
        sourceUrls: [
          'https://www.lmc.ac.uk/courses/higher-education',
        ],
      },
      {
        questionEn: 'Can applicants join an LMC apprenticeship without already having an employer?',
        answerEn:
          'Yes. LMC states that applicants can either apply for a listed apprenticeship course so the college’s Engagement Team can match them with a local employer, or apply directly to a specific advertised apprenticeship vacancy.',
        sourceUrls: [
          'https://www.lmc.ac.uk/courses/apprenticeship',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels'],
    relatedCollegeSlugs: ['lancaster-and-morecambe-college', 'lancaster-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-lancaster-university',
      'university-of-cumbria-lancaster-admission-guide',
    ],
    sources: [
      { label: 'Lancaster & Morecambe College — About Us', url: 'https://www.lmc.ac.uk/about' },
      { label: 'Lancaster & Morecambe College — Higher Education Courses', url: 'https://www.lmc.ac.uk/courses/higher-education' },
      { label: 'Lancaster & Morecambe College — Apprenticeship Courses', url: 'https://www.lmc.ac.uk/courses/apprenticeship' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Lancaster and Morecambe College HNC HND fees',
      'LMC Lancaster apprenticeships admission',
      'Lancaster higher education college UK',
    ],
  },

  // ── 3. Europe — CentraleSupélec (Gif-sur-Yvette, France) ──────────────────
  {
    slug: 'centralesupelec-paris-saclay-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'CentraleSupélec Paris-Saclay Admission Guide',
    descriptionEn:
      'CentraleSupélec (Gif-sur-Yvette): international BEng double degrees, English-taught MSc in AI & ESSEC DataSciences (M1/M2), and campuses.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Headquarters & campuses', value: '3 Rue Joliot Curie, 91190 Gif-sur-Yvette (Paris-Saclay), plus Metz, Rennes, Reims & Paris Sébastienne Guyot (opening Feb 2027)' },
      { label: 'Scale & research', value: 'Public engineering school co-founding Université Paris-Saclay (2020); 5,000+ students (3,800 engineering), 18 research units, 170+ partners' },
      { label: 'International Bachelors', value: 'International double/joint degrees with McGill, CityU HK, Korea Univ., ESSEC, Sciences Po & BITS Pilani (4-yr English CS & AI)' },
      { label: 'English-taught MSc entry', value: '1-year M2 (after 4-yr Bachelor / 240 ECTS or Master’s) or 2-year M1+M2 tracks; 2027 intake open' },
    ],
    sections: [
      {
        headingEn: 'Paris-Saclay headquarters, urban Paris campus, and international Bachelor double degrees',
        bodyEn:
          '**CentraleSupélec** is a French public engineering school headquartered on the Paris-Saclay plateau (**3 Rue Joliot Curie, 91190 Gif-sur-Yvette**) that co-founded **Université Paris-Saclay** in **2020**.\n\n- **Institutional footprint:** CentraleSupélec enrols over **5,000 students** (including **3,800 engineering students**), hosts **18 research units**, maintains more than **170 global partnerships**, and operates campuses in **Paris-Saclay, Metz, Rennes, and Reims**, plus the **5,700 m² Sébastienne Guyot urban campus** in southern Paris (housing the DATAIA Institute and scheduled to open in **February 2027**).\n- **International undergraduate double degrees:** Alongside French-taught engineering tracks, CentraleSupélec lists international Bachelor double and joint programmes with **McGill University**, **CityU Hong Kong**, **Korea University**, **ESSEC** (AI, Data & Management Sciences), **ESSEC & Sciences Po** (Bachelor HEPTA), and **BITS Pilani** (including the **4-year English-taught** Bachelor in Computer Science & AI dual degree spending Years 1–2 and a summer term at BITS Pilani before Years 3–4 at CentraleSupélec in France).',
        sourceUrls: [
          'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence',
          'https://www.centralesupelec.fr/en/paris-campus-sebastienne-guyot',
        ],
      },
      {
        headingEn: 'English-taught MSc in AI and ESSEC joint DataSciences & Business Analytics routes',
        bodyEn:
          'At the Master’s level (French **bac+5**), CentraleSupélec admits international and French candidates into English-taught Master of Science programmes across **M1** (2-year entry) and **M2** (1-year direct entry), with **2027 intake applications open**.\n\n- **MSc in Artificial Intelligence Applied to Society:** Delivered in English over **1 year (M2)** for candidates holding a 4-year Bachelor’s degree (**240 ECTS**) or a Master’s degree with sufficient scientific preparation, or over **2 years (M1 + M2)** for applicants who have fewer than 240 ECTS or need foundational scientific coursework.\n- **MSc in DataSciences and Business Analytics (with ESSEC):** A hybrid 1- or 2-year English-taught programme drawing roughly 50% engineering/math/CS backgrounds and 50% economics/management backgrounds, with up to 18 advanced electives. CentraleSupélec enforces a strict **platform split**: candidates pursuing a degree at a **non-French** university apply through the **CentraleSupélec platform**, whereas candidates studying at a **French** higher education institution apply through the **ESSEC platform**.\n\nThis guide provides general educational information, not financial or French immigration advice — verify active tuition schedules, Campus France/Études en France obligations, and French student visa rules directly on centralesupelec.fr.',
        sourceUrls: [
          'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence',
          'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platform do candidates use for the CentraleSupélec–ESSEC MSc in DataSciences and Business Analytics?',
        answerEn:
          'Candidates currently pursuing a degree outside France apply via the CentraleSupélec platform, while candidates studying at a French higher education institution must apply via the ESSEC platform.',
        sourceUrls: [
          'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics',
        ],
      },
      {
        questionEn: 'Who qualifies for the 1-year M2 track versus the 2-year M1+M2 track in CentraleSupélec’s MSc in AI?',
        answerEn:
          'Candidates holding a 4-year Bachelor’s degree (240 ECTS) or a Master’s degree with a sufficient scientific background may complete the MSc in AI in one year (M2); candidates below 240 ECTS or needing additional scientific preparation enter at the first-year M1 level.',
        sourceUrls: [
          'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['centralesupelec', 'universite-paris-saclay'],
    relatedGuideSlugs: [
      'universite-paris-saclay-admission-guide',
      'how-to-study-in-france-complete-guide',
    ],
    sources: [
      { label: 'CentraleSupélec — Bachelor CS & AI (School Profile)', url: 'https://www.centralesupelec.fr/en/programmes/bachelor-computer-science-and-artificial-intelligence' },
      { label: 'CentraleSupélec — Paris Campus (Sébastienne Guyot)', url: 'https://www.centralesupelec.fr/en/paris-campus-sebastienne-guyot' },
      { label: 'CentraleSupélec — MSc in Artificial Intelligence Applied to Society', url: 'https://www.centralesupelec.fr/en/programmes/master-science-artificial-intelligence' },
      { label: 'CentraleSupélec — MSc in DataSciences and Business Analytics', url: 'https://www.centralesupelec.fr/en/programmes/msc-datasciences-and-business-analytics' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'CentraleSupelec admission guide Gif-sur-Yvette',
      'CentraleSupelec MSc AI ESSEC DataSciences apply',
      'CentraleSupelec BITS Pilani McGill double degree',
    ],
  },

  // ── 4. Europe — ENS Paris-Saclay (Gif-sur-Yvette, France) ─────────────────
  {
    slug: 'ens-paris-saclay-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'ENS Paris-Saclay Admission Guide',
    descriptionEn:
      'ENS Paris-Saclay (Gif-sur-Yvette): 1st-year Competitive Exam (2nd-year exam abolished Sep 2025), Master file admission, and French rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & location', value: 'École normale supérieure Paris-Saclay, 4, avenue des Sciences, 91190 Gif-sur-Yvette, France' },
      { label: 'Academic profile', value: 'Only ENS uniting science, engineering, social sciences, and design; 80% of normalien students pursue a PhD' },
      { label: 'Entry pathways', value: '1st-year Competitive Examination (civil-servant status) OR Master/diploma admission on file from L2/L3 (normalien-student status)' },
      { label: 'Language requirement', value: 'Strong French proficiency is essential to follow courses taught in French' },
    ],
    sections: [
      {
        headingEn: 'Research-led normalien diploma across science, engineering, social sciences, and design',
        bodyEn:
          'Located at **4, avenue des Sciences, 91190 Gif-sur-Yvette**, **École normale supérieure Paris-Saclay (ENS Paris-Saclay)** trains future university professors, researchers, senior civil servants, and private-sector specialists.\n\n- **Multidisciplinary niche:** ENS Paris-Saclay notes that it is the **only ENS** bringing together **science, engineering, the social sciences, and design**, with master-level admission tracks also listing **Languages (English)** and **Humanities and Social Sciences (SHS)**.\n- **Research & doctoral orientation:** Students build personalised study paths from the final undergraduate year through the doctoral level with individual academic supervision and laboratory internships in France or abroad; **80% of normalien students** continue on to a **Ph.D.**',
        sourceUrls: [
          'https://ens-paris-saclay.fr/en/school-higher-education-and-research',
          'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay',
          'https://ens-paris-saclay.fr/en/application/master-admission-file',
        ],
      },
      {
        headingEn: 'Competitive Exam reform (Sep 2025), normalien-student file route, and international French rule',
        bodyEn:
          'ENS Paris-Saclay recruits degree candidates through two distinct administrative statuses that share the same academic training and pedagogical follow-up:\n\n- **First-year Competitive Examination (civil-servant status):** Candidates entering Year 1 via the competitive entrance exam obtain **normalien civil-servant** status and join a teaching and research department. Under **Ministry of Higher Education, Research, and Innovation (MESR) Official Bulletin No. 32 of 28 August 2025**, the **second-year competitive entrance exam was abolished on 1 September 2025** — second-year entry is now available strictly through the student application-on-file pathway.\n- **Admission on file (normalien-student status):** High-achieving students in **L2** (for Year 1 entry) or **L3** (for Year 2 entry) — or international equivalents — apply on academic record (plus an oral admission test if required) to prepare the ENS Paris-Saclay diploma. Normalien-students receive identical academic supervision but are **not paid civil servants** and carry **no 10-year public-service commitment**.\n- **International applicants & French proficiency:** Foreign applicants follow degree-level Bachelor, Master, or Ph.D. tracks (exchange candidates apply via their home institution). ENS Paris-Saclay explicitly cautions that a **good level of French is mandatory** for French-taught coursework.\n\nThis guide provides general educational information, not financial or French immigration advice — verify active competitive exam calendars, application-on-file dates, and French visa rules on ens-paris-saclay.fr.',
        sourceUrls: [
          'https://ens-paris-saclay.fr/en/application/competitive-admission',
          'https://ens-paris-saclay.fr/en/application/master-admission-file',
          'https://ens-paris-saclay.fr/en/application-international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does ENS Paris-Saclay still hold a second-year competitive entrance exam?',
        answerEn:
          'No. ENS Paris-Saclay states that the second-year competitive entrance exam was abolished on 1 September 2025 under MESR Official Bulletin No. 32 of 28 August 2025; second-year entry now runs exclusively through the application-on-file student pathway.',
        sourceUrls: [
          'https://ens-paris-saclay.fr/en/application/competitive-admission',
        ],
      },
      {
        questionEn: 'How does normalien-student status differ from civil-servant normalien status at ENS Paris-Saclay?',
        answerEn:
          'Normalien-students recruited on academic file receive the same ENS Paris-Saclay diploma training and faculty supervision as civil-servant normaliens, but they are not recruited as paid civil servants and are not bound by the ten-year public-service commitment.',
        sourceUrls: [
          'https://ens-paris-saclay.fr/en/application/master-admission-file',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ens-paris-saclay', 'universite-paris-saclay'],
    relatedGuideSlugs: [
      'universite-paris-saclay-admission-guide',
      'campus-france-application-process',
    ],
    sources: [
      { label: 'ENS Paris-Saclay — Higher Education and Research', url: 'https://ens-paris-saclay.fr/en/school-higher-education-and-research' },
      { label: 'ENS Paris-Saclay — Studying at ENS Paris-Saclay', url: 'https://ens-paris-saclay.fr/en/studying-ens-paris-saclay' },
      { label: 'ENS Paris-Saclay — Competitive Admission', url: 'https://ens-paris-saclay.fr/en/application/competitive-admission' },
      { label: 'ENS Paris-Saclay — Master: Admission on File', url: 'https://ens-paris-saclay.fr/en/application/master-admission-file' },
      { label: 'ENS Paris-Saclay — Application for International Students', url: 'https://ens-paris-saclay.fr/en/application-international-students' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'ENS Paris-Saclay admission guide',
      'ENS Paris-Saclay normalien student file application',
      'ENS Paris-Saclay international students Gif-sur-Yvette',
    ],
  },

  // ── 5. Europe — Laurea University of Applied Sciences (Espoo, Finland) ────
  {
    slug: 'laurea-university-of-applied-sciences-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Laurea University of Applied Sciences Guide',
    descriptionEn:
      'Laurea UAS (Espoo Leppävaara & Otaniemi): Studyinfo.fi Joint Application (7–21 Jan 2027), EUR 9,500/11,000 fees, and YKI scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Espoo campuses', value: 'Leppävaara (near Sello Shopping Centre) & Otaniemi (Northern Tapiola, Espoo), plus Tikkurila, Hyvinkää, Porvoo & Lohja' },
      { label: 'Study fields', value: 'Social Service & Nursing; Service Business (Hospitality, Cosmetics, Security); Business Management, Legal Expertise & IT' },
      { label: 'Joint Application window', value: '7–21 January 2027 via Studyinfo.fi (Master’s UAS also requires 24 months post-graduation work experience)' },
      { label: 'Non-EU/EEA tuition & aid', value: 'EUR 9,500/yr Bachelor’s (3.5 yrs) & EUR 11,000/yr Master’s (1.5–2.5 yrs); up to 15% scholarship for 60 cr/yr or YKI A2/B2' },
    ],
    sections: [
      {
        headingEn: 'Espoo campuses (Leppävaara and Otaniemi), study fields, and Joint Application eligibility',
        bodyEn:
          '**Laurea University of Applied Sciences** operates two campuses in **Espoo** — **Leppävaara** (near Sello Shopping Centre, reached by train and bus) and **Otaniemi** (in Northern Tapiola’s innovation hub, reached by metro and bus) — alongside campuses in Tikkurila, Hyvinkää, Porvoo, and Lohja.\n\n- **Three core study fields:** Laurea delivers Bachelor’s and Master’s (UAS) degrees in **Social Service and Nursing** (Nursing, Physiotherapy, Social Services, Correctional Services — subject to health/functional capacity requirements for placements), **Service Business** (Hospitality Management, Beauty & Cosmetics, Safety, Security & Risk Management), and **Business Management, Legal Expertise & Information Technology** (including Cyber Security and Developing Digital Services BIT).\n- **Studyinfo.fi Joint Application (7–21 January 2027):** Bachelor’s applicants qualify via the **Finnish Matriculation Examination**, **IB**, **European Baccalaureate (EB)**, **RP/DIA**, Finnish vocational upper-secondary qualifications (120 credits / 180 competence points), or an eligible foreign higher-education qualification. **Master’s (UAS)** candidates must hold a Bachelor’s or Master’s degree **plus at least 24 months (two years)** of subsequent work experience gained after graduation.',
        sourceUrls: [
          'https://www.laurea.fi/en/about-us/campuses/',
          'https://www.laurea.fi/en/education/',
          'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/',
        ],
      },
      {
        headingEn: 'Non-EU/EEA tuition schedule, first-year payment terms, and YKI/credit scholarships',
        bodyEn:
          'Degrees taught in **Finnish** carry **no tuition fees**, while non-EU/EEA students admitted to **English-taught** degrees without an exemption document pay annual tuition:\n\n- **Published annual fees:** **EUR 9,500 per academic year** (EUR 4,750/semester) for Bachelor’s programmes (normal duration **3.5 years**) and **EUR 11,000 per academic year** (EUR 5,500/semester) for Master’s programmes (normal duration **1.5–2.5 years**). The academic year runs **1 August–31 July**.\n- **Payment & registration rule:** First-year and transfer students must pay the **full first-year tuition** by the study-place acceptance deadline (admission stays conditional until eligibility and payment are confirmed); continuing students may pay per semester by **31 July** (autumn) and **31 December** (spring). Losing study entitlement due to non-payment carries a **EUR 50** restoration processing fee.\n- **Up to 15% scholarship:** Tuition-paying students (excluding tailor-made programmes) may apply for a scholarship of **up to 15% of the annual tuition fee** by completing at least **60 programme credits** in the preceding academic year, or as a one-time award upon passing the **YKI Finnish language test** at basic (**A2**) or intermediate (**B2**) level.\n\nThis guide provides general educational information, not financial or Finnish immigration advice — verify active Studyinfo.fi deadlines, Migri residence-permit proof of funds, and exemption documents on laurea.fi.',
        sourceUrls: [
          'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much work experience is required for a Master’s (UAS) degree at Laurea?',
        answerEn:
          'Applicants to Laurea Master’s (UAS) degree programmes must hold a completed Bachelor’s or Master’s degree plus at least two years (24 months) of relevant work experience acquired after their graduation date.',
        sourceUrls: [
          'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/',
        ],
      },
      {
        questionEn: 'How can non-EU/EEA students earn a tuition scholarship at Laurea University of Applied Sciences?',
        answerEn:
          'Tuition-paying students (outside tailor-made programmes) can apply for up to 15% off annual tuition by completing at least 60 programme credits in the previous academic year or by passing the YKI Finnish language test at level A2 or B2 (each YKI level paid once).',
        sourceUrls: [
          'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['finnish-matriculation-exam', 'yki-finland'],
    relatedCollegeSlugs: ['laurea-university-of-applied-sciences', 'aalto-university'],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
    ],
    sources: [
      { label: 'Laurea UAS — Campuses', url: 'https://www.laurea.fi/en/about-us/campuses/' },
      { label: 'Laurea UAS — Education & Study Fields', url: 'https://www.laurea.fi/en/education/' },
      { label: 'Laurea UAS — Joint Application', url: 'https://www.laurea.fi/en/education/apply-to-laurea/joint-application/' },
      { label: 'Laurea UAS — Tuition Fees and Scholarships', url: 'https://www.laurea.fi/en/education/apply-to-laurea/tuition-fees-and-scholarships/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Laurea University of Applied Sciences Espoo admission',
      'Laurea UAS tuition fees 9500 11000 EUR',
      'Laurea Studyinfo joint application YKI scholarship',
    ],
  },

  // ── 6. Europe — Metropolia UAS – Karamalmi Campus (Espoo, Finland) ────────
  {
    slug: 'metropolia-uas-karamalmi-espoo-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Metropolia UAS Karamalmi Espoo Admission Guide',
    descriptionEn:
      'Metropolia UAS Karamalmi (Espoo): Studyinfo.fi Joint & Separate Application dates (2027), EUR 11,500–12,500 fees, and Finnish scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & city', value: 'Metropolia UAS — Karamalmi Campus, Espoo (technology & business hub; sister campuses in Helsinki & Vantaa)' },
      { label: '2027 Joint Application', value: 'Spring Joint I: 7–21 Jan 2027 (3 pm Finnish time); Autumn Joint: 30 Aug–9 Sep 2027 (up to 6 programmes via Studyinfo.fi)' },
      { label: 'Rolling Separate Application', value: 'Twice yearly: 1 December–31 March and 1 April–31 July (11:59 pm Finnish time)' },
      { label: 'Post-July 2027 tuition', value: 'EUR 11,500–12,000/yr Bachelor’s & EUR 12,500/yr Master’s for non-EU/EEA entrants; Finnish-test scholarships' },
    ],
    sections: [
      {
        headingEn: 'Karamalmi Campus in Espoo and Metropolia’s Joint vs. Separate Application routes',
        bodyEn:
          '**Metropolia University of Applied Sciences** anchors its **technology and business** operations at **Karamalmi Campus in Espoo**, complementing Arabia and Myllypuro campuses in Helsinki and Myyrmäki campus in Vantaa across four broad domains: Technology, Business, Health Care & Social Services, and Culture.\n\n- **National Joint Application (Studyinfo.fi):** Applicants can select **up to six (6)** Finnish higher-education degree programmes on one form, subject to Finland’s **one-study-place-per-term** provision (excluding transfers). Published 2027 windows are **Spring Joint Application I (7–21 January 2027 at 3 pm local time)** for English-taught degrees and **Autumn Joint Application (30 August–9 September 2027 at 3 pm local time)** for Finnish and English offerings.\n- **Rolling Separate Application:** To supplement entrance-exam selection with alternative admission methods, Metropolia runs a rolling **Separate Application for International Degree Programmes** twice yearly — **1 December–31 March** and **1 April–31 July** (closing 11:59 pm Finnish time; individual programmes may close earlier).',
        sourceUrls: [
          'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus',
          'https://www.metropolia.fi/en/study-at-metropolia/applying',
        ],
      },
      {
        headingEn: 'Post-July 2027 non-EU/EEA tuition rates, exemptions, and Finnish-language scholarships',
        bodyEn:
          'EU/EEA and Swiss citizens (plus holders of qualifying Finnish permanent residence permits Type P/P-EU, Brexit Type SEU/P SEU cards, or temporary protection) are exempt from non-EU tuition when a valid exemption document on **1 August** (autumn start) or **1 January** (spring start) is uploaded to **Studyinfo.fi**.\n\n- **Bachelor’s tuition (starts after 31 July 2027):** **EUR 11,500/year** for most English-taught Bachelor’s tracks — including Information Technology, Robotics Engineering, Smart Automation, Electronics, Mechanical Engineering, Civil Engineering & Building Services, European Business Administration, International Business & Analytics, International Business & Logistics, Industrial Management, Nursing, and Physiotherapy — and **EUR 12,000/year** for **3D Game Art, Game Design, XR Design, and Sustainable Fashion Business Management**.\n- **Master’s tuition (starts after 31 July 2027):** **EUR 12,500/year** across English-taught Master’s tracks including Business Informatics, Business Management, Civil Engineering, Computing in Construction, Behavioral Design, and Advanced Practice Nursing.\n- **Finnish-language scholarships:** Metropolia awards scholarships to non-EU/EEA students based on a **Finnish language level test** completed during the academic year.\n\nThis guide provides general educational information, not financial or Finnish immigration advice — verify active programme availability at Karamalmi Campus, exemption rules, and Migri student residence permits directly on metropolia.fi.',
        sourceUrls: [
          'https://www.metropolia.fi/en/study-at-metropolia',
          'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When are Metropolia’s 2027 Joint Application and Separate Application periods?',
        answerEn:
          'Metropolia lists Spring Joint Application I for 7–21 January 2027 and Autumn Joint Application for 30 August–9 September 2027 on Studyinfo.fi, alongside rolling Separate Applications from 1 December–31 March and 1 April–31 July.',
        sourceUrls: [
          'https://www.metropolia.fi/en/study-at-metropolia/applying',
        ],
      },
      {
        questionEn: 'What are Metropolia’s non-EU/EEA annual tuition fees for studies starting after 31 July 2027?',
        answerEn:
          'Metropolia publishes EUR 11,500/year for most English-taught Bachelor’s programmes (EUR 12,000/year for 3D Game Art, Game Design, XR Design, and Sustainable Fashion Business Management) and EUR 12,500/year for English-taught Master’s degrees.',
        sourceUrls: [
          'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['metropolia-university-of-applied-sciences-karamalmi', 'aalto-university'],
    relatedGuideSlugs: [
      'finland-university-application-portal-studyinfo-explained',
      'laurea-university-of-applied-sciences-admission-guide',
    ],
    sources: [
      { label: 'Metropolia UAS — Karamalmi Campus (Espoo)', url: 'https://www.metropolia.fi/en/about-us/campuses/karamalmi-campus' },
      { label: 'Metropolia UAS — Study at Metropolia', url: 'https://www.metropolia.fi/en/study-at-metropolia' },
      { label: 'Metropolia UAS — How to Apply', url: 'https://www.metropolia.fi/en/study-at-metropolia/applying' },
      { label: 'Metropolia UAS — Tuition Fees for Non-EU/EEA Students', url: 'https://www.metropolia.fi/en/study-at-metropolia/tuition-fees' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Metropolia UAS Karamalmi Espoo admission',
      'Metropolia Finland 2027 tuition fees 11500 12500',
      'Metropolia Separate Application Studyinfo',
    ],
  },

  // ── 7. Canada — College of the North Atlantic – Prince Philip Drive ───────
  {
    slug: 'cna-prince-philip-drive-st-johns-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: "CNA Prince Philip Drive (St. John's) Guide",
    descriptionEn:
      "CNA Prince Philip Drive Campus (St. John's, NL): 6 schools, CAD 30 Canadian online fee, PayMyTuition international workflow, and housing.",
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus address', value: "1 Prince Philip Drive, P.O. Box 1693, St. John's, NL A1C 5P7, Canada (Tel: 709-758-7284)" },
      { label: 'Six academic schools', value: 'Academics/Applied Arts & Tourism; Business & IT; Engineering Technology; Health Sciences; Natural Resources & Industrial Trades; Sustainable Development' },
      { label: 'Canadian application fee', value: 'CAD 30 non-refundable online application fee (on-campus, blended, and asynchronous online options)' },
      { label: 'Student housing partners', value: 'No on-campus residence at Prince Philip Drive; partners with SpacesShared & Memorial University Student Residences' },
    ],
    sections: [
      {
        headingEn: "St. John's Prince Philip Drive campus, six schools, and Memorial University housing access",
        bodyEn:
          'Located at **1 Prince Philip Drive (P.O. Box 1693, St. John’s, NL A1C 5P7)** in Newfoundland and Labrador’s capital city, **College of the North Atlantic’s (CNA) Prince Philip Drive Campus** delivers hands-on labs, workshops, and credential pathways spanning academic upgrading through diplomas and bachelor’s-level study across **on-campus, blended, and asynchronous online** modes.\n\n- **Six academic schools:** CNA organises instruction across the **School of Academics, Applied Arts & Tourism**, **School of Business & Information Technology**, **School of Engineering Technology**, **School of Health Sciences**, **School of Natural Resources & Industrial Trades**, and **School of Sustainable Development**.\n- **Housing partnerships in St. John’s:** Prince Philip Drive does **not** operate its own on-campus residence. Instead, CNA partners with **Memorial University Student Residences** (allowing eligible CNA students to apply for Paton College, Macpherson College, or Burton’s Pond Apartments via housing@mun.ca) and with **SpacesShared** for homesharing.',
        sourceUrls: [
          'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive',
          'https://www.cna.nl.ca/admissions/',
          'https://www.cna.nl.ca/programs-courses/our-schools',
        ],
      },
      {
        headingEn: 'Canadian CAD 30 online application and international PayMyTuition / IRCC steps',
        bodyEn:
          'CNA provides separate step-by-step admissions hubs for domestic Canadian learners and international students planning study in Newfoundland and Labrador:\n\n- **Canadian applicants:** Confirm programme-specific entrance prerequisites in the CNA Program Guide, then apply online via cna.nl.ca with a **CAD 30 non-refundable application fee**. Dedicated portals cover tuition regulations, miscellaneous fees, transfer guides, and refund policies.\n- **International applicants:** Review age, academic, and English-language eligibility alongside **Estimated Program Costs**, tuition payment instructions via **PayMyTuition**, and CNA’s **Visa & Study Permits** notice tracking active **Immigration, Refugees and Citizenship Canada (IRCC)** announcements before applying.\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active programme availability at Prince Philip Drive, tuition tables, and IRCC study-permit rules directly on cna.nl.ca and canada.ca.',
        sourceUrls: [
          'https://www.cna.nl.ca/admissions/canadian-students',
          'https://www.cna.nl.ca/admissions/international-students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: "Does CNA's Prince Philip Drive campus in St. John's have on-campus student housing?",
        answerEn:
          'No. CNA notes that Prince Philip Drive does not have its own on-campus housing, but CNA partners with Memorial University Student Residences (Paton College, Macpherson College, and Burton’s Pond Apartments) and with SpacesShared for homesharing.',
        sourceUrls: [
          'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive',
        ],
      },
      {
        questionEn: 'What is the online application fee for Canadian students applying to College of the North Atlantic?',
        answerEn:
          'CNA lists a CAD 30 non-refundable application fee for Canadian students applying online after confirming programme entrance requirements.',
        sourceUrls: [
          'https://www.cna.nl.ca/admissions/canadian-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['college-of-the-north-atlantic-st-johns', 'memorial-university-of-newfoundland'],
    relatedGuideSlugs: [
      'college-of-the-north-atlantic-admission-guide',
      'memorial-university-newfoundland-international-guide',
    ],
    sources: [
      { label: 'CNA — Prince Philip Drive Campus (St. John’s)', url: 'https://www.cna.nl.ca/explore-our-campuses/prince-philip-drive' },
      { label: 'CNA — Admissions Overview', url: 'https://www.cna.nl.ca/admissions/' },
      { label: 'CNA — Canadian Students Admissions', url: 'https://www.cna.nl.ca/admissions/canadian-students' },
      { label: 'CNA — International Students Admissions', url: 'https://www.cna.nl.ca/admissions/international-students' },
      { label: 'CNA — Explore Our Six Schools', url: 'https://www.cna.nl.ca/programs-courses/our-schools' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'CNA Prince Philip Drive St Johns admission',
      'College of the North Atlantic St Johns housing MUN',
      'CNA Newfoundland international PayMyTuition',
    ],
  },

  // ── 8. Middle East — Higher Colleges of Technology – Al Ain Campuses ──────
  {
    slug: 'hct-al-ain-campuses-admission-guide',
    category: 'admissions',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'HCT Al Ain Campuses Admission Guide (UAE)',
    descriptionEn:
      'Higher Colleges of Technology Al Ain (Zakhir & Falaj Hazaa): Bachelor & Diploma programmes, NAPO/HCT application windows, and EmSAT/IELTS.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Al Ain campus sites', value: 'HCT-Al Ain Campuses: Zakhir Campus & Falaj Hazaa Campus, Al Ain, UAE' },
      { label: 'Zakhir Campus tracks', value: 'Education (BEd Early Childhood, Teaching Assistant Diploma), Engineering Tech (BMechEngTech) & Health Sciences' },
      { label: 'Falaj Hazaa & CIS tracks', value: 'Business (Accounting, Finance, Tourism, HRM, Marketing) & CIS (Bachelor of IT, Applied Digital Transformation Diploma)' },
      { label: 'Admission portal & tests', value: 'NAPO & HCT Portal (OneHCT 800663428); EmSAT and IELTS at HCT-approved test centres' },
    ],
    sections: [
      {
        headingEn: 'Zakhir and Falaj Hazaa campuses and degree tracks in Al Ain',
        bodyEn:
          'Within the UAE’s federal **Higher Colleges of Technology (HCT)** network, **HCT-Al Ain** operates two distinct campuses — **Zakhir Campus** and **Falaj Hazaa Campus** — offering career-aligned Bachelor’s and competency-based Diploma credentials.\n\n- **Zakhir Campus offerings:** Publishes degrees across **Education** (Bachelor of Education in Early Childhood and Diploma in Teaching Assistant), **Engineering Technology & Science** (including Bachelor of Mechanical Engineering Technology), and **Health Sciences**.\n- **Computer Information Science & Business at Al Ain:** Delivers the **Bachelor of Information Technology** and two-year **Diploma in Applied Digital Transformation**, while **Falaj Hazaa Campus** delivers HCT Business Bachelor’s tracks in **Accounting, Finance, Tourism Management, Human Resource Management, and Marketing**.',
        sourceUrls: [
          'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
          'https://hct.ac.ae/en/programs/business/',
        ],
      },
      {
        headingEn: 'NAPO/HCT Portal admission windows, Grade 12 / National Service tracks, and EmSAT/IELTS',
        bodyEn:
          'HCT opens admissions to current Grade 12 graduates, students returning from UAE National Service, and prior high school graduates, alongside summer course offerings spanning over 300 courses.\n\n- **Published Fall 2026 schedule:** Applications ran from **29 October 2025 to 7 August 2026**, with admission announcements for newly admitted Academic Year 2026/2027 students starting in the **first week of August 2026** through the first day of classes (**24 August 2026**).\n- **Assessment & portal links:** Prospective applicants coordinate applications through the UAE **National Admissions and Placement Office (NAPO)** and the **HCT Portal** (support via OneHCT toll-free **800663428** or communication@hct.ac.ae), referencing **EmSAT** and **IELTS** requirements at HCT-approved English language test centres. Non-Emirati and international applicants should verify seat availability, tuition rules, and UAE student visa sponsorship via HCT’s International Admissions portal.\n\nThis guide provides general educational information, not financial or UAE immigration advice — verify active academic-year deadlines, campus-specific programme availability, and NAPO admission rules directly on hct.ac.ae.',
        sourceUrls: [
          'https://hct.ac.ae/en/admissions/',
          'https://hct.ac.ae/en/campuses/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which two HCT campuses operate in Al Ain?',
        answerEn:
          'Higher Colleges of Technology operates the Zakhir Campus and the Falaj Hazaa Campus in Al Ain, offering Bachelor’s and Diploma degrees across Education, Engineering Technology & Science, Health Sciences, Computer Information Science, and Business.',
        sourceUrls: [
          'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/',
          'https://hct.ac.ae/en/programs/business/',
        ],
      },
      {
        questionEn: 'What English and placement tests are linked on HCT’s Admissions page?',
        answerEn:
          'HCT’s Admissions hub links directly to the National Admissions and Placement Office (NAPO), EmSAT, IELTS Testing, and HCT Approved English Language Test Centres.',
        sourceUrls: [
          'https://hct.ac.ae/en/admissions/',
        ],
      },
    ],
    relatedExamSlugs: ['emsat', 'ielts'],
    relatedCollegeSlugs: ['higher-colleges-of-technology-al-ain', 'united-arab-emirates-university'],
    relatedGuideSlugs: [
      'higher-colleges-of-technology-uae-admission-guide',
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
    ],
    sources: [
      { label: 'HCT — Al Ain Campuses (Zakhir & Falaj Hazaa)', url: 'https://hct.ac.ae/en/campuses/hct-al-ain-campuses/' },
      { label: 'HCT — Admissions & Dates', url: 'https://hct.ac.ae/en/admissions/' },
      { label: 'HCT — Business Programmes', url: 'https://hct.ac.ae/en/programs/business/' },
      { label: 'HCT — Campuses Overview', url: 'https://hct.ac.ae/en/campuses/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'HCT Al Ain Campuses Zakhir Falaj Hazaa',
      'Higher Colleges of Technology Al Ain admission NAPO',
      'HCT UAE EmSAT IELTS programmes',
    ],
  },

  // ── 9. USA — Rutgers University–Newark (New Jersey) ───────────────────────
  {
    slug: 'rutgers-university-newark-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Rutgers University–Newark Admission Guide',
    descriptionEn:
      'Rutgers University–Newark (NJ): 6 schools, Nov 1 Early Action / Dec 1 Regular Decision, Rutgers App vs Common App, and tuition figures.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & campus', value: 'Rutgers University–Newark (Rutgers, The State University of New Jersey), Newark, NJ, USA (MSCHE-accredited)' },
      { label: 'Six schools & scale', value: 'Arts & Sciences, Graduate School–Newark, Rutgers Business School, Rutgers Law School, Criminal Justice, Public Affairs & Admin (13:1 ratio)' },
      { label: 'Key application dates', value: 'First-Year: Nov 1 (Early Action) & Dec 1 (Regular Decision); Transfer: Oct 1 (Spring) & Feb 1 (Fall)' },
      { label: 'Typical 2025–26 UG tuition', value: 'USD 14,933 in-state tuition only (USD 33,444 on-campus total); USD 35,758 out-of-state (USD 54,269 on-campus)' },
    ],
    sections: [
      {
        headingEn: 'Six academic schools, urban research scale, and typical 2025–2026 costs',
        bodyEn:
          '**Rutgers University–Newark** is an urban research campus of **Rutgers, The State University of New Jersey**, offering **40+ undergraduate majors** and **50+ graduate and professional programmes** with a **13:1 student-to-faculty ratio** and **99% of professors** holding Ph.D. or J.D. degrees.\n\n- **Six schools and colleges:** Academic units comprise the **School of Arts and Sciences–Newark**, **Graduate School–Newark**, **Rutgers Business School–Newark**, **Rutgers Law School**, **School of Criminal Justice**, and **School of Public Affairs and Administration**.\n- **Research & financial aid profile:** Principal investigators led over **400 active externally funded grants** totalling more than **USD 150 million** in FY2025, awarding **70+ doctorates** per year. Almost **84% of enrolled students** (89% of undergraduates; 72% of graduates) receive financial aid, with average awards of **USD 17,195** (undergraduate) and **USD 25,554** (graduate).\n- **Published 2025–2026 undergraduate costs:** Typical annual tuition-only charges are **USD 14,933 (in-state)** and **USD 35,758 (out-of-state)**, with full annual budgets (tuition, fees, room, and board) listed at **USD 23,983** in-state commuter / **USD 33,444** in-state on-campus and **USD 44,763** out-of-state commuter / **USD 54,269** out-of-state on-campus.',
        sourceUrls: [
          'https://www.newark.rutgers.edu/academics',
          'https://www.newark.rutgers.edu/academics/schools-colleges',
          'https://www.newark.rutgers.edu/meet-rutgers-newark/newark-numbers',
        ],
      },
      {
        headingEn: 'Rutgers Application vs. Common App, holistic review, and transfer rules',
        bodyEn:
          'Rutgers evaluates undergraduate candidates through **holistic review** considering high school academic strength, essay, extracurricular activities, and school choice.\n\n- **Platform rules:** First-year domestic and international applicants may choose **either** the **Rutgers Application** or the **Common App** — submitting on **one platform only**. **All transfer applicants must use the Rutgers Application** (Common App is for first-year applicants only).\n- **Deadlines:** **1 November** (Early Action first-year), **1 December** (Regular Decision first-year), **1 October** (Spring transfer), and **1 February** (Fall transfer). Current Rutgers undergraduates switching schools use the **School-to-School Application**, while former Rutgers undergraduates use the **Re-Enrollment Application**.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active tuition boards, campus-specific decision dates, and F-1 visa steps directly on newark.rutgers.edu and admissions.rutgers.edu.',
        sourceUrls: [
          'https://admissions.rutgers.edu/apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can transfer applicants use the Common App to apply to Rutgers University–Newark?',
        answerEn:
          'No. Rutgers specifies that the Common Application is strictly for first-year applicants; all transfer applicants must apply through the Rutgers Application by 1 October (Spring) or 1 February (Fall).',
        sourceUrls: [
          'https://admissions.rutgers.edu/apply',
        ],
      },
      {
        questionEn: 'What are the six schools at Rutgers University–Newark?',
        answerEn:
          'Rutgers–Newark houses six schools and colleges: the School of Arts & Sciences–Newark, Graduate School–Newark, Rutgers Business School–Newark, Rutgers Law School, School of Criminal Justice, and School of Public Affairs and Administration.',
        sourceUrls: [
          'https://www.newark.rutgers.edu/academics/schools-colleges',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['rutgers-university-newark', 'new-jersey-institute-of-technology'],
    relatedGuideSlugs: [
      'how-to-get-into-rutgers-university',
      'affordable-ways-to-study-in-usa',
    ],
    sources: [
      { label: 'Rutgers University–Newark — Academics', url: 'https://www.newark.rutgers.edu/academics' },
      { label: 'Rutgers University–Newark — Schools and Colleges', url: 'https://www.newark.rutgers.edu/academics/schools-colleges' },
      { label: 'Rutgers University–Newark — Newark By The Numbers', url: 'https://www.newark.rutgers.edu/meet-rutgers-newark/newark-numbers' },
      { label: 'Rutgers University — How to Apply', url: 'https://admissions.rutgers.edu/apply' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Rutgers University Newark admission guide',
      'Rutgers Newark Early Action Regular Decision deadlines',
      'Rutgers Newark tuition 6 schools',
    ],
  },

  // ── 10. USA — Essex County College (Newark, New Jersey) ───────────────────
  {
    slug: 'essex-county-college-newark-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Essex County College Newark Admission Guide',
    descriptionEn:
      'Essex County College (Newark, NJ): MSCHE-accredited AA/AS/AAS divisions, F-1 IELTS/TOEFL & USD 22,700/55,000/30,000 bank proof, and dates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campuses & accreditation', value: '303 University Ave, Newark, NJ 07102 & West Essex (West Caldwell); MSCHE-accredited since 1974 (reaffirmed 22 June 2023)' },
      { label: 'Six academic divisions', value: 'Biology/Chemistry/Physics; Business; METCS; Nursing & Health Sciences; Humanities & Bilingual Studies; Social Sciences' },
      { label: 'F-1 deadlines & testing', value: 'May 1 (Fall) & August 1 (Spring; no Summer F-1 entry); TOEFL or IELTS + English/math placement test required' },
      { label: 'F-1 financial proof', value: 'USD 22,700 estimated annual cost / personal bank balance, OR sponsor bank statement of USD 55,000 (general F-1 FAQ) / USD 30,000 (U.S. transfer checklist)' },
    ],
    sections: [
      {
        headingEn: 'MSCHE accreditation, Newark and West Essex campuses, and six academic divisions',
        bodyEn:
          '**Essex County College (ECC)** operates its main campus at **303 University Ave, Newark, NJ 07102** and its **West Essex Campus** in West Caldwell, licensed by the New Jersey Commission on Higher Education and accredited since **1974** by the **Middle States Commission on Higher Education (MSCHE)** (reaffirmed **22 June 2023**).\n\n- **Six academic divisions:** ECC organises transfer-oriented **A.A./A.S.** and career-focused **A.A.S./certificate** programmes across **Biology, Chemistry & Physics**, **Business**, **Mathematics, Engineering Technologies & Computer Sciences (METCS)**, **Nursing & Health Sciences**, **Humanities & Bilingual Studies**, and **Social Sciences**.\n- **Domestic enrollment services:** Domestic applicants apply online or in person at Enrollment Services (**Room 4122B**, phone **973-877-3100**), managing registration, transcripts, and tuition rate adjustment forms via **MyECC / Web Services** (allow **8 business days** for Action Request processing).',
        sourceUrls: [
          'https://www.essex.edu/about-essex-county-college/',
          'https://www.essex.edu/academics/',
          'https://www.essex.edu/enrollment/',
        ],
      },
      {
        headingEn: 'F-1 international admissions: deadlines, TOEFL/IELTS, credential evaluation, and bank proof',
        bodyEn:
          'Prospective **F-1** international students submit a complete international admissions package to ECC’s **International Student Services Office (ISSO)** well ahead of domestic registration:\n\n- **Strict semester deadlines:** Completed F-1 applications must arrive by **1 May for Fall** and **1 August for Spring**. ECC explicitly states that **international applications are not accepted for Summer Sessions**, and F-1 students may not enrol in summer-only programmes.\n- **English & placement testing:** Applicants from non-English-medium countries must earn a passing **TOEFL or IELTS** score **before** admission; even after passing TOEFL/IELTS, all incoming students must sit ECC’s **English and math placement test** prior to first registration (developmental or supplemental ESL coursework may still be assigned).\n- **Credentials & financial proof:** Required items include evaluated high school/college transcripts from an **ECC-approved credential evaluator**, immunization and I-20 forms, passport copy (plus I-94, prior I-20s, and active SEVIS Transfer Recommendation Form for U.S. transfers), a completed Agreement of Support, and financial proof: ECC’s F-1 page lists an estimated annual cost of attendance / minimum **personal bank balance of USD 22,700**, and official **sponsor bank statement** minimums of **USD 55,000** under its general F-1 sponsor FAQ and **USD 30,000** under its U.S. F-1 transfer checklist alongside a signed Affidavit of Support (confirm active ISSO amount before submitting).\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active tuition rates, approved credential evaluators, and SEVIS F-1 rules directly on essex.edu.',
        sourceUrls: [
          'https://www.essex.edu/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the F-1 international student deadlines and bank-balance minimums at Essex County College?',
        answerEn:
          'Completed F-1 applications are due 1 May for Fall and 1 August for Spring (no Summer F-1 admissions). ECC lists an estimated annual cost / personal bank balance of at least USD 22,700, and official sponsor bank statement minimums of USD 55,000 under its general F-1 sponsor FAQ and USD 30,000 under its U.S. F-1 transfer checklist (confirm active ISSO requirements before submitting).',
        sourceUrls: [
          'https://www.essex.edu/international-students/',
        ],
      },
      {
        questionEn: 'Does passing TOEFL or IELTS exempt international students from ECC’s placement test?',
        answerEn:
          'No. Essex County College states that all students who achieve the required TOEFL or IELTS score must still complete the English and math placement test before registering for the first time.',
        sourceUrls: [
          'https://www.essex.edu/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['essex-county-college', 'rutgers-university-newark'],
    relatedGuideSlugs: [
      'rutgers-university-newark-admission-guide',
      'affordable-ways-to-study-in-usa',
    ],
    sources: [
      { label: 'Essex County College — About & MSCHE Accreditation', url: 'https://www.essex.edu/about-essex-county-college/' },
      { label: 'Essex County College — Academic Divisions', url: 'https://www.essex.edu/academics/' },
      { label: 'Essex County College — Enrollment Services', url: 'https://www.essex.edu/enrollment/' },
      { label: 'Essex County College — International Students (F-1 Checklist)', url: 'https://www.essex.edu/international-students/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Essex County College Newark admission F-1',
      'Essex County College IELTS TOEFL bank balance 22700 30000',
      'Essex County College New Jersey associate degrees',
    ],
  },

  // ── 11. USA — San José City College (California) ──────────────────────────
  {
    slug: 'san-jose-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'San José City College Admission Guide',
    descriptionEn:
      'San José City College (CA): free Open CCCApply entry, AA-T/AS-T transfer degrees, international TOEFL/IELTS steps, and Drop for Nonpayment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & district', value: '2100 Moorpark Avenue, San José, CA 95128 — San José-Evergreen Community College District (SJECCD)' },
      { label: 'Degrees & divisions', value: 'AA, AS, AA-T, AS-T & Certificates of Achievement across 7 academic divisions' },
      { label: 'Application fee & portal', value: 'Free via Open CCCApply (identity verification via DMV Wallet or ID.me; 408-288-3700)' },
      { label: 'Payment policy', value: 'SJECCD Drop for Nonpayment (DNP): balances over USD 100 dropped unless paid or on a TouchNet plan before deadline' },
    ],
    sections: [
      {
        headingEn: 'Open-access Open CCCApply admission, seven divisions, and international steps',
        bodyEn:
          'Part of the **San José-Evergreen Community College District (SJECCD)** at **2100 Moorpark Avenue, San José, CA 95128**, **San José City College (SJCC)** offers open-access admission with **no application fee**.\n\n- **Degrees & divisions:** Students earn **Associate of Arts (AA)**, **Associate of Science (AS)**, **Associate Degrees for Transfer (AA-T / AS-T)**, and **Certificates of Achievement** across seven divisions: **Allied Health & Wellness**, **Business & Workforce Development**, **Humanities**, **Kinesiology**, **Language Arts & Library**, **Mathematics & Science**, and **Social Science** (including a Computer Technology & Engineering pathway).\n- **Domestic onboarding:** Submit the free **Open CCCApply** application (completing identity verification via **DMV Wallet** or **ID.me**), receive your Student ID email from **sjcc.admissions@sjcc.edu**, and complete **Self-Guided Placement**, online orientation, counseling, class registration, and **FAFSA** or **California Dream Act** aid steps. High school students may also apply for Dual Enrollment.\n- **International applicants:** Must submit an online application via **CCCApply**, complete the **International Student Application Form**, provide proof of English proficiency (such as **TOEFL or IELTS**), and submit financial documentation.',
        sourceUrls: [
          'https://www.sjcc.edu/admissions-records/',
          'https://www.sjcc.edu/admissions-records/apply.aspx',
          'https://www.sjcc.edu/counseling/degrees-certificates.aspx',
        ],
      },
      {
        headingEn: 'SJECCD Drop for Nonpayment (> USD 100), TouchNet plans, and census-day refund rules',
        bodyEn:
          'All enrolled students at SJCC should plan registration payment timing carefully under district fee rules:\n\n- **Drop for Nonpayment (DNP):** Implemented across SJECCD (covering both SJCC and Evergreen Valley College), all enrollment, tuition, and student charges are due at registration. Any student carrying an **outstanding balance of more than USD 100** is **automatically dropped from all registered courses** unless they pay in full or establish an approved interest-free **TouchNet** payment plan via Self-Service before the stated term deadline (credit/debit cards accepted).\n- **Refunds & processing fee:** Program changes or withdrawals recorded in writing with Admissions & Records by **census day** (or within the first **10%** of late-start classes) qualify for enrollment and non-resident/international tuition refunds minus a **USD 10.00 processing fee** under California Administrative Code 58508 (processing takes 6–8 weeks). SJCC warns that nonpayment can trigger both academic and immigration consequences for international students.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active per-unit tuition, priority registration dates, and F-1 SEVIS rules directly on sjcc.edu.',
        sourceUrls: [
          'https://www.sjcc.edu/admissions-records/fees-refunds.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there an application fee to apply to San José City College?',
        answerEn:
          'No. San José City College confirms that applying through Open CCCApply is free (both for domestic and transfer applicants; international applicants also complete the International Student Application Form with TOEFL/IELTS and financial documentation).',
        sourceUrls: [
          'https://www.sjcc.edu/admissions-records/apply.aspx',
        ],
      },
      {
        questionEn: 'What triggers San José City College’s Drop for Nonpayment policy?',
        answerEn:
          'Under SJECCD’s Drop for Nonpayment policy, students with an outstanding account balance exceeding USD 100 are automatically dropped from all registered courses unless they pay in full or set up an approved TouchNet payment plan before the term deadline.',
        sourceUrls: [
          'https://www.sjcc.edu/admissions-records/fees-refunds.aspx',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['san-jose-city-college', 'san-jose-state-university'],
    relatedGuideSlugs: [
      'evergreen-valley-college-san-jose-admission-guide',
      'affordable-ways-to-study-in-usa',
    ],
    sources: [
      { label: 'San José City College — Admissions & Records', url: 'https://www.sjcc.edu/admissions-records/' },
      { label: 'San José City College — Get Started / Apply', url: 'https://www.sjcc.edu/admissions-records/apply.aspx' },
      { label: 'San José City College — Degrees & Certificates', url: 'https://www.sjcc.edu/counseling/degrees-certificates.aspx' },
      { label: 'San José City College — Fees & Refunds (Drop for Nonpayment)', url: 'https://www.sjcc.edu/admissions-records/fees-refunds.aspx' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'San Jose City College admission CCCApply',
      'SJCC international TOEFL IELTS Drop for Nonpayment',
      'San Jose California community college AA-T AS-T',
    ],
  },

  // ── 12. USA — Evergreen Valley College (San Jose, California) ─────────────
  {
    slug: 'evergreen-valley-college-san-jose-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Evergreen Valley College San Jose Guide',
    descriptionEn:
      'Evergreen Valley College (San Jose, CA): 5-step CCCApply onboarding, 63% Associate Degrees for Transfer (AD-T), ESL GSP, and international route.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & district', value: '3095 Yerba Buena Road, San José, CA 95135 — San José-Evergreen Community College District (SJECCD)' },
      { label: 'Transfer focus', value: '63% of all Associate degrees awarded at EVC are Associate Degree for Transfer (AD-T) awards' },
      { label: 'Onboarding steps', value: '5-step CCCApply process: Apply, Financial Aid, Orientation, Counseling, Register for Classes' },
      { label: 'Admissions contact', value: 'Admissions & Records, S-1000T (evcar@evc.edu; 408-270-6441)' },
    ],
    sections: [
      {
        headingEn: 'San José transfer pathways (63% AD-T) and Guided Pathways structure',
        bodyEn:
          'Located at **3095 Yerba Buena Road, San José, CA 95135**, **Evergreen Valley College (EVC)** is a public two-year college within the **San José-Evergreen Community College District (SJECCD)**.\n\n- **Transfer emphasis:** EVC reports that **63% of all Associate degrees** awarded at the college are **Associate Degree for Transfer (AD-T)** awards structured through Guided Pathways, alongside General Education Certification, **Advanced Placement (AP)** score acceptance, and **Credit for Prior Learning**.\n- **Supportive entry options:** EVC offers **Dual Enrollment** for current K–12 high school students, a **First 2 Free Program** for eligible learners, drop-in Express Counseling to clear prerequisites, and **free noncredit classes** focused on digital literacy and ESL.',
        sourceUrls: [
          'https://www.evc.edu/about/index.html',
          'https://www.evc.edu/academics/',
          'https://www.evc.edu/services/admissions/index.html',
          'https://www.evc.edu/services/admissions/apply.html',
        ],
      },
      {
        headingEn: 'Five-step CCCApply workflow, Guided Self-Placement (ESL), and international routing',
        bodyEn:
          'EVC organises enrollment into **five published steps** starting with **CCCApply**:\n\n- **First-time & returning applicants:** Complete **(1) Apply**, **(2) Financial Aid**, **(3) Orientation**, **(4) Counseling**, and **(5) Register for Classes**. Students who previously attended EVC or another California Community College and have been away for **more than a year** must reactivate their **CCCApply** account before registering.\n- **International & ESL students:** Applicants living **outside the United States** or who have been in California for **less than a year** use EVC’s dedicated **International Students** application channel. Non-native English speakers take EVC’s **Guided Self-Placement (GSP)** exam to place into appropriate ESL coursework. Admissions & Records (**S-1000T**, evcar@evc.edu, **408-270-6441**) handles transcripts, residency forms, and GE certifications.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active California residency rules, district Drop for Nonpayment dates, and F-1 documentation directly on evc.edu.',
        sourceUrls: [
          'https://www.evc.edu/services/admissions/index.html',
          'https://www.evc.edu/services/admissions/apply.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five application steps at Evergreen Valley College?',
        answerEn:
          'Evergreen Valley College outlines five enrollment steps starting on CCCApply: (1) Apply, (2) Financial Aid, (3) Orientation, (4) Counseling, and (5) Register for Classes.',
        sourceUrls: [
          'https://www.evc.edu/services/admissions/apply.html',
        ],
      },
      {
        questionEn: 'Who must use Evergreen Valley College’s International Students application pathway?',
        answerEn:
          'EVC directs applicants who currently live outside the United States or who have lived in California for less than one year to follow its dedicated International Students application route.',
        sourceUrls: [
          'https://www.evc.edu/services/admissions/apply.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['evergreen-valley-college', 'san-jose-state-university'],
    relatedGuideSlugs: [
      'san-jose-city-college-admission-guide',
      'affordable-ways-to-study-in-usa',
    ],
    sources: [
      { label: 'Evergreen Valley College — About EVC', url: 'https://www.evc.edu/about/index.html' },
      { label: 'Evergreen Valley College — Academics & Quick Facts', url: 'https://www.evc.edu/academics/' },
      { label: 'Evergreen Valley College — Admissions & Records', url: 'https://www.evc.edu/services/admissions/index.html' },
      { label: 'Evergreen Valley College — Apply to EVC', url: 'https://www.evc.edu/services/admissions/apply.html' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Evergreen Valley College San Jose admission',
      'EVC CCCApply 5 steps Associate Degree for Transfer',
      'Evergreen Valley College international ESL GSP',
    ],
  },

  // ── 13. East & SE Asia — NYU Shanghai (Shanghai, China) ───────────────────
  {
    slug: 'nyu-shanghai-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'NYU Shanghai Admission Guide (UG & Graduate)',
    descriptionEn:
      'NYU Shanghai (China): dual NYU & Chinese-accredited diplomas, 19 majors, Mandarin & study-away rules, and 6 Master’s / 10 Ph.D. tracks.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & network', value: 'NYU Shanghai — one of New York University’s 3 portal campuses (New York, Shanghai, Abu Dhabi)' },
      { label: 'Dual credentials', value: 'Undergraduates earn both an NYU degree and a Chinese-accredited NYU Shanghai diploma' },
      { label: 'Undergraduate profile', value: '4-year English-taught curriculum, 1:8 faculty-student ratio, 6 core modules, 19 majors, Mandarin proficiency & study-away requirement' },
      { label: 'Graduate offerings', value: '6 Master’s programmes & 10 Ph.D. programmes run with peer NYU schools granting an NYU graduate degree' },
    ],
    sections: [
      {
        headingEn: 'Dual diplomas, six core curriculum modules, 19 majors, and study-away requirement',
        bodyEn:
          'Operating as one of **New York University’s** three degree-granting portal campuses alongside New York and Abu Dhabi, **NYU Shanghai** pairs a four-year American liberal arts and sciences structure with a Shanghai setting and a **1:8 faculty-to-student ratio**.\n\n- **Language & dual credentials:** Campus instruction is in **English**, while **international undergraduates are required to study and achieve proficiency in Mandarin Chinese**. Upon graduation, undergraduates earn **two diplomas**: an **NYU degree** (identical to New York and Abu Dhabi) and a **Chinese-accredited NYU Shanghai diploma**.\n- **Curriculum & 19 majors:** Students spend Years 1–2 completing **six core curriculum modules** — Social and Cultural Foundations, Writing, Language (Chinese or English for Academic Purposes), Math, Science, and Algorithmic Thinking — before declaring one of **19 majors** across arts and sciences, business and finance, engineering, and data and computer science (double majors and cross-school minors available).\n- **Global study away:** Undergraduates are required to **study away for at least one semester** (and encouraged for up to two semesters) across NYU New York, NYU Abu Dhabi, or NYU’s **13 global academic centers**.',
        sourceUrls: [
          'https://shanghai.nyu.edu/page/who-we-are',
          'https://shanghai.nyu.edu/admissions',
          'https://shanghai.nyu.edu/undergraduate',
        ],
      },
      {
        headingEn: 'Undergraduate admissions, 6 Master’s & 10 Ph.D. tracks, and visiting study',
        bodyEn:
          'NYU Shanghai’s student community spans more than **70 countries** and **30 provinces in China**, supported by separate Undergraduate, Graduate, and Visiting Student admissions channels on shanghai.nyu.edu/admissions.\n\n- **Undergraduate & Visiting routes:** Prospective undergraduates review Early Decision, regular application steps, cost of attendance, and financial aid directly on shanghai.nyu.edu/admissions (with dedicated guidance for Chinese heritage applicants). Visiting students may attend for a summer session, January term, semester, or full academic year.\n- **Graduate Education (6 Master’s & 10 Ph.D.):** Delivered in partnership with peer NYU schools and departments, graduate study spans fields including **Chemistry, Computer Science, Data Science, Electrical Engineering, Mathematics, Neural Science, Physics, Public Administration, Sociology, and Transportation Systems**, alongside Master’s tracks such as Data Analytics and TESOL, conferring an **NYU-granted graduate degree** with semesters in Shanghai, New York City, and global NYU centers.\n\nThis guide provides general educational information, not financial or Chinese/U.S. immigration advice — verify active application deadlines, testing policies, tuition, and Chinese X1/X2 student visa rules directly on shanghai.nyu.edu.',
        sourceUrls: [
          'https://shanghai.nyu.edu/page/who-we-are',
          'https://shanghai.nyu.edu/admissions',
          'https://shanghai.nyu.edu/undergraduate',
          'https://shanghai.nyu.edu/academics/graduate-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degrees do NYU Shanghai undergraduates receive at graduation?',
        answerEn:
          'NYU Shanghai states that graduating undergraduates earn two diplomas: a New York University degree (the same degree granted in New York and Abu Dhabi) and a Chinese-accredited NYU Shanghai diploma.',
        sourceUrls: [
          'https://shanghai.nyu.edu/page/who-we-are',
        ],
      },
      {
        questionEn: 'Are NYU Shanghai undergraduates required to study away and learn Mandarin Chinese?',
        answerEn:
          'Yes. English is the language of instruction, international undergraduates are required to achieve proficiency in Mandarin Chinese, and undergraduates must study away for at least one semester within NYU’s global network (New York, Abu Dhabi, or 13 global centers).',
        sourceUrls: [
          'https://shanghai.nyu.edu/page/who-we-are',
          'https://shanghai.nyu.edu/undergraduate',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['nyu-shanghai', 'fudan-university', 'shanghai-jiao-tong-university'],
    relatedGuideSlugs: [
      'shanghai-jiao-tong-university-admission-for-international-students',
      'fudan-university-admission-for-international-students',
    ],
    sources: [
      { label: 'NYU Shanghai — Who We Are', url: 'https://shanghai.nyu.edu/page/who-we-are' },
      { label: 'NYU Shanghai — Admissions Overview', url: 'https://shanghai.nyu.edu/admissions' },
      { label: 'NYU Shanghai — Undergraduate Education', url: 'https://shanghai.nyu.edu/undergraduate' },
      { label: 'NYU Shanghai — Graduate Education', url: 'https://shanghai.nyu.edu/academics/graduate-education' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'NYU Shanghai admission guide dual diploma',
      'NYU Shanghai 19 majors Mandarin study away',
      'NYU Shanghai graduate Masters PhD programs',
    ],
  },

  // ── 14. India — Plaksha University (Mohali, Punjab) ───────────────────────
  {
    slug: 'plaksha-university-mohali-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Plaksha University Mohali Admission Guide',
    descriptionEn:
      'Plaksha University (Mohali, Punjab): 4 BTech degrees, 5-round holistic admissions, MS in AI & MS (Research), and Aug 2027 fees & aid.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Campus & recognition', value: 'Alpha, Sector 101, IT City Rd, SAS Nagar (Mohali), Punjab 140306; Punjab Private Universities Policy 2010 & UGC Section 2(f)' },
      { label: 'BTech & PG degrees', value: '4 BTech majors (Biological Systems, CS & AI, Data Science/Econ/Business, Robotics & Autonomous Systems); 1-yr MS in AI; 2-yr part-time MS (Research); PhD' },
      { label: '2027 UG rounds & quotas', value: '5 holistic rounds (Nov 2026–Jun 2027) + Virtual Interaction; 15% Punjab domicile seats & ≥ 5% full freeship; 25%–100% aid' },
      { label: 'Aug 2027 BTech tuition', value: 'INR 8,82,000/yr tuition + INR 1,63,000 hostel + INR 75,000 meal + INR 55,000 admission + INR 50,000 deposit (+ INR 1,50,000 intl supplementary)' },
    ],
    sections: [
      {
        headingEn: 'Four interdisciplinary BTech degrees, MS in AI, and part-time MS by Research',
        bodyEn:
          'Established by the **Government of Punjab** under the Punjab Private Universities Policy, 2010 and recognised under **Section 2(f) of the UGC Act, 1956** at **Alpha, Sector 101, IT City Rd, Sahibzada Ajit Singh Nagar (Mohali), Punjab 140306**, **Plaksha University** delivers technology-focused undergraduate and postgraduate degrees.\n\n- **Four silo-free BTech majors:** Alongside the **Harish and Bina Shah School of AI & Computer Science** and the **Binny Bansal Institute for Inventing the Future**, Plaksha’s four-year interdisciplinary BTech degrees (free from traditional department silos) cover **Computer Science & Artificial Intelligence**, **Robotics & Autonomous Systems**, **Biological Systems Engineering**, and **Data Science, Economics & Business** (students choose their major at the end of the third semester).\n- **Postgraduate & doctoral tracks:** Plaksha offers a **1-year full-time Master of Science in Artificial Intelligence**, a **2-year part-time Master of Science (Research)** for working professionals (**40 credits**, including **28 research credits**, at NHEQF Level 6.5 with credit transfer into PhD), and an interdisciplinary **Ph.D.** programme.',
        sourceUrls: [
          'https://plaksha.edu.in/about-us',
          'https://plaksha.edu.in/programs/undergraduate',
          'https://plaksha.edu.in/programs/postgraduate',
        ],
      },
      {
        headingEn: 'Five-round holistic BTech admissions, international rules, and August 2027 fee schedule',
        bodyEn:
          'Plaksha evaluates **BTech** candidates holistically across **five application rounds** (Round 1 opens **14 November 2026** through Round 5 opening **3 May 2027** and closing **6 June 2027**, with last date of admission **31 July 2027**; submitting more than one application renders a candidate ineligible). Shortlisted applicants complete a **Virtual Interaction** (for international candidates: a two-part personal interview and technical assessment).\n\n- **Domestic vs. international eligibility:** Domestic candidates (Indian citizens and NRIs with an Indian passport) need **Grade 12 (10+2)** from a recognised board (including Hunar Sikhiya School Senior Secondary for 2027–28). Foreign nationals (including OCI/PIO) need an **AIU-recognised Grade 12**, an English-as-Medium-of-Instruction letter or English test score, and must be **at least 18 years old by 31 July** of the admission year (visa-requiring candidates are strongly advised to apply by **Round 3**). Plaksha reserves **15% of seats for Punjab domicile** candidates and awards **full tuition freeships to at least 5%** of students from weaker sections.\n- **August 2027 first-year fees & financial aid:** Tuition is **INR 8,82,000/year** (collected in two semester instalments; 5%–8% annual inflation revision), plus **INR 1,63,000** hostel, **INR 75,000** meal plan (9-month academic year), **INR 55,000** one-time admission fee, and **INR 50,000** security deposit. International students pay an additional **INR 1,50,000 supplementary fee**. Need-based financial aid offers **25%–100% tuition waivers** (applicants must tick the financial aid box on the admission form).\n\nThis guide provides general educational information, not financial or Indian immigration advice — verify active round closing dates, UGC disclosures, and Indian student visa rules directly on plaksha.edu.in.',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/domestic',
          'https://plaksha.edu.in/admissions/undergraduate/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the first-year BTech tuition fee at Plaksha University for the August 2027 intake?',
        answerEn:
          'For the August 2027 intake, Plaksha publishes INR 8,82,000 annual tuition (two instalments) plus INR 1,63,000 hostel, INR 75,000 meal plan, INR 55,000 one-time admission fee, and INR 50,000 security deposit; international students (including OCI/PIO) also pay a INR 1,50,000 supplementary fee.',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/domestic',
          'https://plaksha.edu.in/admissions/undergraduate/international',
        ],
      },
      {
        questionEn: 'How do applicants qualify for financial aid at Plaksha University?',
        answerEn:
          'Plaksha offers 25%–100% tuition fee waivers (and full freeships for at least 5% of total strength from weaker sections); candidates must select “yes” in the financial aid box on the admission application and be shortlisted for the Plaksha Virtual Interaction.',
        sourceUrls: [
          'https://plaksha.edu.in/admissions/undergraduate/domestic',
        ],
      },
    ],
    relatedExamSlugs: ['jee-main', 'sat', 'act'],
    relatedCollegeSlugs: ['plaksha-university', 'iiser-mohali'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-mohali',
      'amity-university-punjab-mohali-admission-guide',
    ],
    sources: [
      { label: 'Plaksha University — About Us', url: 'https://plaksha.edu.in/about-us' },
      { label: 'Plaksha University — Undergraduate Programs', url: 'https://plaksha.edu.in/programs/undergraduate' },
      { label: 'Plaksha University — Domestic BTech Admissions & Aug 2027 Fees', url: 'https://plaksha.edu.in/admissions/undergraduate/domestic' },
      { label: 'Plaksha University — International BTech Admissions & Aug 2027 Fees', url: 'https://plaksha.edu.in/admissions/undergraduate/international' },
      { label: 'Plaksha University — Postgraduate Programs', url: 'https://plaksha.edu.in/programs/postgraduate' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Plaksha University Mohali BTech admission 2027',
      'Plaksha University fees 882000 financial aid',
      'Plaksha University MS AI MS Research Punjab',
    ],
  },

  // ── 15. India — Amity University Punjab (Mohali) ──────────────────────────
  {
    slug: 'amity-university-punjab-mohali-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Amity University Punjab Mohali Admission Guide',
    descriptionEn:
      'Amity University Punjab (Mohali): 40-acre IT City campus, 13 schools, 90+ UG/PG/PhD degrees under CBCS, online dual-degree option, and apply steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus location', value: 'Sector 82A, IT City, International Airport Road, Mohali, Punjab 140306 (40-acre campus)' },
      { label: 'Academic scope', value: '13 Amity Schools spanning 25+ disciplines and 90+ UG, PG, integrated, and Ph.D. programmes' },
      { label: 'Curriculum model', value: 'Choice Based Credit System (CBCS) with 3-yr, 4-yr Honours/Research, 5-yr Integrated UG & optional online 2nd degree' },
      { label: 'Admissions contact', value: 'Online admission portal & Admission Microsite on mohali.amity.edu; toll-free/WhatsApp 1800-20-26489; admissions@pb.amity.edu' },
    ],
    sections: [
      {
        headingEn: '40-acre Mohali IT City campus, 13 academic schools, and Choice Based Credit System',
        bodyEn:
          'Located on a **40-acre campus** at **Sector 82A, IT City, International Airport Road, Mohali, Punjab (140306)**, **Amity University Punjab** offers more than **90 programmes** across **25+ disciplines** under a **Choice Based Credit System (CBCS)**.\n\n- **Thirteen academic schools:** Instruction spans **Amity School of Engineering and Technology**, **Amity School of Business Administration**, **Amity Law School**, **Amity School of Architecture and Planning**, **Amity School of Health Sciences**, **Amity Institute of Pharmacy**, **Amity School of Biological Sciences**, **Amity School of Chemical Sciences**, **Amity School of Physical Sciences**, **Amity School of Forensic Sciences**, **Amity School of Earth & Environmental Sciences**, **Amity School of Languages and Culture**, and **Amity School of Social Sciences**.\n- **Campus infrastructure & dual-degree option:** Facilities include air-conditioned amphitheatre-style classrooms, labs, libraries, and upcoming expansive sports complexes and on-campus hostels. Full-time students also have the option to pursue an **additional second degree in online mode** concurrently.',
        sourceUrls: [
          'https://mohali.amity.edu/about.aspx',
          'https://mohali.amity.edu/campus-infrastructure.aspx',
          'https://mohali.amity.edu/ug-programe.aspx',
        ],
      },
      {
        headingEn: 'UG, PG, lateral-entry, and Ph.D. application channels and scholarship overview',
        bodyEn:
          'Amity University Punjab accepts applications for **2027** undergraduate, postgraduate, lateral-entry, and Ph.D. intakes through its online admission portal and Admission Microsite on mohali.amity.edu, with queries handled via **admissions@pb.amity.edu** and toll-free/WhatsApp **1800-20-26489**.\n\n- **Undergraduate & integrated tracks:** Include 3-year Honours, 4-year Honours/Honours with Research, and 5-year Integrated programmes across Sciences (Biochemistry, Bioinformatics, Human Genetics & Molecular Medicine, Nutrition & Dietetics, Computational Physics, Clinical Psychology), **B.Pharm**, Travel & Tourism, Engineering, Business, and Law.\n- **Postgraduate offerings:** Include 2-year **MBA** and **MBA Family Business**, 2-year **MCA**, **M.Tech Computer Science & Engineering (AI & Machine Learning)**, 3-year **LLB**, 1-year **LL.M.**, 2-year **M.Sc.** tracks (Environmental Sciences, Food Science Technology & Processing, Geo-Informatics, Geology, Mathematics, Microbiology, Biochemistry, Physics), 2-year **M.A.** (Economics, English Literature, Psychology), and 2-year **M.Phil (Clinical Psychology)**.\n- **International & scholarship routes:** Amity publishes dedicated **International Students**, **Amity Scholarship** (up to 100% merit tuition scholarships across the Amity Group), and UGC Section 13 compliance disclosures on mohali.amity.edu.\n\nThis guide provides general educational information, not financial or Indian immigration advice — verify active programme-specific eligibility, annual fees, and Indian student visa requirements directly on mohali.amity.edu.',
        sourceUrls: [
          'https://mohali.amity.edu/about.aspx',
          'https://mohali.amity.edu/ug-programe.aspx',
          'https://mohali.amity.edu/pg-programe.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can full-time students at Amity University Punjab pursue a second degree concurrently?',
        answerEn:
          'Yes. Amity University Punjab’s undergraduate and postgraduate programme pages note an optional “Two Degrees” pathway allowing full-time students to pursue an additional degree in online mode at the same time.',
        sourceUrls: [
          'https://mohali.amity.edu/ug-programe.aspx',
          'https://mohali.amity.edu/pg-programe.aspx',
        ],
      },
      {
        questionEn: 'How many academic schools operate at Amity University Punjab in Mohali?',
        answerEn:
          'Amity University Punjab lists 13 academic schools covering Engineering & Technology, Business Administration, Law, Architecture & Planning, Pharmacy, Health Sciences, Biological/Chemical/Physical/Forensic/Earth Sciences, Languages & Culture, and Social Sciences.',
        sourceUrls: [
          'https://mohali.amity.edu/about.aspx',
        ],
      },
    ],
    relatedExamSlugs: ['cuet-ug', 'jee-main'],
    relatedCollegeSlugs: ['amity-university-punjab', 'iiser-mohali'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-mohali',
      'plaksha-university-mohali-admission-guide',
    ],
    sources: [
      { label: 'Amity University Punjab — About Us & 13 Schools', url: 'https://mohali.amity.edu/about.aspx' },
      { label: 'Amity University Punjab — Undergraduate Programs', url: 'https://mohali.amity.edu/ug-programe.aspx' },
      { label: 'Amity University Punjab — Postgraduate Programs', url: 'https://mohali.amity.edu/pg-programe.aspx' },
      { label: 'Amity University Punjab — Campus Infrastructure', url: 'https://mohali.amity.edu/campus-infrastructure.aspx' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Amity University Punjab Mohali admission',
      'Amity Mohali 13 schools UG PG programs',
      'Amity University Punjab CBCS two degrees',
    ],
  },
];

/**
 * Merge-first (§11.1a) hook pairing newly added `shanghai-jiao-tong-university`
 * 1:1 with the pre-existing canonical SJTU admission guide without creating a duplicate.
 * Preserves the guide's original `lastVerified` ('2026-07-12') and stamps `contentUpdated: '2026-12-14'`.
 */
export function applyWave21BExistingGuideLinks(guide: Guide): Guide {
  if (guide.slug !== 'shanghai-jiao-tong-university-admission-for-international-students') {
    return guide;
  }
  const mergedColleges = Array.from(
    new Set(['shanghai-jiao-tong-university', ...guide.relatedCollegeSlugs]),
  );
  const mergedGuides = Array.from(
    new Set([...guide.relatedGuideSlugs, 'nyu-shanghai-admission-guide']),
  );
  return {
    ...guide,
    relatedCollegeSlugs: mergedColleges,
    relatedGuideSlugs: mergedGuides,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
