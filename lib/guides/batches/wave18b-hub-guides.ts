import type { Guide } from '@/lib/guides';

/**
 * Wave 18B — 15 Dedicated Net-New University Admission Guides Across 6 Peer Destinations
 * Paired with WAVE18B_CITY_HUBS_BATCH (16 new secular colleges unlocking 8 brand-new
 * regional city directories: Limerick, Groningen, Coimbra, Lethbridge, Berkeley,
 * Kuala Lumpur, Kanazawa, Gorakhpur).
 *
 * Note on merge-first compliance (Constitution §11.1a): Asia Pacific University of
 * Technology & Innovation (asia-pacific-university-malaysia) pairs 1:1 with the
 * existing canonical guide `asia-pacific-university-apu-admission-guide` enriched
 * via `applyWave18BExistingGuideLinks` below (zero duplicate guides).
 *
 * Every fact, academic unit, deadline, fee, portal, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false,
 * exactMatch=true) official institutional pages on 2026-12-13.
 */
export const WAVE18B_HUB_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Limerick, Ireland (Technological University of the Shannon) ──
  {
    slug: 'technological-university-of-the-shannon-tus-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Technological University of the Shannon (TUS) Admission Guide',
    descriptionEn:
      'Official guide to TUS in Limerick, Ireland: 7 Midwest/Midlands campuses, Moylish & LSAD faculties, CAO Alert List 2027, Midwest pathways, and TUS Global entry.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Limerick footprint', value: 'Principal Midwest campus at Moylish Park (7,000+ students) plus Clare Street, Coonagh, and George’s Quay across 7 TUS campuses (15,000+ students)' },
      { label: 'Course formats', value: 'Undergraduate, Undergraduate Add-Ons, Part-Time, Postgraduate (Level 9 MA/MSc & Level 10 PhD), Flexible & Professional Learning, and Apprenticeships' },
      { label: 'Domestic & EU routes', value: 'CAO (TUS CAO Alert List 2027), Mature (23+), Advanced Entry (years 2–4), ACCS, RPL, Deferred Entry, and FET progression via admissions.midwest@tus.ie' },
      { label: 'International review', value: 'Over 100 nationalities represented; country-specific academic credentials and English language rules assessed case by case through TUS Global' },
    ],
    sections: [
      {
        headingEn: 'Seven-campus structure, Moylish Park Limerick, and Limerick School of Art and Design',
        bodyEn:
          '**Technological University of the Shannon (TUS)** operates across **seven campuses** in Ireland’s Midwest and Midlands, enrolling **more than 15,000 students** across four counties with principal campuses in **Limerick** and **Athlone**. Within Limerick city alone, TUS lists four campus locations — **Moylish Park** (its principal Midwest campus with **over 7,000 students**, lecture theatres, science labs, computer suites, the Millennium Theatre, gym, pitches, and student radio station Wired FM), **Clare Street**, **Coonagh**, and **George’s Quay** — alongside academic faculties including the **Limerick School of Art and Design (LSAD)**.\n\nThe TUS course catalogue spans **Undergraduate**, **Undergraduate Add-Ons**, **Part-Time**, **Postgraduate** (including Level 9 MA/MSc and Level 10 PhD programmes), **Flexible and Professional Learning**, and **Apprenticeships** across nine core domains: Art, Design and Media; Construction and Built Environment; Business; Engineering; Hospitality and Tourism; Information Technology and Software; Nursing and Health Science; Social Science; and Sport.',
        sourceUrls: [
          'https://tus.ie/our-story/',
          'https://tus.ie/courses/',
          'https://tus.ie/campuses/moylish/',
        ],
      },
      {
        headingEn: 'Midwest Admissions pathways (CAO 2027, Mature, RPL, Advanced Entry) and TUS Global review',
        bodyEn:
          'TUS maintains two dedicated admissions offices: the **Midwest Campuses Admissions Office** (admissions.midwest@tus.ie — covering Limerick city, Thurles, Clonmel, and Ennis) and the **Athlone Campus Admissions Office**. Domestic and EU undergraduate applicants apply via the **Central Applications Office (CAO)** — checking the published **TUS CAO Alert List 2027** for updates — alongside dedicated routes for **Mature applicants (aged 23+)**, **Advanced Entry** into years 2, 3, or 4, **ACCS** part-time credit accumulation, **Recognition of Prior Learning (RPL)**, **Deferred Entry**, **Mid-West maths requirements**, and **Further Education & Training (FET) pathways**.\n\nInternational applicants from **over 100 nationalities** submit credentials through **TUS Global**, where academic qualifications are assessed by country on a **case-by-case basis** alongside published **English Language Requirements**. This guide provides general educational information, not Irish immigration or legal advice — verify active CAO codes, entry tariffs, and Irish study-permission rules directly on tus.ie and official Irish government channels.',
        sourceUrls: [
          'https://tus.ie/admissions/',
          'https://tus.ie/admissions/midwest/',
          'https://tus.ie/global/international-admissions/entry-requirements/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which TUS campuses operate inside Limerick city?',
        answerEn:
          'TUS’s course directory lists four Limerick city locations — Moylish (its principal Midwest campus with over 7,000 students at Moylish Park, V94 EC5T), Clare Street, Coonagh, and George’s Quay.',
        sourceUrls: [
          'https://tus.ie/our-story/',
          'https://tus.ie/courses/',
          'https://tus.ie/campuses/moylish/',
        ],
      },
      {
        questionEn: 'How does TUS assess Mature, transfer, and non-EU international applicants?',
        answerEn:
          'Midwest campuses provide dedicated Mature (aged 23+), Advanced Entry (years 2–4), ACCS, RPL, and FET progression pathways via admissions.midwest@tus.ie, while international applicants from over 100 nationalities are reviewed country by country on a case-by-case basis with English language checks through TUS Global.',
        sourceUrls: [
          'https://tus.ie/admissions/midwest/',
          'https://tus.ie/global/international-admissions/entry-requirements/',
        ],
      },
    ],
    relatedExamSlugs: ['irish-leaving-certificate', 'qqi-fet'],
    relatedCollegeSlugs: [
      'technological-university-of-the-shannon',
      'college-of-fet-mulgrave-street-campus',
      'university-of-limerick',
    ],
    relatedGuideSlugs: [
      'college-of-fet-mulgrave-street-campus-limerick-admission-guide',
      'how-to-get-admission-in-university-of-limerick',
    ],
    sources: [
      { label: 'Technological University of the Shannon — Our Story', url: 'https://tus.ie/our-story/' },
      { label: 'Technological University of the Shannon — Courses Archive', url: 'https://tus.ie/courses/' },
      { label: 'Technological University of the Shannon — Admissions & CAO Alert List 2027', url: 'https://tus.ie/admissions/' },
      { label: 'Technological University of the Shannon — Midwest Admissions Pathways', url: 'https://tus.ie/admissions/midwest/' },
      { label: 'Technological University of the Shannon — International Entry Requirements', url: 'https://tus.ie/global/international-admissions/entry-requirements/' },
      { label: 'Technological University of the Shannon — Moylish Campus', url: 'https://tus.ie/campuses/moylish/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['TUS Limerick admission', 'Technological University of the Shannon CAO', 'Moylish Campus courses'],
  },

  // ── 2. UK & Ireland — Limerick, Ireland (College of FET – Mulgrave Street Campus) ──
  {
    slug: 'college-of-fet-mulgrave-street-campus-limerick-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'College of FET Mulgrave Street Campus Limerick Guide',
    descriptionEn:
      'Official guide to College of FET – Mulgrave Street Campus (formerly LCFE) in Limerick: fully funded QQI Level 5/6 awards, Tertiary progression, and online enrolment.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Public provider', value: 'Limerick and Clare Education and Training Board (ETB) — formerly LCFE / Limerick Senior College; 25,000+ learners across 300+ regional locations' },
      { label: 'Campus & awards', value: 'Mulgrave Street Campus (near Limerick City Centre) & Kilmallock Road Campus — QQI Level 5 & 6 Major Awards, Tertiary programmes, Apprenticeships' },
      { label: 'Tuition structure', value: 'Full-time day courses are fully funded with no tuition fees to pay; part-time evening courses include funded and fee-paying options' },
      { label: 'Enrolment & guidance', value: 'Learner Online Enrolment on collegeoffet.ie; Information Hub at O’Connell Avenue Campus, Limerick V94 W651 (1800 70 70 77)' },
    ],
    sections: [
      {
        headingEn: 'Fully funded QQI Level 5 and Level 6 programmes and Tertiary progression in central Limerick',
        bodyEn:
          '**College of FET – Mulgrave Street Campus** — formerly known as **Limerick College of Further Education (LCFE)** and **Limerick Senior College** — forms part of **Limerick and Clare Education and Training Board’s** multi-campus College of Further Education and Training, which delivers courses to **25,000 learners each year across over 300 locations**. Situated close to Limerick City Centre (with selected programmes delivered at the nearby **Kilmallock Road Campus**), Mulgrave Street runs **fully funded full-time day courses with no tuition fees to pay**, alongside funded and fee-paying part-time evening courses.\n\nAcademic provision bridges direct employment and higher-education progression through **QQI Level 5 and Level 6 Major Awards**, **Post-Leaving Certificate (PLC)** courses, **Tertiary degree pathways** (such as Stage 1 of Bachelor of Business Honours and Primary Teaching progression), and **Apprenticeships** (including Accounting Technician Year 1 and Year 2). Published full-time categories span **Childcare, Health and Social Care** (Early Learning and Care, Pre-Nursing, Healthcare Support, Applied Social Studies, Applied Psychology), **Visual Arts and Creative Media** (Art/Design portfolios, Fashion, Interior Design, Film and Television Production, Sound Engineering, Radio, Photography, Game Design, Acting), **Business and Administration** (Business, Marketing, Legal Administration), and **Computing, Science and Engineering**.',
        sourceUrls: [
          'https://collegeoffet.ie/Mulgrave/',
          'https://collegeoffet.ie/our-courses/',
        ],
      },
      {
        headingEn: 'Learner Online Enrolment, Active Inclusion Support, and Limerick Information Hub contacts',
        bodyEn:
          '**Learner Online Enrolment** on collegeoffet.ie is the primary mechanism for submitting applications (with paper registration forms used only in exceptional circumstances). Across the ETB network, provision also encompasses **Back to Education Initiative (BTEI)**, **Vocational Training Opportunities Scheme (VTOS)**, **Traineeships**, **Specific Skills Training**, **Core Skills (including ESOL and literacy)**, and **Youth Education**.\n\nEnrolled learners seeking disability or learning accommodations register with the **Active Inclusion Support Service**, while prospective applicants needing course advice can book an appointment with an **Information and Guidance Officer** through the **Limerick Information Hub** at O’Connell Avenue Campus (Technical Institute, O’Connell Avenue, Limerick V94 W651; freephone **1800 70 70 77**) or contact FET Division Administration at Kilmallock Road Campus (Limerick V94 Y6H3; **+353 (0)61 578 100**). This guide is general educational information, not legal or funding advice — confirm QQI course eligibility, residency funding rules, and start dates directly on collegeoffet.ie.',
        sourceUrls: [
          'https://collegeoffet.ie/our-courses/',
          'https://collegeoffet.ie/learners/',
          'https://collegeoffet.ie/contact/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do full-time courses at College of FET Mulgrave Street Campus charge tuition fees?',
        answerEn:
          'No. College of FET states on its Mulgrave Street Campus page that full-time courses are fully funded with no fees to pay, whereas part-time evening courses include both funded and fee-paying options.',
        sourceUrls: ['https://collegeoffet.ie/Mulgrave/'],
      },
      {
        questionEn: 'How can applicants get course guidance or learner support before enrolling in Limerick?',
        answerEn:
          'Applicants can contact the Limerick Information Hub at O’Connell Avenue Campus (1800 70 70 77) to schedule an Information and Guidance Officer appointment, and learners needing study accommodations register with the Active Inclusion Support Service.',
        sourceUrls: [
          'https://collegeoffet.ie/learners/',
          'https://collegeoffet.ie/contact/',
        ],
      },
    ],
    relatedExamSlugs: ['qqi-fet', 'irish-leaving-certificate'],
    relatedCollegeSlugs: [
      'college-of-fet-mulgrave-street-campus',
      'technological-university-of-the-shannon',
      'university-of-limerick',
    ],
    relatedGuideSlugs: [
      'technological-university-of-the-shannon-tus-admission-guide',
      'how-to-get-admission-in-university-of-limerick',
    ],
    sources: [
      { label: 'College of FET — Mulgrave Street Campus', url: 'https://collegeoffet.ie/Mulgrave/' },
      { label: 'College of FET — Our Courses & Online Enrolment', url: 'https://collegeoffet.ie/our-courses/' },
      { label: 'College of FET — Learners & Active Inclusion Support', url: 'https://collegeoffet.ie/learners/' },
      { label: 'College of FET — Contact & Limerick Information Hub', url: 'https://collegeoffet.ie/contact/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['College of FET Mulgrave Street Limerick', 'LCFE Limerick courses', 'QQI Level 5 6 Limerick'],
  },

  // ── 3. Europe — Groningen, Netherlands (Hanze University of Applied Sciences) ──
  {
    slug: 'hanze-university-of-applied-sciences-groningen-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Hanze University of Applied Sciences Groningen Guide',
    descriptionEn:
      'Official guide to Hanze UAS in Groningen, Netherlands: 1798 roots, English-taught Bachelor’s/Master’s, non-Dutch Eligibility Check, Studielink, and tuition rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Heritage & location', value: 'Founded 1798 in Groningen (Zernikeplein 7, 9747 AS Groningen); largest university of applied sciences in the Northern Netherlands' },
      { label: 'Applied curriculum', value: 'Work placement + graduation internship across programmes, Honours College, Start-up City, and a compulsory free 5-credit Dutch Language module' },
      { label: 'English-taught options', value: '12 Bachelor’s (incl. International Business 3/4-yr, Mechanical Engineering, Mechatronics, Creative Media) & 8 Master’s listed on Eligibility Check' },
      { label: 'Portal & 1 Sept rule', value: 'Apply via Studielink; all enrolment and tuition-payment conditions must be met before 1 September (SEPA 1 or 6 instalments from May, or bank transfer)' },
    ],
    sections: [
      {
        headingEn: 'Applied sciences curriculum in Groningen, English-taught degrees, and specialist academies',
        bodyEn:
          'Tracing its origins to a **1798** Groningen citizen-funded initiative (350 local donors), **Hanze University of Applied Sciences** is the Netherlands’ oldest comprehensive university of applied sciences and the largest in the Northern Netherlands — situated in a student city of roughly **60,000 students**. Hanze was the first Dutch university of applied sciences to establish an **International Business School** and is the only large Dutch higher education institution housing both an art academy (**Minerva Art Academy**) and a conservatory of music (**Prins Claus Conservatorium**), alongside facilities such as the **Digital Society Hub**, **Energy Academy Europe**, **Academy of Architecture**, **Start-up City**, and an **Honours College**.\n\nEvery degree blends theoretical foundations with practice: students complete a **work placement** and a **graduation internship** prior to finishing, and international students complete a **compulsory free 5-credit Dutch Language module** in Year 1 or Year 2. Hanze’s non-Dutch Eligibility Check covers **12 English-taught Bachelor’s degrees** (Creative Media and Game Technology, Energy and Power Electronics, 3-year and 4-year International Business, International Communication, International Facility Management, International Finance and Control, Marketing Management, Mechanical Engineering, Mechatronics, Popular Culture, and Sensors and Smart Systems) and **8 English-taught Master’s degrees** (Data Science for Life Sciences, Energy for Society, Interdisciplinary Business Professional, International Business and Management, International Communication, Renewable Energy, Smart Systems Engineering, and Sustainable Energy System Management).',
        sourceUrls: [
          'https://www.hanze.nl/en/about-hanze/our-story',
          'https://www.hanze.nl/en/studychoice/studying-at-hanze/why-hanze',
          'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
          'https://www.hanze.nl/en/contact-and-locations',
        ],
      },
      {
        headingEn: 'Studielink registration, non-Dutch diploma verification, and tuition-payment mechanics',
        bodyEn:
          'All Bachelor’s and Master’s applicants register through the Dutch national portal **Studielink** and must complete every enrolment condition — diploma verification, language requirements (for English- or German-taught tracks), and tuition-fee arrangement — **before 1 September**. Re-enrolment in subsequent years is not automatic; students must actively re-enrol each academic year. Non-Dutch diploma holders can run Hanze’s quick online **Eligibility Check** before submitting documents.\n\nTuition rates split between the government-set **statutory tuition fee** and programme-specific **institutional tuition fees**, determined by nationality, residence permit status, and any prior Dutch degree. Starting in **May**, students confirm payment inside Studielink via either **SEPA digital authorisation** (single debit or **six instalments** carrying a **€24** annual administration fee; 2026–27 instalment debits fall on 25 Sep, 26 Oct, 25 Nov, 25 Jan, 25 Feb, and 25 Mar) or a lump-sum **bank transfer** credited before 1 September (marking foreign-currency wires **OUR** rather than SHA and still selecting a payment method in Studielink). Student Administration (**STAD**, Van OlstBorg, Zernikeplein 7, **+31 (0)50 595 27 50**) supports enrolment queries. This guide is general educational information, not Dutch immigration (IND) or financial advice — confirm fees, visa steps, and deadlines directly on hanze.nl.',
        sourceUrls: [
          'https://www.hanze.nl/en/studychoice/application-and-entry-requirements',
          'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
          'https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees',
          'https://www.hanze.nl/en/contact-and-locations',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can applicants with a non-Dutch diploma check whether they qualify for Hanze UAS?',
        answerEn:
          'Applicants can use Hanze’s online Eligibility Check (covering 12 English-taught Bachelor’s and 8 Master’s degrees) for an immediate indication of whether they can apply directly via Studielink or need additional documents.',
        sourceUrls: [
          'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check',
          'https://www.hanze.nl/en/studychoice/application-and-entry-requirements',
        ],
      },
      {
        questionEn: 'When must Hanze UAS tuition payment be arranged, and are instalments available?',
        answerEn:
          'Tuition payment opens in Studielink from May and must be fulfilled before 1 September; residents of the Netherlands or SEPA countries can authorise one debit or six instalments (€24 annual administration fee), while others transfer the full fee in one payment.',
        sourceUrls: ['https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'hanze-university-of-applied-sciences',
      'noorderpoort-groningen',
      'university-of-groningen',
    ],
    relatedGuideSlugs: [
      'noorderpoort-groningen-mbo-admission-guide',
      'how-to-get-admission-in-university-of-groningen',
    ],
    sources: [
      { label: 'Hanze UAS — Our Story (1798)', url: 'https://www.hanze.nl/en/about-hanze/our-story' },
      { label: 'Hanze UAS — Why Study at Hanze', url: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/why-hanze' },
      { label: 'Hanze UAS — Application & Entry Requirements', url: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements' },
      { label: 'Hanze UAS — Eligibility Check', url: 'https://www.hanze.nl/en/studychoice/application-and-entry-requirements/eligibility-check' },
      { label: 'Hanze UAS — Tuition Fees & Instalments', url: 'https://www.hanze.nl/en/studychoice/studying-at-hanze/tuition-fees' },
      { label: 'Hanze UAS — Contact & Groningen Locations', url: 'https://www.hanze.nl/en/contact-and-locations' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Hanze University of Applied Sciences Groningen', 'Hanze Studielink admission', 'Hanze English bachelor master'],
  },

  // ── 4. Europe — Groningen, Netherlands (Noorderpoort) ────────────────────────
  {
    slug: 'noorderpoort-groningen-mbo-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'domestic',
    titleEn: 'Noorderpoort Groningen MBO Vocational Admission Guide',
    descriptionEn:
      'Official guide to Noorderpoort MBO in Groningen: BOL vs BBL tracks, statutory Level 1–4 entry rules, CAMBO & DigiD registration, 1 April numerus fixus, and 2026–28 fees.',
    readMinutes: 6,
    keyFacts: [
      { label: 'MBO tracks', value: 'Dutch-taught BOL (school + accredited internship), BBL (employed apprenticeship at an accredited firm), and Specialist programmes across 12 sectors' },
      { label: 'Portal & deadlines', value: 'Register via CAMBO using DigiD (3–5 working days); August 1 start (numerus fixus deadline 1 April; late open spots to 1 Oct), February 1, or flexible' },
      { label: 'Statutory entry', value: 'Level 1 Entree (age 16+ by 31 July, no diploma); Level 2 (vmbo/MBO-1/havo-vwo 3→4); Levels 3 & 4 (vmbo-kb/gl/tl-mavo, havo-vwo 3→4, or MBO-2/3)' },
      { label: '2026–28 statutory fees', value: 'Free if under 18 on 1 August; age 18+: 2026–27 BOL €1,511 (DUO), BBL L1–2 €314 / L3–4 €762; 2027–28 BOL €1,554, BBL L1–2 €323 / L3–4 €784' },
    ],
    sections: [
      {
        headingEn: 'Dutch MBO Levels 1 to 4, BOL versus BBL structures, and statutory prior-education tiers',
        bodyEn:
          '**Noorderpoort** delivers Dutch-medium secondary vocational education (**MBO**) across Groningen and the surrounding region in **12 vocational domains** — Creative Professions, Economics and Entrepreneurship, Entry (Entree), Hospitality/Bakery/Tourism, IT, Laboratory and Process Technology, Maritime, Mobility/Transport/Logistics, Engineering and Construction, Personal Care, Safety, and Healthcare and Welfare. Students choose between **BOL** (full-time classroom study paired with a work placement at an accredited training company) and **BBL** (work-and-study tracks where the learner **must already secure an employment contract at an accredited training company** before classes start).\n\nUnder published Dutch statutory entry rules (**Wettelijke toelatingseisen**), admission depends on qualification level:\n\n- **Level 1 (Entree):** Open to learners without a vmbo or mbo diploma who are aged **16 or older on 31 July**.\n- **Level 2:** Requires any vmbo diploma (bb/kb/gl/tl-mavo), an MBO Level 1 diploma, or a transition certificate from **havo 3 to havo 4** or **vwo 3 to vwo 4**.\n- **Levels 3 and 4:** Require a **vmbo-kb, vmbo-gl, or vmbo-tl/mavo** diploma, a havo/vwo 3-to-4 transition certificate, or an **MBO Level 2** (and Level 3 for Level 4) diploma, plus any programme-specific audition or occupational screening.',
        sourceUrls: [
          'https://noorderpoort.nl/over-noorderpoort',
          'https://noorderpoort.nl/zo-werkt-aanmelden',
          'https://noorderpoort.nl/voor-studenten/wettelijke-toelatingseisen',
        ],
      },
      {
        headingEn: 'CAMBO registration with DigiD, mandatory welcome meetings, and 2026–2028 statutory tuition',
        bodyEn:
          'Applications run through the Dutch national portal **CAMBO (Centraal Aanmelden MBO)**, which requires a personal **DigiD** login (request free via digid.nl; allow **3 to 5 working days**; applicants under 18 enter parent/guardian contact details). Candidates may apply to multiple programmes simultaneously — especially advisable for **numerus fixus** (lottery) or audition courses, whose registration deadline is **1 April** for the official **1 August** start (non-capped courses with open seats accept late enrolment up to **1 October**, alongside **1 February** and flexible starts). Every applicant must attend a **mandatory welcome/acquaintance activity** — explicitly not a selection test — and declaring extra support needs (such as ADHD, autism, or dyslexia) **has zero impact on admission eligibility**.\n\nStudents **under 18 on 1 August** pay **no statutory tuition**. Learners aged **18 or older on 1 August** pay government-set annual fees: for **2026–2027**, **€1,511** for BOL Levels 1–4 (paid to DUO), **€314** for BBL Levels 1–2, and **€762** for BBL Levels 3–4 (paid to Noorderpoort); for **2027–2028**, **€1,554** (BOL), **€323** (BBL L1–2), and **€784** (BBL L3–4). Students also budget roughly **€500–€1,000 per year** for books/workwear/licences plus their own laptop (trade tools such as toolkits or chef knives remain school-provided), while BOL students qualify for DUO OV student travel (and DUO student finance from age 18; BBL/part-time students do not). Contact Noorderpoort on **088 230 9999** or **info@noorderpoort.nl** (weekdays 08:00–17:00). This guide is general educational information, not financial or legal advice — confirm active rates directly on noorderpoort.nl and duo.nl.',
        sourceUrls: [
          'https://noorderpoort.nl/zo-werkt-aanmelden',
          'https://noorderpoort.nl/voor-studenten/studiekosten',
          'https://noorderpoort.nl/over-noorderpoort/contact',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between BOL and BBL tuition and student finance at Noorderpoort?',
        answerEn:
          'Learners under 18 on 1 August pay no statutory tuition in either track; at age 18+, BOL students pay annual lesgeld to DUO (€1,511 in 2026–27; €1,554 in 2027–28) and can apply for DUO student finance and OV travel, whereas BBL apprentices must hold an accredited workplace placement, pay lower cursusgeld directly to Noorderpoort (€314–€762 in 2026–27; €323–€784 in 2027–28), and do not receive DUO student finance or OV travel.',
        sourceUrls: [
          'https://noorderpoort.nl/zo-werkt-aanmelden',
          'https://noorderpoort.nl/voor-studenten/studiekosten',
        ],
      },
      {
        questionEn: 'Does disclosing dyslexia, ADHD, or autism affect admission to Noorderpoort?',
        answerEn:
          'No. Noorderpoort states explicitly that requesting extra learning support during CAMBO registration or the welcome meeting has no effect on admission and is used solely to arrange study support.',
        sourceUrls: ['https://noorderpoort.nl/zo-werkt-aanmelden'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'noorderpoort-groningen',
      'hanze-university-of-applied-sciences',
      'university-of-groningen',
    ],
    relatedGuideSlugs: [
      'hanze-university-of-applied-sciences-groningen-admission-guide',
      'how-to-get-admission-in-university-of-groningen',
    ],
    sources: [
      { label: 'Noorderpoort — Over Noorderpoort', url: 'https://noorderpoort.nl/over-noorderpoort' },
      { label: 'Noorderpoort — Zo Werkt Aanmelden (CAMBO)', url: 'https://noorderpoort.nl/zo-werkt-aanmelden' },
      { label: 'Noorderpoort — Wettelijke Toelatingseisen', url: 'https://noorderpoort.nl/voor-studenten/wettelijke-toelatingseisen' },
      { label: 'Noorderpoort — Studiekosten (2026–28 Fees)', url: 'https://noorderpoort.nl/voor-studenten/studiekosten' },
      { label: 'Noorderpoort — Contact', url: 'https://noorderpoort.nl/over-noorderpoort/contact' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Noorderpoort Groningen MBO', 'CAMBO DigiD MBO aanmelden', 'Noorderpoort studiekosten 2026 2027'],
  },

  // ── 5. Europe — Coimbra, Portugal (Polytechnic University of Coimbra / IPC) ──
  {
    slug: 'polytechnic-university-of-coimbra-ipc-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Polytechnic University of Coimbra (IPC) Admission Guide',
    descriptionEn:
      'Official guide to Polytechnic University of Coimbra (IPC / PUC) in Portugal: 6 organic schools (ISEC, ISCAC, ESTeSC, ESAC, ESEC, ESTGOH), CTeSP Level 5, Bachelor’s, and Master’s.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Six organic schools', value: 'ESAC (Agriculture), ESEC (Education), ESTeSC (Health), ESTGOH (Management & Tech), ISCAC (Business), and ISEC (Engineering)' },
      { label: 'Short-cycle CTeSP', value: '2-year, 120-credit NQF Level 5 diploma with final-semester internship; exam-exempt bridge into matching PUC 1st-cycle Bachelor’s degrees' },
      { label: 'Bachelor’s access', value: 'National Access Competition (Access Office in Coimbra: gabinete.acesso@mail.ipc.pt), Over-23, CTeSP/CET, vocational, transfer, and International Student tracks' },
      { label: 'Central Services', value: 'Rua da Misericórdia, Lagar dos Cortiços, S. Martinho do Bispo, 3045-093 Coimbra (+351 239 791250; ipc@ipc.pt)' },
    ],
    sections: [
      {
        headingEn: 'Six specialist schools in Coimbra and the 2-year CTeSP Level 5 progression bridge',
        bodyEn:
          '**Polytechnic University of Coimbra (IPC / Universidade Politécnica de Coimbra)** anchors its Central Services in **São Martinho do Bispo, Coimbra** (Rua da Misericórdia, Lagar dos Cortiços, 3045-093 Coimbra) and delivers applied higher education across **six organic schools**: **Coimbra Agriculture School (ESAC)**, **Coimbra Education School (ESEC)**, **Coimbra Health School (ESTeSC)**, **Oliveira do Hospital Management and Technology School (ESTGOH)**, **Coimbra Business School (ISCAC)**, and **Coimbra Institute of Engineering (ISEC)**.\n\nAlongside 1st-cycle **Bachelor’s degrees (Licenciaturas)** and 2nd-cycle **Master’s degrees (Mestrados)**, IPC awards **CTeSP (Higher Technical Professional Courses)** — **2-year, 120-credit NQF Level 5** non-degree diplomas structured into general/scientific units, technical units, and a mandatory **final-semester workplace internship** organised by IPC. CTeSP admission accepts secondary school graduates, **Over-23 exam passers** (Decree-Law 64/2006), or existing CET/degree holders seeking requalification. Notably, students who complete an IPC CTeSP and pass subjects aligned to the required entrance-exam area can progress into IPC 1st-cycle Bachelor’s degrees through a **special competition with an exemption from the specific entrance exam**.',
        sourceUrls: [
          'https://www.ipc.pt/en/study/',
          'https://www.ipc.pt/en/study/cursos/mestrados/',
          'https://www.ipc.pt/en/study/cursos/ctesp/',
        ],
      },
      {
        headingEn: 'Bachelor’s National Access Office, Master’s Bologna eligibility, and International Student channel',
        bodyEn:
          'Domestic and EU candidates entering IPC **Bachelor’s degrees** apply through Portugal’s **National Contest for Admission to Higher Education** or specialised access routes (Over-23 candidates, vocational-training graduates, CTeSP/CET holders, other higher-education graduates, and institution/course transfers). Candidates needing in-person password validation or application assistance for the National Access Competition book appointments with IPC’s **Office for Access to Higher Education** at Central Services (gabinete.acesso@mail.ipc.pt, telephone **+351 239 791 250**).\n\n**Master’s degree** entry is published individually by each of the six organic schools and admits holders of a Portuguese Bachelor’s degree, a foreign Bologna 1st-cycle degree, or a foreign degree/academic-professional curriculum recognised by the school’s technical-scientific council. International Student applicants follow IPC’s dedicated **International Student** channel (ipc.pt/en/internacional/estudante-internacional/). This guide is general educational information, not Portuguese immigration or legal advice — confirm active competition calendars, degree recognition, and visa steps directly on ipc.pt and official Portuguese government portals.',
        sourceUrls: [
          'https://www.ipc.pt/en/study/cursos/licenciaturas/',
          'https://www.ipc.pt/en/study/cursos/mestrados/',
          'https://www.ipc.pt/en/internacional/estudante-internacional/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can IPC CTeSP graduates progress into an IPC Bachelor’s degree without taking the entrance exam?',
        answerEn:
          'Yes, when both published conditions are met: the student completed the 2-year 120-credit CTeSP at IPC and passed CTeSP subjects matching the specific entrance-exam area for the target 1st-cycle degree.',
        sourceUrls: ['https://www.ipc.pt/en/study/cursos/ctesp/'],
      },
      {
        questionEn: 'Which six schools make up Polytechnic University of Coimbra?',
        answerEn:
          'IPC’s six organic units are ESAC (Agriculture), ESEC (Education), ESTeSC (Health), ESTGOH (Oliveira do Hospital Management and Technology), ISCAC (Coimbra Business School), and ISEC (Coimbra Institute of Engineering).',
        sourceUrls: ['https://www.ipc.pt/en/study/cursos/mestrados/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'polytechnic-university-of-coimbra',
      'instituto-superior-miguel-torga',
      'university-of-coimbra',
    ],
    relatedGuideSlugs: [
      'instituto-superior-miguel-torga-ismt-coimbra-admission-guide',
      'university-of-coimbra-admission-guide',
    ],
    sources: [
      { label: 'Polytechnic University of Coimbra (IPC) — Study Hub', url: 'https://www.ipc.pt/en/study/' },
      { label: 'Polytechnic University of Coimbra — Bachelor’s Degrees & Access Office', url: 'https://www.ipc.pt/en/study/cursos/licenciaturas/' },
      { label: 'Polytechnic University of Coimbra — Master’s Degrees & Organic Units', url: 'https://www.ipc.pt/en/study/cursos/mestrados/' },
      { label: 'Polytechnic University of Coimbra — CTeSP Level 5 Regulation', url: 'https://www.ipc.pt/en/study/cursos/ctesp/' },
      { label: 'Polytechnic University of Coimbra — International Student Portal', url: 'https://www.ipc.pt/en/internacional/estudante-internacional/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Polytechnic University of Coimbra IPC', 'IPC CTeSP Portugal', 'ISEC ISCAC Coimbra admission'],
  },

  // ── 6. Europe — Coimbra, Portugal (Instituto Superior Miguel Torga / ISMT) ──
  {
    slug: 'instituto-superior-miguel-torga-ismt-coimbra-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Instituto Superior Miguel Torga (ISMT) Coimbra Guide',
    descriptionEn:
      'Official guide to ISMT in Coimbra, Portugal: A3ES-accredited degrees, Regulation 676/2020 International Student process, ENEM acceptance, and B2 Portuguese rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Institution & status', value: 'Private higher education institution in Coimbra (Largo da Cruz de Celas, n.º 1, 3000-132 Coimbra) with 8 decades of history; all programmes A3ES-accredited' },
      { label: 'Core disciplines', value: 'Social & Behavioural Sciences, Business Sciences, Audiovisual & Communication, and Informatics (Ano Zero, Licenciaturas, Mestrados & Escola de Coimbra)' },
      { label: 'Language requirement', value: 'All courses taught in Portuguese; B2 CEFR required (exempt for Portuguese-speaking country nationals/residents or Portuguese-schooled applicants), or conditional Year 1 entry at A2/B1 with 1-year course' },
      { label: 'International exams', value: 'Accepts Brazil’s ENEM (with Hague Apostille), equivalent foreign access exams (Deliberation 674/2025), or an ISMT exam; free pre-review via gri@ismt.pt' },
    ],
    sections: [
      {
        headingEn: 'A3ES-accredited fields in Coimbra, Ano Zero, and online or in-person domestic applications',
        bodyEn:
          '**Instituto Superior Miguel Torga (ISMT)** is one of Portugal’s oldest private higher education institutions, operating in Coimbra (Largo da Cruz de Celas, n.º 1, 3000-132 Coimbra) across **eight decades** with **all academic programmes accredited by A3ES** (Portugal’s Agency for Assessment and Accreditation of Higher Education). Curriculum areas centre on **Social and Behavioural Sciences**, **Business Sciences**, **Audiovisual and Communication**, and **Informatics**, paired with partner-institution internships and practical training.\n\nApplicants can submit candidatures **online** (Candidaturas Online) or **in person** across five published access regimes: **Ano Zero** preparatory tracks, **Bachelor’s degrees (Licenciaturas)**, **Master’s degrees (Mestrados)**, **Escola de Coimbra** postgraduate/MBA/short courses, and **Isolated Curricular Units** (general enquiries: **+351 239 488 030**).',
        sourceUrls: [
          'https://www.ismt.pt/en/o-ismt.html',
          'https://www.ismt.pt/en/oferta-educativa.html',
          'https://www.ismt.pt/en/candidaturas.html',
          'https://www.ismt.pt/en/estudante-internacional.html',
        ],
      },
      {
        headingEn: 'Regulation No. 676/2020 International Student entry, ENEM pathway, and Portuguese B2 condition',
        bodyEn:
          'Under **Regulation No. 676/2020** and **Decree-Law No. 62/2018**, ISMT runs an annual **Special Admission Process for International Students** open to non-Portuguese/non-EU-EEA nationals who are neither family members of EU/EEA citizens nor legal residents in Portugal for more than two uninterrupted years as of 1 January (excluding student-visa years). Candidates qualify under three document tracks: **ENEM (Brazil)** with secondary diploma carrying **Hague Apostille** recognition; **national or equivalent foreign access exams** (under Deliberation No. 674/2025) with consular recognition; or an **ISMT-administered entrance exam**.\n\nBecause **all ISMT courses are taught in Portuguese**, non-exempt applicants need **CEFR B2 Portuguese proficiency** (nationals of Portuguese-speaking countries, learners schooled in Portuguese, or two-year continuous residents of a Portuguese-speaking country are exempt). Applicants at **A2 or B1** may still enrol in Year 1 of a Bachelor’s programme on condition that they attend a **self-funded one-year Portuguese language course** and reach B2 before advancing to Year 2. Digital copies may be emailed to **gri@ismt.pt** (+351 239 488 037) for a **preliminary, non-binding document review**. This guide is general educational information, not Portuguese immigration or legal advice — confirm active application dates, apostille requirements, and visa procedures directly on ismt.pt.',
        sourceUrls: ['https://www.ismt.pt/en/estudante-internacional.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does ISMT in Coimbra accept Brazilian ENEM scores for international applicants?',
        answerEn:
          'Yes. Under ISMT’s International Student process (Regulation No. 676/2020), Brazilian candidates may submit their secondary completion certificate with Hague Apostille recognition alongside their ENEM score report, nationality declaration, and ID.',
        sourceUrls: ['https://www.ismt.pt/en/estudante-internacional.html'],
      },
      {
        questionEn: 'Can an applicant with A2 or B1 Portuguese start a Bachelor’s degree at ISMT?',
        answerEn:
          'Yes, conditionally. ISMT allows A2/B1 learners to enter Year 1 provided they commit to attending a one-year Portuguese language course at their own expense, with progression to Year 2 contingent on reaching CEFR B2.',
        sourceUrls: ['https://www.ismt.pt/en/estudante-internacional.html'],
      },
    ],
    relatedExamSlugs: ['enem'],
    relatedCollegeSlugs: [
      'instituto-superior-miguel-torga',
      'polytechnic-university-of-coimbra',
      'university-of-coimbra',
    ],
    relatedGuideSlugs: [
      'polytechnic-university-of-coimbra-ipc-admission-guide',
      'university-of-coimbra-admission-guide',
    ],
    sources: [
      { label: 'ISMT — Overview & Core Fields', url: 'https://www.ismt.pt/en/o-ismt.html' },
      { label: 'ISMT — Academic Programs & A3ES Accreditation', url: 'https://www.ismt.pt/en/oferta-educativa.html' },
      { label: 'ISMT — Admissions & Access Regimes', url: 'https://www.ismt.pt/en/candidaturas.html' },
      { label: 'ISMT — International Student Process (Reg. 676/2020 & ENEM)', url: 'https://www.ismt.pt/en/estudante-internacional.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['ISMT Coimbra admission', 'Instituto Superior Miguel Torga ENEM', 'ISMT Portuguese B2'],
  },

  // ── 7. Canada — Lethbridge, Alberta (Lethbridge Polytechnic) ─────────────────
  {
    slug: 'lethbridge-polytechnic-alberta-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'common',
    titleEn: 'Lethbridge Polytechnic Alberta Admission Guide',
    descriptionEn:
      'Official guide to Lethbridge Polytechnic in Lethbridge, Alberta: 65 applied programmes across 10 areas, ApplyAlberta transcript transfers, and International Services.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Public history & scale', value: 'Opened 1957 as Canada’s first publicly funded community college; 6,500+ students across 65 certificate, diploma, applied degree & apprenticeship programmes' },
      { label: 'Campus location', value: '3000 Polytechnic Drive South, Lethbridge, Alberta T1K 1L6 (1-800-572-0103), with on-campus Residence, labs, shops, and Buchanan Library' },
      { label: 'Provincial portal', value: 'ApplyAlberta (automates Alberta high-school and post-secondary transcript transfers); Incoming, Outgoing, Internal & Course transfer options' },
      { label: 'International support', value: 'International Services in Room PA 1130 (international@lethpolytech.ca; 403-320-3202 ext. 5525); immigration drop-ins Tue & Wed 9 a.m.–3 p.m.' },
    ],
    sections: [
      {
        headingEn: 'Sixty-five applied programmes across four Academic Centres and ten career domains',
        bodyEn:
          'Opened in **1957** as Canada’s first publicly funded community college, **Lethbridge Polytechnic** (3000 Polytechnic Drive South, Lethbridge, Alberta T1K 1L6) serves **more than 6,500 students** in **65 certificate, diploma, applied degree, pre-employment, and apprenticeship programmes** built around work-integrated learning and applied research. Academic delivery is structured under four Academic Centres — **Business, Arts and Sciences**; **Health and Wellness**; **Justice and Human Services**; and **Trades and Technologies**.\n\nProspective students browse offerings across **10 programme areas** on lethpolytech.ca/programs-and-courses: **Agriculture**, **Business and Administration**, **Culinary**, **Environmental Science**, **General Arts and Science**, **Health and Wellness**, **Justice and Human Services**, **Media and Design**, **Technology and Engineering**, and **Trades and Apprenticeships** — supplemented by high-school **dual credit**, **Continuing Education**, and **Microcredentials**, plus campus amenities including on-campus Residence, Buchanan Library, Testing Services, and student-run Garden Court Restaurant and Massage Therapy clinic.',
        sourceUrls: [
          'https://lethpolytech.ca/about-lethbridge-polytechnic',
          'https://lethpolytech.ca/programs-and-courses',
        ],
      },
      {
        headingEn: 'ApplyAlberta submission, four transfer routes, and International Services drop-in schedule',
        bodyEn:
          'Before applying, candidates check both **Program Availability** (opening/closing dates and open status) and **general plus programme-specific entrance requirements**. Applications run through **ApplyAlberta**, Alberta’s unified portal that also authorises electronic transfer of Alberta high-school and post-secondary transcripts. Credit mobility spans four defined tracks: **Incoming Program Transfers**, **Outgoing Program Transfers**, **Internal Program Transfers**, and **Course Transfers**.\n\nInternational applicants connect with **International Services** (Room PA 1130, across from the Bookstore; international@lethpolytech.ca; **403-320-3202 ext. 5525**; general office hours Monday–Friday 8:30 a.m.–4:30 p.m., email response 3–5 business days, recruitment Monday–Friday 9 a.m.–4 p.m., and **in-person Immigration Support drop-ins Tuesdays and Wednesdays 9 a.m.–3 p.m.**). This guide is general educational information, not Canadian immigration (IRCC) or financial advice — verify DLI status, study-permit rules, and Post-Graduation Work Permit (PGWP) eligibility directly on canada.ca and lethpolytech.ca.',
        sourceUrls: [
          'https://lethpolytech.ca/departments/admissions',
          'https://lethpolytech.ca/departments/international-services',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants submit high-school transcripts to Lethbridge Polytechnic?',
        answerEn:
          'Lethbridge Polytechnic participates in ApplyAlberta, which lets applicants submit their application and authorise electronic transfer of Alberta high-school and/or post-secondary transcripts in one workflow.',
        sourceUrls: ['https://lethpolytech.ca/departments/admissions'],
      },
      {
        questionEn: 'When does Lethbridge Polytechnic hold in-person immigration support drop-ins?',
        answerEn:
          'International Services (Room PA 1130) lists in-person Immigration Support on a drop-in basis Tuesdays and Wednesdays from 9 a.m. to 3 p.m., alongside email support at international@lethpolytech.ca (3–5 business day response).',
        sourceUrls: ['https://lethpolytech.ca/departments/international-services'],
      },
    ],
    relatedExamSlugs: ['alberta-diploma-exams'],
    relatedCollegeSlugs: [
      'lethbridge-polytechnic',
      'reeves-college-lethbridge',
      'university-of-lethbridge',
    ],
    relatedGuideSlugs: [
      'reeves-college-lethbridge-admission-guide',
      'university-of-lethbridge-admission-guide',
    ],
    sources: [
      { label: 'Lethbridge Polytechnic — About', url: 'https://lethpolytech.ca/about-lethbridge-polytechnic' },
      { label: 'Lethbridge Polytechnic — Programs and Courses', url: 'https://lethpolytech.ca/programs-and-courses' },
      { label: 'Lethbridge Polytechnic — Admissions & ApplyAlberta', url: 'https://lethpolytech.ca/departments/admissions' },
      { label: 'Lethbridge Polytechnic — International Services', url: 'https://lethpolytech.ca/departments/international-services' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Lethbridge Polytechnic admission', 'ApplyAlberta Lethbridge', 'Lethbridge Polytechnic programs'],
  },

  // ── 8. Canada — Lethbridge, Alberta (Reeves College – Lethbridge) ────────────
  {
    slug: 'reeves-college-lethbridge-admission-guide',
    category: 'admissions',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'Reeves College Lethbridge Campus Admission Guide',
    descriptionEn:
      'Official guide to Reeves College – Lethbridge in Alberta: Private Career Colleges Branch licensing, 7 campus-specific Business/Health/Legal diplomas, and admission steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provincial licensing', value: 'Private career college operating since 1961; programmes licensed under the Private Career Colleges Branch of Alberta Advanced Education' },
      { label: 'Lethbridge campus', value: '#110 601 4th Avenue S, Lethbridge, Alberta T1J 0N6 (Monday–Friday, 8:00 a.m.–4:00 p.m.)' },
      { label: 'Campus programme list', value: '7 published Lethbridge offerings across Business (3), Health Care (3), and Legal (Paralegal) — narrower than the Alberta-wide catalogue' },
      { label: 'Training model', value: 'Small class sizes, career-focused vocational curricula, practicums, community placements, and capstone projects' },
    ],
    sections: [
      {
        headingEn: 'Alberta Private Career Colleges licensing and the seven Lethbridge campus diplomas',
        bodyEn:
          'Operating in Alberta since **1961** across campuses in Calgary, Edmonton, Lethbridge, and Lloydminster, **Reeves College** delivers vocational career programmes **licensed under the Private Career Colleges Branch of Alberta Advanced Education**. Instruction emphasises **small class sizes**, applied workplace training, and — in many programmes — **practicums, community placements, and capstone projects**.\n\nApplicants should carefully distinguish the **Lethbridge campus** schedule (#110 601 4th Avenue S, Lethbridge, AB T1J 0N6) from Reeves College’s wider provincial catalogue (which also lists Graphic Design Technology and Education Assistant at other Alberta campuses). The Lethbridge campus page lists **seven specific career programmes**:\n\n- **Business:** Accounting and Payroll Administration; Business and Digital Marketing Management; Social Media and Web Marketing.\n- **Health Care:** Addictions and Community Services Worker; Dental Office Administration; Medical Office Administration.\n- **Legal:** Paralegal.',
        sourceUrls: [
          'https://www.reevescollege.ca/campuses/lethbridge/',
          'https://www.reevescollege.ca/about/about-reeves-college/',
          'https://www.reevescollege.ca/programs-by-category/',
        ],
      },
      {
        headingEn: 'Admissions Representative consultation, campus hours, and funding verification',
        bodyEn:
          'Unlike Alberta’s public universities and polytechnics that intake through ApplyAlberta, Reeves College processes admissions directly through its **Admissions Representatives**. Prospective learners visit reevescollege.ca/admissions/ or schedule a campus appointment at **#110 601 4th Avenue S** (open **Monday to Friday, 8:00 a.m.–4:00 p.m.**, closed weekends) to review programme-specific entrance criteria, start dates, practicum requirements, and institutional scholarships.\n\nBecause provincial student-aid eligibility, licensing rules, and (for non-citizens) federal Canadian study-permit or work-permit eligibility differ between private career colleges and public institutions, applicants should verify all contractual terms, refund schedules, and government aid criteria directly with Reeves College and Alberta Advanced Education / Canada.ca before signing an enrolment contract. This guide is general educational information, not legal or financial advice.',
        sourceUrls: [
          'https://www.reevescollege.ca/campuses/lethbridge/',
          'https://www.reevescollege.ca/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which programmes are offered specifically at the Reeves College Lethbridge campus?',
        answerEn:
          'The Lethbridge campus (#110 601 4th Avenue S) lists seven programmes: Accounting and Payroll Administration, Business and Digital Marketing Management, Social Media and Web Marketing, Addictions and Community Services Worker, Dental Office Administration, Medical Office Administration, and Paralegal.',
        sourceUrls: ['https://www.reevescollege.ca/campuses/lethbridge/'],
      },
      {
        questionEn: 'How are Reeves College vocational programmes regulated in Alberta?',
        answerEn:
          'Reeves College states that its programmes are licensed under the Private Career Colleges Branch of Alberta Advanced Education.',
        sourceUrls: ['https://www.reevescollege.ca/about/about-reeves-college/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'reeves-college-lethbridge',
      'lethbridge-polytechnic',
      'university-of-lethbridge',
    ],
    relatedGuideSlugs: [
      'lethbridge-polytechnic-alberta-admission-guide',
      'university-of-lethbridge-admission-guide',
    ],
    sources: [
      { label: 'Reeves College — Lethbridge Campus', url: 'https://www.reevescollege.ca/campuses/lethbridge/' },
      { label: 'Reeves College — About & Alberta Licensing', url: 'https://www.reevescollege.ca/about/about-reeves-college/' },
      { label: 'Reeves College — Programs by Category', url: 'https://www.reevescollege.ca/programs-by-category/' },
      { label: 'Reeves College — Admissions', url: 'https://www.reevescollege.ca/admissions/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Reeves College Lethbridge programs', 'Reeves College Alberta career college', 'Paralegal Lethbridge'],
  },

  // ── 9. USA — Berkeley, California (Berkeley City College) ────────────────────
  {
    slug: 'berkeley-city-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Berkeley City College (Peralta) Admission Guide',
    descriptionEn:
      'Official guide to Berkeley City College in Berkeley, California: open enrollment via CCCApply, OpenCCC International (F-1), Dual Enrollment, and 11 academic departments.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Open-enrollment district', value: 'Peralta Community College District campus at 2050 Center Street (Room 152) & BCC West at 2118 Milvia Street, Berkeley, CA 94704' },
      { label: 'Application portals', value: 'OpenCCC / CCCApply (domestic & dual-enrolled) and OpenCCC International (F-1 via international@peralta.edu); register in Campus Solutions' },
      { label: 'High-school Dual Enrollment', value: 'Free to most high-school scholars with CCCApply + counselor & parent/guardian sign-off submitted to BCC-AdmissionsRecords@peralta.edu (FERPA applies)' },
      { label: 'Catalog & numbering', value: '2026–27 BCC Catalog & Spring 2027 Schedule aligned to California statewide Common Course Numbering (e.g., ENGL C1000, STAT C1000, PSYC C1000)' },
    ],
    sections: [
      {
        headingEn: 'Eleven academic departments in downtown Berkeley and California Common Course Numbering',
        bodyEn:
          '**Berkeley City College (BCC)** is an **open-enrollment** public community college located in downtown Berkeley (2050 Center Street, Berkeley, CA 94704, alongside **BCC West** at 2118 Milvia Street), forming one of four colleges in the **Peralta Community College District** (with Laney College, College of Alameda, and Merritt College). Academic instruction is organised across **eleven departments**: **American Sign Language (ASL)**, **Arts and Cultural Studies**, **CIS / Business / Economics** (Applied CIS, Business and Accounting, Computer Programming, Data Science, Economics, Management and Entrepreneurship), **English**, **ESOL**, **Library**, **Mathematics** (Data Science, Mathematics, Statistics), **Modern Languages** (French, Spanish), **Multimedia Arts (MMART)** (Animation and Game Design, Digital Imaging, Mobile and Web Design, Video Arts), **Science / Biology / Chemistry** (Astronomy, Biology, Biotechnology, Chemistry, Geography, Physics), and **Social Sciences** (including Anthropology, Law/Public Policy/Society, Political Science, Psychology, Sociology, and Teacher Preparation).\n\nStudents searching the **2026–27 BCC Catalog** and **Spring 2027 Class Schedule** should note California’s **statewide Common Course Numbering** updates: introductory transfer courses carry new standardised codes — for example **ENGL C1000** (formerly ENGL 001A), **STAT C1000** (formerly MATH 013), **PSYC C1000** (formerly PSYCH 001A), **POLS C1000** (formerly POSCI 001), **ECON C2001/C2002**, and **HIST C1001/C1002**.',
        sourceUrls: [
          'https://www.berkeleycitycollege.edu/academic-departments',
          'https://www.berkeleycitycollege.edu/academics/schedule-and-catalog',
        ],
      },
      {
        headingEn: 'CCCApply, OpenCCC International (F-1), High-School Dual Enrollment, and FERPA records',
        bodyEn:
          'Domestic applicants create an **OpenCCC** account and complete **CCCApply** (standard processing emails a **Peralta Student ID** and login credentials **within 24 hours**), after which students enrol in classes inside **Campus Solutions**. **Admissions and Records** operates at 2050 Center Street, Room 152 (BCC-AdmissionsRecords@peralta.edu, **(510) 981-5000**; Mon–Thu 8:00 a.m.–4:30 p.m., Fri 8:00 a.m.–12:00 p.m.), with official transcripts ordered via **Parchment**, dedicated **Residency / AB 540** processing, and a strict policy prohibiting sensitive personal documents as unencrypted email attachments (request a secure submission link instead).\n\nHigh-school students can earn simultaneous high-school and college credits through **Dual Enrollment** (free for most scholars; enquiries bccdualenrollment@peralta.edu): students submit CCCApply (allow up to 48 hours for the welcome email), secure high-school counselor and parent/guardian signatures on the Dual Enrollment form, and email it to BCC-AdmissionsRecords@peralta.edu (24-hour processing), noting that **FERPA** transfers educational-record ownership to the enrolled student even under age 18. International learners in the US or seeking an **F-1 visa** apply through **BCC’s OpenCCC International application** and direct queries to **international@peralta.edu**. This guide is general educational information, not US immigration or residency-law advice — confirm active tuition, AB 540, and F-1 visa requirements directly on berkeleycitycollege.edu and travel.state.gov.',
        sourceUrls: [
          'https://www.berkeleycitycollege.edu/admissions',
          'https://www.berkeleycitycollege.edu/dual-enrollment',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international F-1 applicants apply to Berkeley City College?',
        answerEn:
          'International students already in the United States or applying for an F-1 visa complete BCC’s OpenCCC International application (distinct from domestic CCCApply) and direct questions to international@peralta.edu.',
        sourceUrls: ['https://www.berkeleycitycollege.edu/admissions'],
      },
      {
        questionEn: 'Who owns a high-school student’s Dual Enrollment academic record at Berkeley City College?',
        answerEn:
          'Under the federal Family Educational Rights and Privacy Act (FERPA), BCC notes that once a student enrols in a college course — regardless of age — educational-record ownership transfers from parents to the student.',
        sourceUrls: ['https://www.berkeleycitycollege.edu/dual-enrollment'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'berkeley-city-college',
      'the-wright-institute',
      'uc-berkeley',
    ],
    relatedGuideSlugs: [
      'the-wright-institute-berkeley-admission-guide',
      'uc-berkeley-first-year-admissions',
    ],
    sources: [
      { label: 'Berkeley City College — Admissions & Records', url: 'https://www.berkeleycitycollege.edu/admissions' },
      { label: 'Berkeley City College — Academic Departments', url: 'https://www.berkeleycitycollege.edu/academic-departments' },
      { label: 'Berkeley City College — Dual Enrollment', url: 'https://www.berkeleycitycollege.edu/dual-enrollment' },
      { label: 'Berkeley City College — Schedules & 2026–27 Catalog', url: 'https://www.berkeleycitycollege.edu/academics/schedule-and-catalog' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Berkeley City College CCCApply', 'Peralta international student F1', 'BCC Dual Enrollment Berkeley'],
  },

  // ── 10. USA — Berkeley, California (The Wright Institute) ────────────────────
  {
    slug: 'the-wright-institute-berkeley-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'The Wright Institute Berkeley Psychology Guide',
    descriptionEn:
      'Official guide to The Wright Institute in Berkeley, CA: APA-accredited Clinical Psychology Psy.D., BBS-approved Counseling Psychology M.A., deadlines, and campus structure.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Accreditation', value: 'Founded 1968; WASC Senior accredited; Psy.D. APA-accredited (10-year renewal, next site visit 2027); M.A. California BBS-approved for MFT' },
      { label: 'Two Berkeley sites', value: 'Clinical Psychology (Psy.D.) at 2728 Durant Avenue (CA 94704); Counseling Psychology (M.A.) at 1000 Dwight Way (CA 94710)' },
      { label: 'Program structures', value: 'Psy.D.: 3-year trimester coursework (13-wk fall/winter, 10-wk spring) + clinical practica all 3 years + dissertation; M.A.: 2-year Day/Weekend cohorts' },
      { label: 'Application calendar', value: 'Opens October 1; Psy.D. due January 5; M.A. Priority February 1 / Standard May 1 (Early Jan 15, General Apr 15, Final Jul 15; rolling as space allows)' },
    ],
    sections: [
      {
        headingEn: 'WASC, APA, and California BBS accreditations across two specialist Berkeley campuses',
        bodyEn:
          'Founded in **1968** in Berkeley, California, **The Wright Institute** is a private graduate psychology institution accredited by the **Western Association of Schools and Colleges (WASC)** Senior College and University Commission. It delivers two dedicated clinical-training graduate degrees across separate Berkeley locations:\n\n- **Doctor of Psychology (Psy.D.) in Clinical Psychology (2728 Durant Avenue, Berkeley, CA 94704):** Fully accredited by the **American Psychological Association (APA) Commission on Accreditation** (awarded ten years of continued accreditation; next site visit scheduled for **2027**). Academic coursework spans **three years** on a trimester calendar (**13-week** fall and winter trimesters, **10-week** spring trimester) paired with **clinical practica in all three years**, the **Case Conference / Professional Development Seminar Sequence**, a **Portfolio Review and Qualifying Exam**, and a **Dissertation**.\n- **Master of Arts (M.A.) in Counseling Psychology (1000 Dwight Way, Berkeley, CA 94710):** Approved by the **California Board of Behavioral Sciences (BBS)** and designed to meet **California Business and Professions Code §§ 4980.37 and 4980.40** for Marriage and Family Therapy (MFT) preparation. The **two-year** degree uses a consistent **cohort model** with flexible **Day** and **Weekend** schedules built for working adults and parents.',
        sourceUrls: [
          'https://www.wi.edu/about',
          'https://www.wi.edu/psyd-program',
          'https://www.wi.edu/ma-program',
        ],
      },
      {
        headingEn: 'Published October 1 admissions calendar, review deadlines, and contact channels',
        bodyEn:
          'The Wright Institute evaluates each degree’s applicants individually, balancing all published criteria evenly across its admissions process (admissions@wi.edu, **510-841-9230 ext. 171**). Both online applications open on **October 1**, with distinct deadlines:\n\n- **Clinical Psychology (Psy.D.):** Application due **January 5**.\n- **Counseling Psychology (M.A.):** **Priority deadline February 1** and **Standard deadline May 1**, with applications continuing on a **rolling basis as space is available** alongside listed consideration milestones (**Early Consideration January 15**, **General Consideration April 15**, and **Final Consideration July 15**).\n\nProspective students targeting professional licensure (clinical psychologist or California Marriage and Family Therapist [MFT]) or US F-1 international sponsorship should verify exact prerequisite coursework, tuition schedules, licensure-board rules, and international documentation directly with The Wright Institute Admissions Office. This guide is general educational information, not clinical licensure, legal, or immigration advice.',
        sourceUrls: ['https://www.wi.edu/admission'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the application deadlines for The Wright Institute Psy.D. and M.A. programmes?',
        answerEn:
          'Both applications open October 1: the Clinical Psychology (Psy.D.) application is due January 5, while the Counseling Psychology (M.A.) sets a February 1 Priority deadline and May 1 Standard deadline (plus January 15 Early, April 15 General, and July 15 Final consideration dates with rolling review as space permits).',
        sourceUrls: ['https://www.wi.edu/admission'],
      },
      {
        questionEn: 'How are The Wright Institute’s two psychology degrees accredited?',
        answerEn:
          'The Wright Institute holds institutional accreditation from WASC Senior, its Psy.D. in Clinical Psychology is accredited by the APA Commission on Accreditation (10-year renewal, next site visit 2027), and its M.A. in Counseling Psychology is approved by the California Board of Behavioral Sciences under B&P Code §§ 4980.37 and 4980.40.',
        sourceUrls: [
          'https://www.wi.edu/about',
          'https://www.wi.edu/psyd-program',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'the-wright-institute',
      'berkeley-city-college',
      'uc-berkeley',
    ],
    relatedGuideSlugs: [
      'berkeley-city-college-admission-guide',
      'uc-berkeley-first-year-admissions',
    ],
    sources: [
      { label: 'The Wright Institute — About & Accreditation', url: 'https://www.wi.edu/about' },
      { label: 'The Wright Institute — Clinical Psychology Psy.D.', url: 'https://www.wi.edu/psyd-program' },
      { label: 'The Wright Institute — Counseling Psychology M.A.', url: 'https://www.wi.edu/ma-program' },
      { label: 'The Wright Institute — Graduate Admissions & Dates', url: 'https://www.wi.edu/admission' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['The Wright Institute Berkeley PsyD', 'Wright Institute MA Counseling deadline', 'APA accredited PsyD Berkeley'],
  },

  // ── 11. East & SE Asia — Kuala Lumpur, Malaysia (Universiti Kuala Lumpur / UniKL) ──
  {
    slug: 'universiti-kuala-lumpur-unikl-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Universiti Kuala Lumpur (UniKL) Admission Guide',
    descriptionEn:
      'Official guide to Universiti Kuala Lumpur (UniKL, DU011(W)): 13 specialised engineering/aviation/IT institutes, MQA entry, IELTS/TOEFL & E-LIP, RM 2,200 fee, and EMGS VAL.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Technical university', value: 'Established 20 August 2002; wholly owned by MARA Corporation Sdn Bhd; MOHE Reg. No. DU011(W); 1016 Jalan Sultan Ismail, 50250 Kuala Lumpur' },
      { label: 'Scale & model', value: '13 branch institutes under “One Institute, One Specialisation” enrolling 30,000+ students (65+ nationalities; 80,000+ graduates)' },
      { label: 'Niche engineering fields', value: 'Aircraft Maintenance (EASA Part 66), Avionics, Automotive, Chemical/Bioprocess, Maritime, Computer Security, Animation, Biomedical, Pharmacy & MBA' },
      { label: 'International workflow', value: '3–5 working day review; IELTS/TOEFL or E-LIP English; RM 2,200 initial enrolment fee within 2 weeks; EMGS Visa Approval Letter (VAL, 3–9 weeks)' },
    ],
    sections: [
      {
        headingEn: 'Thirteen specialised institutes across Kuala Lumpur and Peninsular Malaysia',
        bodyEn:
          'Established on **20 August 2002** and wholly owned by **MARA Corporation Sdn Bhd** (MOHE Registration No. **DU011(W)**), **Universiti Kuala Lumpur (UniKL)** is headquartered in central Kuala Lumpur (1016, Jalan Sultan Ismail, 50250 Kuala Lumpur, phone **+603-2175 4000**) and serves **over 30,000 students** (having produced **over 80,000 graduates**, including 6,954 at its 22nd Convocation in 2025). Rather than bundling all disciplines onto one generic faculty block, UniKL operates **13 branch institutes** under a **One Institute, One Specialisation** framework.\n\nAcross Foundation, Diploma, Honours Bachelor’s, Master’s (**Coursework**, **Research**, **Mixed Mode**, and **Open and Distance Learning [ODL]**), and **PhD** levels, UniKL’s published A-to-Z catalogue highlights hands-on engineering-technology and applied tracks including **Aircraft Maintenance (EASA Part 66)**, **Avionics**, **Aviation Management**, **Automotive Engineering Technology**, **Chemical and Bioprocess Engineering**, **Mechanical, Electrical and Computer Engineering Technology**, **Maritime Operations**, **Computer System Security**, **Animation and Creative Digital Media**, **Biomedical Science**, **Public Health**, **Pharmacy**, **Accounting**, and **Business Administration / Supply Chain Management**.',
        sourceUrls: [
          'https://www.unikl.edu.my/about-us/overview/',
          'https://www.unikl.edu.my/programmesa-to-z/',
          'https://www.unikl.edu.my/postgraduate-admission/',
          'https://www.unikl.edu.my/contact-us/',
        ],
      },
      {
        headingEn: 'Domestic 10-minute online intake and the 4-step International Student & EMGS VAL timeline',
        bodyEn:
          'Malaysian undergraduate applicants apply online (typically ~10 minutes) via unikl.edu.my/undergraduate-admission/ (enquiries: marketing@unikl.edu.my), while domestic and international postgraduate candidates apply via unikl.edu.my/postgraduate-admission/ (ips@unikl.edu.my), followed by representative follow-up and online schedule registration.\n\nNon-Malaysian undergraduate and diploma applicants (enquiries: iro@unikl.edu.my) follow UniKL’s published **four-step International Student Gateway** (hosting learners from **over 65 nationalities**):\n\n1. **Online application & 3–5 working day review:** Upload school certificates and transcripts aligned to **Malaysian Qualifications Agency (MQA)** guidelines, passport first page, and **IELTS, TOEFL, or equivalent** English proof (applicants without an English certificate are automatically placed into **UniKL’s English Language Intensive Programme [E-LIP]**).\n2. **Offer acceptance (within 2 weeks):** Return signed acceptance forms and remit the **RM 2,200 initial enrolment fee** within two weeks of the offer letter date.\n3. **Visa Approval Letter (VAL) via EMGS:** UniKL lodges the Student Pass application through **Education Malaysia Global Services (EMGS, educationmalaysia.gov.my)**, with VAL processing published at **3 to 9 weeks**.\n4. **Pre-arrival arrangement:** Track VAL status on EMGS and complete arrival planning prior to travel.\n\nThis guide is general educational information, not Malaysian immigration or financial advice — confirm active tuition schedules, MQA accreditation, and EMGS rules directly on unikl.edu.my and educationmalaysia.gov.my.',
        sourceUrls: [
          'https://www.unikl.edu.my/undergraduate-admission/',
          'https://www.unikl.edu.my/postgraduate-admission/',
          'https://www.unikl.edu.my/international-admission/',
          'https://www.unikl.edu.my/contact-us/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What happens if an international applicant to UniKL does not have IELTS or TOEFL?',
        answerEn:
          'UniKL states that international applicants who apply without an accepted English proficiency certificate (IELTS, TOEFL, or equivalent) automatically join the UniKL English Language Intensive Programme (E-LIP).',
        sourceUrls: ['https://www.unikl.edu.my/international-admission/'],
      },
      {
        questionEn: 'How much is UniKL’s initial international enrolment fee and how long does EMGS VAL take?',
        answerEn:
          'UniKL’s International Admission steps state that accepted students pay an initial enrolment fee equivalent to RM 2,200 within two weeks of the offer date, after which UniKL applies for the EMGS Visa Approval Letter (VAL), taking 3 to 9 weeks to process.',
        sourceUrls: ['https://www.unikl.edu.my/international-admission/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'universiti-kuala-lumpur',
      'asia-pacific-university-malaysia',
      'universiti-malaya',
    ],
    relatedGuideSlugs: [
      'asia-pacific-university-apu-admission-guide',
      'universiti-malaya-um-admission-guide',
    ],
    sources: [
      { label: 'UniKL — About Overview', url: 'https://www.unikl.edu.my/about-us/overview/' },
      { label: 'UniKL — Programmes A to Z', url: 'https://www.unikl.edu.my/programmesa-to-z/' },
      { label: 'UniKL — Undergraduate Admission', url: 'https://www.unikl.edu.my/undergraduate-admission/' },
      { label: 'UniKL — Postgraduate Admission', url: 'https://www.unikl.edu.my/postgraduate-admission/' },
      { label: 'UniKL — International Admission (IELTS/TOEFL, E-LIP & EMGS)', url: 'https://www.unikl.edu.my/international-admission/' },
      { label: 'UniKL — Contact Us (Kuala Lumpur)', url: 'https://www.unikl.edu.my/contact-us/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Universiti Kuala Lumpur UniKL admission', 'UniKL international EMGS VAL', 'UniKL EASA Part 66 aviation'],
  },

  // ── 12. East & SE Asia — Kanazawa, Japan (Kanazawa College of Art) ───────────
  {
    slug: 'kanazawa-college-of-art-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'domestic',
    titleEn: 'Kanazawa College of Art (Kanabi) Admission Guide',
    descriptionEn:
      'Official guide to Kanazawa College of Art in Ishikawa, Japan: Five Public Art Universities member, Fine Art/Design/Craft majors, Common Test General Selection, and Recommendation.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Public art university', value: 'Public university at 2-40-1 Kodatsuno, Kanazawa, Ishikawa 920-8656 (076-262-3531); member of Japan’s Five Public Art Universities (Gogeidai)' },
      { label: 'Three undergraduate depts', value: 'Fine Art (Japanese Painting, Oil Painting, Sculpture, SCAPe), Design (Holistic Design, Industrial Design), and Craft' },
      { label: 'General Selection', value: 'Open across all majors: designated Common Test for University Admissions subjects + university practical exam, essay, and interview' },
      { label: 'School Recommendation', value: 'Two-stage review (Stage 1 documents; Stage 2 portfolio/interview/practical) offered for SCAPe, Industrial Design, and Craft only' },
    ],
    sections: [
      {
        headingEn: 'Five Public Art Universities heritage, Kodatsuno campus, and studio departments',
        bodyEn:
          'Founded by citizens of Kanazawa in the postwar period under the guiding principle **“Think with your hands, create with your heart”**, **Kanazawa College of Art (Kanabi)** (2-40-1 Kodatsuno, Kanazawa, Ishikawa 920-8656, tel **076-262-3531**) is a public art university and one of Japan’s **Five Public Art Universities (Gogeidai)** alongside Tokyo University of the Arts, Aichi University of the Arts, Kyoto City University of Arts, and Okinawa Prefectural University of Arts. On-campus research infrastructure includes its **Art and Craft Research Institute** and the **Sori Yanagi Design Research Institute**.\n\nInstruction is delivered in Japanese across the **Faculty of Art and Design** — divided into **Fine Art** (**Japanese Painting**, **Oil Painting**, **Sculpture**, and **The Study of Contemporary Art Practice and Visual Culture [SCAPe]**), **Design** (**Holistic Design** and **Industrial Design**), and **Craft** — plus Liberal Arts/Basic Subjects and **Master’s and Doctoral** graduate programmes.',
        sourceUrls: [
          'https://www.kanazawa-bidai.ac.jp/about/',
          'https://www.kanazawa-bidai.ac.jp/faculty/',
        ],
      },
      {
        headingEn: 'General Selection (Common Test + studio exam) versus targeted School Recommendation',
        bodyEn:
          'Kanazawa College of Art structures undergraduate entry around **two published admission pathways** on kanazawa-bidai.ac.jp/admission/ (with Reiwa 9 [2027] recruitment guidelines posted in autumn):\n\n- **General Selection (All Departments and Majors):** Combines scores from designated subjects of Japan’s **Common Test for University Admissions** with university-administered assessments — **practical studio examination, short essay, and interview** (exact test combinations vary by major).\n- **School Recommendation Selection (Selected Majors Only):** Available specifically for **SCAPe (Fine Art)**, **Industrial Design (Design)**, and **Craft**, conducted in **two stages** — Stage 1 screening of submitted documents followed by Stage 2 **portfolio review, interview, and practical examination**.\n\nThe admissions office also publishes separate tracks for **Master’s**, **Doctoral**, **Research Student (Kenkyusei)**, and **Credited Auditor** applicants. This guide is general educational information — confirm current Reiwa 9/10 subject tables, practical exam materials, and Japanese-language expectations directly on kanazawa-bidai.ac.jp.',
        sourceUrls: ['https://www.kanazawa-bidai.ac.jp/admission/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which majors at Kanazawa College of Art offer School Recommendation Selection?',
        answerEn:
          'Kanazawa College of Art’s admissions overview restricts School Recommendation Selection (Stage 1 document screening + Stage 2 portfolio/interview/practical) to three areas: SCAPe (Department of Fine Art), Industrial Design (Department of Design), and the Department of Craft.',
        sourceUrls: ['https://www.kanazawa-bidai.ac.jp/admission/'],
      },
      {
        questionEn: 'Does General Selection at Kanazawa College of Art require the Common Test for University Admissions?',
        answerEn:
          'Yes. General Selection across all departments and majors requires the university’s designated Common Test for University Admissions subjects alongside Kanazawa College of Art’s own practical exam, essay, and/or interview.',
        sourceUrls: ['https://www.kanazawa-bidai.ac.jp/admission/'],
      },
    ],
    relatedExamSlugs: ['common-test-japan'],
    relatedCollegeSlugs: [
      'kanazawa-college-of-art',
      'kanazawa-gakuin-university',
      'kanazawa-university',
    ],
    relatedGuideSlugs: [
      'kanazawa-gakuin-university-admission-guide',
      'kanazawa-university-admission-guide',
    ],
    sources: [
      { label: 'Kanazawa College of Art — About & Five Public Art Universities', url: 'https://www.kanazawa-bidai.ac.jp/about/' },
      { label: 'Kanazawa College of Art — Faculty of Art and Design & Graduate School', url: 'https://www.kanazawa-bidai.ac.jp/faculty/' },
      { label: 'Kanazawa College of Art — Admissions Overview', url: 'https://www.kanazawa-bidai.ac.jp/admission/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Kanazawa College of Art admission', 'Kanabi Common Test practical exam', 'Five Public Art Universities Japan'],
  },

  // ── 13. East & SE Asia — Kanazawa, Japan (Kanazawa Gakuin University) ────────
  {
    slug: 'kanazawa-gakuin-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'domestic',
    titleEn: 'Kanazawa Gakuin University 2027 Admission Guide',
    descriptionEn:
      'Official guide to Kanazawa Gakuin University in Ishikawa, Japan: 7 faculties (incl. Information Engineering), 2027 Comprehensive/Recommendation/General/Common Test tracks, and venues.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Seven faculties & 3 grad schools', value: 'Information Engineering (opened Apr 2024), Economics, Literature, Education, Art, Nutrition & Sports Science + 3 graduate schools' },
      { label: 'Kanazawa campus access', value: '10 Sue-machi, Kanazawa, Ishikawa 920-1392 (076-229-1181); ~35 min by bus from JR Kanazawa Station (~30 weekday direct buses + free 10-min shuttle)' },
      { label: '2027 selection routes', value: 'Comprehensive (I–IV), School Recommendation (I–II), General 2/3-subject (I–III), Common Test Utilization 2/3-subject (I–III, no own exam), Adult Learner' },
      { label: 'Regional exam venues', value: 'General Selection Round I sits in Kanazawa, Toyama, Takaoka, Fukui, Niigata, Nagano, Tokyo, Nagoya, and Osaka (practical art tests on campus only)' },
    ],
    sections: [
      {
        headingEn: 'Seven undergraduate faculties, three graduate schools, and Sue-machi campus access',
        bodyEn:
          '**Kanazawa Gakuin University** (10 Sue-machi, Kanazawa, Ishikawa 920-1392, tel **076-229-1181**) is a private multi-faculty university connected to JR Kanazawa Station in roughly **35 minutes** by Hokuriku Railroad bus (approximately **30 weekday direct buses** to campus, supplemented by ~260 buses along the base avenue and a **free 10-minute-interval campus shuttle**; ~2 hours 30 minutes from Tokyo via the Hokuriku Shinkansen).\n\nAcademic study spans **seven undergraduate faculties** — **Information Engineering** (opened **April 2024**, 100-seat intake), **Economics** (Economics, Business Administration, and proposed 2027 Economic Information), **Literature** (Japanese Literature, English and American Literature, History and Archaeology, Psychology), **Education** (Elementary, Secondary English, Kindergarten/Childcare), **Art**, **Nutrition**, and **Sports Science** — alongside **three graduate schools** (**Business and Information Studies**, **Humanities**, and **Sports and Health Sciences**, offering spring and autumn graduate intakes).',
        sourceUrls: [
          'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/',
          'https://www.kanazawa-gu.ac.jp/admissions/',
          'https://www.kanazawa-gu.ac.jp/admissions/outline/',
          'https://www.kanazawa-gu.ac.jp/accessguide/',
        ],
      },
      {
        headingEn: '2027 multi-round admissions calendar, Common Test utilization, and scholarship slots',
        bodyEn:
          'Applications are submitted via **Internet Application (Web出願)** across five core **2027 admission tracks** detailed on kanazawa-gu.ac.jp/admissions/outline/:\n\n- **Comprehensive Selection (Rounds I–IV, dedicated/exclusive):** Covers self-recommendation, qualification-based, cultural/art, sports, and brass-band tracks across September through March, plus an Academic-Ability track.\n- **School Recommendation Selection (Rounds I–II, Nov–Dec):** Includes designated-school, public-application (exclusive or concurrent), vocational/comprehensive high-school, Information Engineering special/female tracks, and Economics commercial-association tracks.\n- **General Selection (Rounds I–III, Jan–Mar):** Offered in **2-subject** and **3-subject** formats; Round I allows candidates to sit up to three exam days (**Jan 30, Jan 31, Feb 1**) at **Kanazawa, Toyama, Takaoka, Fukui, Niigata, Nagano, Tokyo, Nagoya, or Osaka** (art practical exams are held exclusively on the Kanazawa campus).\n- **Common Test for University Admissions Utilization (Rounds I–III, Jan–Mar):** Evaluates **2-subject** or **3-subject** Common Test scores with **no separate university-administered test**.\n- **Adult Learner Selection (Rounds I–II)** and **Scholarship Selection quotas** totalling **100 slots** across SS (5), SA (15), SB (30), and A (50) tiers.\n\nThis guide is general educational information — verify active 2027/2028 application windows, subject weights, and tuition tables directly on kanazawa-gu.ac.jp.',
        sourceUrls: [
          'https://www.kanazawa-gu.ac.jp/admissions/',
          'https://www.kanazawa-gu.ac.jp/admissions/outline/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Kanazawa Gakuin University’s Common Test track require sitting a separate on-campus exam?',
        answerEn:
          'No. The 2027 Admissions Outline states explicitly that Common Test for University Admissions Utilization (Rounds I–III, 2-subject and 3-subject formats) requires no separate university-administered individual examination.',
        sourceUrls: ['https://www.kanazawa-gu.ac.jp/admissions/outline/'],
      },
      {
        questionEn: 'Can applicants sit Kanazawa Gakuin University’s General Selection outside Ishikawa Prefecture?',
        answerEn:
          'Yes. General Selection Round I offers regional venues in Toyama, Takaoka, Fukui, Niigata, Nagano, Tokyo, Nagoya, and Osaka in addition to the Kanazawa campus (except art practical examinations, which take place on campus only).',
        sourceUrls: ['https://www.kanazawa-gu.ac.jp/admissions/outline/'],
      },
    ],
    relatedExamSlugs: ['common-test-japan'],
    relatedCollegeSlugs: [
      'kanazawa-gakuin-university',
      'kanazawa-college-of-art',
      'kanazawa-university',
    ],
    relatedGuideSlugs: [
      'kanazawa-college-of-art-admission-guide',
      'kanazawa-university-admission-guide',
    ],
    sources: [
      { label: 'Kanazawa Gakuin University — Admission Policy & Faculties', url: 'https://www.kanazawa-gu.ac.jp/aboutus/information/admission-policy/' },
      { label: 'Kanazawa Gakuin University — Admissions Hub', url: 'https://www.kanazawa-gu.ac.jp/admissions/' },
      { label: 'Kanazawa Gakuin University — 2027 Admissions Outline', url: 'https://www.kanazawa-gu.ac.jp/admissions/outline/' },
      { label: 'Kanazawa Gakuin University — Access Guide', url: 'https://www.kanazawa-gu.ac.jp/accessguide/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Kanazawa Gakuin University admission', 'Kanazawa Gakuin 2027 Common Test', 'Kanazawa Information Engineering'],
  },

  // ── 14. India — Gorakhpur, Uttar Pradesh (MMMUT Gorakhpur) ───────────────────
  {
    slug: 'mmmut-gorakhpur-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'domestic',
    titleEn: 'MMMUT Gorakhpur Admission Guide: JEE Main, CUET & GATE',
    descriptionEn:
      'Official guide to MMMUT Gorakhpur, Uttar Pradesh: 1,189 B.Tech seats via JEE Main 2026, B.Pharm/BBA/Lateral Entry via CUET UG/PG, and M.Tech/MCA/MBA via GATE, CUET PG & MET.',
    readMinutes: 6,
    keyFacts: [
      { label: 'State technical university', value: 'Established 2013 by Govt. of Uttar Pradesh (reconstituting MMMEC est. 1962), ~9 km from Gorakhpur Railway Station on Gorakhpur–Deoria Road' },
      { label: 'B.Tech seat matrix', value: '1,189 First-Year seats across 8 branches (1,035 regular + 51 TFW [5%] + 103 Other State [10%]) via NTA JEE Main 2026' },
      { label: 'CUET UG & PG intakes', value: 'CUET UG 2026 for B.Pharm (100 seats), BBA, and Diploma Lateral Entry; CUET PG 2026 for B.Sc Lateral Entry, MCA (75), and M.Sc (Physics 38, Maths 37, Chem 38)' },
      { label: 'M.Tech & MBA exams', value: '12 M.Tech specialisations (22–23 seats each) prioritise GATE with vacant seats via MET; MBA (75 seats) admits via Malaviya Entrance Test (MET)' },
    ],
    sections: [
      {
        headingEn: 'B.Tech 2026 JEE Main eligibility, 1,189-seat breakdown, and CUET UG undergraduate tracks',
        bodyEn:
          '**Madan Mohan Malaviya University of Technology (MMMUT)** in Gorakhpur was established in **2013** by the Government of Uttar Pradesh as a non-affiliating teaching and research technical university by reconstituting Madan Mohan Malaviya Engineering College (founded **1962**). Situated about **9 km** from Gorakhpur Railway Station on the Gorakhpur–Deoria Road (admission enquiries: **9235500507** / **8765783798** on working days 9:30 a.m.–5:00 p.m.), MMMUT publishes distinct NTA national-exam routes for every undergraduate degree:\n\n- **B.Tech First Year (1,189 total seats across 8 branches via JEE Main 2026):** Comprises **1,035 base seats**, **51 Tuition Fee Waiver (TFW, 5%) seats**, and **103 Other State (10% supernumerary) seats** spanning **CSE (292 total)**, **ECE (207)**, **CE (138)**, **EE (138)**, **ME (138)**, **IT (138)**, **ECE–IoT (69)**, and **Chemical Engineering (69)**. Both UP Home State (after deducting NRI seats) and Other State candidates require **10+2 >=55% overall** (**50% SC/ST**) and **>=60% average** (**55% SC/ST**) across Mathematics, Physics, and one listed technical/science subject.\n- **B.Tech Second-Year Lateral Entry (103 tentative seats, UP domicile/qualifying):** Diploma holders (60% / 55% SC-ST) enter through **CUET UG 2026** (Mathematics 319 + General Aptitude Test 501); B.Sc graduates with 10+2 Maths enter against remaining seats via **CUET PG 2026** (Mathematics SCQP19).\n- **B.Pharm (100 First-Year + 6 Lateral Entry seats) & 4-Year BBA:** Both admit UP domicile/qualifying candidates through **CUET UG 2026** (B.Pharm First Year requires Physics 322, Chemistry 306, and Maths 319 or Biology 304; BBA requires any one domain paper 301–326 plus General Aptitude Test 501).',
        sourceUrls: [
          'https://www.mmmut.ac.in/About',
          'https://www.mmmut.ac.in/Programmes',
          'https://www.mmmut.ac.in/A_UG',
        ],
      },
      {
        headingEn: 'Postgraduate admissions across GATE, CUET PG, and Malaviya Entrance Test (MET)',
        bodyEn:
          'At the postgraduate level, MMMUT separates technical, science/computing, and management exams cleanly on mmmut.ac.in/A_PG:\n\n- **M.Tech (12 full-time specialisations, 22–23 seats each):** Offered across Structural, Environmental, Seismic/Earthquake, Hill Area Development, Power Electronics & Drives, Control & Instrumentation, Energy Technology & Management, Computer Integrated Manufacturing, Digital Systems, Communication Engineering, CSE, and IT. Candidates need a First-Class B.E./B.Tech (or **6.75 CGPA/CPI** equivalent); **GATE-qualified applicants receive first preference**, and **Malaviya Entrance Test (MET)** qualifiers are admitted only to seats remaining vacant after GATE admissions.\n- **MCA (75 seats) & M.Sc (Physics 38, Mathematics 37, Chemistry 38):** Admitted through **NTA CUET PG** (minimum **50% marks** in a qualifying 3-year degree, **45% SC/ST**, plus discipline-specific subject requirements).\n- **MBA (75 seats, self-financed since 2001–02):** Admitted through the university-conducted **Malaviya Entrance Test (MET)** (minimum 50% in a UGC-recognised 3-year bachelor’s degree; 45% SC/ST), alongside full-time and part-time **Ph.D.** programmes across 12 disciplines.\n\nThis guide is general educational information — verify annual counselling brochures, category reservation rules, and fee schedules directly on mmmut.ac.in and NTA portals.',
        sourceUrls: [
          'https://www.mmmut.ac.in/Programmes',
          'https://www.mmmut.ac.in/A_PG',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students outside Uttar Pradesh apply for B.Tech at MMMUT Gorakhpur?',
        answerEn:
          'Yes. MMMUT sets aside 10% supernumerary Other State seats (103 seats across its 8 B.Tech branches out of 1,189 total seats) filled purely on NTA JEE Main 2026 merit for candidates meeting the 55% overall / 60% PCM-elective eligibility criteria.',
        sourceUrls: ['https://www.mmmut.ac.in/A_UG'],
      },
      {
        questionEn: 'Which entrance exam is required for MMMUT Gorakhpur M.Tech, MCA, and MBA?',
        answerEn:
          'M.Tech gives first preference to GATE qualifiers (with vacant seats filled via MMMUT’s MET), MCA and M.Sc admit via NTA CUET PG, and MBA admits via the Malaviya Entrance Test (MET).',
        sourceUrls: ['https://www.mmmut.ac.in/A_PG'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'cuet-ug', 'cuet-pg', 'gate'],
    relatedCollegeSlugs: [
      'mmmut-gorakhpur',
      'ddu-gorakhpur-university',
      'aiims-gorakhpur',
    ],
    relatedGuideSlugs: [
      'ddu-gorakhpur-university-admission-guide',
      'how-to-get-admission-in-aiims-gorakhpur',
    ],
    sources: [
      { label: 'MMMUT Gorakhpur — About', url: 'https://www.mmmut.ac.in/About' },
      { label: 'MMMUT Gorakhpur — Academic Programmes', url: 'https://www.mmmut.ac.in/Programmes' },
      { label: 'MMMUT Gorakhpur — UG Admissions (JEE Main & CUET)', url: 'https://www.mmmut.ac.in/A_UG' },
      { label: 'MMMUT Gorakhpur — PG Admissions (CUET PG, GATE & MET)', url: 'https://www.mmmut.ac.in/A_PG' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['MMMUT Gorakhpur JEE Main 2026', 'MMMUT BTech seats Other State', 'MMMUT CUET PG GATE MET'],
  },

  // ── 15. India — Gorakhpur, Uttar Pradesh (DDU Gorakhpur University) ──────────
  {
    slug: 'ddu-gorakhpur-university-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'DDU Gorakhpur University Admission Guide (UG, PG & RET)',
    descriptionEn:
      'Official guide to Deen Dayal Upadhyaya Gorakhpur University in Uttar Pradesh: NAAC A++ status, 8 faculties & 40 departments, counselling/spot notices, RET PhD, and Study in India.',
    readMinutes: 5,
    keyFacts: [
      { label: 'University profile', value: 'Founded 1950 in Civil Lines, Gorakhpur 273009, Uttar Pradesh; NAAC A++ accredited; 190.96-acre campus; 8 faculties & 40 departments' },
      { label: 'Enrolment & scope', value: '12,000+ enrolled students (over 50% women); residential-cum-affiliating state university with jurisdiction across three Eastern UP districts' },
      { label: 'Counselling & PhD RET', value: 'Published UG/PG/Law/Management counselling, spot counselling & document-verification rounds plus Research Eligibility Test (RET) for Ph.D.' },
      { label: 'International students', value: 'Dedicated International Cell supporting foreign learners under Study in India with academic integration and campus settlement' },
    ],
    sections: [
      {
        headingEn: 'NAAC A++ campus scale, eight faculties, and multidisciplinary UG/PG degree portfolio',
        bodyEn:
          'Founded in **1950** in Civil Lines, Gorakhpur (Gorakhpur – 273009, Uttar Pradesh), **Deen Dayal Upadhyaya Gorakhpur University (DDU Gorakhpur)** is a **NAAC A++–accredited** residential-cum-affiliating state university spanning **190.96 acres** with **eight faculties and 40 departments** serving **more than 12,000 students** (over **50% women**) alongside affiliated colleges across three districts of Eastern Uttar Pradesh. Campus facilities include an automated Central Library, ICT-enabled classrooms, laboratories, an Incubation Centre, Health Centre, sports facilities, and separate men’s, women’s, and international hostels.\n\nIts published academic directory (ddugu.ac.in/programs-new.php) spans mainstream secular undergraduate, special, postgraduate, diploma, and doctoral programmes:\n\n- **Engineering, Computing & Sciences:** B.Tech (Information Technology, Computer Science & Engineering, Electronics & Communication, Mechanical Engineering), M.Sc (Physics, Chemistry, Mathematics, Statistics, Zoology, Botany, Biotechnology, Microbiology, Environmental Science, Electronics, Agriculture, Computer Science, Bioinformatics, Food Technology, Industrial Chemistry), B.Pharm, and D.Pharm.\n- **Commerce, Management & Hospitality:** B.Com (Banking & Insurance), MBA, M.Com, and Bachelor/Master in Hotel Management & Catering Technology (BHMCT/MHMCT).\n- **Law, Education, Arts & PG Diplomas:** LL.M., B.Ed., M.Ed., M.A. (Economics, Political Science, Sociology, Psychology, History, Geography, English, Performing/Visual Arts), and PG Diplomas in Intellectual Property Rights, Cyber Law, Remote Sensing & GIS, Environmental Management, and Human Resource Management.',
        sourceUrls: [
          'https://ddugu.ac.in/about-us.php',
          'https://ddugu.ac.in/programs-new.php',
        ],
      },
      {
        headingEn: 'Admission counselling notices, Research Eligibility Test (RET) for Ph.D., and International Cell',
        bodyEn:
          'DDU Gorakhpur publishes active admission schedules, multi-round counselling cutoffs, **spot counselling** rounds, and **original-document verification** notices on ddugu.ac.in/admission-notice.php covering B.Sc., BBA, BCA, MBA, B.A. LL.B., LL.B., M.Sc., M.A., M.Ed., and M.Lib.I.Sc. programmes (typically running July through September for the academic session). Doctoral entry across regular, part-time, and self-finance modes operates through the university’s **Research Eligibility Test (RET)** followed by departmental interviews and presentations posted department by department.\n\nFor foreign applicants, DDU Gorakhpur’s **International Cell** (ddugu.ac.in/international-cell.php) coordinates global outreach under the **Study in India** initiative, providing foreign students with academic guidance and settlement support on campus. This guide is general educational information, not Indian immigration or legal advice — confirm active admission brochures, seat matrices, reservation policies, and Indian student-visa requirements directly on ddugu.ac.in and official Government of India portals.',
        sourceUrls: [
          'https://ddugu.ac.in/admission-notice.php',
          'https://ddugu.ac.in/international-cell.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are Ph.D. admissions conducted at DDU Gorakhpur University?',
        answerEn:
          'Ph.D. admissions (regular, part-time, and self-finance modes) use DDU Gorakhpur’s Research Eligibility Test (RET) followed by departmental interviews or presentations announced on ddugu.ac.in/admission-notice.php.',
        sourceUrls: ['https://ddugu.ac.in/admission-notice.php'],
      },
      {
        questionEn: 'Does DDU Gorakhpur University support foreign student applications?',
        answerEn:
          'Yes. DDU Gorakhpur operates a dedicated International Cell aligned with the Study in India initiative to support foreign students with academic activities and campus settlement.',
        sourceUrls: ['https://ddugu.ac.in/international-cell.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ddu-gorakhpur-university',
      'mmmut-gorakhpur',
      'aiims-gorakhpur',
    ],
    relatedGuideSlugs: [
      'mmmut-gorakhpur-admission-guide',
      'how-to-get-admission-in-aiims-gorakhpur',
    ],
    sources: [
      { label: 'DDU Gorakhpur University — About Us', url: 'https://ddugu.ac.in/about-us.php' },
      { label: 'DDU Gorakhpur University — Programmes Directory', url: 'https://ddugu.ac.in/programs-new.php' },
      { label: 'DDU Gorakhpur University — Admission & RET Notices', url: 'https://ddugu.ac.in/admission-notice.php' },
      { label: 'DDU Gorakhpur University — International Cell', url: 'https://ddugu.ac.in/international-cell.php' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['DDU Gorakhpur University admission', 'DDUGU RET PhD', 'Deen Dayal Upadhyaya Gorakhpur courses'],
  },
];

/**
 * Merge-first enrichment (Constitution §11.1a): pairs existing canonical guide
 * asia-pacific-university-apu-admission-guide with the newly added
 * asia-pacific-university-malaysia profile and sibling Kuala Lumpur hub links,
 * preserving its original lastVerified (2026-07-12) while stamping
 * contentUpdated: '2026-12-13'.
 */
export function applyWave18BExistingGuideLinks(guide: Guide): Guide {
  if (guide.slug !== 'asia-pacific-university-apu-admission-guide') return guide;
  const colleges = Array.from(
    new Set([
      'asia-pacific-university-malaysia',
      'universiti-kuala-lumpur',
      ...(guide.relatedCollegeSlugs ?? []),
    ]),
  );
  const guides = Array.from(
    new Set([
      'universiti-kuala-lumpur-unikl-admission-guide',
      'universiti-malaya-um-admission-guide',
      ...(guide.relatedGuideSlugs ?? []),
    ]),
  );
  return {
    ...guide,
    relatedCollegeSlugs: colleges,
    relatedGuideSlugs: guides,
    contentUpdated: '2026-12-13',
  };
}
