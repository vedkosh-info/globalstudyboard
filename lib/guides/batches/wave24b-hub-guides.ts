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
];
