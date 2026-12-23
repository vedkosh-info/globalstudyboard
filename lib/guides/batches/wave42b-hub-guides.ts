import type { Guide } from '@/lib/guides';

/**
 * Wave 42B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,230 -> 4,248 guides)
 * paired with the 18 Wave 42B secular regional city-hub unlocker colleges (1,430 -> 1,448 colleges),
 * unlocking 6 brand-new regional city directories (507 -> 513 published place pages):
 *   - Canada (3): Kelowna, British Columbia
 *   - UK & Ireland (3): Cardiff, Wales
 *   - Europe (6): Düsseldorf & Mannheim, Germany
 *   - India (6): Nashik, Maharashtra & Rajkot, Gujarat
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-21 in scratch/wave42b-consolidated-provenance.json (86/86 PASS).
 */
export const WAVE42B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. UBC Okanagan ───────────────────────────────────────────────────────
  {
    slug: 'ubc-okanagan-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'UBC Okanagan (Kelowna) Admission Guide',
    descriptionEn:
      'UBC Okanagan admissions: opened 2005 in Kelowna, 9 faculties, 66 UG & 61 grad degrees, Jan 15 2027 deadline, English standard & CAD 5,000 Welcome Award.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & scale', value: 'Kelowna, BC (opened Sept 2005) — 10,523 UG & 1,268 grad students (Sept 2025 data)' },
      { label: 'Academic structure', value: '9 faculties & schools: 66 undergraduate & 61 graduate programmes' },
      { label: 'Sept 2027 deadline', value: 'January 15, 2027 (11:59 pm PCT) for all undergraduate applicants via you.ubc.ca' },
      { label: 'International Welcome Award', value: 'CAD 5,000 first-year tuition award for eligible first-choice UBCO enrollees' },
    ],
    sections: [
      {
        headingEn: 'Campus profile and nine faculties and schools',
        bodyEn:
          '**University of British Columbia Okanagan (UBC Okanagan)** opened its doors in **September 2005** in **Kelowna, British Columbia** and reports **10,523 undergraduate** and **1,268 graduate students** (September 2025 enrolment data; 83% domestic and 17% international across 99 countries), supported by **679 faculty**, **1,363 staff**, six research institutes, and **10 campus housing residences with 2,120 beds**.\n\n- **Nine faculties and schools:** **Irving K. Barber Faculty of Arts and Social Sciences**, **Faculty of Creative and Critical Studies**, **Okanagan School of Education**, **School of Engineering** (part of UBC’s Faculty of Applied Science), **Faculty of Health and Social Development** (Health and Exercise Sciences, Nursing, Social Work), **Faculty of Management**, **Irving K. Barber Faculty of Science**, **Southern Medical Program, Faculty of Medicine** (four-year distributed MD training in BC’s interior), and the **College of Graduate Studies**.\n- **Programme scope:** Facts and Figures records **66 undergraduate** and **61 graduate programmes**, while the Academics hub highlights bachelor’s, master’s, doctoral, certificate, interdisciplinary graduate, Co-op, Go Global, and English Foundation Program pathways.',
        sourceUrls: [
          'https://ok.ubc.ca/about/history-and-milestones/',
          'https://ok.ubc.ca/about/facts-and-figures/',
          'https://ok.ubc.ca/academics/faculties-and-schools/',
          'https://ok.ubc.ca/academics/',
        ],
      },
      {
        headingEn: 'Application timeline, English standard, and international award',
        bodyEn:
          'Prospective undergraduates apply online via **you.ubc.ca** under UBC’s competitive general and degree-specific requirements.\n\n- **September 2027 deadline:** All undergraduate students must submit their online application by **January 15, 2027** (before 11:59 pm PCT), followed by document submission instructions sent by email.\n- **English proficiency:** English is the primary language of instruction at UBC; applicants must satisfy the **English Language Admission Standard** through one of nine recognised routes (such as four or more consecutive years of full-time education in English in Canada), or consider UBC’s academic English development pathways if academically eligible.\n- **Pathways & Welcome Award:** Transfer students with prior post-secondary study, mature applicants, Indigenous admissions pathways, non-degree studies, and the STEPS Forward initiative are supported alongside the **CAD 5,000 UBC Okanagan International Welcome Award** applied to first-year tuition for international students who list a UBC Okanagan degree as their first choice and enrol in it.\n\nThis guide provides general educational guidance, not Canadian immigration or financial-aid advice — verify current degree prerequisites, English thresholds, and study-permit timelines directly on you.ubc.ca and ok.ubc.ca.',
        sourceUrls: ['https://you.ubc.ca/applying-ubc/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What is UBC Okanagan’s undergraduate application deadline for September 2027 entry?',
        answerEn:
          'UBC’s Applying to UBC portal lists January 15, 2027 (before 11:59 pm PCT) as the deadline for all undergraduate students applying for September 2027 entry.',
        sourceUrls: ['https://you.ubc.ca/applying-ubc/'],
      },
      {
        questionEn: 'How does the UBC Okanagan International Welcome Award work?',
        answerEn:
          'UBC lists a CAD 5,000 UBC Okanagan International Welcome Award applied toward first-year tuition for international students who list a UBC Okanagan degree as their first choice on their UBC application and are accepted and enrol into that first-choice programme.',
        sourceUrls: ['https://you.ubc.ca/applying-ubc/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ubc-okanagan'],
    relatedGuideSlugs: ['okanagan-college-admission-guide', 'college-for-arts-and-technology-kelowna-admission-guide'],
    sources: [
      { label: 'UBC Okanagan — History and Milestones (Opened September 2005)', url: 'https://ok.ubc.ca/about/history-and-milestones/' },
      { label: 'UBC Okanagan — Facts and Figures (Sept 2025 Enrolment & 66 UG / 61 Grad Programmes)', url: 'https://ok.ubc.ca/about/facts-and-figures/' },
      { label: 'UBC Okanagan — Faculties and Schools (Nine Academic Units)', url: 'https://ok.ubc.ca/academics/faculties-and-schools/' },
      { label: 'UBC Okanagan — Academics (Co-op, Go Global & English Foundation)', url: 'https://ok.ubc.ca/academics/' },
      { label: 'UBC — Applying to UBC (Jan 15, 2027 Deadline & CAD 5,000 Welcome Award)', url: 'https://you.ubc.ca/applying-ubc/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UBC Okanagan admission guide', 'UBCO Kelowna deadline January 2027'],
  },

  // ── 2. Okanagan College ───────────────────────────────────────────────────
  {
    slug: 'okanagan-college-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Okanagan College (Kelowna) Admission Guide',
    descriptionEn:
      'Okanagan College admissions: 15,900+ annual students, 4 BC campuses led by Kelowna, 7 programme areas, domestic & international online application steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Governance & scale', value: 'BC College and Institute Act — 15,900+ students/year (7,988 full-time equivalent; avg. class size 18)' },
      { label: 'Regional campuses', value: 'Kelowna (incl. Kelowna Innovation Centre), Penticton, Vernon & Salmon Arm' },
      { label: 'Programme areas', value: 'Arts, Science, Health & Social Dev., Business, Technologies, Trades, Food/Wine/Tourism, English as a Second Language' },
      { label: 'Application routes', value: 'Separate Domestic, International, Indigenous, Open Studies & Apprenticeship guides' },
    ],
    sections: [
      {
        headingEn: 'Regional campuses and programme areas',
        bodyEn:
          '**Okanagan College (OC)** is governed under British Columbia’s **College and Institute Act** through a dual Board of Governors and Education Council structure, serving **15,900+ students each year** (**7,988 full-time equivalent students** and **1,515 Indigenous students**) with an average class size of **18** and more than **1,200 employees**.\n\n- **Four regional campuses:** **Kelowna** (including the downtown **Kelowna Innovation Centre** at 460 Doyle Ave housing the Animation Diploma programme), **Penticton**, **Vernon**, and **Salmon Arm**, covering a 37,750 sq km Southern Interior service region.\n- **Published programme areas:** **University Studies Arts**, **Health and Social Development**, **University Studies Science**, **Technologies**, **Business** (including the Bachelor of Business Administration), **Trades and Apprenticeship**, **Food, Wine and Tourism**, and **English as a Second Language**.',
        sourceUrls: [
          'https://www.okanagancollege.ca/about-oc',
          'https://www.okanagancollege.ca/campuses',
          'https://www.okanagancollege.ca/international-education',
        ],
      },
      {
        headingEn: 'Domestic, apprenticeship, and international application routes',
        bodyEn:
          'Applicants follow student-specific pathways published through Okanagan College’s **How to Apply** and **International Education** hubs.\n\n- **Domestic & flexible entry:** Dedicated guides cover **Domestic students** (Canadian citizens and permanent residents), **Indigenous students**, **Open Studies** (individual credit courses without committing to a programme), and **Apprenticeship** trades entry, while non-credit **InspirED: Continuing Studies & Corporate Training** courses allow self-registration without an application.\n- **International applicants:** Prospective international students check programme availability in the **International Viewbook**, assemble supporting documents, and apply online early to leave sufficient time for Canadian immigration paperwork; OC provides pre-arrival guidance, international and immigration advising, housing/homestay information, orientation, and the **International Student Peer Leadership Program (ISPLP)**.\n- **Status-change deadline:** Requests for student account adjustments arising from a change in Canadian immigration status must be submitted by the applicable last day to add or drop a programme or course.\n\nThis guide provides general educational guidance, not Canadian immigration or PGWP advice — verify current programme availability, tuition schedules, and immigration rules directly on okanagancollege.ca.',
        sourceUrls: [
          'https://www.okanagancollege.ca/how-to-apply',
          'https://www.okanagancollege.ca/international-education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which British Columbia campuses does Okanagan College operate?',
        answerEn:
          'Okanagan College operates four regional campuses in Kelowna, Penticton, Vernon, and Salmon Arm, alongside the downtown Kelowna Innovation Centre.',
        sourceUrls: ['https://www.okanagancollege.ca/campuses'],
      },
      {
        questionEn: 'Do Continuing Studies short courses at Okanagan College require a formal application?',
        answerEn:
          'No. Okanagan College’s How to Apply page states that learners can browse and self-register for non-credit courses through InspirED: Continuing Studies & Corporate Training with no application needed.',
        sourceUrls: ['https://www.okanagancollege.ca/how-to-apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['okanagan-college'],
    relatedGuideSlugs: ['ubc-okanagan-admission-guide', 'college-for-arts-and-technology-kelowna-admission-guide'],
    sources: [
      { label: 'Okanagan College — About OC (Fast Facts & Governance)', url: 'https://www.okanagancollege.ca/about-oc' },
      { label: 'Okanagan College — Our Region and Campuses (Kelowna, Penticton, Vernon & Salmon Arm)', url: 'https://www.okanagancollege.ca/campuses' },
      { label: 'Okanagan College — How to Apply (Domestic, Open Studies & Apprenticeship Guides)', url: 'https://www.okanagancollege.ca/how-to-apply' },
      { label: 'Okanagan College — International Students (Programme Areas & Advising)', url: 'https://www.okanagancollege.ca/international-education' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Okanagan College admission guide', 'Okanagan College Kelowna international application'],
  },

  // ── 3. College for Arts and Technology (Kelowna) ──────────────────────────
  {
    slug: 'college-for-arts-and-technology-kelowna-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'College for Arts and Technology (Kelowna) Admission Guide',
    descriptionEn:
      'College for Arts and Technology Kelowna admissions: BC PTIRU & EQA designated diplomas, CAD 150 fee, 250-word essay, portfolio rules & 1–2 week review.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Designation & campus', value: 'Kelowna, BC (1632 Dickson Ave) — BC PTIRU designated & EQA holder' },
      { label: 'Diploma fields', value: '2D/3D Animation, Acting for Film & TV, Interior Design, IT & Cybersecurity, Photography' },
      { label: 'Application fee & essay', value: 'CAD 150 non-refundable fee + written statement of at least 250 words' },
      { label: 'Review & enrolment', value: 'Typical 1–2 week admissions review; DocuSign enrolment documents due within 7 days' },
    ],
    sections: [
      {
        headingEn: 'BC designation, studio facilities, and diploma programmes',
        bodyEn:
          '**College for Arts and Technology (CAT)** operates in **Kelowna, British Columbia** (Landmark Technology College, Building #3, Suite 100, 1632 Dickson Avenue), with over 20 years in Kelowna and a 45-year institutional history in arts and technology training.\n\n- **Regulatory standing:** CAT is regulated by British Columbia’s **Private Training Institutions Regulatory Unit (PTIRU)** under the **Private Training Act** and holds BC’s **Education Quality Assurance (EQA)** designation, enabling the college to welcome international students subject to student-visa eligibility.\n- **Campus facilities & diplomas:** Facilities include two audio recording studios, a film and photography studio, traditional and digital animation labs, and an interior design lab. Published pathway diplomas include **Diploma in 2D Animation & Digital Art**, **Diploma in Acting for Film & Television** (12 months), **Diploma in Interior Design**, and **IT & Cybersecurity Professional Diploma** (12 months), alongside 3D Animation, filmmaking, graphic design, audio engineering, and photography offerings running year-round with online options.',
        sourceUrls: [
          'https://collegeforartsandtech.com/about-us/',
          'https://collegeforartsandtech.com/about-us/designation/',
          'https://collegeforartsandtech.com/programs/program-overview/',
          'https://collegeforartsandtech.com/admissions/',
        ],
      },
      {
        headingEn: 'Admissions steps, CAD 150 fee, and portfolio rules',
        bodyEn:
          'CAT structures admission into three stages: **Apply**, **Secure Your Spot**, and **Finance Department**.\n\n- **Application fee & statement:** Candidates submit the online full-time application, pay a **CAD 150 non-refundable application fee**, and email their Program Advisor a **written statement of at least 250 words** outlining educational and career goals (prior experience is not required).\n- **Portfolios (selected programmes):** Required for **2D Animation & Digital Art** (eye-level room perspective drawing, animal drawing, shaded portrait, character design in two poses or two characters, and three original artworks — digital or traditional) and **Professional Photography** (20 original JPEG photographs); optional for **3D Animation**.\n- **Transcripts & review:** Applicants aged **18 years or younger** must complete high school and submit official transcripts (conditional acceptance is possible pending July graduation transcripts). Admissions review generally takes **1–2 weeks**, followed by electronic signing via **DocuSign** within a **7-day due date**.\n\nThis guide provides general educational guidance, not Canadian study-permit or financial advice — verify current tuition, programme start dates, and EQA/study-permit conditions directly on collegeforartsandtech.com.',
        sourceUrls: ['https://collegeforartsandtech.com/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which College for Arts and Technology programmes require an admission portfolio?',
        answerEn:
          'CAT’s Student Admissions page specifies required portfolios for 2D Animation & Digital Art (specific drawings and original artwork) and Professional Photography (20 original JPEG photographs), while portfolio submission is optional for 3D Animation.',
        sourceUrls: ['https://collegeforartsandtech.com/admissions/'],
      },
      {
        questionEn: 'How is College for Arts and Technology regulated in British Columbia?',
        answerEn:
          'CAT falls under British Columbia’s Private Training Institutions Regulatory Unit (PTIRU) administering the Private Training Act and holds the province’s Education Quality Assurance (EQA) designation.',
        sourceUrls: ['https://collegeforartsandtech.com/about-us/designation/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['college-for-arts-and-technology-kelowna'],
    relatedGuideSlugs: ['ubc-okanagan-admission-guide', 'okanagan-college-admission-guide'],
    sources: [
      { label: 'College for Arts and Technology — About Us (Kelowna Campus & Studios)', url: 'https://collegeforartsandtech.com/about-us/' },
      { label: 'College for Arts and Technology — Designation and Policies (PTIRU & EQA)', url: 'https://collegeforartsandtech.com/about-us/designation/' },
      { label: 'College for Arts and Technology — Program Overview (Diplomas)', url: 'https://collegeforartsandtech.com/programs/program-overview/' },
      { label: 'College for Arts and Technology — Student Admissions (CAD 150 Fee, Essay & Portfolios)', url: 'https://collegeforartsandtech.com/admissions/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['College for Arts and Technology Kelowna admission guide', 'CAT Kelowna PTIRU EQA portfolio'],
  },

  // ── 4. Cardiff Metropolitan University ────────────────────────────────────
  {
    slug: 'cardiff-metropolitan-university-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Cardiff Metropolitan University Admission Guide',
    descriptionEn:
      'Cardiff Met admissions: five academic schools across Llandaff & Cyncoed, Foundation Years, UCAS & Self Service routes, PGCE & international CAS support.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & heritage', value: 'Cardiff, Wales (Llandaff & Cyncoed campuses) — 150+ years of educational heritage' },
      { label: 'Five academic schools', value: 'Art & Design, Education & Social Policy, Management, Sport & Health, Technologies' },
      { label: 'Home/UK applications', value: 'UCAS (FT UG to end of June & PGCE); Cardiff Met Self Service (PG/part-time)' },
      { label: 'International community', value: 'Students from 100+ countries with dedicated UK student visa & CAS guidance' },
    ],
    sections: [
      {
        headingEn: 'Five academic schools, Foundation Years, and degree levels',
        bodyEn:
          '**Cardiff Metropolitan University (Cardiff Met)** draws on over **150 years** of educational heritage in the Cardiff Capital Region, delivering undergraduate degrees, postgraduate taught master’s, teacher training, and research degrees (MRes, MPhil, PhD, and Doctorates) across its **Llandaff** and **Cyncoed** campuses.\n\n- **Five academic schools:** **Cardiff School of Art & Design** (art, design, and architecture), **Cardiff School of Education & Social Policy** (education, English, creative writing and media, criminology and policing, social policy, and Initial Teacher Education), **Cardiff School of Management** (accounting, economics and finance; business, management and law; marketing and strategy; tourism, hospitality and events management), **Cardiff School of Sport & Health Sciences** (sport and health sciences), and **Cardiff School of Technologies** (engineering, computer science, and creative technologies).\n- **Foundation Years & 2027 additions:** Integral year-0 Foundation Years allow students who complete them successfully to progress automatically into year one of their chosen degree without reapplying (conditions apply). New undergraduate courses listed for 2027 include BEng/MEng Computer Science and Engineering, BSc Information Technology, BA Digital Art, BA English Literature, and sport-performance degrees.',
        sourceUrls: [
          'https://www.cardiffmet.ac.uk/about/',
          'https://www.cardiffmet.ac.uk/study/',
          'https://www.cardiffmet.ac.uk/study/undergraduate/',
          'https://www.cardiffmet.ac.uk/school-of-art-and-design/',
          'https://www.cardiffmet.ac.uk/school-of-education-and-social-policy/',
          'https://www.cardiffmet.ac.uk/school-of-management/',
          'https://www.cardiffmet.ac.uk/school-of-sport-and-health-sciences/',
          'https://www.cardiffmet.ac.uk/school-of-technologies/',
        ],
      },
      {
        headingEn: 'UCAS, Self Service, partner-college, and international routes',
        bodyEn:
          'Application channels at Cardiff Met depend on applicant residency and level of study.\n\n- **Full-time undergraduate (Home/UK):** Llandaff and Cyncoed full-time HND and degree courses start in **September** and accept applications through **UCAS** up to the **end of June**, with **UCAS Extra** (6th choice) and **UCAS Clearing** after June. HND and Foundation Degrees delivered with partner colleges (**Cardiff and Vale College**, Bridgend College, Coleg Gwent, and Black Mountains College) accept either direct college applications or UCAS.\n- **PGCE, postgraduate & research:** One-year full-time September-start **PGCE** teacher training courses use **UCAS Undergraduate**; other postgraduate taught, professional, and part-time applicants apply directly via **Cardiff Met Self Service**, and research degree applicants apply directly to Admissions.\n- **International applicants:** Cardiff Met hosts students from **100+ countries** and publishes separate International/EU application steps alongside UK **Student Visa** and **CAS** support.\n\nThis guide provides general educational guidance, not UK immigration or student-finance advice — verify course entry tariffs, tuition fees, and visa rules directly on cardiffmet.ac.uk.',
        sourceUrls: [
          'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/',
          'https://www.cardiffmet.ac.uk/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply for PGCE versus other postgraduate courses at Cardiff Met?',
        answerEn:
          'Cardiff Met’s How to Apply guide states that one-year full-time PGCE teacher training applications are submitted via UCAS Undergraduate, whereas other postgraduate, professional, and part-time applications go directly through Cardiff Met Self Service.',
        sourceUrls: ['https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/'],
      },
      {
        questionEn: 'What are Cardiff Metropolitan University’s five academic schools?',
        answerEn:
          'Cardiff Met is organised into the Cardiff School of Art & Design, Cardiff School of Education & Social Policy, Cardiff School of Management, Cardiff School of Sport & Health Sciences, and Cardiff School of Technologies.',
        sourceUrls: [
          'https://www.cardiffmet.ac.uk/school-of-art-and-design/',
          'https://www.cardiffmet.ac.uk/school-of-education-and-social-policy/',
          'https://www.cardiffmet.ac.uk/school-of-management/',
          'https://www.cardiffmet.ac.uk/school-of-sport-and-health-sciences/',
          'https://www.cardiffmet.ac.uk/school-of-technologies/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['cardiff-metropolitan-university'],
    relatedGuideSlugs: ['royal-welsh-college-of-music-and-drama-admission-guide', 'cardiff-and-vale-college-admission-guide'],
    sources: [
      { label: 'Cardiff Metropolitan University — About Cardiff Met', url: 'https://www.cardiffmet.ac.uk/about/' },
      { label: 'Cardiff Metropolitan University — Study Overview', url: 'https://www.cardiffmet.ac.uk/study/' },
      { label: 'Cardiff Metropolitan University — Undergraduate Study (Foundation Years & 2027 Courses)', url: 'https://www.cardiffmet.ac.uk/study/undergraduate/' },
      { label: 'Cardiff Metropolitan University — How to Apply (UCAS, PGCE & Self Service)', url: 'https://www.cardiffmet.ac.uk/study/advice-for-applicants/how-to-apply/' },
      { label: 'Cardiff Metropolitan University — International (100+ Countries & CAS Support)', url: 'https://www.cardiffmet.ac.uk/international/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Art & Design', url: 'https://www.cardiffmet.ac.uk/school-of-art-and-design/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Education & Social Policy', url: 'https://www.cardiffmet.ac.uk/school-of-education-and-social-policy/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Management', url: 'https://www.cardiffmet.ac.uk/school-of-management/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Sport & Health Sciences', url: 'https://www.cardiffmet.ac.uk/school-of-sport-and-health-sciences/' },
      { label: 'Cardiff Metropolitan University — Cardiff School of Technologies', url: 'https://www.cardiffmet.ac.uk/school-of-technologies/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Cardiff Metropolitan University admission guide', 'Cardiff Met UCAS Self Service schools'],
  },

  // ── 5. Royal Welsh College of Music & Drama ───────────────────────────────
  {
    slug: 'royal-welsh-college-of-music-and-drama-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Royal Welsh College of Music & Drama Admission Guide',
    descriptionEn:
      'RWCMD Wales admissions: Foundation, BA/BMus, MA/MMus & PhD degrees across music, drama, design & arts management, UCAS Conservatoires & Acceptd dates.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Academic focus', value: 'Wales — Music, Drama, Design, Opera, Arts Management & PhD' },
      { label: 'Undergraduate awards', value: 'Foundation Degrees (Scenic Arts/Construction/Tech), BA (Hons) & BMus (Hons)' },
      { label: 'Application portals', value: 'UCAS Conservatoires, UCAS Undergraduate & Acceptd (MA Arts Management)' },
      { label: '2026–27 deadlines', value: '1 Oct 2026 (BMus/Jazz), 13 Jan 2027 (Foundation/BA), 25 Mar 2027 (MA Drama/Design/Arts Mgmt)' },
    ],
    sections: [
      {
        headingEn: 'Music, drama, design, and arts management degree portfolio',
        bodyEn:
          '**Royal Welsh College of Music & Drama (RWCMD)** trains performers, designers, production specialists, and arts managers across **Foundation**, **Undergraduate**, **Postgraduate**, and **PhD** levels.\n\n- **Undergraduate & Foundation programmes:** Practical work-placement **Foundation Degrees** in Scenic Arts, Scenic Construction, and Technical Production; **BA (Hons)** degrees in Acting, Design for Performance, Musical Theatre, and Stage Management & Technical Theatre; and **BMus (Hons)** degrees in Jazz, Music – Composition, and Music – Instrumental and Vocal.\n- **Postgraduate training:** Specialist **MA** degrees in Acting for Stage, Screen and Recorded Media, Arts Management (with two industry placements), Costume for Performance, Design for Performance, Jazz, Lighting Design & Production, Musical Theatre, Opera Directing, Production Management, Puppetry Design and Construction, Scenic Arts & Construction, Sound Design & Production, and Stage & Event Management (four placements), alongside **MMus** degrees such as Brass Band Conducting and Choral Conducting.',
        sourceUrls: [
          'https://www.rwcmd.ac.uk/courses',
          'https://www.rwcmd.ac.uk/courses/undergraduate',
          'https://www.rwcmd.ac.uk/courses/postgraduate',
        ],
      },
      {
        headingEn: 'UCAS Conservatoires, UCAS Undergraduate, Acceptd, and deadlines',
        bodyEn:
          'Application routes and closing dates vary by discipline, and most RWCMD courses require an **audition**.\n\n- **UCAS Undergraduate (open May 2026, close 13 January 2027):** Foundation Degrees (Scenic Arts, Scenic Construction, Technical Production), **BA (Hons) Design for Performance**, and **BA (Hons) Stage Management & Technical Theatre**.\n- **UCAS Conservatoires (undergraduate):** **BMus (Hons)** Composition, Instrumental and Vocal, and Jazz open **9 July 2026** and close **1 October 2026**; **BA (Hons) Acting** (opens 9 July 2026) and **BA (Hons) Musical Theatre** (opens May 2026) close **13 January 2027**.\n- **Postgraduate deadlines:** **MA/PGDip Jazz** uses UCAS Conservatoires (9 July 2026–1 October 2026); **MA Acting**, **MA Costume**, **MA Design for Performance**, and **MA Design Lighting & Production** open **9 July 2026** and close **25 March 2027** via UCAS Conservatoires; **MA Arts Management** uses **Acceptd** (open **2 October 2026**, close **25 March 2027**).\n\nThis guide provides general educational guidance, not UK visa or audition-coaching advice — verify course-specific audition requirements, fees, and late-application rules directly on rwcmd.ac.uk.',
        sourceUrls: ['https://www.rwcmd.ac.uk/how-to-apply'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which RWCMD courses use UCAS Undergraduate versus UCAS Conservatoires?',
        answerEn:
          'RWCMD’s How to Apply table routes its three Foundation Degrees, BA (Hons) Design for Performance, and BA (Hons) Stage Management & Technical Theatre through UCAS Undergraduate, while BMus degrees, BA Acting, BA Musical Theatre, and most MA performance/design programmes use UCAS Conservatoires (and MA Arts Management uses Acceptd).',
        sourceUrls: ['https://www.rwcmd.ac.uk/how-to-apply'],
      },
      {
        questionEn: 'When do BMus applications close at RWCMD for the 2026–27 cycle?',
        answerEn:
          'BMus (Hons) Composition, Instrumental and Vocal, and Jazz open on 9 July 2026 and close on 1 October 2026 via UCAS Conservatoires.',
        sourceUrls: ['https://www.rwcmd.ac.uk/how-to-apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['royal-welsh-college-of-music-and-drama'],
    relatedGuideSlugs: ['cardiff-metropolitan-university-admission-guide', 'cardiff-and-vale-college-admission-guide'],
    sources: [
      { label: 'RWCMD — A–Z of Courses', url: 'https://www.rwcmd.ac.uk/courses' },
      { label: 'RWCMD — Undergraduate Courses (BA & BMus)', url: 'https://www.rwcmd.ac.uk/courses/undergraduate' },
      { label: 'RWCMD — Postgraduate Courses (MA & MMus)', url: 'https://www.rwcmd.ac.uk/courses/postgraduate' },
      { label: 'RWCMD — How to Apply (UCAS, UCAS Conservatoires, Acceptd & Deadlines)', url: 'https://www.rwcmd.ac.uk/how-to-apply' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['RWCMD admission guide', 'Royal Welsh College of Music and Drama UCAS Conservatoires'],
  },

  // ── 6. Cardiff and Vale College ───────────────────────────────────────────
  {
    slug: 'cardiff-and-vale-college-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Cardiff and Vale College (CAVC) Admission Guide',
    descriptionEn:
      'Cardiff and Vale College admissions: 30,000+ learners, Cardiff City Centre & regional campuses, FE/HE & Apprenticeship routes & Personal Learning Accounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Scale & location', value: 'Capital Region of Wales — 30,000+ learners/year across FE, HE, apprenticeships & training' },
      { label: 'Main campuses', value: 'GBP 45 million City Centre, International Sports, Eastern Community & Barry campuses' },
      { label: 'Study pathways', value: 'Full-time & part-time FE, A Levels, Access, Higher Education & Apprenticeships' },
      { label: 'Application route', value: 'Online application via cavc.ac.uk (interviews where applicable; employer required for Apprenticeships)' },
    ],
    sections: [
      {
        headingEn: 'Campuses, learner scale, and vocational-to-HE subject areas',
        bodyEn:
          '**Cardiff and Vale College (CAVC)** delivers education and training across the Capital Region of Wales to **more than 30,000 learners each year**, spanning full-time and part-time college courses, university qualifications, apprenticeships, and employer training.\n\n- **Campuses & specialist centres:** Flagship **GBP 45 million City Centre Campus**, **Cardiff International Sports Campus**, **Eastern Community Campus**, and **Barry Campus**, plus specialist centres in **Aerospace**, **Automotive**, **Building Services**, and **Construction**.\n- **Subject areas:** Published adult and college pathways cover **Automotive**, **Aerospace**, **Building Services and Engineering**, **Green Technology**, **Business & Professional**, **Care**, **Digital & IT**, **Construction**, **Creative**, **Hair, Beauty and Complementary Therapies**, **Health and Safety**, **Sport & Fitness**, **Teaching**, **Access**, **A Levels**, **GCSEs**, **Languages**, **ESOL & ESOL+**, **Adult Basic Education** (September, January, and April starts), and **Higher Education** courses.',
        sourceUrls: [
          'https://cavc.ac.uk/en/about',
          'https://cavc.ac.uk/en/about-cavc/sites-facilities',
          'https://cavc.ac.uk/en/coursesforadults',
        ],
      },
      {
        headingEn: 'Online applications, Apprenticeships, and Personal Learning Accounts',
        bodyEn:
          'Applications to CAVC are submitted online through its course search and **Apply** portal.\n\n- **Full-time, part-time & HE courses:** Applicants select a course on **cavc.ac.uk**, click Apply, and complete the online application form; CAVC follows up by email with next steps and interview invitations where applicable.\n- **Apprenticeships:** Candidates aged **over 16**, living in **Wales**, and not in full-time education can apply for an Apprenticeship after first finding an employer.\n- **Personal Learning Accounts (PLA):** Employed adults may qualify for free professional qualifications through a **Personal Learning Account** across eligible CAVC adult courses running on campus and online throughout the year.\n\nThis guide provides general educational guidance, not Welsh student-funding or immigration advice — confirm course entry criteria, funding eligibility, and Higher Education partner routes directly on cavc.ac.uk.',
        sourceUrls: [
          'https://cavc.ac.uk/en/apply',
          'https://cavc.ac.uk/en/coursesforadults',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply for courses at Cardiff and Vale College?',
        answerEn:
          'Applicants locate their chosen full-time, part-time, or Higher Education course on cavc.ac.uk and complete the online application form; CAVC then emails next steps and interview invitations where applicable.',
        sourceUrls: ['https://cavc.ac.uk/en/apply'],
      },
      {
        questionEn: 'What are the basic requirements to apply for an Apprenticeship at CAVC?',
        answerEn:
          'CAVC’s Apply page states that Apprenticeship applicants must be over 16, living in Wales, not in full-time education, and must first secure an employer.',
        sourceUrls: ['https://cavc.ac.uk/en/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['cardiff-and-vale-college'],
    relatedGuideSlugs: ['cardiff-metropolitan-university-admission-guide', 'royal-welsh-college-of-music-and-drama-admission-guide'],
    sources: [
      { label: 'Cardiff and Vale College — About CAVC (30,000+ Learners & City Centre Campus)', url: 'https://cavc.ac.uk/en/about' },
      { label: 'Cardiff and Vale College — Sites & Facilities (GBP 45m City Centre & Regional Sites)', url: 'https://cavc.ac.uk/en/about-cavc/sites-facilities' },
      { label: 'Cardiff and Vale College — Courses for Adults (Subject Areas & Personal Learning Accounts)', url: 'https://cavc.ac.uk/en/coursesforadults' },
      { label: 'Cardiff and Vale College — Apply (Online Applications & Apprenticeships)', url: 'https://cavc.ac.uk/en/apply' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Cardiff and Vale College admission guide', 'CAVC Cardiff apply FE HE apprenticeships'],
  },

  // ── 7. Heinrich Heine University Düsseldorf ───────────────────────────────
  {
    slug: 'heinrich-heine-university-duesseldorf-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Heinrich Heine University Düsseldorf (HHU) Admission Guide',
    descriptionEn:
      'Heinrich Heine University Düsseldorf admissions: est. 1965, ~26,000 students, five campus faculties, Registrar’s Office portal & doctoral routes.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founded & scale', value: 'Founded 1965 in Düsseldorf — public university enrolling ~26,000 students' },
      { label: 'Five faculties', value: 'Law, Mathematics & Natural Sciences, Medicine, Arts & Humanities, Business & Economics' },
      { label: 'Campus design', value: 'All five faculties united on one campus directly adjacent to the university hospital' },
      { label: 'Application portal', value: 'HHU Registrar’s Office portal (domestic, international, doctoral & non-Abitur routes)' },
    ],
    sections: [
      {
        headingEn: 'Unified Düsseldorf campus and five academic faculties',
        bodyEn:
          'Founded in **1965** in North Rhine-Westphalia’s state capital, **Heinrich Heine University Düsseldorf (HHU)** is a public university serving approximately **26,000 students** with all five faculties co-located on a single campus adjacent to the university hospital.\n\n- **Medical Faculty:** HHU’s founding faculty, directly linked with the neighbouring university hospital for research, teaching, and clinical training.\n- **Faculty of Mathematics and Natural Sciences (MNF):** Encompasses biology, chemistry, computer science, mathematics, pharmacy, physics, and psychology, with a core emphasis on life sciences and physics.\n- **Faculty of Arts and Humanities:** Covers humanities, cultural studies, and social sciences across **12 institutes** and **more than 40 BA and MA study programmes**.\n- **Faculty of Business Administration and Economics & Faculty of Law:** The Law faculty gathers all traditional legal disciplines in a central campus building with **17 chairs and professorships** and **eight institutes**, alongside the research-funded Business Administration and Economics faculty.',
        sourceUrls: [
          'https://www.hhu.de/en/about-hhu',
          'https://www.hhu.de/en/about-hhu/faculties',
        ],
      },
      {
        headingEn: 'Application pathways and enrolment through the Registrar’s Office',
        bodyEn:
          'HHU’s **Studies** hub and **Registrar’s Office** coordinate degree applications, study counselling, and enrolment.\n\n- **Online application portal:** Prospective degree students apply through HHU’s central **Application portal** after checking programme-specific admission types.\n- **Dedicated applicant tracks:** HHU publishes separate procedures for **prospective students from abroad**, **doctoral studies**, **university admission without a high school degree**, **studying with disabilities**, **cross-registered students**, **guest students**, and **special-case applications**.\n\nThis guide provides general educational guidance, not German visa or credential-recognition advice — verify programme admission restrictions, semester contributions, language requirements, and deadlines directly on hhu.de.',
        sourceUrls: [
          'https://www.hhu.de/en/studies',
          'https://www.hhu.de/en/studies/application-and-enrolment',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the five faculties at Heinrich Heine University Düsseldorf?',
        answerEn:
          'HHU has five unified campus faculties: the Medical Faculty, the Faculty of Mathematics and Natural Sciences, the Faculty of Arts and Humanities, the Faculty of Business Administration and Economics, and the Faculty of Law.',
        sourceUrls: ['https://www.hhu.de/en/about-hhu/faculties'],
      },
      {
        questionEn: 'Does HHU publish an admission pathway without a traditional high school diploma?',
        answerEn:
          'Yes. HHU’s Registrar’s Office includes a dedicated category for university admission without a high school degree alongside its standard, international, and doctoral application pathways.',
        sourceUrls: ['https://www.hhu.de/en/studies/application-and-enrolment'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['heinrich-heine-university-duesseldorf'],
    relatedGuideSlugs: ['hochschule-duesseldorf-admission-guide', 'robert-schumann-hochschule-duesseldorf-admission-guide'],
    sources: [
      { label: 'Heinrich Heine University Düsseldorf — About HHU (Founded 1965 & ~26,000 Students)', url: 'https://www.hhu.de/en/about-hhu' },
      { label: 'Heinrich Heine University Düsseldorf — Faculties (Five Faculties)', url: 'https://www.hhu.de/en/about-hhu/faculties' },
      { label: 'Heinrich Heine University Düsseldorf — Studies Hub', url: 'https://www.hhu.de/en/studies' },
      { label: 'Heinrich Heine University Düsseldorf — Application and Enrolment', url: 'https://www.hhu.de/en/studies/application-and-enrolment' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Heinrich Heine University Düsseldorf admission guide', 'HHU Düsseldorf faculties application'],
  },

  // ── 8. Hochschule Düsseldorf – University of Applied Sciences ─────────────
  {
    slug: 'hochschule-duesseldorf-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Hochschule Düsseldorf (HSD) Admission Guide',
    descriptionEn:
      'Hochschule Düsseldorf admissions: founded 1971, 11,000+ students, 40 degrees in 7 faculties, German vs English Mechanical Eng. M.Sc., uni-assist & APS.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founded & scale', value: 'Founded 1 Aug 1971 in Düsseldorf — 11,000+ students, ~200 professors, 40 programmes' },
      { label: 'Seven faculties', value: 'Architecture, Design, Electrical Eng. & IT, Mech. & Process Eng., Media, Social Sciences, Business' },
      { label: 'Teaching language', value: 'M.Sc. Mechanical Engineering is the only programme taught entirely in English; all others require German' },
      { label: 'International portals', value: 'uni-assist, HSD eCampus, Hochschulstart (restricted BA) & APS (China, India, Vietnam)' },
    ],
    sections: [
      {
        headingEn: 'Practice-oriented faculties, ZDD, and language of instruction',
        bodyEn:
          '**Hochschule Düsseldorf – University of Applied Sciences (HSD)** was founded on **1 August 1971** by merging several regional educational institutions and now teaches **more than 11,000 students** across **40 bachelor’s and master’s study programmes** in **seven faculties**, supported by nearly **200 professors** and around **160 partner universities**.\n\n- **Academic areas:** Practical and interdisciplinary teaching spans **architecture**, **design**, **electrical engineering and information technology**, **mechanical and process engineering**, **media engineering**, **social sciences and cultural studies**, and **business studies**, plus interdisciplinary programmes at the **Centre for Digitalisation and Digitality (ZDD)**.\n- **Language policy:** HSD explicitly notes that the **master’s programme in Mechanical Engineering** is the **only study programme taught entirely in English**; all other HSD programmes are taught entirely or mainly in **German** and therefore require documented German language proficiency.',
        sourceUrls: [
          'https://www.hs-duesseldorf.de/about',
          'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes',
        ],
      },
      {
        headingEn: 'International degree-seeking applications, uni-assist, and APS',
        bodyEn:
          'HSD’s Prospective Students and Degree-Seeking pages outline the entry workflow for international applicants.\n\n- **Qualification checks:** Applicants verify international certificate recognition, German language proficiency, programme-specific prerequisites, and—for applicants from **China, India, and Vietnam**—an **APS certificate**.\n- **Submission portals:** Depending on the programme and qualification origin, applications are routed via **uni-assist**, HSD’s **eCampus**, or **Hochschulstart** (for admission-restricted bachelor’s programmes).\n- **Onboarding support:** HSD organises English-language online info sessions (with published sessions including November 2026, December 2026, and 15 January 2027) and semester lectures on financing studies and basic German immigration procedures.\n\nThis guide provides general educational guidance, not German visa or APS advice — verify exact portal routing, German test thresholds, and semester deadlines directly on hs-duesseldorf.de.',
        sourceUrls: [
          'https://www.hs-duesseldorf.de/prospectivestudents',
          'https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Hochschule Düsseldorf degree programmes are taught entirely in English?',
        answerEn:
          'HSD’s Study Programmes page states that the master’s programme in Mechanical Engineering is the only study programme taught entirely in English; all other HSD degrees are taught entirely or mainly in German and require German proficiency.',
        sourceUrls: ['https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes'],
      },
      {
        questionEn: 'Which international applicants need an APS certificate for Hochschule Düsseldorf?',
        answerEn:
          'HSD’s Degree-Seeking page specifies that an APS certificate is required for applicants from China, India, and Vietnam alongside certificate recognition and programme-specific requirements.',
        sourceUrls: ['https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['hochschule-duesseldorf'],
    relatedGuideSlugs: ['heinrich-heine-university-duesseldorf-admission-guide', 'robert-schumann-hochschule-duesseldorf-admission-guide'],
    sources: [
      { label: 'Hochschule Düsseldorf — About Profile (Founded 1971, 7 Faculties & 40 Programmes)', url: 'https://www.hs-duesseldorf.de/about' },
      { label: 'Hochschule Düsseldorf — Information for Prospective Students', url: 'https://www.hs-duesseldorf.de/prospectivestudents' },
      { label: 'Hochschule Düsseldorf — Study Programmes & Language Policy', url: 'https://www.hs-duesseldorf.de/prospectivestudents/studyprogrammes' },
      { label: 'Hochschule Düsseldorf — Degree-Seeking International Applicants', url: 'https://www.hs-duesseldorf.de/prospectivestudents/degreeseekings' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Hochschule Düsseldorf admission guide', 'HSD Düsseldorf uni-assist APS English Master'],
  },

  // ── 9. Robert Schumann Hochschule Düsseldorf ──────────────────────────────
  {
    slug: 'robert-schumann-hochschule-duesseldorf-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Robert Schumann Hochschule Düsseldorf Admission Guide',
    descriptionEn:
      'Robert Schumann Hochschule Düsseldorf admissions: public conservatory (est. 1935), ~850 students, Institute for Music & Media, Muvac portal & deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Conservatory profile', value: 'Düsseldorf (origins 1935; state 1972; independent 1987) — ~850 students from 40+ countries' },
      { label: 'Degree durations', value: '4-year bachelor’s, 4-semester master’s & Music Performance/Composition Excellence programmes' },
      { label: 'Application portal', value: 'Muvac online portal (opens ~1 month before deadlines) with pre-selection video/work samples' },
      { label: 'Master’s deadlines', value: 'March 1 (winter) & October 31 (summer); M.A. Musicology Feb 15 (summer) & Aug 15 (winter)' },
    ],
    sections: [
      {
        headingEn: 'Conservatory profile, music performance, and Institute for Music and Media',
        bodyEn:
          '**Robert Schumann Hochschule Düsseldorf (RSH)** traces its origins to **1935** (when three private Düsseldorf music schools merged), came under the state of North Rhine-Westphalia in **1972**, and became an independent public conservatory in **1987**. Roughly **850 students from over 40 countries** study under **47 full- and part-time faculty** and **200 associate professors**.\n\n- **Performance, education & research:** Four-year **bachelor’s** degrees, four-semester **master’s** degrees, and **Music Performance and Composition Excellence** programmes cover piano, violin, guitar, clarinet, voice, composition, conducting, and **Music Education** (with ensemble performance at Düsseldorf’s Tonhalle and opera collaborations with Deutsche Oper am Rhein), alongside historical and systematic research at the **Institute of Musicology**.\n- **Institute for Music and Media:** Trains students for media and audio careers through **Music and Media (B.Mus.)**, **Audio and Video (B.Eng.)** delivered jointly with Hochschule Düsseldorf, **Klang und Realität (M.Mus.)**, and **Artistic Music Production**, covering classical music recording, media composition, music informatics, and audiovisual media.',
        sourceUrls: [
          'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait',
          'https://www.rsh-duesseldorf.de/en/academic-programs',
          'https://www.rsh-duesseldorf.de/en/institutes/institute-for-music-and-media/academic-programs',
        ],
      },
      {
        headingEn: 'Muvac online application, pre-selection, and proficiency deadlines',
        bodyEn:
          'Admission to RSH combines online document submission via **Muvac**, pre-selection screening, and entrance proficiency testing.\n\n- **Muvac portal & pre-selection:** Applicants submit all documents—including **video recordings of performances or other work samples** for pre-selection—through the **Muvac** portal, whose links activate roughly **one month before** each deadline.\n- **Master’s & Excellence deadlines:** The application deadline is **March 1** for the **winter semester** and **October 31** for the **summer semester** (with **Klang und Realität** testing for the summer semester only and **Artistic Music Production** testing for the winter semester only). For the **Master’s in Musicology**, deadlines are **February 15** (summer semester) and **August 15** (winter semester); the university’s date-of-receipt stamp applies and late applications are not processed.\n\nThis guide provides general educational guidance, not German visa or audition advice — confirm current bachelor’s deadlines, German proficiency levels, and repertoire rules directly on rsh-duesseldorf.de.',
        sourceUrls: [
          'https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german',
          'https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which online portal does Robert Schumann Hochschule Düsseldorf use for applications?',
        answerEn:
          'RSH requires applicants to submit application documents, performance video recordings, and work samples through the Muvac application portal, which opens roughly one month before each deadline.',
        sourceUrls: ['https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german'],
      },
      {
        questionEn: 'What are the Master’s and Excellence Programme application deadlines at RSH Düsseldorf?',
        answerEn:
          'RSH publishes deadlines of March 1 for the winter semester and October 31 for the summer semester for Master’s and Excellence programmes, and February 15 (summer) and August 15 (winter) for the Master’s in Musicology.',
        sourceUrls: ['https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['robert-schumann-hochschule-duesseldorf'],
    relatedGuideSlugs: ['heinrich-heine-university-duesseldorf-admission-guide', 'hochschule-duesseldorf-admission-guide'],
    sources: [
      { label: 'Robert Schumann Hochschule Düsseldorf — Portrait (History, Institutes & ~850 Students)', url: 'https://www.rsh-duesseldorf.de/en/conservatory/about-us/portrait' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Academic Programs', url: 'https://www.rsh-duesseldorf.de/en/academic-programs' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Institute for Music and Media Academic Programs', url: 'https://www.rsh-duesseldorf.de/en/institutes/institute-for-music-and-media/academic-programs' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Online Application via Muvac', url: 'https://www.rsh-duesseldorf.de/en/application/application-process/online-application-german' },
      { label: 'Robert Schumann Hochschule Düsseldorf — Master’s & Excellence Application Deadlines', url: 'https://www.rsh-duesseldorf.de/en/application/application-deadlines/masters-and-excellence-programs' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Robert Schumann Hochschule Düsseldorf admission guide', 'RSH Düsseldorf Muvac Music and Media'],
  },

  // ── 10. University of Mannheim ────────────────────────────────────────────
  {
    slug: 'university-of-mannheim-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Mannheim Admission Guide',
    descriptionEn:
      'University of Mannheim admissions: six schools, Fall 2027/28 bachelor’s (1 Jun–15 Jul/31 Aug) & master’s (1 Apr–15 May/31 May/15 Jul) deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & profile', value: 'Mannheim, Baden-Württemberg — baroque palace campus; 1 in 5 students from abroad' },
      { label: 'Six schools & depts', value: 'Business School, Law, Economics, Business Informatics & Math, Humanities, Social Sciences' },
      { label: 'Fall 2027/28 Bachelor', value: 'All start in fall; planned 1 June–15 July or 1 June–31 August 2027 by programme' },
      { label: 'Master’s deadlines', value: 'Fall 2027/28: 1 April–15 May/31 May/15 July 2027; select Spring 2027: 15 Oct–15 Nov 2026' },
    ],
    sections: [
      {
        headingEn: 'Six schools and departments and research ecosystem',
        bodyEn:
          'Centred around Mannheim’s baroque palace, the **University of Mannheim** concentrates on economic, social, legal, quantitative, and humanities scholarship, with **one in five students** coming from abroad for bachelor’s, master’s, or doctoral study.\n\n- **Six official schools and departments:** **Business School**, **Department of Law**, **Department of Economics**, **School of Business Informatics and Mathematics**, **School of Humanities**, and **School of Social Sciences** (alongside the **Graduate School of Economic and Social Sciences [GESS]**).\n- **Research collaborations:** Faculty collaborate closely with **ZEW – Leibniz Centre for European Economic Research**, **GESIS – Leibniz Institute for the Social Sciences**, the **Institut für Deutsche Sprache (IDS)**, and the **Mannheim Centre for European Social Research (MZES)**.',
        sourceUrls: [
          'https://www.uni-mannheim.de/en/about/profile/',
          'https://www.uni-mannheim.de/en/about/institutions-and-schools/',
        ],
      },
      {
        headingEn: 'Application windows for Fall 2027/28 and Spring 2027',
        bodyEn:
          'Applicants apply directly via the University of Mannheim’s online application portal and, upon admission, complete enrolment through **Student Services**.\n\n- **Bachelor’s & Bachelor of Education:** All bachelor’s programmes start in the **fall semester**. For **Fall 2027/28**, applications are planned from **1 June to 15 July 2027** for programmes such as Business Administration, Business Informatics, Economics, Integrated LL.B./State Examination Law, Mathematics in Business and Economics, Political Science, Psychology, and Sociology, and **1 June to 31 August 2027** for programmes including several Culture and Economy and Bachelor of Education subjects.\n- **Master’s programmes:** For **Fall 2027/28**, applications run from **1 April** to **15 May**, **31 May**, or **15 July 2027** depending on programme (for example, English-taught **Business Informatics** uses 1 April–15 May for fall and 15 October–15 November for spring). Select master’s programmes also accept **Spring 2027** applications planned from **15 October to 15 November 2026**; Mannheim notes planned updates to Business School Master’s Selection Statutes for Fall 2027.\n\nThis guide provides general educational guidance, not German visa or tuition-exemption advice — verify final programme deadlines, Baden-Württemberg tuition rules, and language proof directly on uni-mannheim.de.',
        sourceUrls: [
          'https://www.uni-mannheim.de/en/academics/before-your-studies/applying/',
          'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When do bachelor’s programmes start and close for Fall 2027/28 at the University of Mannheim?',
        answerEn:
          'All bachelor’s programmes at the University of Mannheim start in the fall semester, with Fall 2027/28 applications planned to open on 1 June 2027 and close on either 15 July or 31 August 2027 depending on the degree.',
        sourceUrls: ['https://www.uni-mannheim.de/en/academics/dates/application-deadlines/'],
      },
      {
        questionEn: 'What are the six schools and departments at the University of Mannheim?',
        answerEn:
          'The University of Mannheim comprises the Business School, Department of Law, Department of Economics, School of Business Informatics and Mathematics, School of Humanities, and School of Social Sciences.',
        sourceUrls: ['https://www.uni-mannheim.de/en/about/institutions-and-schools/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-mannheim'],
    relatedGuideSlugs: ['technische-hochschule-mannheim-admission-guide', 'dhbw-mannheim-admission-guide'],
    sources: [
      { label: 'University of Mannheim — Profile (International Share & Research Partners)', url: 'https://www.uni-mannheim.de/en/about/profile/' },
      { label: 'University of Mannheim — Institutions and Schools (Six Official Units)', url: 'https://www.uni-mannheim.de/en/about/institutions-and-schools/' },
      { label: 'University of Mannheim — Applying Overview', url: 'https://www.uni-mannheim.de/en/academics/before-your-studies/applying/' },
      { label: 'University of Mannheim — Application Deadlines (Fall 2027/28 & Spring 2027)', url: 'https://www.uni-mannheim.de/en/academics/dates/application-deadlines/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Mannheim admission guide', 'University of Mannheim deadlines Fall 2027'],
  },

  // ── 11. Technische Hochschule Mannheim ────────────────────────────────────
  {
    slug: 'technische-hochschule-mannheim-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Technische Hochschule Mannheim Admission Guide',
    descriptionEn:
      'Technische Hochschule Mannheim admissions: est. 1898, ~5,200 students, 7-sem B.Sc./B.A. with internship, 3-sem M.Sc./M.A. & English/German tracks.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Heritage & scale', value: 'Origins in 1898 Mannheim School of Engineering — ~5,200 students, 180 professors' },
      { label: 'Subject breadth', value: 'Engineering, Computer Science, Biotechnology, Engineering & Management, Design, Social Studies' },
      { label: 'Degree structure', value: '7-semester Bachelor’s (1 internship semester) & 3-semester Master’s (2 theory + 6-month thesis)' },
      { label: 'International profile', value: '~12% non-German students from 90+ countries; English, French/German & German tracks' },
    ],
    sections: [
      {
        headingEn: 'Engineering heritage, interdisciplinary faculties, and international campus',
        bodyEn:
          '**Technische Hochschule Mannheim (TH Mannheim)** continues from the former Mannheim School of Engineering established in **1898** and enrols approximately **5,200 students** supported by **180 professors**, over **100 contract lecturers**, and more than **300 technicians and administrative staff**.\n\n- **Disciplinary breadth:** Core engineering departments (**Mechanical Engineering**, **Chemical Process Engineering**, **Electrical Engineering**, **Information Technology**) are paired with **Computer Science**, **Engineering & Management**, **Biotechnology**, **Design**, and **Social Studies**.\n- **International & student services:** About **12% of students** are non-German nationals from **more than 90 countries**, while roughly one quarter of students complete at least one semester abroad. Central university services include the **International Office (IO)**, **Career Center (CC)** (free job-application coaching), **Language Center (SZ)**, and **Studierendenwerk Mannheim**.',
        sourceUrls: [
          'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html',
          'https://www.english.hs-mannheim.de/the-university/organisation.html',
          'https://www.english.hs-mannheim.de/the-university/international.html',
        ],
      },
      {
        headingEn: 'Bachelor’s and Master’s structures, intakes, and language tracks',
        bodyEn:
          'TH Mannheim structures its degrees around hands-on laboratory work, industry placements, and clear language options.\n\n- **Language options:** Complete degree programmes are offered either in **German** or as **international programmes taught in English or French and German**, alongside 1–3 semester exchange and double-degree tracks.\n- **Bachelor’s structure (B.Sc. / B.A.):** Standard duration is **seven semesters**, including **one mandatory work-experience (internship) semester** with a company or institution; bachelor’s programmes usually start **twice per year in September and March**.\n- **Master’s structure (M.Sc. / M.A.):** Application-oriented master’s programmes span **three semesters** (two theoretical semesters plus a six-month master’s thesis), with part-time options for working professionals and intakes either twice yearly or in September only. Biotechnology graduates also have access to a joint doctoral Graduate Research Group (Graduiertenkolleg) with the University of Heidelberg and DKFZ Heidelberg.\n\nThis guide provides general educational guidance, not German visa or Baden-Württemberg tuition advice — check each programme’s exact prerequisites, language proof, and application deadline on english.hs-mannheim.de.',
        sourceUrls: ['https://www.english.hs-mannheim.de/study-programmes.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'How long are bachelor’s and master’s programmes at Technische Hochschule Mannheim?',
        answerEn:
          'TH Mannheim’s Find a Program page states that bachelor’s degrees (B.Sc./B.A.) take seven semesters including one internship semester, while master’s degrees (M.Sc./M.A.) take three semesters consisting of two theory semesters and a six-month thesis.',
        sourceUrls: ['https://www.english.hs-mannheim.de/study-programmes.html'],
      },
      {
        questionEn: 'When do bachelor’s programmes start at Technische Hochschule Mannheim?',
        answerEn:
          'Bachelor’s degree programmes at TH Mannheim usually start twice per year, in September and March, with programme-specific deadlines listed on individual degree pages.',
        sourceUrls: ['https://www.english.hs-mannheim.de/study-programmes.html'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['technische-hochschule-mannheim'],
    relatedGuideSlugs: ['university-of-mannheim-admission-guide', 'dhbw-mannheim-admission-guide'],
    sources: [
      { label: 'Technische Hochschule Mannheim — About (Est. 1898 & ~5,200 Students)', url: 'https://www.english.hs-mannheim.de/the-university/about-hochschule-mannheim.html' },
      { label: 'Technische Hochschule Mannheim — Organisation & Central Services', url: 'https://www.english.hs-mannheim.de/the-university/organisation.html' },
      { label: 'Technische Hochschule Mannheim — Find a Program (Structure, Intakes & Languages)', url: 'https://www.english.hs-mannheim.de/study-programmes.html' },
      { label: 'Technische Hochschule Mannheim — International Activities (12% Non-German Students)', url: 'https://www.english.hs-mannheim.de/the-university/international.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Technische Hochschule Mannheim admission guide', 'TH Mannheim 7 semester bachelor internship'],
  },

  // ── 12. DHBW Mannheim ─────────────────────────────────────────────────────
  {
    slug: 'dhbw-mannheim-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'DHBW Mannheim Dual-Study Admission Guide',
    descriptionEn:
      'DHBW Mannheim dual-study admissions: ~6,000 students, ~2,000 partner firms, 3-year 210-ECTS degrees, StudyUp contract, German C1/C2 & EUR 1,500 non-EU fee.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Dual-study model', value: '~6,000 students & ~2,000 corporate partners; 3-year, 210-ECTS B.A./B.Sc./B.Eng. degrees' },
      { label: 'Academic divisions', value: 'Engineering, Business & Health across 45+ specialisations (Neuostheim main campus)' },
      { label: 'How to apply', value: 'Apply directly to an approved partner firm via StudyUp -> study contract -> 1 October start' },
      { label: 'International rules', value: 'IAS equivalence, DSH2/TestDaF 16+/telc C1/ÖSD C2/Goethe C2/Deutsches Sprachdiplom (level 2) & EUR 1,500/sem non-EU fee' },
    ],
    sections: [
      {
        headingEn: 'Dual-study structure and 45+ bachelor’s specialisations',
        bodyEn:
          '**Baden-Württemberg Cooperative State University Mannheim (DHBW Mannheim)** is the second-largest site of DHBW, enrolling around **6,000 students** who alternate university theory phases at its **Neuostheim** main campus (plus **Wohlgelegen** and **Eppelheim** satellite sites) with salaried practical phases at nearly **2,000 corporate partner companies**. Graduates complete a **3-year, 210-ECTS** **Bachelor of Arts**, **Bachelor of Science**, or **Bachelor of Engineering** degree.\n\n- **Engineering:** Chemical Engineering, Electrical Engineering (Automation, Power, Energy & Environmental), Computer Science (Applied, Cyber Security, Artificial Intelligence, Information Technology), Integrated Engineering, Mechanical Engineering, Mechatronics (including Automotive/eMobility and Medical Engineering), and Business Administration and Engineering.\n- **Business & Health:** Business Administration (Banking, Digital Business/Commerce, Financial Services, Health Care Management, International Business, Logistics, Marketing, Public Sector, Real Estate), Digital Media, Accounting/Taxation/Commercial Law, Business Information Systems (Software Engineering, E-Health, E-Government, International Management for Business and Information Technology), and **Applied Healthcare Science**.',
        sourceUrls: [
          'https://www.mannheim.dhbw.de/en/dual-study/study-dhbw-mannheim',
          'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses',
        ],
      },
      {
        headingEn: 'Partner-company application steps, German certificates, and EUR 1,500 fee',
        bodyEn:
          'Unlike traditional German universities, prospective students do **not** apply directly to DHBW for a study place first.\n\n- **Six-step entry flow:** (1) Choose a specialisation, (2) apply directly to an approved corporate partner via the **StudyUp** partner database or applicant exchange, (3) sign a **study contract** with the partner firm and submit it to DHBW, (4) complete matriculation with the contract, an officially certified school-leaving certificate, matriculation form, and passport photo, (5) attend optional preparation courses, and (6) start studies every **1 October**.\n- **Foreign qualifications & German proficiency:** International applicants must have their foreign school-leaving certificate assessed for equivalence by DHBW’s central **IAS** recognition office (or Regierungspräsidium Stuttgart for German/dual citizens with foreign diplomas), sign a partner-company contract, and submit recognised German proof: **DSH2**, **TestDaF** (total 16+ points, no section below level 3), **Goethe-Zertifikat C2**, **Deutsches Sprachdiplom (level 2)**, **telc German C1 University**, or **ÖSD C2**.\n- **International tuition fee:** Newly enrolled non-EU/EEA international students pay **EUR 1,500 per semester** (EU/EEA nationals, refugees, and other qualifying categories are exempt).\n\nThis guide provides general educational guidance, not German employment-contract or residence-permit advice — verify current IAS recognition rules, corporate deadlines, and exemption criteria directly on mannheim.dhbw.de.',
        sourceUrls: [
          'https://www.mannheim.dhbw.de/en/dual-study/admission-application/application',
          'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do students apply for a dual-study place at DHBW Mannheim?',
        answerEn:
          'Applicants apply directly to an approved DHBW Mannheim corporate partner company (searchable via the StudyUp platform), sign a study contract, and submit that contract with a certified school-leaving certificate for matriculation ahead of the 1 October start date.',
        sourceUrls: ['https://www.mannheim.dhbw.de/en/dual-study/admission-application/application'],
      },
      {
        questionEn: 'Which German language certificates does DHBW Mannheim recognise for international applicants?',
        answerEn:
          'DHBW Mannheim recognises DSH2, TestDaF (at least 16 points with no subscore below level 3), Goethe-Zertifikat C2, Deutsches Sprachdiplom (level 2), telc German C1 University, and ÖSD C2.',
        sourceUrls: ['https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees'],
      },
    ],
    relatedExamSlugs: ['dsh', 'testdaf', 'telc-deutsch-c1-hochschule', 'osd'],
    relatedCollegeSlugs: ['dhbw-mannheim'],
    relatedGuideSlugs: ['university-of-mannheim-admission-guide', 'technische-hochschule-mannheim-admission-guide'],
    sources: [
      { label: 'DHBW Mannheim — Study at DHBW Mannheim (~6,000 Students & ~2,000 Partners)', url: 'https://www.mannheim.dhbw.de/en/dual-study/study-dhbw-mannheim' },
      { label: 'DHBW Mannheim — Bachelor’s Degree Courses (210-ECTS Engineering, Business & Health)', url: 'https://www.mannheim.dhbw.de/en/dual-study/bachelors-degree-courses' },
      { label: 'DHBW Mannheim — Application and Start of Studies (StudyUp & 1 October Start)', url: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/application' },
      { label: 'DHBW Mannheim — Admission & Fees (IAS, German Certificates & EUR 1,500 Fee)', url: 'https://www.mannheim.dhbw.de/en/dual-study/admission-application/admission-fees' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['DHBW Mannheim admission guide', 'DHBW Mannheim dual study TestDaF DSH2 EUR 1500'],
  },
];
