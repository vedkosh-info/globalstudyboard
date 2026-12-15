import type { Guide } from '@/lib/guides';

/**
 * Wave 24B — 16 Net-New Dedicated Admission Guides Paired 1:1 with Wave 24B Institutions
 * across 4 Peer Destinations (unlocking 8 brand-new regional city directories:
 * Guildford, Cleveland, Tallahassee, Nashville, Guangzhou, Patiala, Sonipat, Surat).
 *
 * Every fact, date, fee, campus address, academic division, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE24B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. UK — Performance Preparation Academy (PPA), Guildford ─────────────
  {
    slug: 'performance-preparation-academy-guildford-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Performance Preparation Academy (PPA) Guildford Admission Guide',
    descriptionEn:
      'PPA Guildford admission guide: De Montfort University validated BA (Hons) acting & musical theatre degrees, UCAS D26, GBP 45 audition, and 2027/28 fees.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & validation',
        value: 'Unit 1, Deacon Field, Guildford, Surrey GU2 8YT (30,000+ sq ft, 15 studios); BA (Hons) degrees validated by De Montfort University since 2016',
      },
      {
        label: 'Dual application route',
        value: 'Apply via both the PPA Audition System (GBP 45 non-refundable audition fee; waiver available) and UCAS Track (institution code D26)',
      },
      {
        label: 'Entry criteria & age',
        value: '64 UCAS Tariff points (3-year BA Hons) or 43 points (4-year Foundation Year) + 5 GCSEs incl. English Grade C/4; age 18+ by course start',
      },
      {
        label: '2027/28 tuition & extras',
        value: 'GBP 10,050/year tuition (eligible for Student Finance loans) plus GBP 2,000/year private vocational hours fee on 3-year degrees (Years 1–3)',
      },
    ],
    sections: [
      {
        headingEn: 'Guildford conservatoire training, De Montfort University validation, and BA (Hons) programmes',
        bodyEn:
          '**Performance Preparation Academy (PPA)** delivers conservatoire-style performing arts training from its **30,000+ square-foot** purpose-built facility at **Unit 1, Deacon Field, Guildford, Surrey, GU2 8YT**, featuring **15 fully equipped studios**, singing tutorial rooms, costume and scenic stores, a library, and student welfare spaces. Since **2016**, PPA’s undergraduate degrees have been validated by **De Montfort University (DMU)**, enabling eligible UK students to access Student Finance funding and attend official DMU graduation ceremonies in Leicester.\n\n- **Validated undergraduate portfolio:** PPA offers three full-time 3-year Guildford degrees — **BA (Hons) Acting for Stage and Screen** (UCAS code **W411**), **BA (Hons) Performance in Musical Theatre** (**W312**), and **BA (Hons) Singing and Acting** (**W414**, launched in 2026) — alongside 4-year Foundation Year routes (**W412** and **W313**, introduced in 2023) and a 1-year fully online **BA (Hons) Performance (Level 6 Top-Up)** (**W470**, introduced in 2020).\n- **Daily studio contact:** Students average **6 hours per day** on Acting for Stage and Screen, **7 hours per day** on Musical Theatre, and **6–7 hours per day** on Singing and Acting, with a weekly **30-minute one-to-one singing tutorial** during Years 1 and 2 on Musical Theatre and Singing and Acting courses.',
        sourceUrls: [
          'https://ppacademy.co.uk/about-us/',
          'https://ppacademy.co.uk/academy/',
          'https://ppacademy.co.uk/our-building/',
          'https://ppacademy.co.uk/how-to-apply/',
          'https://ppacademy.co.uk/faq/',
        ],
      },
      {
        headingEn: 'Auditions, UCAS D26 application steps, and 2027/28 tuition and fee breakdown',
        bodyEn:
          'Degree applicants must apply through **both** the **PPA Audition System** and **UCAS Track** under De Montfort University institution code **D26** (an offer cannot be accepted without UCAS Track; late applicants who used all five UCAS choices may add PPA through UCAS Extra). All students must be **18 or over** by the start of the course.\n\n- **Academic requirements:** Three-year BA (Hons) entry requires **64 UCAS Tariff points** from Level 3 qualifications (normally an A-Level or BTEC Extended Diploma in a music, dance, or acting-related subject), while 4-year Foundation Year routes require **43 UCAS Tariff points**. All pathways require at least **5 GCSEs including English Language at Grade C / Grade 4** (or equivalent international qualification); the online Level 6 Top-Up requires a recognised performing arts diploma and no audition.\n- **Audition windows & fee:** Auditions for September 2027 entry open in **November 2026** and run regularly in Guildford (plus announced regional dates) through **May**, with self-tape applications accepted later if places remain. Both in-person and self-tape auditions (which include an online interview) carry a one-off non-refundable **GBP 45.00** audition fee, with fee waivers available to qualifying applicants facing financial barriers.\n- **2027/28 fees & funding:** For new students starting **September 2027**, DMU-contracted tuition is **GBP 10,050 per year** (covered up to the maximum **GBP 10,050** Tuition Fee Loan for eligible students; Maintenance Loans up to **GBP 10,830/year** are means-tested). Three-year degrees (and Years 1–3 of Foundation courses) also carry an additional **GBP 2,000 per year** vocational hours charge payable privately to PPA; self-funded students pay a **GBP 500** security deposit on offer acceptance (refunded on course completion). Academic year **2027–2028** begins with induction week commencing **6 September 2027**.\n\nThis guide provides general educational information, not legal or financial advice — verify current UCAS codes, audition dates, Student Finance eligibility, and fee contracts directly on ppacademy.co.uk and ucas.com.',
        sourceUrls: [
          'https://ppacademy.co.uk/how-to-apply/',
          'https://ppacademy.co.uk/fees-term-dates/',
          'https://ppacademy.co.uk/faq/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to apply to PPA Guildford through both UCAS and the PPA audition portal?',
        answerEn:
          'Yes. For all on-campus BA (Hons) degrees you must book an in-person or self-tape audition via the PPA Audition System (GBP 45 fee unless waived) AND add the course to UCAS Track under De Montfort University institution code D26; a degree place cannot be accepted without a UCAS Track offer.',
        sourceUrls: [
          'https://ppacademy.co.uk/how-to-apply/',
          'https://ppacademy.co.uk/faq/',
        ],
      },
      {
        questionEn: 'What are the 2027/28 tuition and additional vocational fees at PPA Guildford?',
        answerEn:
          'For September 2027 entrants, annual tuition is GBP 10,050 (contracted with De Montfort University and eligible for UK Student Finance tuition loans), plus GBP 2,000 per year in private vocational hours fees payable to PPA on 3-year degrees and Years 1–3 of Foundation Year courses.',
        sourceUrls: ['https://ppacademy.co.uk/fees-term-dates/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'btec-nationals'],
    relatedCollegeSlugs: [
      'performance-preparation-academy-guildford',
      'university-of-surrey',
      'academy-of-contemporary-music-guildford',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-surrey',
      'academy-of-contemporary-music-guildford-admission-guide',
    ],
    sources: [
      { label: 'PPA — About Us & Guildford Location', url: 'https://ppacademy.co.uk/about-us/' },
      { label: 'PPA — Validating Partner (De Montfort University)', url: 'https://ppacademy.co.uk/academy/' },
      { label: 'PPA — Our Building in Guildford', url: 'https://ppacademy.co.uk/our-building/' },
      { label: 'PPA — How to Apply & Auditions', url: 'https://ppacademy.co.uk/how-to-apply/' },
      { label: 'PPA — Fees & Term Dates (2026–2028)', url: 'https://ppacademy.co.uk/fees-term-dates/' },
      { label: 'PPA — Frequently Asked Questions', url: 'https://ppacademy.co.uk/faq/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'PPA Guildford admission guide',
      'Performance Preparation Academy UCAS D26',
      'PPA De Montfort University BA Hons fees 2027',
    ],
  },

  // ── 2. UK — Academy of Contemporary Music (ACM), Guildford ───────────────
  {
    slug: 'academy-of-contemporary-music-guildford-admission-guide',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'Academy of Contemporary Music (ACM) Guildford Admission Guide',
    descriptionEn:
      'ACM Guildford admission guide: music, production & games pathways, 2-year accelerated & 2+1 degrees, 2027/28 UK vs London-only international fees.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founding campus',
        value: 'The Rodboro Buildings, Bridge Street, Guildford GU1 4SB (sister campuses in London SW4 and Birmingham B3)',
      },
      {
        label: 'Creative disciplines',
        value: 'Music Performance, Music Production, Music Business, Live Production, Creative Artist (Songwriting/Rap MC), and Games Development',
      },
      {
        label: '2027/28 UK fees',
        value: 'Standard 3-year degree GBP 10,050/yr; 2-year accelerated GBP 15,075/yr; Master’s GBP 10,950 FT / GBP 6,760 PT / GBP 10,950 Online',
      },
      {
        label: 'International campus rule',
        value: 'Campus-based international Bachelor’s (GBP 15,350–22,600/yr) & FT Master’s (GBP 15,075) are London Only; Online Master’s GBP 10,950',
      },
    ],
    sections: [
      {
        headingEn: 'Founding Guildford campus, creative industries framework, and flexible degree routes',
        bodyEn:
          '**The Academy of Contemporary Music (ACM) Guildford**, headquartered at **The Rodboro Buildings, Bridge Street, Guildford, GU1 4SB**, is ACM’s founding campus inside a town widely recognised for independent music venues and video-game studios. Facilities include specialist performance spaces, rehearsal rooms, production suites, and games development labs, complemented by a direct partnership with **East Surrey College** for Further Education Diploma pathways and sister ACM campuses in **London** (16 Bromell’s Rd, SW4 0BG) and **Birmingham** (3 Lionel St, B3 1AG).\n\n- **Core pathways:** ACM’s interdisciplinary **Creative Industries Futures** framework spans **Music Performance**, **Music Production & Studio Engineering**, **Music Business**, **Live Production**, **Creative Artist** (Songwriting, Composition, and Rap MC), and **Games Development / Games Programming**.\n- **Flexible progression levels:** Learners can enter at **Level 3 Diploma** (aged 16+), **Foundation Year** (Year 0 integrated into a 3-year pathway), **3-Year Standard Degree**, **2-Year Accelerated Degree** (same teaching hours compressed across shorter holiday breaks to save a year of living costs), **Integrated Master’s (2+1)** (moving directly from a 2-year accelerated degree into a Master’s year without reapplying), or standalone **Postgraduate** study.',
        sourceUrls: [
          'https://acm.ac.uk/acm-guildford/',
          'https://acm.ac.uk/courses/',
          'https://acm.ac.uk/fees/',
        ],
      },
      {
        headingEn: '2027/28 UK and international tuition schedules, campus eligibility, and regional discounts',
        bodyEn:
          'ACM publishes distinct per-annum fee schedules for **Academic Year 2027/28** (as well as January 2027 accelerated intakes) across Diploma, Bachelor’s, and Master’s levels — and applicants must check campus availability carefully before selecting Guildford versus London.\n\n- **UK Diploma & Bachelor’s tuition (2027/28):** UK learners aged **under 18** on 31 August 2027 receive full government funding for the 2-year Extended Diploma (subject to eligibility); age 18 entrants receive 1 year funded; learners aged **19+** pay **GBP 6,000/year**. UK undergraduate tuition is **GBP 10,050/year** for a 3-year Standard Degree, **GBP 15,075/year** for the 2-year Accelerated Degree, and **GBP 10,050** (Year 0) followed by **GBP 15,075/year** (Years 1–2) on the 3-year Integrated Foundation Year route.\n- **UK Master’s & Integrated Master’s (2027/28):** Standalone UK Master’s tuition is **GBP 10,950** (1-year full-time or Online) and **GBP 6,760/year** (2-year part-time). On the 3-year Integrated Master’s (2+1), UK tuition is **GBP 15,075/year** in Years 1–2 and **GBP 10,050** in Year 3.\n- **International applicants & London-only campus restriction:** ACM’s 2027/28 fee schedule explicitly states that international on-campus Bachelor’s programmes (**GBP 15,350/year** standard 3-year; **GBP 22,600/year** 2-year accelerated; **GBP 15,075** Year 0 + **GBP 22,600/year** Years 1–2 Integrated Foundation) and full-time Master’s (**GBP 15,075**, or Integrated Master’s **GBP 22,600** Y1–2 + **GBP 15,075** Y3) are **London Only**, while international Diplomas and part-time Master’s are marked unavailable. International learners outside London may enrol in the **Online Master’s** (**GBP 10,950**). **EU, EEA, and Swiss learners** qualify for a **GBP 1,500** discount on relevant undergraduate courses and a **GBP 4,000** discount on the Full-Time Master’s course.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active campus availability, UCAS/direct entry steps, and visa sponsorship rules directly on acm.ac.uk (Admissions hotline: 01483 500800).',
        sourceUrls: [
          'https://acm.ac.uk/courses/',
          'https://acm.ac.uk/fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students requiring a UK student visa study on campus at ACM Guildford?',
        answerEn:
          'ACM’s published 2027/28 fee schedule designates international campus-based Bachelor’s and full-time Master’s programmes as London Only, while international learners may also apply to the Online Master’s (GBP 10,950). Always verify active campus sponsorship rules with ACM Admissions before applying.',
        sourceUrls: ['https://acm.ac.uk/fees/'],
      },
      {
        questionEn: 'How does ACM’s 2-year accelerated degree compare in annual tuition to the 3-year standard degree?',
        answerEn:
          'For 2027/28 UK students, the 3-year standard degree costs GBP 10,050 per year (3 years), whereas the 2-year accelerated degree delivers the same teaching hours over two years at GBP 15,075 per year, eliminating a third year of living costs.',
        sourceUrls: [
          'https://acm.ac.uk/courses/',
          'https://acm.ac.uk/fees/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'academy-of-contemporary-music-guildford',
      'university-of-surrey',
      'performance-preparation-academy-guildford',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-surrey',
      'performance-preparation-academy-guildford-admission-guide',
    ],
    sources: [
      { label: 'ACM — ACM Guildford Campus Overview', url: 'https://acm.ac.uk/acm-guildford/' },
      { label: 'ACM — Creative Industries Courses Framework', url: 'https://acm.ac.uk/courses/' },
      { label: 'ACM — Course Fees Schedule (2026/27 & 2027/28)', url: 'https://acm.ac.uk/fees/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'ACM Guildford admission guide',
      'Academy of Contemporary Music fees 2027',
      'ACM 2 year accelerated music games degree UK',
    ],
  },

  // ── 3. USA — Cleveland State University (Cleveland, Ohio) ────────────────
  {
    slug: 'cleveland-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Cleveland State University Admission Guide',
    descriptionEn:
      'Cleveland State University (Ohio) guide: 8 colleges, 175+ programs, Fall 2027 Cleveland State Commitment, Bursar tuition & international routes.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & campus',
        value: 'Established 1964 by the Ohio General Assembly (first classes Fall 1965); 85+ acres & 40+ buildings in downtown Cleveland (2121 Euclid Ave)',
      },
      {
        label: 'Academic structure',
        value: '8 colleges (incl. Arts & Sciences, Business, Engineering, Health, Law, Honors, Public Affairs & Education, Graduate Studies) & 175+ programs',
      },
      {
        label: 'Published tuition guide',
        value: 'Ohio UG USD 13,658/yr (12–18 credits); Out-of-State UG USD 19,544/yr; Graduate USD 14,169/yr; Law USD 29,452/yr (separate F-1/J-1 rates)',
      },
      {
        label: 'Fall 2027 tuition pledge',
        value: 'Cleveland State Commitment covers remaining tuition & mandatory fees after federal aid for eligible freshmen (3.0+ GPA, family AGI <= USD 125,000)',
      },
    ],
    sections: [
      {
        headingEn: 'Downtown Cleveland public research campus, 8 academic colleges, and experiential co-ops',
        bodyEn:
          'Established in **1964** by the Ohio General Assembly (with first classes held in **Fall 1965**), **Cleveland State University (CSU)** occupies **more than 85 acres** and **40-plus buildings** in downtown Cleveland (**2121 Euclid Avenue, Cleveland, OH 44115**). CSU serves **more than 13,000–14,000 students** (including **1,400+ international students**; roughly one-third enrolled in graduate or law school) across **more than 175 academic programmes** backed by **250+ institutional partnerships** — including the **Cleveland Clinic Foundation**, **NASA Glenn Research Center**, Parker Hannifin, and General Electric — supporting **3,000+ co-ops and internships** annually.\n\n- **Eight colleges and standalone film school:** CSU is organised into the **College of Arts and Sciences**, **Ahuja College of Business and Entrepreneurship**, **Washkewicz College of Engineering**, **Levin College of Public Affairs and Education**, **College of Health**, **College of Graduate Studies**, **Jack, Joseph and Morton Mandel Honors College**, and the **College of Law**. CSU’s **School of Film & Media Arts** — Ohio’s first standalone film school — operates inside Cleveland’s Playhouse Square district.',
        sourceUrls: [
          'https://www.csuohio.edu/about-csu',
          'https://www.csuohio.edu/about-csu/glance',
          'https://www.csuohio.edu/academics/colleges',
          'https://www.csuohio.edu/international-admissions',
        ],
      },
      {
        headingEn: 'Admission tracks, Fall 2027 Cleveland State Commitment, and Bursar tuition schedules',
        bodyEn:
          'Cleveland State University routes applicants through dedicated **Undergraduate**, **Transfer**, **Graduate**, **College of Law**, and **International** admissions offices (Undergraduate: admissions@csuohio.edu; Graduate: allin1@csuohio.edu; Law: admissions@law.csuohio.edu). International visitors seeking short-term coursework without a degree can also apply through CSU’s **Visiting Student Application**.\n\n- **Fall 2027 Cleveland State Commitment:** For incoming freshmen starting **Fall 2027**, CSU states that the **Cleveland State Commitment** covers any remaining tuition and mandatory fees after federal grants and scholarships are applied for eligible students who graduate high school with at least a **3.0 GPA** and have a family adjusted gross income of **USD 125,000 or less**.\n- **Tuition benchmarks & fee separation:** CSU’s At a Glance profile cites yearly figures of **USD 13,658** (in-state Ohio undergraduate, 12–18 credits), **USD 19,544** (out-of-state domestic undergraduate, 12–18 credits), **USD 14,169** (graduate), and **USD 29,452** (law). The **Office of the Bursar** publishes separate **2026–2027** schedules distinguishing **domestic out-of-state non-residents** from **international students on F-1 or J-1 visas**, alongside non-refundable per-credit fees such as the **USD 36/credit** Engineering Fee, **USD 17/credit** Graduate Business Fee, and **USD 25/credit** eLearning Fee.\n\nThis guide provides general educational information, not legal or immigration advice — verify active 2026–2027/2027–2028 tuition schedules, residency rules, and admission deadlines directly on csuohio.edu.',
        sourceUrls: [
          'https://www.csuohio.edu/about-csu/glance',
          'https://www.csuohio.edu/admissions',
          'https://www.csuohio.edu/bursar/tuition-and-fees',
          'https://www.csuohio.edu/international-admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Cleveland State Commitment for Fall 2027 freshmen?',
        answerEn:
          'For incoming freshmen starting Fall 2027, the Cleveland State Commitment covers remaining tuition and mandatory fees after federal grants and scholarships for eligible high school graduates holding a 3.0+ GPA with a family adjusted gross income of USD 125,000 or less.',
        sourceUrls: ['https://www.csuohio.edu/admissions'],
      },
      {
        questionEn: 'Do international students pay the same tuition rate as out-of-state US students at Cleveland State University?',
        answerEn:
          'No. CSU’s Office of the Bursar maintains separate non-resident tuition schedules for domestic out-of-state students and international students studying on an F-1 or J-1 visa. Check the current Bursar schedule for your exact programme and credit load.',
        sourceUrls: ['https://www.csuohio.edu/bursar/tuition-and-fees'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'cleveland-state-university',
      'case-western-reserve-university',
      'cleveland-institute-of-art',
    ],
    relatedGuideSlugs: [
      'case-western-reserve-university-admission-guide',
      'cleveland-institute-of-art-admission-guide',
    ],
    sources: [
      { label: 'Cleveland State University — About CSU', url: 'https://www.csuohio.edu/about-csu' },
      { label: 'Cleveland State University — At a Glance', url: 'https://www.csuohio.edu/about-csu/glance' },
      { label: 'Cleveland State University — Office of Admissions', url: 'https://www.csuohio.edu/admissions' },
      { label: 'Cleveland State University — Colleges', url: 'https://www.csuohio.edu/academics/colleges' },
      { label: 'Cleveland State University — Bursar Tuition and Fees', url: 'https://www.csuohio.edu/bursar/tuition-and-fees' },
      { label: 'Cleveland State University — International Admissions', url: 'https://www.csuohio.edu/international-admissions' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Cleveland State University admission guide',
      'CSU Ohio tuition international F-1',
      'Cleveland State Commitment Fall 2027',
    ],
  },

  // ── 4. USA — Cleveland Institute of Art (Cleveland, Ohio) ────────────────
  {
    slug: 'cleveland-institute-of-art-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Cleveland Institute of Art Admission Guide',
    descriptionEn:
      'Cleveland Institute of Art (CIA) BFA guide: free application, 12–20 artwork portfolio, deadlines, English scores, CWRU classes & 2026–27 fees.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & accreditation',
        value: 'Founded 1882 (11610 Euclid Ave, Cleveland, OH 44106); HLC-accredited private nonprofit college offering 13 four-year BFA majors',
      },
      {
        label: 'Application & portfolio',
        value: 'Free Common App or CIA Application + personal statement + 12–20-piece portfolio (CIA portal or SlideRoom) + transcripts/GED',
      },
      {
        label: 'First-year deadlines',
        value: 'Spring: Nov 15 (deposit Jan 5); Fall Early Action: Dec 1; Regular Decision: Mar 1 (deposit May 1); rolling review afterward',
      },
      {
        label: '2026–27 tuition & merit aid',
        value: 'USD 47,540/yr tuition (12–18 credits) + USD 3,360 standard fees; international merit scholarships up to USD 30,000',
      },
    ],
    sections: [
      {
        headingEn: '13 BFA studio majors, CO/RE foundation year, and Case Western Reserve partnership',
        bodyEn:
          'Opened in **1882** as the Western Reserve School of Design for Women, the **Cleveland Institute of Art (CIA)** is a private, nonprofit art and design college at **11610 Euclid Avenue, Cleveland, OH 44106**, continuously accredited by the **Higher Learning Commission (HLC)** since 1970 (reaffirmed in 2021; next comprehensive review 2030–2031).\n\n- **13 BFA majors & optional minors:** Students begin with a shared first-year **CO/RE** foundation before specialising in one of **13 Bachelor of Fine Arts (BFA)** majors: **Animation**, **Craft + Design**, **Drawing**, **Game Design**, **Graphic Design**, **Illustration**, **Industrial Design**, **Interior Architecture**, **Life Sciences Illustration**, **Painting**, **Photography**, **Printmaking**, and **Sculpture + Expanded Media**. Optional minors span Arts Management, Creative Writing, Media Studies, Publishing, Virtual + Augmented Reality, and Visual Culture.\n- **Case Western Reserve University cross-registration:** Through its academic partnership with neighbouring **Case Western Reserve University (CWRU)**, CIA students may take **one class per semester at CWRU** and access shared campus resources including health services, student organisations, and club sports.',
        sourceUrls: [
          'https://www.cia.edu/about-us/',
          'https://www.cia.edu/majors/',
          'https://www.cia.edu/international-students/',
        ],
      },
      {
        headingEn: 'Free application, portfolio rules, English proficiency, deadlines, and 2026–27 costs',
        bodyEn:
          'Applying to CIA through either the **Common App** or the **CIA Online Application** is **free**. Applicants submit a **personal statement**, a **12-to-20-piece visual portfolio** (uploaded directly or via **SlideRoom**; Common App applicants receive upload instructions within 48–72 hours), and official high school transcripts (or **GED** equivalent; transfer applicants also send all post-secondary transcripts). A letter of recommendation is optional.\n\n- **Deadlines:** First-year deadlines are **November 15** (Spring; deposit **January 5**), **December 1** (Early Action), and **March 1** (Regular Decision; deposit **May 1**). Transfer deadlines are **November 15** (Spring), **April 1** (Fall Priority), and **June 1** (Fall Regular Decision; deposit **August 1**), with rolling review after deadlines on a space-available basis.\n- **International English proficiency, I-20 & merit awards:** Non-native English speakers must meet one minimum score: **IELTS 5.5**, **Duolingo English Test 95**, **SAT Evidence-Based Reading and Writing 520**, **ACT English and Reading 39**, or **TOEFL iBT** (**60** on CIA’s Application Requirements page / **3.5** on the updated 1–6 scale on CIA’s International Students page). Admitted F-1 students submit a financial packet, bank statement covering one full year of tuition and living costs, passport biographical page, and Financial Affidavit of Responsibility for **I-20** issuance. CIA awards portfolio- and academic-based merit scholarships of **up to USD 30,000** for international students.\n- **2026–27 Tuition & Cost of Attendance:** Full-time tuition (12–18 credits) is **USD 47,540/year** (**USD 23,770/semester**), plus **USD 3,360/year** in standard fees (Facilities USD 1,480, Health Service USD 780, Technology USD 720, Student Activity USD 380), a **USD 500** first-year supplies kit, a **USD 235** orientation fee, a **USD 300** non-refundable tuition deposit, and (for international entrants) a **USD 625** International Student Orientation Fee. Incoming on-campus billable costs (with Uptown Residence Hall double/4-person suite at USD 10,920/yr and CaseCash meal plan at USD 2,650/yr) total **USD 65,205/year** (**USD 72,205** full Cost of Attendance with USD 7,000 indirect expenses).\n\nThis guide provides general educational information, not legal or immigration advice — confirm active TOEFL scale updates, transfer articulation PDFs, and F-1 visa timelines directly on cia.edu (admissions@cia.edu) and travel.state.gov.',
        sourceUrls: [
          'https://www.cia.edu/application-requirements/',
          'https://www.cia.edu/international-students/',
          'https://www.cia.edu/financial-aid/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many artworks are required in the Cleveland Institute of Art admissions portfolio?',
        answerEn:
          'CIA requires a portfolio of 12 to 20 selected pieces showcasing technical skill, problem-solving, and medium use, submitted via the CIA Online Application / Applicant Status Page or SlideRoom (both the CIA Application and Common App have no application fee).',
        sourceUrls: ['https://www.cia.edu/application-requirements/'],
      },
      {
        questionEn: 'What is the 2026–27 full-time BFA tuition at Cleveland Institute of Art and what aid is open to international students?',
        answerEn:
          'For 2026–27, full-time BFA tuition (12–18 credits) is USD 47,540 per year plus USD 3,360 in standard annual fees. While US federal aid is not available to international students, CIA offers portfolio- and academic-based merit scholarships up to USD 30,000.',
        sourceUrls: [
          'https://www.cia.edu/financial-aid/tuition-fees/',
          'https://www.cia.edu/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ged', 'toefl', 'ielts', 'duolingo-english-test', 'sat', 'act'],
    relatedCollegeSlugs: [
      'cleveland-institute-of-art',
      'case-western-reserve-university',
      'cleveland-state-university',
    ],
    relatedGuideSlugs: [
      'case-western-reserve-university-admission-guide',
      'cleveland-state-university-admission-guide',
    ],
    sources: [
      { label: 'Cleveland Institute of Art — About CIA', url: 'https://www.cia.edu/about-us/' },
      { label: 'Cleveland Institute of Art — BFA Majors', url: 'https://www.cia.edu/majors/' },
      { label: 'Cleveland Institute of Art — Application Requirements & Deadlines', url: 'https://www.cia.edu/application-requirements/' },
      { label: 'Cleveland Institute of Art — International Students', url: 'https://www.cia.edu/international-students/' },
      { label: 'Cleveland Institute of Art — 2026–27 Tuition + Fees', url: 'https://www.cia.edu/financial-aid/tuition-fees/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Cleveland Institute of Art admission guide',
      'CIA BFA portfolio 12 to 20 pieces',
      'Cleveland Institute of Art 2026 27 tuition international scholarship',
    ],
  },

  // ── 5. USA — Florida A&M University (Tallahassee, Florida) ───────────────
  {
    slug: 'florida-a-and-m-university-tallahassee-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Florida A&M University (FAMU) Tallahassee Admission Guide',
    descriptionEn:
      'Florida A&M University (FAMU) Tallahassee admission guide: 14 colleges & schools, Common App vs FAMU portal, 2025–26 FTIC profile, and Ignite transfer.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & system',
        value: 'Founded October 3, 1887; 1890 land-grant public HBCU in the State University System of Florida (SACSCOC-accredited)',
      },
      {
        label: 'Academic breadth',
        value: '14 colleges and schools offering 54 bachelor’s, 29 master’s, 3 professional, and 12 doctoral degrees (incl. joint FAMU-FSU Engineering)',
      },
      {
        label: 'Published FTIC profile',
        value: '2025–2026 admitted first-time-in-college averages: 3.83 GPA, 22 ACT, 90.7% retention rate, 17.25% acceptance rate',
      },
      {
        label: 'Application platforms',
        value: 'Common App for freshman domestic & international applicants; FAMU Institutional App for transfer, graduate, online & Law',
      },
    ],
    sections: [
      {
        headingEn: '1890 land-grant HBCU profile, 14 colleges and schools, and multi-city Florida campuses',
        bodyEn:
          'Founded on **October 3, 1887**, **Florida Agricultural and Mechanical University (FAMU)** is a public, 1890 land-grant doctoral/research historically Black university in the **State University System of Florida**, accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)**. Anchored at **1601 S. Martin Luther King Jr Blvd, Tallahassee, FL 32307**, FAMU enrols **nearly 10,000 students** from across the United States and **more than 70 countries**, alongside satellite locations including the **College of Law in Orlando** and **College of Pharmacy and Pharmaceutical Sciences, Institute of Public Health** sites in Crestview, Tampa, Jacksonville, and Miami.\n\n- **14 colleges & schools:** FAMU awards **54 bachelor’s degrees**, **29 master’s degrees**, **3 professional degrees**, and **12 doctoral degrees** across the **College of Agriculture and Food Sciences (CAFS)**, **College of Education (COE)**, **College of Law**, **College of Pharmacy & Pharmaceutical Sciences, Institute of Public Health (CoPPS)**, **College of Science & Technology (CST)**, **College of Social Sciences, Arts, and Humanities (CSSAH)**, the joint **FAMU-FSU College of Engineering** (shared with Florida State University), **School of Allied Health Sciences (SOAHS)**, **School of Architecture & Engineering Technology (SAET)**, **School of Business & Industry (SBI)**, **School of Graduate Studies and Research (SGSR)**, **School of Journalism & Graphic Communication (SJGC)**, **School of Nursing (SON)**, and **School of the Environment (SOE)**.',
        sourceUrls: [
          'https://www.famu.edu/about-famu/index.php',
          'https://www.famu.edu/academics/colleges-and-schools/index.php',
        ],
      },
      {
        headingEn: 'Common App vs FAMU Institutional portal, published FTIC benchmarks, and transfer tracks',
        bodyEn:
          'FAMU separates its online applications cleanly by entry status on admissions.famu.edu/apply-now.php, making it essential to select the right portal from the start.\n\n- **Freshman applicants (domestic & international, in-person & online):** First-time-in-college applicants submit through the **Common App**. As an official reference benchmark (not a rigid cutoff), FAMU’s **2025–2026 admitted first-time-in-college profile** lists an average **3.83 GPA** and **22 ACT**, with a **90.7% retention rate** and **17.25% acceptance rate**.\n- **Transfer, graduate, and College of Law applicants:** Domestic and international **transfer and re-admit** students apply through the **FAMU Institutional Application** (FAMU also lists an **Ignite Transfer Program** under its admissions pathways). **Graduate and online** master’s/doctoral applicants use the Graduate Studies portal, while JD candidates apply through the **FAMU College of Law** portal.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active State University System of Florida test-score policies, application deadlines, and tuition schedules directly on famu.edu and admissions.famu.edu.',
        sourceUrls: [
          'https://www.famu.edu/about-famu/index.php',
          'https://admissions.famu.edu/index.php',
          'https://admissions.famu.edu/apply-now.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platform should freshman versus transfer applicants use for Florida A&M University?',
        answerEn:
          'Both domestic and international freshman applicants (in-person and online) apply via the Common App, whereas transfer, re-admit, graduate, online, and College of Law applicants submit through FAMU’s institutional application portals.',
        sourceUrls: ['https://admissions.famu.edu/apply-now.php'],
      },
      {
        questionEn: 'Does Florida A&M University share an engineering college with Florida State University?',
        answerEn:
          'Yes. The FAMU-FSU College of Engineering in Tallahassee is the joint engineering school serving both Florida A&M University and Florida State University students.',
        sourceUrls: ['https://www.famu.edu/academics/colleges-and-schools/index.php'],
      },
    ],
    relatedExamSlugs: ['act'],
    relatedCollegeSlugs: [
      'florida-a-and-m-university',
      'florida-state-university',
      'tallahassee-state-college',
    ],
    relatedGuideSlugs: [
      'florida-state-university-admission-guide',
      'tallahassee-state-college-admission-guide',
      'florida-state-university-system-and-bright-futures',
    ],
    sources: [
      { label: 'Florida A&M University — About FAMU', url: 'https://www.famu.edu/about-famu/index.php' },
      { label: 'Florida A&M University — Colleges & Schools', url: 'https://www.famu.edu/academics/colleges-and-schools/index.php' },
      { label: 'Florida A&M University — Admissions Home', url: 'https://admissions.famu.edu/index.php' },
      { label: 'Florida A&M University — Apply Now', url: 'https://admissions.famu.edu/apply-now.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Florida A&M University FAMU admission guide',
      'FAMU Common App freshman transfer',
      'FAMU-FSU College of Engineering Tallahassee',
    ],
  },

  // ── 6. USA — Tallahassee State College (Tallahassee, Florida) ────────────
  {
    slug: 'tallahassee-state-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Tallahassee State College Admission Guide',
    descriptionEn:
      'Tallahassee State College (TSC) admission guide: free no-essay portal, 100+ programs, 4 bachelor’s degrees, FSU Aspire / FAMU Ignite & F-1 deadlines.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campuses & enrolment',
        value: '7 locations across Leon, Gadsden & Wakulla counties (incl. Main Campus & Ghazvini Center for Healthcare Education); 16,000+ annual students',
      },
      {
        label: 'Degrees & credentials',
        value: '100+ programs: A.A. university transfer, 20+ A.S. degrees, 4 bachelor’s (2 Education, 1 Business, 1 Nursing), CCC/CTC & Rapid Credentials',
      },
      {
        label: 'Admissions policy',
        value: 'Direct online portal with zero application fee and no essays; 25:1 student-to-faculty ratio; 70% graduate debt-free',
      },
      {
        label: 'Transfer & F-1 milestones',
        value: 'Formal transfer tracks to FSU (Aspire) and FAMU (Ignite); published Fall 2026 F-1 student admission deadline: July 1',
      },
    ],
    sections: [
      {
        headingEn: 'Seven regional locations, 100+ academic pathways, and four bachelor’s degree options',
        bodyEn:
          '**Tallahassee State College (TSC)** serves **more than 16,000 credit and noncredit students annually** with a **25:1 student-to-faculty ratio** across **seven locations** in Florida’s Leon, Gadsden, and Wakulla counties — **Main Campus**, **Ghazvini Center for Healthcare Education**, **Center for Innovation**, **Florida Public Safety Institute**, **Gadsden Center**, **Wakulla Environmental Center**, and **Wakulla Center** — plus **TSC Online**.\n\n- **Degrees & academic divisions:** TSC offers **more than 100 degree and certificate programmes** across Applied Sciences and Technology, Communications and Humanities, Healthcare Professions, Science and Mathematics, Social Science, Workforce, and Bachelor’s Degrees. Pathways include **Associate in Arts (A.A.)** university-transfer degrees, **20+ Associate in Science (A.S.)** career-STEM degrees, **four bachelor’s degrees** (**two in Education**, **one in Business**, and **one in Nursing**), **College Credit Certificates (CCC)**, **Career Technical Certificates (CTC)**, Registered Apprenticeships, and **Rapid Credentials** completed in 90 days or less.\n- **Debt-free focus & enrichment:** TSC reports that **70% of students graduate debt-free** and supports academic enrichment through an **Honors Program**, **Undergraduate Research Program**, STEM Program, Phi Theta Kappa, and Model United Nations.',
        sourceUrls: [
          'https://www.tsc.fl.edu/about/',
          'https://www.tsc.fl.edu/admissions/',
          'https://www.tsc.fl.edu/academics/',
        ],
      },
      {
        headingEn: 'Free no-essay application, FSU Aspire / FAMU Ignite transfer tracks, and term calendars',
        bodyEn:
          'Applying to Tallahassee State College through the institutional admissions portal requires **no application fees and no essays** (Admissions & Records is located on the Second Floor of the Student Union Building on Main Campus; ar@tsc.fl.edu, (850) 201-8555).\n\n- **Structured Tallahassee transfer pathways:** Students aiming for a four-year degree in Tallahassee can enrol in TSC’s dedicated transfer partnerships — **Aspire** (to **Florida State University**) and **Ignite** (to **Florida A&M University**).\n- **Multiple session starts & F-1 deadlines:** TSC runs Main and Express sessions each semester (for example, **Fall 2026** includes Fall Main starting **August 17**, August Express, September Express starting **September 8**, and October Express starting **October 14**; **Spring 2027** begins **January 6**). International applicants must note the earlier **F-1 Student Admission Deadline** on the academic calendar — published as **July 1** for all Fall 2026 sessions — alongside financial aid priority dates (**July 6 / July 13** for Fall 2026 FAFSA/documents) and Nelnet payment plan windows.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active semester calendars, F-1 visa admission cutoffs, and tuition rates directly on tsc.fl.edu.',
        sourceUrls: [
          'https://www.tsc.fl.edu/admissions/',
          'https://www.tsc.fl.edu/academics/dates-and-deadlines/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Tallahassee State College charge an application fee or require essays?',
        answerEn:
          'No. Tallahassee State College states that its online admissions application requires no fees and no essays, with open access across transfer, A.S., certificate, and bachelor’s degree pathways.',
        sourceUrls: ['https://www.tsc.fl.edu/admissions/'],
      },
      {
        questionEn: 'What four-year bachelor’s degrees and university transfer tracks does TSC offer?',
        answerEn:
          'TSC offers four bachelor’s degrees — two in Education, one in Business, and one in Nursing — alongside structured Associate in Arts transfer tracks including Aspire (to Florida State University) and Ignite (to Florida A&M University).',
        sourceUrls: [
          'https://www.tsc.fl.edu/admissions/',
          'https://www.tsc.fl.edu/academics/',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'tallahassee-state-college',
      'florida-state-university',
      'florida-a-and-m-university',
    ],
    relatedGuideSlugs: [
      'florida-state-university-admission-guide',
      'florida-a-and-m-university-tallahassee-admission-guide',
    ],
    sources: [
      { label: 'Tallahassee State College — About TSC', url: 'https://www.tsc.fl.edu/about/' },
      { label: 'Tallahassee State College — Admissions', url: 'https://www.tsc.fl.edu/admissions/' },
      { label: 'Tallahassee State College — Academics & Divisions', url: 'https://www.tsc.fl.edu/academics/' },
      { label: 'Tallahassee State College — Important Dates and Deadlines', url: 'https://www.tsc.fl.edu/academics/dates-and-deadlines/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Tallahassee State College admission guide',
      'TSC Aspire FSU Ignite FAMU transfer',
      'Tallahassee State College F-1 deadline',
    ],
  },

  // ── 7. USA — Tennessee State University (Nashville, Tennessee) ───────────
  {
    slug: 'tennessee-state-university-nashville-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Tennessee State University (TSU) Nashville Admission Guide',
    descriptionEn:
      'Tennessee State University (Nashville) guide: 1912 land-grant HBCU, 2 Nashville campuses, 8 colleges, graduate catalog & international routes.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & status',
        value: 'Classes began June 19, 1912; comprehensive public urban land-grant HBCU accredited by SACS since 1946',
      },
      {
        label: 'Two Nashville campuses',
        value: '500-acre main campus along the Cumberland River plus the downtown Avon Williams campus near Nashville’s business & government district',
      },
      {
        label: 'Academic structure',
        value: '8 academic colleges (Agriculture, Business, Education, Engineering, Health Sciences, Liberal Arts, Life & Physical Sciences, Public Service) + Graduate Studies',
      },
      {
        label: 'Admission tracks',
        value: 'Undergraduate, Transfer, International, Veteran Affairs, Non-Degree, and School of Graduate & Professional Studies',
      },
    ],
    sections: [
      {
        headingEn: 'Historic Nashville land-grant university, two campuses, and eight academic colleges',
        bodyEn:
          'Created by the Tennessee General Assembly in 1909 and welcoming its first **247 students on June 19, 1912**, **Tennessee State University (TSU)** is a comprehensive, urban, co-educational **land-grant** public university in **Nashville, Tennessee** (SACS-accredited since **1946**; granted university status in **1951** and full land-grant status in **1958**). Instruction operates across **two Nashville locations**: the **500-acre main campus** along the Cumberland River and the downtown **Avon Williams campus** near Nashville’s business and government district.\n\n- **Eight academic colleges & national accreditations:** TSU delivers undergraduate, master’s, and doctoral programmes across the **College of Agriculture** (five departments and 70+ teaching, research, and Extension faculty), **College of Business**, **College of Education** (teacher certification nationally accredited by **CAEP** and approved by the Tennessee Department of Education), **College of Engineering**, **College of Health Sciences**, **College of Liberal Arts** (including Criminal Justice), **College of Life & Physical Sciences** (including **American Chemical Society**-accredited chemistry), and **College of Public Service** (social work, public administration, urban studies, and professional studies), coordinated at advanced levels by the **School of Graduate & Professional Studies**.',
        sourceUrls: [
          'https://www.tnstate.edu/about/',
          'https://www.tnstate.edu/academics/',
          'https://www.tnstate.edu/academics/graduate-studies/',
        ],
      },
      {
        headingEn: 'Undergraduate, international, transfer, and department-level graduate admission steps',
        bodyEn:
          'TSU organises admissions into dedicated pathways for **Undergraduate**, **Transfer**, **International**, **Veteran Affairs**, **Non-Degree Seeking**, and **Graduate** applicants via tnstate.edu/admissions/.\n\n- **Checking department-specific graduate requirements:** The **School of Graduate & Professional Studies** explicitly advises prospective master’s, doctoral, and non-degree graduate students to inspect both the **current graduate catalog** and the **individual academic college pages** of their target programme, noting that academic departments may enforce additional admission prerequisites, materials, or deadlines beyond the general graduate portal.\n- **Campus visits & planning:** Domestic and international applicants can request programme information, schedule campus tours, and consult TSU’s admissions and financial aid calendars before submitting transcripts and supporting credentials.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active GPA, test-score, English-proficiency, and semester deadlines directly on tnstate.edu and in the current TSU academic catalog.',
        sourceUrls: [
          'https://www.tnstate.edu/admissions/',
          'https://www.tnstate.edu/academics/graduate-studies/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where are Tennessee State University’s campuses located in Nashville?',
        answerEn:
          'TSU operates two campuses in Nashville, Tennessee: its 500-acre main campus along the Cumberland River and its downtown Avon Williams campus near Nashville’s business and government district.',
        sourceUrls: ['https://www.tnstate.edu/about/'],
      },
      {
        questionEn: 'Do all graduate programmes at Tennessee State University follow identical admission requirements?',
        answerEn:
          'No. The School of Graduate & Professional Studies notes that individual academic colleges and departments may publish additional admission requirements, procedures, and deadlines beyond the central graduate page, so applicants should verify both the target college page and the current graduate catalog.',
        sourceUrls: ['https://www.tnstate.edu/academics/graduate-studies/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'tennessee-state-university',
      'vanderbilt-university',
      'nashville-state-community-college',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-vanderbilt',
      'nashville-state-community-college-admission-guide',
    ],
    sources: [
      { label: 'Tennessee State University — About TSU & History', url: 'https://www.tnstate.edu/about/' },
      { label: 'Tennessee State University — Admissions', url: 'https://www.tnstate.edu/admissions/' },
      { label: 'Tennessee State University — Academics & Colleges', url: 'https://www.tnstate.edu/academics/' },
      { label: 'Tennessee State University — School of Graduate & Professional Studies', url: 'https://www.tnstate.edu/academics/graduate-studies/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Tennessee State University TSU admission guide',
      'TSU Nashville campuses colleges graduate',
      'Tennessee State University international transfer admissions',
    ],
  },

  // ── 8. USA — Nashville State Community College (Nashville, Tennessee) ────
  {
    slug: 'nashville-state-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Nashville State Community College Admission Guide',
    descriptionEn:
      'Nashville State Community College (NSCC) guide: 7 campuses, 80+ associate & certificate programs, ESL placement, TN Direct & Welcome Centers.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & campuses',
        value: 'Established 1970; 7 Middle Tennessee campuses (White Bridge, East/North Davidson, Southeast, Clarksville, Dickson, Humphreys County) + online',
      },
      {
        label: 'Programmes offered',
        value: '80+ transfer degrees, career-readiness associate degrees & technical certificates across 5 broad divisions + 25+ online programmes',
      },
      {
        label: 'Student snapshot (Fall 2025)',
        value: '75% receive financial aid; 45% have fully covered tuition without loans; 56% first-generation; 44% adult learners (25+); 48% part-time',
      },
      {
        label: 'Support & ESL route',
        value: '6 in-person & virtual Welcome Centers (WelcomeCenter@nscc.edu); English Language Placement Test for ESL entrants; Prior Learning Assessment (PLA)',
      },
    ],
    sections: [
      {
        headingEn: 'Seven Middle Tennessee campuses, 80+ transfer and career programmes, and ESL support',
        bodyEn:
          'Serving Middle Tennessee since **1970**, **Nashville State Community College (NSCC)** operates **seven campuses** — **White Bridge** (main campus in Nashville), **East Davidson**, **North Davidson**, **Southeast**, **Clarksville**, **Dickson**, and **Humphreys County** — alongside **25+ online programmes**. Based on Fall 2025 enrolment data published by NSCC, **75%** of students receive some form of financial aid, **45%** have tuition fully covered without loans, **56%** are first-generation college students, **44%** are adult learners aged 25+, and **48%** study part-time.\n\n- **Five divisions & 80+ credentials:** Students choose from **80+ programmes** grouped across five broad divisions — **Business**, **English**, **Healthcare**, **STEM**, and **Social Sciences** — spanning university-transfer associate degrees (such as General Studies and Middle Grades Education), career-readiness degrees (such as Architectural Design Technology), **one-year Technical Certificates** (including online Transportation/supply-chain tracks), and workforce training. NSCC also offers **Courses with No Textbook Costs** (free learning materials), an **Honors College**, and a dedicated **English as a Second Language (ESL)** programme.',
        sourceUrls: [
          'https://www.nscc.edu/about/index.php',
          'https://www.nscc.edu/admissions/how-to-apply/index.php',
          'https://www.nscc.edu/academics/index.php',
        ],
      },
      {
        headingEn: 'Application categories, TN Direct Admissions, Welcome Centers, and international/ESL steps',
        bodyEn:
          'Nashville State tailors its admissions checklist to each applicant category so students only submit the steps relevant to their goal:\n\n- **Domestic & transfer categories:** Separate checklists cover **First-Time Degree Seekers**, **Transfer Students**, **Readmitted Degree Seekers** (returning after more than a year away), **Dual Enrollment** high school students, **Veterans & Military Students**, and **Certificate & Non-Degree Seekers** (plus **Prior Learning Assessment [PLA]** credit for applicable prior experience). Recent Tennessee high school graduates participating in the state’s **TN Direct Admissions** initiative still complete NSCC’s enrollment and class-registration steps.\n- **International & ESL pathways:** Citizens or permanent residents from outside the United States follow the dedicated **International Students** application steps. Applicants whose first language is not English can take an **English Language Placement Test** to enter NSCC’s ESL classes before transitioning into college-level degree coursework.\n- **Welcome Center access:** Six in-person Welcome Centers (anchored on the 2nd Floor of the S-Building at the White Bridge Campus; WelcomeCenter@nscc.edu, 615-353-3215) plus a **Virtual Welcome Center** via Zoom (Monday–Friday, 10 a.m.–2 p.m.) assist with document submission, financial aid, and orientation.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active semester dates, F-1 documentation requirements, and Tennessee tuition/aid eligibility directly on nscc.edu.',
        sourceUrls: [
          'https://www.nscc.edu/admissions/index.php',
          'https://www.nscc.edu/admissions/how-to-apply/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does TN Direct Admissions mean recent Tennessee high school seniors are automatically registered for classes at Nashville State?',
        answerEn:
          'No. Nashville State notes that even if you participate in Tennessee’s TN Direct Admissions programme, you must still complete enrollment steps and register for classes through NSCC.',
        sourceUrls: ['https://www.nscc.edu/admissions/index.php'],
      },
      {
        questionEn: 'How can non-native English speakers start degree coursework at Nashville State Community College?',
        answerEn:
          'Applicants whose first language is not English can take an English Language Placement Test and begin in Nashville State’s English as a Second Language (ESL) programme to build college-level English readiness before progressing into degree courses.',
        sourceUrls: [
          'https://www.nscc.edu/admissions/how-to-apply/index.php',
          'https://www.nscc.edu/academics/index.php',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'nashville-state-community-college',
      'vanderbilt-university',
      'tennessee-state-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-vanderbilt',
      'tennessee-state-university-nashville-admission-guide',
    ],
    sources: [
      { label: 'Nashville State Community College — About Us', url: 'https://www.nscc.edu/about/index.php' },
      { label: 'Nashville State Community College — Admissions & Welcome Center', url: 'https://www.nscc.edu/admissions/index.php' },
      { label: 'Nashville State Community College — How to Apply', url: 'https://www.nscc.edu/admissions/how-to-apply/index.php' },
      { label: 'Nashville State Community College — Academics & Programs', url: 'https://www.nscc.edu/academics/index.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Nashville State Community College admission guide',
      'NSCC Welcome Center how to apply',
      'Nashville State ESL transfer degrees Tennessee',
    ],
  },

  // ── 9. East & SE Asia — South China University of Technology (Guangzhou) ─
  {
    slug: 'south-china-university-of-technology-guangzhou-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'South China University of Technology (SCUT) Admission Guide',
    descriptionEn:
      'South China University of Technology (Guangzhou) admission guide: 3 campuses, Double First-Class engineering/STEM schools, and international degree tracks.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'History & national status',
        value: 'Origins 1918; reconstructed 1952 as South China Institute of Technology; renamed SCUT 1988; Project 211 (1995), Project 985 (2001) & Double First-Class (2017, 2022)',
      },
      {
        label: 'Three Guangzhou campuses',
        value: 'Wushan Campus, University Town Campus (opened 2004), and Guangzhou International Campus (opened 2019, 777 Xingye Ave East); 3.88M m² total area',
      },
      {
        label: 'Student scale',
        value: '52,184 full-time students; separate level totals of 28,426 UG, 19,054 Master’s, 6,397 Doctoral & 2,808 international students; 2,528 full-time faculty',
      },
      {
        label: 'International degree scope',
        value: 'Undergraduate degrees across STEM, economics, arts & architecture; Academic Master’s in 26 majors (9 disciplines); Doctoral degrees in 8 disciplines',
      },
    ],
    sections: [
      {
        headingEn: 'Double First-Class history, three Guangzhou campuses, and school organisation',
        bodyEn:
          'Tracing its origins to the Guangdong Provincial First-Class Industrial School in **1918** and reconstructed in **1952** as the South China Institute of Technology before taking its current name in **1988**, **South China University of Technology (SCUT)** is a national public research university in **Guangzhou, China** selected under **Project 211 (1995)**, **Project 985 (2001)**, and China’s **Double First-Class Initiative (2017; reselected 2022)**. Across **3.88 million square metres** of campus area and **2.84 million square metres** of building area, SCUT reports **52,184 full-time students** alongside separate level-wise totals of **28,426 undergraduates**, **19,054 master’s students**, **6,397 doctoral students**, and **2,808 international students**, supported by **2,528 full-time faculty**.\n\n- **Wushan Campus:** Houses core engineering and science schools including Mechanical & Automotive Engineering, Architecture, Civil Engineering & Transportation, Electronic and Information Engineering, Materials Science and Engineering, Chemistry and Chemical Engineering, Light Industry and Engineering, Food Science and Engineering, Mathematics, Physics and Optoelectronics, Automation Science & Engineering, Electric Power Engineering, Energy Engineering, Business Administration, Public Administration, and Foreign Languages.\n- **University Town Campus (opened 2004):** Hosts Economics and Finance, Computer Science & Engineering, Software Engineering, Biology and Biological Engineering, Environment and Energy, Law, Journalism and Communication, Arts, Design, Medicine, and the **School of International Education**.\n- **Guangzhou International Campus (GZIC, opened 2019 at 777 Xingye Avenue East):** Hosts interdisciplinary engineering schools including **Biomedical Sciences and Engineering**, **Shien-Ming Wu School of Intelligent Engineering**, **Emergent Soft Matter**, **Microelectronics / Integrated Circuits**, **Future Technology**, and **Marine Science and Engineering**.',
        sourceUrls: [
          'https://www.scut.edu.cn/en/Vision/list.htm',
          'https://www.scut.edu.cn/en/History/list.htm',
          'https://www.scut.edu.cn/en/604/list.htm',
        ],
      },
      {
        headingEn: 'Undergraduate majors, dual-degree pilots, and international student degree pathways',
        bodyEn:
          'SCUT structures admissions across separate **Undergraduate**, **Graduate**, and **International Students** channels on scut.edu.cn/en/.\n\n- **Undergraduate majors & interdisciplinary tracks:** SCUT’s undergraduate catalogue includes **Strengthening Basic Disciplines Plan** classes (Chemistry, Biotechnology, Mathematics, Applied Physics), **Engineering Pilot Classes** (AI & Low-Altitude Technology, Advanced Materials, Intelligent Chemical & Low-Carbon Engineering, Intelligent Equipment & Advanced Manufacturing), dual bachelor’s combinations (such as Chemical Engineering + Big Data Management, Food Science + Big Data, Automation + Business Administration, and Tourism Management + Computer Science), and Sino-foreign cooperative Industrial Design, alongside Clinical Medicine, Medical Imaging, Architecture, Law, and FinTech.\n- **International student degree scope:** Through its International Students division, SCUT offers **undergraduate programmes** spanning science and technology, liberal arts, economics and management, foreign languages, arts, and architecture; **Academic Master’s degrees** across **26 majors in 9 disciplines** (including Philosophy, Economics, Law, Education, Literature, Science, Engineering, and Administration); and **Academic Doctoral degrees** across **8 disciplines** (Economics, Law, Literature, Science, Engineering, Medicine, Management, and Interdisciplinary Studies).\n\nThis guide provides general educational information, not legal or immigration advice — confirm active application deadlines, Chinese/English language-of-instruction tracks, scholarship windows, and X1/X2 student visa documentation directly on scut.edu.cn/en/.',
        sourceUrls: [
          'https://www.scut.edu.cn/en/811/list.htm',
          'https://www.scut.edu.cn/en/606/list.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the three campuses of South China University of Technology in Guangzhou?',
        answerEn:
          'SCUT operates three Guangzhou campuses: Wushan Campus (traditional engineering, science, and management schools), University Town Campus (opened 2004; computing, software, medicine, law, design, and the School of International Education), and Guangzhou International Campus (opened 2019 at 777 Xingye Avenue East; biomedical, intelligent engineering, microelectronics, and future technology schools).',
        sourceUrls: [
          'https://www.scut.edu.cn/en/History/list.htm',
          'https://www.scut.edu.cn/en/604/list.htm',
        ],
      },
      {
        questionEn: 'What graduate degree programmes does SCUT offer to international applicants?',
        answerEn:
          'SCUT’s International Students Degree Programs page states that international applicants can apply to Academic Master’s degrees in 26 majors across 9 disciplines and Academic Doctoral degrees across 8 disciplines, alongside a wide range of undergraduate majors.',
        sourceUrls: ['https://www.scut.edu.cn/en/606/list.htm'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'south-china-university-of-technology',
      'sun-yat-sen-university',
      'jinan-university',
    ],
    relatedGuideSlugs: [
      'sun-yat-sen-university-admission-for-international-students',
      'jinan-university-guangzhou-admission-guide',
    ],
    sources: [
      { label: 'SCUT — Vision & University Facts', url: 'https://www.scut.edu.cn/en/Vision/list.htm' },
      { label: 'SCUT — Milestones & History', url: 'https://www.scut.edu.cn/en/History/list.htm' },
      { label: 'SCUT — Schools & Departments', url: 'https://www.scut.edu.cn/en/604/list.htm' },
      { label: 'SCUT — Undergraduate Admissions & Majors', url: 'https://www.scut.edu.cn/en/811/list.htm' },
      { label: 'SCUT — International Students Degree Programs', url: 'https://www.scut.edu.cn/en/606/list.htm' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'South China University of Technology SCUT admission',
      'SCUT Guangzhou International Campus degree programs',
      'SCUT international students masters doctoral China',
    ],
  },

  // ── 10. East & SE Asia — Jinan University (Guangzhou, China) ─────────────
  {
    slug: 'jinan-university-guangzhou-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Jinan University (Guangzhou) Admission Guide',
    descriptionEn:
      'Jinan University (Guangzhou) admission guide: 36 schools & colleges, 35% international student body, English-taught International School & graduate routes.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & global community',
        value: 'Founded 1906 (history spanning Nanjing, Shanghai, Fujian & Guangzhou); 35% international student share from over 100 countries and regions',
      },
      {
        label: 'Academic breadth',
        value: '36 schools and colleges and 62 departments spanning journalism, economics, management, law, medicine, pharmacy, engineering & cyber security',
      },
      {
        label: 'English-taught International School',
        value: 'Founded in 2001 in Guangzhou; all courses delivered exclusively in English across multidisciplinary bachelor’s and master’s tracks',
      },
      {
        label: 'English-medium Master’s highlights',
        value: 'Two-year English-taught Master’s programmes including Biomedical & Pharmaceutical Engineering (MBPE) and China Studies',
      },
    ],
    sections: [
      {
        headingEn: '1906 heritage, 36 schools and colleges, and international campus profile in Guangzhou',
        bodyEn:
          'Tracing its institutional journey from **1906** across Nanjing, Shanghai, and Fujian to **Guangzhou**, **Jinan University (JNU)** is a comprehensive Chinese public university with a distinctive global student community: JNU reports that **35% of its students are international students** and that its campus attracts students and staff from **over 100 countries and regions**.\n\n- **36 schools & colleges and 62 departments:** Academic units span the **College of Journalism and Communication** (founded as a department in 1946; upgraded to school in 2001), **College of Liberal Arts**, **College of Foreign Studies** (five language departments), **College of Arts**, **College of Economics** (established 1980, UG through PhD), **Management School** (Accounting, Business Administration, Marketing, Tourism Management; AMBA-accredited in 2011 and re-accredited in 2013), **School of Public Administration / School of Emergency Management**, **Law School / Intellectual Property School** (Bachelor’s in Legal Study & Intellectual Property, LL.M., J.M., and Ph.D.), **School of International Studies**, **College of Science and Engineering** (six departments), **College of Information Science and Technology / College of Cyber Security**, **College of Life Science and Technology**, **School of Medicine**, **First Clinical Medical School** (52 clinical departments), **College of Pharmacy**, and **College of Chinese Language and Culture**.',
        sourceUrls: [
          'https://english.jnu.edu.cn/about_jnu/list.htm',
          'https://english.jnu.edu.cn/academics/list.htm',
          'https://english.jnu.edu.cn/schools_colleges/list.htm',
        ],
      },
      {
        headingEn: 'English-taught International School degrees, English Master’s tracks, and admission channels',
        bodyEn:
          'Jinan University organises prospective-student pathways into **Undergraduate**, **Graduate School**, **Professional Education**, and **English-taught degree programmes** on english.jnu.edu.cn/admission/list.htm.\n\n- **International School (exclusively English-medium):** Founded in **2001** in Guangzhou, JNU’s **International School** collaborates with JNU’s core colleges to deliver multidisciplinary, internationally oriented bachelor’s and master’s degree programmes **exclusively in English** (its May 2016 International School overview cites nine bachelor’s and two master’s programmes serving approximately 4,000 students from 79 countries or regions).\n- **Two-year English-taught Master’s pathways:** JNU’s admission catalogue specifically highlights two-year English-medium Master’s degrees open to foreign, Hong Kong, Macao, Taiwan, and overseas Chinese applicants, including the **Master’s in Biomedical and Pharmaceutical Engineering (MBPE)** (bridging biology, medicine, and engineering) and the **Master’s in China Studies** (covering Chinese classics, contemporary socio-economic development, and political and legal institutions).\n- **Tuition, scholarships & planning:** Detailed tuition tables, scholarship opportunities, and programme-specific intake requirements are published separately for undergraduate, graduate, and professional tracks.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active application deadlines, Chinese/English proficiency cutoffs, tuition schedules, and X1 student visa steps directly on english.jnu.edu.cn.',
        sourceUrls: [
          'https://english.jnu.edu.cn/admission/list.htm',
          'https://english.jnu.edu.cn/academics/list.htm',
          'https://english.jnu.edu.cn/schools_colleges/list.htm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Jinan University in Guangzhou offer degree programmes taught fully in English?',
        answerEn:
          'Yes. Jinan University’s International School (founded in 2001 in Guangzhou) delivers all of its courses exclusively in English across multidisciplinary bachelor’s and master’s programmes, alongside two-year English-medium Master’s degrees such as Biomedical and Pharmaceutical Engineering (MBPE) and China Studies.',
        sourceUrls: [
          'https://english.jnu.edu.cn/admission/list.htm',
          'https://english.jnu.edu.cn/schools_colleges/list.htm',
        ],
      },
      {
        questionEn: 'How large is the international student population at Jinan University?',
        answerEn:
          'Jinan University’s official About JNU overview states that 35% of its student body consists of international students, with students and staff coming from over 100 countries and regions.',
        sourceUrls: ['https://english.jnu.edu.cn/about_jnu/list.htm'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'jinan-university',
      'sun-yat-sen-university',
      'south-china-university-of-technology',
    ],
    relatedGuideSlugs: [
      'sun-yat-sen-university-admission-for-international-students',
      'south-china-university-of-technology-guangzhou-admission-guide',
    ],
    sources: [
      { label: 'Jinan University — About JNU', url: 'https://english.jnu.edu.cn/about_jnu/list.htm' },
      { label: 'Jinan University — Admission & English-Taught Programs', url: 'https://english.jnu.edu.cn/admission/list.htm' },
      { label: 'Jinan University — Academics Overview', url: 'https://english.jnu.edu.cn/academics/list.htm' },
      { label: 'Jinan University — Schools and Colleges', url: 'https://english.jnu.edu.cn/schools_colleges/list.htm' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Jinan University Guangzhou admission guide',
      'Jinan University International School English programs',
      'JNU China MBPE China Studies masters',
    ],
  },

  // ── 11. India — Thapar Institute of Engineering & Technology (Patiala) ───
  {
    slug: 'thapar-institute-of-engineering-and-technology-patiala-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Thapar Institute (TIET) Patiala Admission Guide',
    descriptionEn:
      'Thapar Institute of Engineering and Technology (TIET) Patiala guide: 250-acre NAAC A++ campus, BE/BTech, LMTSM MBA, TSLAS, IEP, and online admissions.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & accreditation',
        value: 'Founded 1956 on a 250-acre Patiala, Punjab campus (plus Dera Bassi campus); NAAC A++ accredited private technical university',
      },
      {
        label: 'Academic structure',
        value: '7 schools, 10 departments (engineering, CSE, sciences, mathematics, humanities), and 13 interdisciplinary centres',
      },
      {
        label: 'Flagship degree streams',
        value: 'BE/BTech, BE Lateral Entry, BE-MBA, International Engineering Program (IEP), MBA (LMTSM), ME/MTech, M.Sc., MA, MCA & PhD',
      },
      {
        label: 'Application channel',
        value: 'Online admission form at thapar.edu/admissions (admissions@thapar.edu; toll-free 18002024100) per current Admissions Prospectus',
      },
    ],
    sections: [
      {
        headingEn: 'Patiala 250-acre NAAC A++ campus, schools, departments, and interdisciplinary centres',
        bodyEn:
          'Founded in **1956** across a **250-acre campus in Patiala, Punjab**, **Thapar Institute of Engineering and Technology (TIET)** is a private engineering and research university accredited with an **A++ grade by NAAC**. TIET organises its curriculum across **7 schools**, **10 departments**, and **13 interdisciplinary centres**, including Basic & Engineering Sciences at its **Dera Bassi Campus**.\n\n- **Engineering, computing & science departments:** Core departments cover **Chemical Engineering**, **Civil Engineering**, **Computer Science & Engineering**, **Electrical & Instrumentation Engineering**, **Electronics & Communication Engineering**, **Mechanical Engineering**, **Biotechnology**, **Chemistry & Biochemistry** (DST-FIST sponsored), **Energy and Environment** (DST-FIST sponsored), **Mathematics**, **Physics & Materials Science**, and **Humanities & Social Sciences**.\n- **Management, liberal arts & research centres:** Management education runs through the **L. M. Thapar School of Management (LMTSM)**, while undergraduate interdisciplinary education runs through the **Thapar School of Liberal Arts & Sciences (TSLAS)**. Dedicated centres include Centres of Excellence in **Data Science and Artificial Intelligence**, **Emerging Materials**, **Advanced Manufacturing**, and **Food Security**, plus the **Nava Nalanda Central Library** and **Venture Lab**.',
        sourceUrls: [
          'https://www.thapar.edu/aboutus',
          'https://www.thapar.edu/academics',
          'https://www.thapar.edu/programmes',
        ],
      },
      {
        headingEn: 'Undergraduate BE/BTech, IEP, LMTSM MBA, postgraduate, and PhD admission routes',
        bodyEn:
          'Prospective domestic and international applicants apply online via thapar.edu/admissions (helpline **18002024100**, admissions@thapar.edu), reviewing the active **Admissions Prospectus** for programme-specific eligibility rules, cutoffs, scholarships, and last dates.\n\n- **Undergraduate engineering & integrated pathways:** TIET’s undergraduate offerings include **BE/BTech** across Chemical, Civil, Computer, Electrical, Mechanical, Mechatronics, Production, Electronics (Instrumentation & Control), Electronics & Communication, Electronics & Computer, Biotechnology, and Biomedical Engineering, alongside **BE Lateral Entry**, **BE–MBA**, and the **International Engineering Program (IEP)**.\n- **Postgraduate & doctoral pathways:** Postgraduate admissions cover **ME/MTech**, **M.Sc.**, **MA**, **MCA**, and the **MBA at LMTSM** (emphasising ethical decision-making, sustainable strategy, and entrepreneurial development), while **Ph.D.** admissions run across engineering, science, management, and humanities departments.\n\nThis guide provides general educational information, not legal or financial advice — confirm active qualifying-exam and merit admission modes, test exemptions, fee schedules, and seat allotments directly in the current TIET Admissions Prospectus on thapar.edu.',
        sourceUrls: [
          'https://www.thapar.edu/programmes',
          'https://www.thapar.edu/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What academic units make up Thapar Institute of Engineering and Technology in Patiala?',
        answerEn:
          'TIET organises its academic programmes under 7 schools (including L. M. Thapar School of Management and Thapar School of Liberal Arts & Sciences), 10 departments across engineering, computing, sciences, mathematics, and humanities, and 13 interdisciplinary centres.',
        sourceUrls: [
          'https://www.thapar.edu/academics',
          'https://www.thapar.edu/programmes',
        ],
      },
      {
        questionEn: 'Does TIET Patiala offer programmes beyond standard four-year BE/BTech degrees?',
        answerEn:
          'Yes. Alongside BE/BTech programmes, TIET offers BE Lateral Entry, BE–MBA, the International Engineering Program (IEP), MBA (at LMTSM), ME/MTech, M.Sc., MA, MCA, and Ph.D. programmes through its online admissions portal.',
        sourceUrls: [
          'https://www.thapar.edu/programmes',
          'https://www.thapar.edu/admissions',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'thapar-institute-of-engineering-and-technology',
      'rgnul-patiala',
      'punjabi-university-patiala',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-rgnul-patiala',
      'punjabi-university-patiala-admission-guide',
    ],
    sources: [
      { label: 'TIET Patiala — About Us', url: 'https://www.thapar.edu/aboutus' },
      { label: 'TIET Patiala — Academics (Schools, Departments & Centres)', url: 'https://www.thapar.edu/academics' },
      { label: 'TIET Patiala — Programmes Overview', url: 'https://www.thapar.edu/programmes' },
      { label: 'TIET Patiala — Admissions', url: 'https://www.thapar.edu/admissions' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Thapar Institute TIET Patiala admission guide',
      'TIET Patiala BE BTech LMTSM MBA',
      'Thapar University Patiala NAAC A++ admissions',
    ],
  },

  // ── 12. India — Punjabi University, Patiala (Patiala, Punjab) ────────────
  {
    slug: 'punjabi-university-patiala-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Punjabi University, Patiala Admission Guide',
    descriptionEn:
      'Punjabi University, Patiala admission guide: 316-acre NAAC A+ state campus, 70+ departments, Centralized Admission Cell (CAC) & international office.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & NAAC status',
        value: 'Established April 30, 1962 under Punjab Act No. 35 of 1961; NAAC A+ accredited Punjab state university on a 316-acre Patiala campus',
      },
      {
        label: 'Campus & affiliating scale',
        value: '14,000+ campus students, 1,500+ teachers, 70+ campus departments/chairs, 27 regional/constituent centres & 274 affiliated colleges (9 districts)',
      },
      {
        label: 'Domestic admissions hub',
        value: 'Centralized Admission Cell (CAC, established 2012) manages online forms, entrance tests, state-level counselling & Handbook of Information',
      },
      {
        label: 'International admissions',
        value: 'Directorate of International Affairs & ICCR routes with arrival registration, separate boys’/girls’ hostels & Elementary Punjabi classes',
      },
    ],
    sections: [
      {
        headingEn: '1962 Punjab state university profile, 316-acre Patiala campus, and multi-faculty breadth',
        bodyEn:
          'Incorporated under **Punjab Act No. 35 of 1961** and established on **April 30, 1962** (operating from its current **316-acre Patiala campus** since 1965), **Punjabi University, Patiala** is a **NAAC A+ accredited** state university serving **nine districts of Punjab**. The university pairs **14,000+ campus students** and **1,500+ teachers** across **70+ campus teaching and research departments/chairs** with **27 regional centres, neighbourhood campuses, and constituent colleges** plus **274 affiliated colleges**.\n\n- **Multi-faculty teaching departments:** Academic faculties span **Engineering and Technology** (Civil, Computer Science & Engineering, Electronics & Communication, Mechanical, plus Yadavindra Department of Engineering at Talwandi Sabo), **Computing Sciences**, **Business Studies** (Commerce, Tourism/Hospitality, School of Management Studies, Applied Management), **Laws** (Department of Law & Punjab School of Law), **Medicine** (Pharmaceutical Sciences & Drug Research, Physiotherapy, Sports Science), **Life Sciences** (Biotechnology & Food Technology, Botany, Human Genetics, Zoology & Environmental Sciences), **Physical Sciences** (Chemistry, Forensic Science, Geography, Mathematics, Physics, Statistics), **Education and Information Science** (Education, Journalism & Mass Communication, Library Science, Physical Education), **Arts and Culture**, **Languages**, and **Social Sciences**, alongside **Five-Year Integrated Post-Graduate Programmes**.',
        sourceUrls: [
          'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=AboutUnv',
          'https://punjabiuniversity.ac.in/Pages/FacultyDepartments.aspx',
        ],
      },
      {
        headingEn: 'Centralized Admission Cell (CAC) counselling and Directorate of International Affairs',
        bodyEn:
          'Domestic and international candidates follow two distinct administrative offices on punjabiuniversity.ac.in:\n\n- **Centralized Admission Cell (CAC):** Established in **2012**, the CAC coordinates online admissions across all campus courses, conducts university **entrance tests** and **state-level counselling** specified in the digital **Handbook of Information**, processes online fee payment and reconciliation, and compiles central records for undergraduate, five-year integrated postgraduate, postgraduate, and **Ph.D.** admissions.\n- **Directorate of International Affairs & campus support:** International applicants apply through the **Directorate of International Affairs** (including **ICCR** scholarship routes) and register with the Directorate upon arrival in Patiala for admission verification, orientation, hostel allocation, and optional **Elementary Punjabi** classes. Published international campus facilities include separate single/double-seater boys’ and girls’ hostels, Wi-Fi, 24x7 campus medical care with ambulance service, cooperative vegetarian mess facilities, CCTV/security patrolling, and library access until 12:00 AM.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active Handbook of Information entrance dates, fee tables, and Indian student visa/FRRO steps directly on punjabiuniversity.ac.in.',
        sourceUrls: [
          'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=CAC',
          'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=International_Students',
          'https://punjabiuniversity.ac.in/Pages/FacultyDepartments.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are campus admissions and entrance tests managed at Punjabi University, Patiala?',
        answerEn:
          'Campus admissions are administered by the Centralized Admission Cell (CAC, established 2012), which publishes the digital Handbook of Information, manages online applications and fee payment, and conducts course entrance tests and state-level counselling.',
        sourceUrls: ['https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=CAC'],
      },
      {
        questionEn: 'Which office handles foreign national and ICCR student admissions at Punjabi University, Patiala?',
        answerEn:
          'International applicants work with the Directorate of International Affairs (which also links ICCR scholarship pathways) and register there upon arrival for orientation, hostel allocation, and academic/medical support.',
        sourceUrls: ['https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=International_Students'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'punjabi-university-patiala',
      'rgnul-patiala',
      'thapar-institute-of-engineering-and-technology',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-rgnul-patiala',
      'thapar-institute-of-engineering-and-technology-patiala-admission-guide',
    ],
    sources: [
      { label: 'Punjabi University, Patiala — About the University', url: 'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=AboutUnv' },
      { label: 'Punjabi University, Patiala — Faculties & Teaching Departments', url: 'https://punjabiuniversity.ac.in/Pages/FacultyDepartments.aspx' },
      { label: 'Punjabi University, Patiala — Centralized Admission Cell (CAC)', url: 'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=CAC' },
      { label: 'Punjabi University, Patiala — Directorate of International Affairs', url: 'https://punjabiuniversity.ac.in/Pages/Page.aspx?dsenc=International_Students' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Punjabi University Patiala admission guide',
      'Punjabi University Centralized Admission Cell CAC',
      'Punjabi University Patiala international students ICCR',
    ],
  },

  // ── 13. India — O.P. Jindal Global University (Sonipat, Haryana) ─────────
  {
    slug: 'op-jindal-global-university-sonipat-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'O.P. Jindal Global University (JGU) Sonipat Admission Guide',
    descriptionEn:
      'O.P. Jindal Global University (JGU) Sonipat guide: Institution of Eminence, 12 schools, 50+ UG/PG/online/PhD degrees, holistic merit admissions & IAGI.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & statutory recognition',
        value: 'Founded 2009 in Sonipat, Haryana (Sonipat Narela Road, 131001); recognised as an Institution of Eminence (IoE) by India’s Ministry of Education in 2020',
      },
      {
        label: 'Residential scale',
        value: '16,000+ students from 100+ countries, 1,100+ full-time faculty from 50+ countries, and 600+ international university collaborations',
      },
      {
        label: 'Twelve schools',
        value: 'Law (JGLS), Business (JGBS), International Affairs, Government & Public Policy, Liberal Arts, Journalism, Design & Architecture, Banking & Finance, Environment, Psychology, Languages & Public Health',
      },
      {
        label: 'Study modes & contact',
        value: '30+ UG, 20+ PG, Blended, Online, Non-Residential & Doctoral programmes (admissions@jgu.edu.in; separate online/PhD desks)',
      },
    ],
    sections: [
      {
        headingEn: 'Institution of Eminence profile, 12 schools, and global residential campus in Sonipat',
        bodyEn:
          'Founded in **2009** as a non-profit, multidisciplinary research university at **Sonipat Narela Road, Near Jagdishpur Village, Sonipat, Haryana 131001**, **O.P. Jindal Global University (JGU)** was recognised as an **Institution of Eminence (IoE)** by the Ministry of Education, Government of India in **2020**. Its fully residential campus brings together **16,000+ students** representing **100+ countries** and **1,100+ full-time faculty** from **50+ countries**, linked with **over 600 international partner universities and institutions**.\n\n- **Twelve academic schools:** JGU operates the **Jindal Global Law School (JGLS)**, **Jindal Global Business School (JGBS)**, **Jindal School of International Affairs (JSIA)**, **Jindal School of Government & Public Policy (JSGP)**, **Jindal School of Liberal Arts & Humanities (JSLH)**, **Jindal School of Journalism & Communication (JSJC)**, **Jindal School of Design and Architecture (JSDA)**, **Jindal School of Banking & Finance (JSBF)**, **Jindal School of Environment & Sustainability (JSES)**, **Jindal School of Psychology & Counselling (JSPC)**, **Jindal School of Languages & Literature (JSLL)**, and **Jindal School of Public Health & Human Development (JSPH)**, alongside specialised institutes such as the **Jindal Institute of Behavioural Sciences (JIBS)** and **Jindal Centre for Digital Sciences (JCDS)**.',
        sourceUrls: [
          'https://jgu.edu.in/about-us',
          'https://jgu.edu.in/admissions/',
          'https://jgu.edu.in/internationaloffice/',
        ],
      },
      {
        headingEn: 'Holistic admissions across UG, PG, online, non-residential, PhD, and IAGI global tracks',
        bodyEn:
          'JGU states that admissions are **holistic and merit-based** and vary by individual school and programme across **50+ degree options** (**30+ undergraduate**, **20+ postgraduate**, plus **blended**, **online**, **non-residential**, and **doctoral** tracks).\n\n- **Undergraduate & postgraduate highlights:** On-campus UG degrees span 5-year law (**B.A. LL.B. [Hons.]**, **BBA LL.B. [Hons.]**, **B.Com. LL.B. [Hons.]**), **B.A. in AI & Law**, **BBA (Hons.)** and **Integrated BBA (Hons.) + MBA**, **B.A./B.Sc. Economics (Hons.)**, **B.A. (Hons.) PPE**, **B.Arch.**, **B.Des.** (Interior, Animation & Game Development, UI/UX), **B.Com. (Hons.)** (ACCA / CFA partnerships), **B.F.A. (Hons.)**, **B.A./B.Sc. (Hons.) Psychology**, and international pathways (Jindal–Adelaide Architecture and Jindal–Westminster Design). Postgraduate tracks include **LL.B. (Hons.)**, **10 LL.M. specialisations**, **Full-Time MBA**, **M.A. Diplomacy, Law & Business**, **M.A. Public Policy**, **M.Sc. Finance**, **M.Sc. Counselling/Applied Psychology**, and **Master of Public Health (MPH)**.\n- **Dedicated admission desks & IAGI international office:** Separate official admission channels serve residential (admissions@jgu.edu.in), online (admissionsonline@jgu.edu.in), non-residential (non-res.admissions@jgu.edu.in), and doctoral (phd.admissions@jgu.edu.in) applicants. Established in **2017**, the **Office of International Affairs & Global Initiatives (IAGI)** coordinates outbound exchanges, dual degrees, and inbound **Semester Exchange**, **India Immersion**, and **Research Internship** programmes for international students.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active school-specific entrance test rules, fee schedules, and scholarship timelines directly on jgu.edu.in.',
        sourceUrls: [
          'https://jgu.edu.in/about-us',
          'https://jgu.edu.in/admissions/',
          'https://jgu.edu.in/internationaloffice/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many academic schools and study modes does O.P. Jindal Global University offer?',
        answerEn:
          'JGU operates 12 schools offering 50+ programmes (30+ undergraduate and 20+ postgraduate degrees) across residential, blended, online, non-residential, and doctoral study modes.',
        sourceUrls: [
          'https://jgu.edu.in/about-us',
          'https://jgu.edu.in/admissions/',
        ],
      },
      {
        questionEn: 'What does JGU’s Office of International Affairs & Global Initiatives (IAGI) coordinate?',
        answerEn:
          'Established in 2017, IAGI manages both outbound global programmes (short-term study abroad, semester exchanges, dual degrees) for JGU students and inbound programmes (semester exchange, India Immersion, research internships) across JGU’s network of 600+ partner universities.',
        sourceUrls: ['https://jgu.edu.in/internationaloffice/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'op-jindal-global-university',
      'ashoka-university',
      'dcrust-murthal',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ashoka-university',
      'dcrust-murthal-sonipat-admission-guide',
    ],
    sources: [
      { label: 'O.P. Jindal Global University — About Us', url: 'https://jgu.edu.in/about-us' },
      { label: 'O.P. Jindal Global University — Study at JGU & Admissions', url: 'https://jgu.edu.in/admissions/' },
      { label: 'O.P. Jindal Global University — Office of International Affairs & Global Initiatives (IAGI)', url: 'https://jgu.edu.in/internationaloffice/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'O.P. Jindal Global University JGU Sonipat admission',
      'JGLS JGBS 12 schools Institution of Eminence',
      'JGU international office IAGI Sonipat Haryana',
    ],
  },

  // ── 14. India — DCRUST Murthal (Sonipat, Haryana) ────────────────────────
  {
    slug: 'dcrust-murthal-sonipat-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'DCRUST Murthal (Sonipat) Admission Guide',
    descriptionEn:
      'DCRUST Murthal (Sonipat, Haryana) admission guide: 273-acre state technical campus, NBA-accredited B.Tech, B.Arch, NEP-2020 sciences, MBA & foreign cell.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & statutory status',
        value: 'Upgraded November 6, 2006 under Haryana Act 29 of 2006 (UGC Section 12(B) March 2009); affiliating Haryana state technical university for Sonipat district',
      },
      {
        label: 'Campus location',
        value: '273-acre residential campus on National Highway 1 (G.T. Road), Murthal, Sonipat (50 km from ISBT New Delhi; 8 km from Sonipat railway station)',
      },
      {
        label: 'Programmes & intakes',
        value: '10 regular UG & 31 regular PG courses, six NBA-accredited B.Tech tracks, B.Arch (40), M.Plan (20), MBA/Dual BBA-MBA (60 each), BCA (60) & Ph.D.',
      },
      {
        label: 'International & fee portal',
        value: 'International Affairs Cell publishes foreign-student guidelines/brochure; archived session fee structures posted on dcrustm.ac.in',
      },
    ],
    sections: [
      {
        headingEn: 'Haryana state technical university status, 273-acre Murthal campus, and degree portfolio',
        bodyEn:
          '**Deenbandhu Chhotu Ram University of Science and Technology (DCRUST), Murthal** came into being on **6 November 2006** through **Haryana Act 29 of 2006** (upgrading the former Chhotu Ram State College of Engineering) and received **UGC Section 12(B)** grant eligibility in **March 2009**. Located on **National Highway 1 (G.T. Road)** roughly **50 km from ISBT New Delhi** and **8 km from Sonipat railway station**, DCRUST operates a **273-acre residential campus** organised into academic, residence, hostel, and recreational zones, alongside its affiliating jurisdiction for technical and professional colleges across Sonipat district and a **Central Instrumentation Laboratory**.\n\n- **Engineering & computing intakes:** Six **B.Tech.** programmes hold **NBA accreditation**. Published full-time UG engineering intakes include **Computer Science & Engineering** (120), **Electronics & Communication Engineering** (120), **Civil**, **Electrical**, **Electrical Engineering in Hindi**, **Mechanical**, and **Chemical Engineering** (60 each), **Biomedical Engineering**, **Biotechnology**, and **Agriculture Engineering** (30 each), plus **BCA** (3 years, 60 seats) and **M.Tech.** specialisations (18–30 seats across CSE, VLSI, Structural, Highway, Power Systems, Instrumentation & Control, Biomedical, Biotechnology, Chemical, Mechanical, Energy & Environment, and Materials Science & Nanotechnology).\n- **Architecture, management, sciences & humanities:** Beyond engineering, DCRUST offers **B.Arch.** (5 years, 40 seats), **M.Plan. (Urban & Regional Planning)** (2 years, 20 seats), **MBA** (2 years, 60 seats), **Dual Degree BBA–MBA** (5 years, 60 seats), **Master in Hospital Administration (MHA)** (24 + 6 Haryana-sponsored seats), **M.Sc.** degrees in Physics, Chemistry, Mathematics (60 each), Biotechnology (30), and Environment Science (18), **NEP-2020 Integrated B.Sc.–M.Sc.** programmes in Physics (4 years, 60 seats) and Chemistry (5 years, 60 seats, effective 2025–26), **M.A. / 5-Year Integrated B.A.–M.A. English**, **PG Diplomas** in Forensic Biotechnology (15 seats) and Translation Studies (30 seats), part-time 1-year certificates in **Chinese, Arabic, French, and German** (30 seats each), and **Ph.D.** programmes.',
        sourceUrls: [
          'https://www.dcrustm.ac.in/welcome/aboutus',
          'https://www.dcrustm.ac.in/dcrustm/programmes',
        ],
      },
      {
        headingEn: 'Domestic admission channels, International Affairs Cell, and published fee archives',
        bodyEn:
          'Domestic and international candidates should track annual admission brochures and fee circulars directly on dcrustm.ac.in (info@dcrustm.org, 0130-2484173).\n\n- **Domestic UG, PG & Ph.D. admissions:** Regular UG and PG seat allotments follow Haryana state and university admission norms published each academic session across DCRUST’s 10 regular UG and 31 regular PG programmes, while doctoral admissions operate under DCRUST Ph.D. ordinances (typically minimum 3 years, maximum 6 years, subject to departmental supervisor slots).\n- **Foreign student pathway & fee verification:** Foreign applicants are supported by DCRUST’s **International Affairs Cell** (dcrustm.ac.in/welcome/mynav/338), which hosts the **Information Brochure for Foreign Students** and **Guidelines for Admissions of International Students**. Prospective students should note that DCRUST’s Fee Structure page (dcrustm.ac.in/welcome/mynav/190) lists historical UG/PG session PDFs (up through 2022–23), so applicants for 2026–2027 must confirm the active session fee circular directly with the university before paying fees.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active Haryana state and university counselling dates, entrance exam criteria, and current-year fee circulars directly on dcrustm.ac.in.',
        sourceUrls: [
          'https://www.dcrustm.ac.in/welcome/aboutus',
          'https://www.dcrustm.ac.in/dcrustm/programmes',
          'https://www.dcrustm.ac.in/welcome/mynav/338',
          'https://www.dcrustm.ac.in/welcome/mynav/190',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What non-engineering degrees does DCRUST Murthal offer alongside B.Tech and M.Tech?',
        answerEn:
          'DCRUST Murthal offers B.Arch. (40 seats), M.Plan. (20 seats), MBA and 5-year Dual BBA–MBA (60 seats each), MHA, BCA (60 seats), M.Sc. and NEP-2020 integrated science degrees in Physics, Chemistry, Mathematics, Biotechnology, and Environment Science, M.A. English, PG Diplomas, and Ph.D. programmes.',
        sourceUrls: ['https://www.dcrustm.ac.in/dcrustm/programmes'],
      },
      {
        questionEn: 'Where do foreign nationals find admission guidelines for DCRUST Murthal?',
        answerEn:
          'Foreign nationals consult DCRUST’s International Affairs Cell page on dcrustm.ac.in, which publishes the Information Brochure for Foreign Students and Guidelines for Admissions of International Students.',
        sourceUrls: ['https://www.dcrustm.ac.in/welcome/mynav/338'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'dcrust-murthal',
      'ashoka-university',
      'op-jindal-global-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ashoka-university',
      'op-jindal-global-university-sonipat-admission-guide',
    ],
    sources: [
      { label: 'DCRUST Murthal — About DCRUST', url: 'https://www.dcrustm.ac.in/welcome/aboutus' },
      { label: 'DCRUST Murthal — Full-Time & Part-Time Programmes', url: 'https://www.dcrustm.ac.in/dcrustm/programmes' },
      { label: 'DCRUST Murthal — International Affairs Cell', url: 'https://www.dcrustm.ac.in/welcome/mynav/338' },
      { label: 'DCRUST Murthal — Fee Structure Archive', url: 'https://www.dcrustm.ac.in/welcome/mynav/190' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'DCRUST Murthal Sonipat admission guide',
      'DCRUST BTech BArch MBA intakes Haryana',
      'Deenbandhu Chhotu Ram University Murthal programmes',
    ],
  },

  // ── 15. India — Veer Narmad South Gujarat University (Surat, Gujarat) ────
  {
    slug: 'veer-narmad-south-gujarat-university-surat-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Veer Narmad South Gujarat University (VNSGU) Admission Guide',
    descriptionEn:
      'VNSGU Surat admission guide: 210-acre campus, 12 faculties, 25 PG departments, 95 campus programs, 283 affiliated colleges & campus facilities.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & NAAC grade',
        value: 'South Gujarat University Act 1965; incorporated May 23, 1967 (UGC 1968; renamed VNSGU 2004); NAAC B++ (2.86 CGPA, 2022)',
      },
      {
        label: 'Campus & jurisdiction',
        value: '210-acre Surat campus (Udhna Magdalla Road, 395007) serving 7 South Gujarat districts plus Daman and Dadra & Nagar Haveli',
      },
      {
        label: 'Academic structure',
        value: '12 faculties, 25 campus PG departments/institutes (95 programmes, 4,000+ campus students) & 283 affiliated colleges (200,000+ total students)',
      },
      {
        label: 'Campus infrastructure',
        value: '100+ buildings, 1.97–2+ lakh-book Central Library, E-Yantra Robotics/IoT Lab, Moot Court, 12 campus hostels & international-standard sports complex',
      },
    ],
    sections: [
      {
        headingEn: '1967 Surat public university profile, 12 statutory faculties, and regional affiliating network',
        bodyEn:
          'Originally established under the **South Gujarat University Act, 1965**, functional from 1966, incorporated on **23 May 1967**, recognised by the UGC in **1968**, and renamed **Veer Narmad South Gujarat University (VNSGU)** in **2004**, VNSGU is a Gujarat state public university operating under the **Gujarat Public Universities Act, 2023** (re-accredited **NAAC B++** with **2.86 CGPA** in **2022**). Its **210-acre campus** on **Udhna Magdalla Road, Surat – 395007** serves **seven South Gujarat districts** (Surat, Navsari, Valsad, Narmada, Dangs, Bharuch, and Tapi) plus the Union Territory of **Daman and Dadra & Nagar Haveli**.\n\n- **Twelve statutory faculties:** VNSGU spans **12 faculties** — **Arts**, **Commerce**, **Science**, **Education**, **Management Studies**, **Rural Studies**, **Engineering and Technology**, **Medicine**, **Law**, **Computer Science**, **Homoeopathic**, and **Architecture**.\n- **Campus departments vs affiliated colleges:** Directly on campus, **25 Post Graduate Departments / Institutes** enrol **more than 4,000 students** across **95 programmes** (including **36 PG**, **4 UG**, **3 Integrated**, **9 PG Diploma**, **5 Certificate**, **19 M.Phil.**, and **19 Ph.D.** programmes under a semester credit-based system). Beyond the campus, VNSGU affiliates **34 government**, **59 grant-in-aid**, and **190 self-financed colleges** plus **104 postgraduate teaching centres**, totalling **over two lakh (200,000+) students**.',
        sourceUrls: [
          'https://www.vnsgu.ac.in/university_profile',
          'https://www.vnsgu.ac.in/university_ac',
          'https://www.vnsgu.ac.in/university_Dean_assoc_dean',
        ],
      },
      {
        headingEn: 'Admission routes, research facilities, hostels, and practical verification steps',
        bodyEn:
          'Prospective students applying to VNSGU should distinguish clearly between **direct university-campus department admissions** (Surat main campus) and **affiliated-college admissions** across the university’s seven-district jurisdiction, following each cycle’s official circulars on vnsgu.ac.in under the **Gujarat Public Universities Uniform Statutes, 2024**.\n\n- **Academic & campus resources:** VNSGU’s **100+ campus buildings** include a fully automated **University Central Library** (nearly **2 lakh books**, 5,000+ e-journals/UGC Infonet titles, and 1,600+ e-books), a **Sophisticated Instrument Centre** (gas chromatography, atomic spectroscopy, 3D printing), an **E-Yantra Robotics and IoT Lab**, a **Moot Court**, an audio/video studio, a 1,200-seat air-conditioned Convention Hall, an Astro-Turf hockey pitch, a 400m synthetic athletics track, an indoor 25m swimming pool, and a campus Health Centre with ambulance support.\n- **Hostel capacity:** The Surat campus maintains **6 boys’ hostels** (accommodating 300 male students) and **6 girls’ hostels** (accommodating 350 female students), alongside two government-run SAMRAS hostels.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active Gujarat centralized/university admission portals, eligibility cutoffs, and session fee notices directly on vnsgu.ac.in.',
        sourceUrls: [
          'https://www.vnsgu.ac.in/university_profile',
          'https://www.vnsgu.ac.in/university_Dean_assoc_dean',
          'https://www.vnsgu.ac.in/university_life_on_campus',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many campus programmes and affiliated colleges does VNSGU Surat operate?',
        answerEn:
          'On its 210-acre Surat campus, VNSGU runs 95 programmes across 25 postgraduate departments/institutes (36 PG, 4 UG, 3 Integrated, 9 PG Diploma, 5 Certificate, 19 M.Phil., and 19 Ph.D.), while affiliating 283 colleges (34 government, 59 grant-in-aid, and 190 self-financed) across South Gujarat and Daman/Dadra & Nagar Haveli.',
        sourceUrls: ['https://www.vnsgu.ac.in/university_profile'],
      },
      {
        questionEn: 'What are the 12 faculties at Veer Narmad South Gujarat University?',
        answerEn:
          'VNSGU’s 12 faculties are Arts, Commerce, Science, Education, Management Studies, Rural Studies, Engineering and Technology, Medicine, Law, Computer Science, Homoeopathic, and Architecture.',
        sourceUrls: ['https://www.vnsgu.ac.in/university_profile'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'veer-narmad-south-gujarat-university',
      'svnit-surat',
      'auro-university-surat',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-svnit-surat',
      'auro-university-surat-admission-guide',
    ],
    sources: [
      { label: 'VNSGU Surat — University Brief Profile', url: 'https://www.vnsgu.ac.in/university_profile' },
      { label: 'VNSGU Surat — Academic Council Governance', url: 'https://www.vnsgu.ac.in/university_ac' },
      { label: 'VNSGU Surat — Deans of Faculties', url: 'https://www.vnsgu.ac.in/university_Dean_assoc_dean' },
      { label: 'VNSGU Surat — Life on Campus & Facilities', url: 'https://www.vnsgu.ac.in/university_life_on_campus' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'VNSGU Surat admission guide',
      'Veer Narmad South Gujarat University departments faculties',
      'VNSGU Surat NAAC B++ campus hostels',
    ],
  },

  // ── 16. India — AURO University, Surat (Surat, Gujarat) ──────────────────
  {
    slug: 'auro-university-surat-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'AURO University, Surat Admission Guide',
    descriptionEn:
      'AURO University Surat guide: Gujarat Private Universities Act, professional schools, 50% minimum, national scores or 50-MCQ AET, and scholarships.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Statutory recognition',
        value: 'Established under the Gujarat State Private Universities Act, 2009 and listed under UGC Act Sections 2(f) & 22; Earthspace, Hazira Road, Surat 394510',
      },
      {
        label: 'Core schools & training hotel',
        value: 'Business, Law (BCI/UGC norms), IT, Design, Hospitality Management (on-campus Courtyard by Marriott), Journalism & Mass Comm, Liberal Arts',
      },
      {
        label: 'Minimum eligibility & AET',
        value: 'Minimum 50% in qualifying exams (45%–49% ineligible) + national entrance test (50th percentile+) OR online 50-MCQ AURO Entrance Test (AET, no negative marking)',
      },
      {
        label: 'Admissions & intake',
        value: 'Full-time programmes only; merit-based first-come first-served (no quota seats); typical class intake 30–60; classes start mid-July / early August',
      },
    ],
    sections: [
      {
        headingEn: 'UGC-recognised Surat private campus, professional schools, and Courtyard by Marriott lab',
        bodyEn:
          'Established under the **Gujarat State Private Universities Act, 2009** and recognised under **Sections 2(f) and 22 of the UGC Act, 1956**, **AURO University** operates a walled, single-entry residential campus at **Earthspace, Hazira Road, Surat – 394510, Gujarat**, implementing **NEP 2020** multidisciplinary electives alongside NAD and Academic Bank of Credit (ABC) registration. Notably, AURO hosts a functioning **Courtyard by Marriott** hotel directly on campus to provide practical industry training.\n\n- **Professional & interdisciplinary schools:** AURO offers undergraduate, postgraduate, diploma, and doctoral degrees across the **School of Business** (launched 2011: BBA, BBA Financial Analytics, B.Com. International, MBA), **School of Law** (launched 2012 under **BCI and UGC** guidelines: 5-year BA LL.B. & BBA LL.B., LL.M., Ph.D.), **School of Information Technology** (B.Sc. IT Hons., B.Sc. Data Science & Analytics, M.Sc. IT, M.Sc. AI, PG Diploma in AI), **School of Design** (B.Des., M.Des.), **School of Hospitality Management** (B.Sc. Hons. HM with optional 3rd-year international paid internship, M.Sc. HM, Culinary Diploma), **School of Journalism & Mass Communication** (BA/MA JMC), and **School of Liberal Arts & Human Sciences** (BA, BA Hons., MA Psychology, MA Economics).',
        sourceUrls: [
          'https://www.aurouniversity.edu.in/about-us/',
          'https://www.aurouniversity.edu.in/admissions-faqs/',
          'https://www.aurouniversity.edu.in/school-of-business-main-page/',
          'https://www.aurouniversity.edu.in/school-of-law-main-page/',
          'https://www.aurouniversity.edu.in/school-of-information-technology-main-page/',
          'https://www.aurouniversity.edu.in/school-of-hospitality-management-main-page/',
          'https://www.aurouniversity.edu.in/school-of-design/',
        ],
      },
      {
        headingEn: '50% qualifying threshold, national test scores vs AET, scholarships, and international applicants',
        bodyEn:
          'AURO University’s published **Admissions FAQs** set clear baseline rules across all programmes (typical intake **30 to 60 seats** per course, classes commencing in **mid-July or early August**):\n\n- **50% floor & entrance test rule:** Applicants must score **at least 50%** in their qualifying examinations (AURO explicitly notes that **45% or 49%** in Class 12 is not accepted). Candidates submit any **national-level entrance test score at the 50th percentile or above**, or take the online **AURO Entrance Test (AET)** — a **50-question multiple-choice test with no negative marking**. Admissions operate strictly on **merit and first-come, first-served** availability until seats fill, with **no quota categories**.\n- **Full-time enrolment & internships:** All programmes are **full-time** (students are not permitted to hold outside jobs while studying, though structured summer/winter industry internships are embedded in the curriculum).\n- **Scholarships & foreign credentials:** AURO offers **Merit-based Scholarships**, **Sports Scholarships**, and **Need-based Financial Aid**. Applicants who completed Class 12 or undergraduate graduation from a recognised foreign education system are welcomed to apply directly via AURO Admissions (**0261 4088102**) for grade-point review.\n\nThis guide provides general educational information, not legal or immigration advice — confirm active programme fee schedules, APET/AET dates, and UGC statutory norms directly on aurouniversity.edu.in.',
        sourceUrls: ['https://www.aurouniversity.edu.in/admissions-faqs/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What entrance test does AURO University Surat accept if I have not taken a national exam?',
        answerEn:
          'AURO accepts national-level entrance test scores at the 50th percentile or above; candidates who have not appeared for a national test may take the online AURO Entrance Test (AET), which consists of 50 multiple-choice questions with no negative marking.',
        sourceUrls: ['https://www.aurouniversity.edu.in/admissions-faqs/'],
      },
      {
        questionEn: 'What is the minimum qualifying percentage and seat-allocation policy at AURO University?',
        answerEn:
          'AURO University requires a minimum of 50% in qualifying examinations (45% or 49% is not accepted) and grants admission strictly on merit on a first-come, first-served basis with no quota categories.',
        sourceUrls: ['https://www.aurouniversity.edu.in/admissions-faqs/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'auro-university-surat',
      'svnit-surat',
      'veer-narmad-south-gujarat-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-svnit-surat',
      'veer-narmad-south-gujarat-university-surat-admission-guide',
    ],
    sources: [
      { label: 'AURO University Surat — About Us', url: 'https://www.aurouniversity.edu.in/about-us/' },
      { label: 'AURO University Surat — Admissions FAQs', url: 'https://www.aurouniversity.edu.in/admissions-faqs/' },
      { label: 'AURO University Surat — School of Business', url: 'https://www.aurouniversity.edu.in/school-of-business-main-page/' },
      { label: 'AURO University Surat — School of Law', url: 'https://www.aurouniversity.edu.in/school-of-law-main-page/' },
      { label: 'AURO University Surat — School of Information Technology', url: 'https://www.aurouniversity.edu.in/school-of-information-technology-main-page/' },
      { label: 'AURO University Surat — School of Hospitality Management', url: 'https://www.aurouniversity.edu.in/school-of-hospitality-management-main-page/' },
      { label: 'AURO University Surat — School of Design', url: 'https://www.aurouniversity.edu.in/school-of-design/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'AURO University Surat admission guide',
      'AURO Entrance Test AET 50 MCQ eligibility',
      'AURO University Surat Courtyard Marriott law business',
    ],
  },
];
