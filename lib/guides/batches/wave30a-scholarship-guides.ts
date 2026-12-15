import type { Guide } from '@/lib/guides';

/**
 * Wave 30A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on previously uncovered institutions with zero prior scholarship guides):
 *   1. uk-ireland          — Newcastle University Vice-Chancellor’s Excellence Scholarships (Newcastle, UK)
 *   2. canada              — University of New Brunswick (UNB) Entrance Scholarships (Fredericton/Saint John, Canada)
 *   3. australia-nz        — Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship (Perth, Australia)
 *   4. europe              — Maastricht University NL-High Potential Scholarship (Maastricht, Netherlands)
 *   5. middle-east         — Technion International Study & Research Internship Scholarships (Haifa, Israel)
 *   6. russia              — RUDN University Open Olympiad for Foreign Citizens (Moscow, Russia)
 *   7. usa                 — NC State Park Scholarships (Raleigh, USA)
 *   8. east-southeast-asia — Keio University “Design the Future” Award for International Students (Tokyo, Japan)
 *   9. india               — NLU Delhi Financial Assistance & Fee Waiver Scholarships (New Delhi, India)
 *
 * Every award value, eligibility rule, deadline, exclusion, and URL was verified verbatim against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-15.
 */
export const WAVE30A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Newcastle University Vice-Chancellor’s Excellence Scholarships ──
  {
    slug: 'newcastle-university-vc-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Newcastle University Vice-Chancellor’s Excellence Scholarships',
    descriptionEn:
      'Newcastle University Vice-Chancellor’s Excellence Scholarships (Sept 2027): up to 50% off undergraduate tuition for the full degree; 2 April 2027 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Newcastle University, Newcastle upon Tyne, England, UK' },
      { label: 'Award value (Sept 2027)', value: 'Up to 50% off undergraduate tuition fees for the full duration of the degree programme' },
      { label: 'Key cycle deadlines', value: 'UCAS Equal Consideration 13 January 2027; scholarship closing date 2 April 2027; Firm/Insurance reply by 3 May 2027' },
      { label: 'Application route', value: 'Separate application via the Apply to Newcastle Portal under the scholarship applications section' },
    ],
    sections: [
      {
        headingEn: 'Up to 50% tuition reduction for full degree duration and 2027/28 fee benchmark',
        bodyEn:
          'For international undergraduate students starting at **Newcastle University’s** Newcastle city centre campus in **September 2027**, the **Vice-Chancellor’s Excellence Scholarships** provide **up to 50% off tuition fees** for the **full duration** of an eligible undergraduate degree programme.\n\n- **Published 2027/28 international tuition benchmarks:** On Newcastle University’s official **2027–2028** undergraduate degree pages, published Year 1 international full-time tuition is **GBP 30,700/year** for **BEng (Hons) Mechanical Engineering**, **GBP 31,500/year** for **BSc (Hons) Computer Science**, and **GBP 48,600/year** for **MBBS Medicine** (compared with the UK government-capped Home fee of **GBP 10,050/year** in 2027/28).\n- **Published scholarship closing date:** The closing date for September 2027 **Vice-Chancellor’s Excellence Scholarship** applications is **2 April 2027**, and awards run from **September 2027** for the full duration of the degree.',
        sourceUrls: [
          'https://www.ncl.ac.uk/undergraduate/fees-funding/scholarships-bursaries/vc-excellence/',
          'https://www.ncl.ac.uk/undergraduate/degrees/g400/',
          'https://www.ncl.ac.uk/undergraduate/degrees/h300/',
          'https://www.ncl.ac.uk/undergraduate/degrees/a100/',
        ],
      },
      {
        headingEn: 'Eligibility criteria, UCAS timeline, and Apply to Newcastle Portal submission',
        bodyEn:
          'Unlike automatic regional awards, the **Vice-Chancellor’s Excellence Scholarship** requires a competitive scholarship application tied to strict UCAS milestones.\n\n- **Fee status, offer, and grade threshold:** Applicants must be assessed as **international** for fee purposes, hold an offer for an eligible undergraduate degree at the **Newcastle city centre campus** for the **2027/28** academic year, and already hold or expect at least **ABB at A level** or equivalent.\n- **UCAS and offer-acceptance milestones:** Candidates must submit their course application via **UCAS** by the Equal Consideration Deadline of **13 January 2027**. Applicants who receive a Newcastle offer by **31 March 2027** must accept Newcastle University as a **Firm or Insurance** choice by **3 May 2027**.\n- **Assessment & portal submission:** Applications are submitted through the **Apply to Newcastle Portal** under the scholarship applications section and judged on academic ability, commitment to studies, and application quality. Check the official **Vice-Chancellor’s Excellence Scholarships Regulations** for non-eligible courses (enquiries: **scholarship.applications@newcastle.ac.uk**).\n\nThis guide provides general educational guidance, not UK immigration or financial advice — confirm current 2027/28 regulations, non-eligible courses, and UKVI Student visa rules directly on ncl.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.ncl.ac.uk/undergraduate/fees-funding/scholarships-bursaries/vc-excellence/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the Newcastle University Vice-Chancellor’s Excellence Scholarship cover?',
        answerEn:
          'For September 2027 undergraduate entrants, the scholarship covers up to 50% off tuition fees for the full duration of an eligible undergraduate degree programme at Newcastle University’s city centre campus.',
        sourceUrls: [
          'https://www.ncl.ac.uk/undergraduate/fees-funding/scholarships-bursaries/vc-excellence/',
        ],
      },
      {
        questionEn: 'What deadlines apply for the 2027/28 Vice-Chancellor’s Excellence Scholarships?',
        answerEn:
          'Applicants must apply via UCAS by the 13 January 2027 Equal Consideration Deadline, submit the scholarship application through the Apply to Newcastle Portal by 2 April 2027, and — if offered a place by 31 March 2027 — select Newcastle as a Firm or Insurance choice by 3 May 2027.',
        sourceUrls: [
          'https://www.ncl.ac.uk/undergraduate/fees-funding/scholarships-bursaries/vc-excellence/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'a-levels'],
    relatedCollegeSlugs: ['newcastle-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-newcastle-university',
      'scholarships-to-study-in-the-uk-for-international-students',
    ],
    sources: [
      {
        label: 'Newcastle University — Vice-Chancellor’s Excellence Scholarships (Undergraduate 2027/28)',
        url: 'https://www.ncl.ac.uk/undergraduate/fees-funding/scholarships-bursaries/vc-excellence/',
      },
      {
        label: 'Newcastle University — BSc (Hons) Computer Science (2027/28 Tuition Fees)',
        url: 'https://www.ncl.ac.uk/undergraduate/degrees/g400/',
      },
      {
        label: 'Newcastle University — BEng (Hons) Mechanical Engineering (2027/28 Tuition Fees)',
        url: 'https://www.ncl.ac.uk/undergraduate/degrees/h300/',
      },
      {
        label: 'Newcastle University — MBBS Medicine (2027/28 Tuition Fees)',
        url: 'https://www.ncl.ac.uk/undergraduate/degrees/a100/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Newcastle University Vice-Chancellor Excellence Scholarship 2027',
      'Newcastle University 50 percent undergraduate scholarship',
      'Apply to Newcastle Portal international scholarship 2 April 2027',
    ],
  },

  // ── 2. Canada — University of New Brunswick (UNB) Entrance Scholarships ──
  {
    slug: 'university-of-new-brunswick-entrance-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'University of New Brunswick (UNB) Entrance Scholarships',
    descriptionEn:
      'University of New Brunswick Entrance Scholarships for Canadian and international high school entrants: CAD 500–100,000, 80+ guarantee, March 1 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of New Brunswick (UNB), Fredericton & Saint John, New Brunswick, Canada' },
      { label: 'Award range', value: 'CAD 500 to CAD 100,000 (plus Schulich Leader up to CAD 120,000); 100% guaranteed award for 80+ scholarship average with application' },
      { label: 'Key cycle dates', value: 'Entrance Scholarship application deadline March 1 (Schulich Leader nomination by 27 January 2027); offers emailed by April 30' },
      { label: 'Eligibility & enrolment', value: 'Canadian and international high school applicants admitted to full-time fall undergraduate study (>= 9 credit hours per term)' },
    ],
    sections: [
      {
        headingEn: 'CAD 500–CAD 100,000 entrance range, 80+ guarantee, and major awards',
        bodyEn:
          'The **University of New Brunswick (UNB)** runs a single-form **Entrance Scholarship** application covering the majority of undergraduate high school awards across both **Canadian** and **international** entrants.\n\n- **Guaranteed 80+ threshold & value range:** UNB states that high school students with an **80+ scholarship average** receive a **100% guaranteed scholarship** provided they submit a scholarship application. Overall entrance scholarship support spans **CAD 500 to CAD 100,000**.\n- **Published flagship awards at UNB:** High-value named awards listed on UNB’s high school page include **Schulich Leader Scholarships** (**CAD 120,000** for Engineering and **CAD 100,000** for other STEM fields — requires Canadian high school counsellor nomination by **27 January 2027**), the **Ted Rogers Legacy Scholarship** (**CAD 100,000** for Canadian Computer Science or Software Engineering entrants, March 1 deadline), and the **Currie Undergraduate Scholarship** (**CAD 75,000** for four Atlantic Canada entrants based on leadership, academic excellence, and financial need).',
        sourceUrls: [
          'https://www.unb.ca/moneymatters/scholarships/highschool.html',
        ],
      },
      {
        headingEn: 'March 1 application deadline, full-time rule, and April 30 offers',
        bodyEn:
          'Unlike universities that rely solely on automatic transcript reviews, UNB requires admitted students to log in and complete the entrance scholarship application before the annual spring cutoff.\n\n- **Two-step application workflow:** Candidates first apply for **undergraduate admission** to UNB for full-time **fall** entry (full-time enrolment is defined as a minimum of **9 credit hours per term**). Once admitted, students sign into their **UNB application account** and submit the **Entrance Scholarship Application by March 1**.\n- **Decision timeline:** UNB distributes all entrance scholarship offers by **April 30** via email. Check which specialized high-value awards (such as Schulich Leader or regional awards) require separate nominations or Canadian/Atlantic residency.\n\nThis guide provides general educational guidance, not Canadian immigration or financial advice — confirm current scholarship regulations on unb.ca and Canadian study permit rules on official IRCC portals.',
        sourceUrls: [
          'https://www.unb.ca/moneymatters/scholarships/highschool.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international high school applicants eligible for UNB Entrance Scholarships?',
        answerEn:
          'Yes. UNB states that its entrance scholarship application covers the majority of UNB scholarships available to both Canadian and international high school applicants admitted full time in the fall (minimum 9 credit hours per term), though certain named awards such as Schulich Leader or Ted Rogers Legacy carry Canadian residency rules.',
        sourceUrls: [
          'https://www.unb.ca/moneymatters/scholarships/highschool.html',
        ],
      },
      {
        questionEn: 'What is the deadline for the University of New Brunswick Entrance Scholarship application?',
        answerEn:
          'Students must apply for admission and then sign into their UNB application account to submit the entrance scholarship application by March 1; scholarship offers are emailed by April 30.',
        sourceUrls: [
          'https://www.unb.ca/moneymatters/scholarships/highschool.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-new-brunswick'],
    relatedGuideSlugs: [
      'university-of-new-brunswick-admission-guide',
      'university-entrance-awards-canada',
    ],
    sources: [
      {
        label: 'University of New Brunswick — Scholarships for High School Students (Money Matters)',
        url: 'https://www.unb.ca/moneymatters/scholarships/highschool.html',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of New Brunswick UNB Entrance Scholarships',
      'UNB 80 average guaranteed scholarship March 1 deadline',
      'UNB international undergraduate scholarships CAD 500 100000',
    ],
  },

  // ── 3. Australia & New Zealand — Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship ──
  {
    slug: 'murdoch-university-ngala-kwop-biddi-brighter-futures-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship',
    descriptionEn:
      'Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship in Perth: AUD 12,000 over three years plus mentoring across three applicant streams.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Murdoch University, Perth, Western Australia' },
      { label: 'Award value', value: 'AUD 12,000 over three years plus leadership and development mentoring throughout study' },
      { label: 'Focus themes', value: 'Community impact in sustainability, First Nations leadership, or equity, diversity, and inclusion' },
      { label: 'Applicant streams', value: 'Year 11 & 12 High School stream (school nomination via TISC) plus City of Canning & City of Melville residents aged 19–25' },
    ],
    sections: [
      {
        headingEn: 'AUD 12,000 impact-based scholarship value and leadership mentoring',
        bodyEn:
          'Murdoch University’s **Ngala Kwop Biddi Brighter Futures Scholarship** is an impact-focused undergraduate scholarship in **Perth, Western Australia** designed to look beyond school grades toward community leadership already demonstrated by prospective students.\n\n- **Published financial & mentoring benefit:** Recipients receive **AUD 12,000 over three years**, paired with **leadership and development mentoring** for as long as they study at Murdoch University.\n- **Three core impact themes:** Selection celebrates applicants who have made a positive impact in **sustainability**, **First Nations leadership**, or **equity, diversity, and inclusion**.',
        sourceUrls: [
          'https://www.murdoch.edu.au/explore/about-murdoch/a-brighter-future/scholarships-for-good',
        ],
      },
      {
        headingEn: 'Three eligible applicant streams and application routes',
        bodyEn:
          'Murdoch splits the **Ngala Kwop Biddi Brighter Futures Scholarship** into three published entry streams serving both school leavers and local non-school leavers.\n\n- **Year 11 & 12 High School stream:** Current high school students planning to apply to university through **TISC** (Tertiary Institutions Service Centre) are nominated by their school.\n- **City of Canning residents aged 19–25:** Non-school leavers living in the **City of Canning** aged **19 to 25** apply directly online through Murdoch University.\n- **City of Melville residents aged 19–25:** Non-school leavers living in the **City of Melville** aged **19 to 25** likewise apply directly online through Murdoch University.\n- **Course application context:** Candidates also check Murdoch’s **How to apply** page for TISC versus direct online degree admissions, and international applicants seeking separate international funding consult Murdoch’s general scholarship finder and 2027 international fee schedule.\n\nThis guide provides general educational guidance, not legal or financial advice — confirm current nomination dates, residency rules, and payment conditions directly on murdoch.edu.au.',
        sourceUrls: [
          'https://www.murdoch.edu.au/explore/about-murdoch/a-brighter-future/scholarships-for-good',
          'https://www.murdoch.edu.au/study/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship provide?',
        answerEn:
          'It provides AUD 12,000 over three years together with ongoing leadership and development mentoring throughout the recipient’s studies at Murdoch University.',
        sourceUrls: [
          'https://www.murdoch.edu.au/explore/about-murdoch/a-brighter-future/scholarships-for-good',
        ],
      },
      {
        questionEn: 'Who can apply for the Ngala Kwop Biddi Brighter Futures Scholarship?',
        answerEn:
          'Murdoch publishes three streams: current Year 11 and 12 students applying via TISC (through school nomination), City of Canning residents aged 19–25 applying directly online, and City of Melville residents aged 19–25 applying directly online, recognizing impact in sustainability, First Nations leadership, or equity, diversity, and inclusion.',
        sourceUrls: [
          'https://www.murdoch.edu.au/explore/about-murdoch/a-brighter-future/scholarships-for-good',
        ],
      },
    ],
    relatedExamSlugs: ['atar'],
    relatedCollegeSlugs: ['murdoch-university'],
    relatedGuideSlugs: [
      'murdoch-university-admission-guide',
      'university-scholarships-in-australia-guide',
    ],
    sources: [
      {
        label: 'Murdoch University — Ngala Kwop Biddi Brighter Futures Scholarship (Scholarships for Good)',
        url: 'https://www.murdoch.edu.au/explore/about-murdoch/a-brighter-future/scholarships-for-good',
      },
      {
        label: 'Murdoch University — How to Apply (TISC & Direct Online Pathways)',
        url: 'https://www.murdoch.edu.au/study/how-to-apply',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Murdoch University Ngala Kwop Biddi Brighter Futures Scholarship',
      'Murdoch University Scholarships for Good 12000',
      'Murdoch Perth TISC City of Canning Melville scholarship',
    ],
  },

  // ── 4. Europe — Maastricht University NL-High Potential Scholarship ───────
  {
    slug: 'maastricht-university-nl-high-potential-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Maastricht University NL-High Potential Scholarship',
    descriptionEn:
      'Maastricht University NL-High Potential Scholarship (2027–28): 18 full Master’s awards with tuition, EUR 20,150–38,750 living grant, insurance and visa.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Provider & location', value: 'Maastricht University (UM) & Dutch Ministry of Education, Culture and Science, Maastricht, Netherlands' },
      { label: 'Award package (2027–28)', value: '18 full scholarships/year: tuition at cost + EUR 20,150 (13 mo) or EUR 38,750 (25 mo) living grant + EUR 700 insurance + visa & Pre-Academic Training' },
      { label: 'Key cycle deadlines', value: 'Complete Studielink Master’s file by 10 December 2026; scholarship application open 1 October 2026 to 1 February 2027 (23:59 CET)' },
      { label: 'Core eligibility', value: 'Non-EU/EEA/Swiss/Surinamese nationals (no EU/EEA/Swiss dual nationality), age <= 35 on 1 Sep 2027, GPA >= 7.5/10, no prior Dutch degree' },
    ],
    sections: [
      {
        headingEn: '18 full scholarships: EUR 20,150–38,750 living grant, tuition, and housing rule',
        bodyEn:
          'Co-funded by the **Maastricht University Scholarship Fund** and the **Dutch Ministry of Education, Culture and Science (NL Scholarship)**, the **UM NL-High Potential Scholarship** awards **18 full scholarships** each academic year to high-achieving non-EU/EEA students entering a participating full-time Master’s programme at **Maastricht University** (with UM noting roughly **2%** of applicants receive an award).\n\n- **Published 2027–28 financial coverage:** The award runs **13 months** for a one-year Master’s or **25 months** for a two-year Master’s, providing **EUR 20,150** (13 months) or **EUR 38,750** (25 months) in living expenses (**EUR 1,550/month**), **tuition fees at cost**, **EUR 700** for health and liability insurance, **visa application costs at cost**, **Pre-Academic Training costs at cost**, and first-block **International Student Ambassador Programme (ISAP)** costs.\n- **Mandatory allocated room & excluded costs:** Accepting the scholarship requires accepting an **allocated room until 16 July 2028** (refusing the room cancels the scholarship; two-year Master’s students arrange their own Year 2 housing, and rooms are not suitable for partners, children, or pets). **Airfare**, the approximate **EUR 75** upfront Maastricht Housing cleaning fee, and any programme admissions **handling fee** are not covered.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high',
        ],
      },
      {
        headingEn: 'Eligibility thresholds and two-deadline Studielink workflow (Dec 10 & Feb 1)',
        bodyEn:
          'Candidates must satisfy strict nationality, age, grade, and two-stage submission rules for the **2027–2028** academic year.\n\n- **Nationality, age, and GPA criteria:** Applicants must hold nationality outside the **EU/EEA, Switzerland, and Surinam** with **no dual EU/EEA/Swiss nationality**, be **no older than 35 on 1 September 2027**, hold a latest transcript showing a **GPA of 7.5 out of 10 or higher**, have **never enrolled in a degree-seeking higher education programme in the Netherlands** (prior exchange study in the Netherlands is permitted; preference goes to candidates without an existing Master’s degree), and agree to serve as an active UM ambassador.\n- **Two strict deadlines:** First, applicants must apply to a participating UM Master’s programme via **Studielink**, submit a complete admission file, and pay any required programme handling fee **before 10 December 2026** (receiving a UM student ID number). Second, using that student ID, candidates submit the **Scholarship Application Form** between **1 October 2026** and **1 February 2027 (23:59 CET)** — only one submission for one scholarship is allowed, and documents cannot be added or replaced after submission (enquiries: **hhp.scholarship@maastrichtuniversity.nl**).\n\nThis guide provides general educational guidance, not Dutch immigration or financial advice — confirm participating 2027–2028 programmes on maastrichtuniversity.nl and MVV/residence permit rules with official Dutch immigration authorities.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much living allowance does the Maastricht University NL-High Potential Scholarship pay?',
        answerEn:
          'For 2027–2028, UM publishes living expenses of EUR 20,150 for a 13-month (one-year) Master’s or EUR 38,750 for a 25-month (two-year) Master’s (EUR 1,550/month), alongside full tuition, EUR 700 insurance, visa costs, and Pre-Academic Training.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high',
        ],
      },
      {
        questionEn: 'What are the two deadlines for the 2027–2028 UM NL-High Potential Scholarship?',
        answerEn:
          'Applicants must submit a complete Studielink admission file for a participating Master’s programme (and pay any programme handling fee) before 10 December 2026, and submit the Scholarship Application Form by 1 February 2027 at 23:59 CET.',
        sourceUrls: [
          'https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['maastricht-university'],
    relatedGuideSlugs: [
      'maastricht-university-admission-guide',
      'holland-scholarship-and-netherlands-funding-guide',
    ],
    sources: [
      {
        label: 'Maastricht University — UM NL-High Potential Scholarship (2027–2028)',
        url: 'https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Maastricht University NL-High Potential Scholarship 2027-2028',
      'UM High Potential Scholarship EUR 20150 38750 Netherlands',
      'Maastricht University 18 full scholarships 1 February 2027',
    ],
  },

  // ── 5. Middle East — Technion International Study & Research Internship Scholarships ──
  {
    slug: 'technion-international-short-term-study-and-research-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'international',
    titleEn: 'Technion International Study & Research Scholarships',
    descriptionEn:
      'Technion International visiting scholarships in Haifa: ILS 2,200–2,500/month stipends for exchange and research interns, or 1-semester tuition waiver.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Technion International, Technion – Israel Institute of Technology, Haifa, Israel' },
      { label: 'Study abroad / exchange value', value: 'Partner institutions: ILS 2,200/month (~USD 700) for 4 months; non-partner institutions: 1-semester tuition waiver (~ILS 7,500)' },
      { label: 'Research internship value', value: 'UG & Master’s: ILS 2,200/month (~USD 700) for 2–6 months; PhD: ILS 2,500/month (~USD 790) for 2–6 months' },
      { label: 'Application route', value: 'Rolling scholarship form submitted after acceptance into a Technion study abroad/exchange or research internship programme' },
    ],
    sections: [
      {
        headingEn: 'Published monthly stipends (ILS 2,200–2,500) and non-partner tuition waiver',
        bodyEn:
          '**Technion International** offers dedicated scholarships to international visiting students admitted for a **study abroad / exchange semester** or a **short-term research internship** at **Technion – Israel Institute of Technology** in **Haifa**.\n\n- **Study abroad & exchange semester awards:** Students coming from **Technion partner institutions** receive **ILS 2,200 per month** (published as approximately **USD 700/month**) for a period of **four months**. Students coming from **non-partner institutions** receive a **one-semester tuition fee waiver** valued at approximately **ILS 7,500**.\n- **Short-term research internship awards (2–6 months):** Visiting **undergraduate and Master’s** research interns receive **ILS 2,200 per month** (~USD 700) for **two to six months**, while visiting **PhD** interns receive **ILS 2,500 per month** (~USD 790) for **two to six months**.\n- **Optional supervisor supplement:** Visiting research interns may also receive an **additional scholarship approved by their Technion faculty supervisor**, up to the maximum total funding ceiling allowed for visiting research students.',
        sourceUrls: [
          'https://int.technion.ac.il/programs/scholarships/technion-scholarships/',
        ],
      },
      {
        headingEn: 'Post-acceptance rolling application and partner priority rules',
        bodyEn:
          'Scholarship applications are processed only after a candidate secures academic admission to the underlying Technion visiting track.\n\n- **Two-step application workflow:** Candidates first apply and gain acceptance to either Technion’s **study abroad/exchange** track or its **short-term research internship** programme. Once accepted, applicants submit the online **Technion International scholarship form**.\n- **Rolling review & priority:** Applications are reviewed on a **rolling basis**, with priority given to academically strong students from **Technion partner institutions** (enquiries: **apply@int.technion.ac.il**).\n\nThis guide provides general educational guidance, not immigration or financial advice — confirm current stipend rates, partner lists, and Israeli student visa rules directly on int.technion.ac.il and official government portals.',
        sourceUrls: [
          'https://int.technion.ac.il/programs/scholarships/technion-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much do Technion International research internship scholarships pay?',
        answerEn:
          'Technion International publishes stipends of ILS 2,200 per month (approx. USD 700) for undergraduate and Master’s interns and ILS 2,500 per month (approx. USD 790) for PhD interns for two to six months, with optional supervisor-approved top-ups subject to visiting-student caps.',
        sourceUrls: [
          'https://int.technion.ac.il/programs/scholarships/technion-scholarships/',
        ],
      },
      {
        questionEn: 'When should students apply for a Technion International scholarship?',
        answerEn:
          'Applicants must first apply and be accepted to a Technion study abroad/exchange or short-term research internship programme, and then submit the scholarship form on a rolling basis.',
        sourceUrls: [
          'https://int.technion.ac.il/programs/scholarships/technion-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['technion-israel-institute'],
    relatedGuideSlugs: [
      'technion-israel-institute-admission-guide',
      'how-to-apply-for-gulf-university-scholarships',
    ],
    sources: [
      {
        label: 'Technion International — Technion Scholarships for Short-Term Study & Research',
        url: 'https://int.technion.ac.il/programs/scholarships/technion-scholarships/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Technion International Scholarships short-term research internship',
      'Technion 2200 2500 shekels exchange scholarship Haifa',
      'Technion visiting student tuition waiver partner scholarship',
    ],
  },

  // ── 6. Russia & CIS — RUDN University Open Olympiad for Foreign Citizens ──
  {
    slug: 'rudn-university-open-olympiad-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'RUDN University Open Olympiad for Foreign Citizens',
    descriptionEn:
      'RUDN University Open Olympiad in Moscow for foreign citizens across UG, Master’s and PhD tracks: free entry in 4 languages, quota seats and discounts.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Peoples’ Friendship University of Russia (RUDN University), Moscow, Russia' },
      { label: 'Scholarship benefit', value: 'Winners compete for Russian Government Quota tuition-free study at RUDN; prize-winners receive substantial tuition discounts' },
      { label: 'Eligible participants & cost', value: 'Foreign citizens, compatriots living abroad, and stateless persons; completely free to enter' },
      { label: 'Languages & degree levels', value: 'Held in Russian, English, French, or Spanish across Bachelor’s/Specialist’s, Master’s, and PhD (Aspirantura) tracks' },
    ],
    sections: [
      {
        headingEn: 'Free multilingual Olympiad, Russian Government Quota, and tuition discounts',
        bodyEn:
          'The **RUDN University Open Olympiad for Foreign Citizens** provides a free competitive route to **Russian Government Quota** tuition-free study or **substantial tuition discounts** at **RUDN University** in **Moscow**.\n\n- **Award outcomes:** Winners earn the opportunity to enrol in their chosen RUDN degree programme under the **Government of the Russian Federation quota**, while Olympiad **prize-winners** receive a **significant tuition fee discount** at RUDN University.\n- **Four competition languages & degree levels:** Participation is **completely free** for **foreign citizens**, **compatriots living abroad**, and **stateless persons**, with candidates selecting **Russian, English, French, or Spanish** upon registration across **Bachelor’s / Specialist’s**, **Master’s**, and **PhD (Aspirantura)** levels.\n- **Published subject fields:** Competition tracks span **Informatics**, **Mathematics**, **Physics**, **Chemistry**, **Biology**, **Social Studies**, **Russian Language**, **Ecology**, **Advertising & Public Relations / Journalism / Psychology**, and **Economics & Management**.',
        sourceUrls: [
          'https://olymp.rudn.ru/ru/main',
        ],
      },
      {
        headingEn: 'Sodrujestvo registration, proctored written exam, and online interview stages',
        bodyEn:
          'RUDN organizes the Open Olympiad in four structured stages hosted on the **Sodrujestvo** partner platform.\n\n- **Stage 1 — Registration:** Applicants select their degree level and preferred language and register online on the **Sodrujestvo** platform.\n- **Stage 2 — Written stage:** Conducted either **online** remotely on **Sodrujestvo** with proctoring or **offline** in person with mandatory participant identity verification.\n- **Stage 3 — Interview (online participants only):** Online-format participants complete a video interview via **Yandex Telemost** assessing subject knowledge, academic motivation, and readiness for university study.\n- **Stage 4 — Results & enrolment:** Results are published in each participant’s personal account, after which winners and prize-winners upload admission documents in their account (contact: **olymp@rudn.ru**).\n\nThis guide provides general educational guidance, not Russian immigration or legal advice — confirm active Olympiad dates, regulations, and Russian student visa requirements directly on olymp.rudn.ru and official Russian government portals.',
        sourceUrls: [
          'https://olymp.rudn.ru/ru/main',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is there a fee to enter the RUDN University Open Olympiad, and what languages are offered?',
        answerEn:
          'Participation is completely free for foreign citizens, compatriots abroad, and stateless persons, and the Olympiad is offered in Russian, English, French, and Spanish.',
        sourceUrls: [
          'https://olymp.rudn.ru/ru/main',
        ],
      },
      {
        questionEn: 'What scholarship benefits do RUDN Open Olympiad winners and prize-winners receive?',
        answerEn:
          'Winners receive a pathway to study at RUDN University under the Russian Government Quota, and Olympiad prize-winners receive a substantial tuition discount across Bachelor’s/Specialist’s, Master’s, or PhD tracks.',
        sourceUrls: [
          'https://olymp.rudn.ru/ru/main',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['rudn-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-rudn-university',
      'russian-government-scholarship-and-open-doors',
    ],
    sources: [
      {
        label: 'RUDN University — Open Olympiad for Foreign Citizens (Official Portal)',
        url: 'https://olymp.rudn.ru/ru/main',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'RUDN University Open Olympiad Foreign Citizens',
      'RUDN Moscow Russian Government Quota tuition discount scholarship',
      'Sodrujestvo RUDN Open Olympiad English French Spanish',
    ],
  },

  // ── 7. USA — NC State Park Scholarships ───────────────────────────────────
  {
    slug: 'nc-state-park-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'NC State Park Scholarships',
    descriptionEn:
      'NC State Park Scholarships (Class of 2031): approx. USD 129,000 in-state / USD 244,000 out-of-state four-year package, 3.80 GPA, November 1 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'North Carolina State University (NC State), Raleigh, North Carolina, USA' },
      { label: 'Estimated 4-year value (Class of 2031)', value: 'Approx. USD 129,000 (in-state) / USD 244,000 (out-of-state): tuition & fees, room & board, books, travel, computer stipend, personal expenses + enrichment grants' },
      { label: 'Eligibility thresholds', value: 'Minimum 3.80 unweighted GPA (non-rounded); fall first-year baccalaureate entrants (no transfers); U.S. citizens, permanent residents, or U.S. high school graduates' },
      { label: 'Annual cycle timeline', value: 'Separate Park + NC State Early Action applications due November 1 (11:59 pm ET); Zoom semifinal interviews Jan 16; Final Selection March 5–6; award notice by March 24' },
    ],
    sections: [
      {
        headingEn: 'Four-year USD 129,000–244,000 full-cost package and enrichment grants',
        bodyEn:
          'Established in **1996** at **North Carolina State University (NC State)** in **Raleigh**, the **Park Scholarships** programme selects entering first-year undergraduates across four core pillars: **scholarship, leadership, service, and character**.\n\n- **Published four-year award value (Class of 2031):** The four-year scholarship is valued at approximately **USD 129,000 for in-state students** and **USD 244,000 for out-of-state students**, covering **tuition and fees**, **room and board**, **books and supplies**, **travel**, a **computer stipend**, and **personal expenses**.\n- **Enrichment grants & Honors access:** Beyond standard attendance costs, Park Scholars receive **grants to fund professional and personal enrichment experiences** — including research projects, service initiatives, and conferences in the United States and abroad — together with a **guaranteed invitation to join the University Honors Program** for all Park Scholarships Semifinalists.',
        sourceUrls: [
          'https://park.ncsu.edu/about/',
        ],
      },
      {
        headingEn: '3.80 unweighted GPA rule, separate November 1 application, and selection calendar',
        bodyEn:
          'Applying to NC State alone does **not** enter a candidate for the Park Scholarships — applicants must complete **two separate applications by November 1 (11:59 pm ET)**.\n\n- **Eligibility criteria:** Applicants must hold a **minimum unweighted GPA of 3.80 (non-rounded)**, apply for **fall, first-year admission** to a baccalaureate programme at NC State (**transfer students are not eligible**), and be a **U.S. citizen**, **U.S. permanent resident**, or **graduating from a high school located in the United States** (regardless of citizenship status).\n- **Application materials & test-optional rule:** The separate **Park Scholarships application** requires **two recommendations** (Park does not access general NC State recommendations), advanced coursework details, and **two essays**, reviewed alongside the NC State transcript, activities, and essays. **ACT and SAT scores are not required** for Park Scholarships (they are reviewed only if submitted and opted in for NC State admission).\n- **Published 2026–2027 cycle dates (Class of 2031):** **November 1, 2026** Early Action & Park deadline; Semifinalist notices by **December 18, 2026**; live Zoom Semifinal Interviews on **January 16, 2027**; Finalist notices by **February 3, 2027**; Final Selection Activities in Raleigh on **March 5–6, 2027**; award notifications by **March 24, 2027** (check park.ncsu.edu for the next cycle’s opening).\n\nThis guide provides general educational guidance, not U.S. immigration, tax, or financial advice — confirm active deadlines and eligibility rules directly on park.ncsu.edu.',
        sourceUrls: [
          'https://park.ncsu.edu/apply/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for the NC State Park Scholarships?',
        answerEn:
          'NC State states that candidates must be U.S. citizens, U.S. permanent residents, or graduating from a high school located in the United States (regardless of citizenship status), with a minimum 3.80 non-rounded unweighted GPA applying for fall first-year entry.',
        sourceUrls: [
          'https://park.ncsu.edu/apply/',
        ],
      },
      {
        questionEn: 'Does applying to NC State Early Action automatically enter me for Park Scholarships?',
        answerEn:
          'No. The Park Scholarships application is separate from NC State undergraduate admissions — both the NC State Early Action application and the Park Scholarships application (with two Park-specific recommendations and two essays) are due by 11:59 pm ET on November 1.',
        sourceUrls: [
          'https://park.ncsu.edu/apply/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['north-carolina-state-university'],
    relatedGuideSlugs: [
      'how-to-get-into-nc-state',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      {
        label: 'NC State Park Scholarships — About & Program Benefits (Class of 2031)',
        url: 'https://park.ncsu.edu/about/',
      },
      {
        label: 'NC State Park Scholarships — Eligibility, Application & Important Dates',
        url: 'https://park.ncsu.edu/apply/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'NC State Park Scholarships Class of 2031',
      'North Carolina State Park Scholarship 129000 244000',
      'NC State Park Scholarships 3.80 GPA November 1 deadline',
    ],
  },

  // ── 8. East & Southeast Asia — Keio University “Design the Future” Award ──
  {
    slug: 'keio-university-design-the-future-award-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Keio University “Design the Future” Award',
    descriptionEn:
      'Keio University “Design the Future” Award (2027): pre-admission scholarship for international graduate entrants, school screening windows and interviews.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Keio University International Center, Tokyo, Japan' },
      { label: 'Target cohort', value: 'Full-time international students seeking regular admission to a Keio Graduate School (Master’s, Ph.D., or Professional Degree; exchange students ineligible)' },
      { label: '2027 selection timeline', value: 'Graduate school primary screening in Aug–Oct 2026 (primarily Sep–Oct); primary results announced by late November 2026; final Scholarship Committee interview 12 December 2026' },
      { label: 'Application route', value: 'Varies by Graduate School — either direct graduate-school submission (e.g. Science & Technology, Letters, Laws, Human Relations, Business) or school-initiated invitation (Economics, Medicine)' },
    ],
    sections: [
      {
        headingEn: 'Pre-admission international graduate award and two-stage committee selection',
        bodyEn:
          'The **Keio “Design the Future” Award for International Students** is **Keio University’s** signature pre-admission scholarship for full-time regular international degree entrants joining a **Master’s**, **Ph.D.**, or **Professional Degree** graduate programme in **Tokyo** (exchange and short-term visiting students are **not** eligible).\n\n- **Two-stage selection workflow (2027 cycle):** Each Keio **Graduate School** conducts a **primary screening** and nominates top applicants to the university **Scholarship Committee**, which performs a document review and final interview. For the **2027 academic year**, primary screening notifications go only to successful nominees by **late November 2026**, and the final Scholarship Committee interview is scheduled for **12 December 2026**.\n- **Official benefit & stipend terms:** Verify current award amounts and payment periods in the official **2027 Application Information** document linked directly on Keio International Center’s **dfaward.html** page before applying.',
        sourceUrls: [
          'https://www.ic.keio.ac.jp/en/life/scholarship/dfaward.html',
          'https://www.ic.keio.ac.jp/en/life/scholarship/intl_student.html',
        ],
      },
      {
        headingEn: 'Graduate-school-specific deadlines, documents, and invitation-only tracks',
        bodyEn:
          'Application windows, language certificates, and recommendation rules differ sharply across Keio’s graduate schools for the **2027 academic year**.\n\n- **Direct-application graduate schools (2027 cycle):** **Science and Technology** accepts applications from **1 September to 16 October 2026** (requires completing the IGP online application by 16 October 2026 and nomination from a prospective academic advisor); **Letters** runs **7 September to 2 October 2026**; **Laws** closes **1 October 2026** (requires JLPT N1 or EJU plus Japanese research plan); **Human Relations** runs **14 to 28 September 2026** (requires JLPT N1 or EJU Japanese); and **Business and Commerce** runs **7 to 18 September 2026** for admitted Master’s candidates (with doctoral nominees recommended by the school).\n- **Invitation-only graduate schools:** The **Graduate School of Medicine** states there is **no public call for applications** (contacting eligible exam passers upon request), while the **Graduate School of Economics** selects and contacts eligible Master’s exam passers and doctoral applicants individually and accepts applications only from those contacted.\n- **Core required documents:** Direct-submission tracks typically require Keio’s designated **Resume form**, English undergraduate/graduate **academic transcripts**, a **Research Achievements** list, language certificates where mandated, and a **prospective Keio supervisor’s recommendation letter** sent directly to the graduate school office.\n\nThis guide provides general educational guidance, not Japanese immigration or financial advice — confirm current school-specific conditions on ic.keio.ac.jp and Japanese Certificate of Eligibility / Student visa rules with official Japanese authorities.',
        sourceUrls: [
          'https://www.ic.keio.ac.jp/en/life/scholarship/dfaward.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can exchange or undergraduate students apply for the Keio “Design the Future” Award?',
        answerEn:
          'No. Keio International Center states that pre-admission “Design the Future” Awards apply to international students entering a Graduate School (Master’s, Ph.D., or Professional Degree) as regular full-time degree students, and exchange or short-term students are ineligible.',
        sourceUrls: [
          'https://www.ic.keio.ac.jp/en/life/scholarship/intl_student.html',
        ],
      },
      {
        questionEn: 'How does the Keio “Design the Future” Award selection process work for 2027 entry?',
        answerEn:
          'Each Keio Graduate School runs a primary screening (with school-specific deadlines in August–October 2026, primarily September–October, or school-initiated invitation for Economics and Medicine) and nominates candidates to the Scholarship Committee, which notifies primary passers by late November and holds final interviews on 12 December 2026.',
        sourceUrls: [
          'https://www.ic.keio.ac.jp/en/life/scholarship/dfaward.html',
        ],
      },
    ],
    relatedExamSlugs: ['jlpt', 'eju', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['keio-university'],
    relatedGuideSlugs: [
      'keio-university-admission-guide',
      'scholarships-for-international-students-in-japan',
    ],
    sources: [
      {
        label: 'Keio University International Center — “Design the Future” Award for International Students (2027)',
        url: 'https://www.ic.keio.ac.jp/en/life/scholarship/dfaward.html',
      },
      {
        label: 'Keio University International Center — Pre-Admission Scholarship Information',
        url: 'https://www.ic.keio.ac.jp/en/life/scholarship/intl_student.html',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Keio University Design the Future Award 2027',
      'Keio International Center graduate scholarship Japan',
      'Keio Design the Future pre-admission international scholarship',
    ],
  },

  // ── 9. India — NLU Delhi Financial Assistance & Fee Waiver Scholarships ──
  {
    slug: 'nlu-delhi-financial-assistance-and-fee-waiver-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'NLU Delhi Financial Assistance & Fee Waiver Scholarships',
    descriptionEn:
      'NLU Delhi financial support: institutional Need-cum-Merit Financial Assistance, Vice-Chancellor Fee Waiver, and Central Sector SC/ST Top Class schemes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'National Law University Delhi (NLU Delhi), Sector 14, Dwarka, New Delhi, India' },
      { label: 'Institutional schemes', value: 'Need-cum-Merit Financial Assistance for B.A.LL.B. (Hons.) students and Vice-Chancellor Fee Waiver for students with financial need' },
      { label: 'Hosted Central SC Top Class', value: '5 slots/year (INR 8.00 lakh income ceiling): full tuition, non-refundable charges, INR 3,000/mo lodging, INR 5,000/yr books, up to INR 45,000 computer' },
      { label: 'Hosted Central ST Top Class', value: 'INR 6.00 lakh income ceiling (no fixed slot cap): full tuition, non-refundable charges, INR 2,220/mo living, INR 3,000/yr books, up to INR 45,000 computer' },
    ],
    sections: [
      {
        headingEn: 'NLU Delhi institutional Need-cum-Merit Financial Assistance and Fee Waiver',
        bodyEn:
          '**National Law University Delhi (NLU Delhi)** publishes two university-administered institutional financial support mechanisms alongside central and state scholarship portals for its law students.\n\n- **Need-cum-Merit Financial Assistance (B.A.LL.B. Hons.):** Funded from an institutional endowment at NLU Delhi, this assistance supports deserving **B.A.LL.B. (Hons.)** students. A committee constituted by the **Vice-Chancellor** scrutinizes applications, evaluating both financial need and students’ performance in previous examinations.\n- **Vice-Chancellor Fee Waiver:** NLU Delhi also provides a **Fee Waiver** to deserving and needy students granted by the **Vice-Chancellor** upon the recommendation of the university’s **Financial Assistance / Scholarship Committee** (students also review NLU Delhi’s published Financial Assistance Policy on nludelhi.ac.in).',
        sourceUrls: [
          'https://nludelhi.ac.in/students/scholarships/',
        ],
      },
      {
        headingEn: 'Central Sector SC/ST Top Class schemes and NSP / e-District routes at NLU Delhi',
        bodyEn:
          'In addition to university-level waivers, NLU Delhi’s Scholarships page details major Government of India and Government of NCT of Delhi scholarship schemes administered through the **National Scholarship Portal (NSP)** and Delhi **e-District** portal.\n\n- **Central Sector Scholarship of Top Class Education for SC Students:** Administered by the Ministry of Social Justice & Empowerment with a total family income ceiling of **INR 8.00 lakh** and **five slots per year** at NLU Delhi, covering **full tuition**, **non-refundable charges**, **INR 3,000/month** boarding and lodging, **INR 5,000/year** for books and stationery, and one-time computer assistance up to **INR 45,000**.\n- **National Fellowship & Scholarship for Higher Education of ST Students:** Administered by the Ministry of Tribal Affairs with a **INR 6.00 lakh** family income ceiling and no institution-level slot cap, covering **full tuition**, **non-refundable charges**, **INR 2,220/month** living expenses, **INR 3,000/year** books and stationery, and one-time computer assistance up to **INR 45,000**.\n- **Other listed national & state portals:** NLU Delhi also lists the **Central Sector Scheme of Scholarship for College and University Students**, **PM-YASASVI** (OBC/others), **Students with Disabilities** scholarships via **NSP 2.0**, **Delhi e-District** Merit-cum-Means linked financial assistance, and **MEA SPDC** for NRI/PIO students.\n\nThis guide provides general educational guidance, not legal or financial advice — confirm current academic-year income ceilings, NSP opening dates, and NLU Delhi committee notices directly on nludelhi.ac.in and scholarships.gov.in.',
        sourceUrls: [
          'https://nludelhi.ac.in/students/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does NLU Delhi offer its own institutional fee waiver and financial assistance?',
        answerEn:
          'Yes. NLU Delhi publishes both Need-cum-Merit Financial Assistance for B.A.LL.B. (Hons.) students and a Vice-Chancellor Fee Waiver for students in financial need, each awarded on the recommendation of a committee constituted by the Vice-Chancellor.',
        sourceUrls: [
          'https://nludelhi.ac.in/students/scholarships/',
        ],
      },
      {
        questionEn: 'What does the Central Sector Top Class SC Scholarship cover at NLU Delhi?',
        answerEn:
          'NLU Delhi lists five slots per year (with an INR 8.00 lakh family income ceiling) covering full tuition, non-refundable charges, INR 3,000/month boarding and lodging, INR 5,000/year for books and stationery, and one-time computer assistance up to INR 45,000.',
        sourceUrls: [
          'https://nludelhi.ac.in/students/scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ailet', 'clat'],
    relatedCollegeSlugs: ['nlu-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nlu-delhi',
      'how-to-fund-higher-education-in-india',
    ],
    sources: [
      {
        label: 'National Law University Delhi — Institutional & Government Scholarships',
        url: 'https://nludelhi.ac.in/students/scholarships/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'NLU Delhi Financial Assistance Fee Waiver Scholarship',
      'National Law University Delhi Top Class SC ST scholarship',
      'NLUD BA LLB need cum merit financial assistance',
    ],
  },
];

const WAVE30A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-newcastle-university': [
    'newcastle-university-vc-excellence-scholarship-guide',
  ],
  'university-of-new-brunswick-admission-guide': [
    'university-of-new-brunswick-entrance-scholarships-guide',
  ],
  'murdoch-university-admission-guide': [
    'murdoch-university-ngala-kwop-biddi-brighter-futures-scholarship-guide',
  ],
  'maastricht-university-admission-guide': [
    'maastricht-university-nl-high-potential-scholarship-guide',
  ],
  'technion-israel-institute-admission-guide': [
    'technion-international-short-term-study-and-research-scholarships-guide',
  ],
  'how-to-get-admission-in-rudn-university': [
    'rudn-university-open-olympiad-scholarship-guide',
  ],
  'how-to-get-into-nc-state': [
    'nc-state-park-scholarships-guide',
  ],
  'keio-university-admission-guide': [
    'keio-university-design-the-future-award-scholarship-guide',
  ],
  'how-to-get-admission-in-nlu-delhi': [
    'nlu-delhi-financial-assistance-and-fee-waiver-scholarships-guide',
  ],
};

export function applyWave30AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE30A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = [...(guide.relatedGuideSlugs ?? [])];
  let changed = false;
  for (const slug of extra) {
    if (!merged.includes(slug)) {
      merged.push(slug);
      changed = true;
    }
  }
  if (!changed) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified && guide.lastVerified < '2026-12-15'
      ? { contentUpdated: '2026-12-15' }
      : {}),
  };
}
