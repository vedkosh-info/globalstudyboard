import type { Guide } from '@/lib/guides';

/**
 * Wave 37A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,087 -> 4,096 guides, lifting Scholarship Tracker presets 317 -> 326):
 *   1. uk-ireland          — Bangor University International Scholarships (Vice-Chancellor, Deans, International & PhD)
 *   2. canada              — Thompson Rivers University Entrance, International & BC Graduate Scholarships
 *   3. australia-nz        — Southern Institute of Technology (SIT) Zero Fees English Scholarship & Domestic Zero Fees Scheme
 *   4. europe              — Technical University of Denmark (DTU) Non-EU/EEA MSc Tuition Fee Waivers & Exemptions
 *   5. middle-east         — Curtin University Dubai Scholarships, Bursaries & PhD Research Studentships
 *   6. russia              — Sechenov University State Academic, Enhanced (PGAS), Social & Postgraduate Stipends
 *   7. usa                 — UTEP Excellence, Presidential & Mining Engineering Scholarships and Paydirt Promise
 *   8. east-southeast-asia — Kumamoto University Tuition Fee Exemption, AY 2027 Support Expansion, MEXT & Private Scholarships
 *   9. india               — IIT Delhi Merit-Cum-Means (MCM) Donor Scholarships & PhD Teaching Assistantships
 *
 * Every award amount, eligibility rule, deadline, exclusion, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML and PDF pages on 2026-12-16 in scratch/wave37a-consolidated-provenance.json.
 */
export const WAVE37A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — Bangor University ─────────────────────────────────────
  {
    slug: 'bangor-university-international-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Bangor University International Scholarships Guide',
    descriptionEn:
      'Bangor University international scholarships (Vice-Chancellor GBP 10,000, Deans GBP 6,000, International GBP 4,000+), PhD discounts, and 2026/27 fees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Bangor University (Bangor, Gwynedd, Wales, United Kingdom)' },
      { label: 'Vice-Chancellor & Deans', value: 'GBP 10,000 Vice-Chancellor; GBP 6,000/yr (UG) or GBP 6,000 (PGT) Deans Scholarship' },
      { label: 'International & stackable', value: 'GBP 4,000 min/yr (UG) or GBP 4,000 min (PGT) + GBP 1,000 Alumni/Family Discount' },
      { label: 'PhD & Executive awards', value: '20% Deans / 10% Heads of School PhD fee discounts; 8% (GBP 1,640) full Exec MBA' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate and postgraduate taught international scholarships',
        bodyEn:
          '**Bangor University** publishes tiered international tuition scholarships for self-funding international students across Undergraduate and Postgraduate Taught programmes, alongside partner and humanitarian awards.\n\n- **Undergraduate awards (all countries excluding UK):** **Vice-Chancellor Scholarship** (**GBP 10,000**), **Deans Scholarship** (**GBP 6,000 per year of study**), and **International Scholarship** (**GBP 4,000 minimum per year of study**).\n- **Postgraduate Taught awards (all countries excluding UK):** **Vice-Chancellor Scholarship** (**GBP 10,000**), **Deans Scholarship** (**GBP 6,000**), and **International Scholarship** (**GBP 4,000 minimum**).\n- **Stackable Alumni, Existing Students & Family Discount:** **GBP 1,000 per year** (UG) or **GBP 1,000** (PGT) in addition to the Bangor International Scholarship for applicants from all countries excluding the UK and Ireland.\n- **Targeted & external awards listed by Bangor:** **GREAT Scholarship** (**GBP 10,000**, Turkey), **Refugee Scholarship** (full tuition fee waiver and University Halls accommodation fee waiver for holders of refugee status or Indefinite Leave to Remain on Humanitarian Protection grounds), **Chevening Partnership Scholarship** (full fee waiver, all countries excluding USA, UK, and EU), **Commonwealth Scholarship (MSc Tropical Forestry and MSc Agroforestry and Food Security)** (**GBP 18,000**, Commonwealth countries), and **Commonwealth Master’s / Shared Scholarships**.',
        sourceUrls: ['https://www.bangor.ac.uk/international/scholarship'],
      },
      {
        headingEn: 'Postgraduate research discounts, Executive MBA aid, and 2026/27 fees',
        bodyEn:
          'Bangor University also publishes percentage-based research tuition discounts and transparent 2026/27 international fee bands so applicants can calculate net annual costs before applying.\n\n- **Research / PhD scholarships (all countries excluding UK & Ireland):** **Deans Scholarship** (**20% tuition fee discount each year**), **Heads of School Scholarship** (**10% tuition fee discount each year**), and **Alumni/Existing Students/Family Discount** (**GBP 1,000**), alongside **China Scholarship Council** (full tuition waiver, China), **Canadian Centennial Scholarship Fund** (**GBP 5,000**, Canada), and **Commonwealth PhD / Split-site Scholarships**. Bangor advises research applicants to secure tuition and living-cost funding before submitting an application.\n- **2026/27 international fee bands & Executive MBA scholarship:** On-campus annual international tuition spans **GBP 18,000–GBP 21,000** for Undergraduate (Bands A–D, Sep 2026 / Jan 2027), **GBP 19,000–GBP 26,000** for Postgraduate Taught (Bands A–D), and **GBP 18,500–GBP 24,500** for full-time on-campus PGR (Bands A–D, 2026 & 2027 entry). Self-funded students enrolling on the full April 2027 **Chartered Banker MBA**, **Financial Crime & Compliance MBA**, or **Illicit Finance MBA** (**GBP 20,500**) may qualify for an **8% scholarship** (**GBP 1,640** based on published fees).\n\nThis guide provides general educational guidance, not UK financial or immigration advice — confirm active terms, combining rules, and UKVI Student visa conditions directly on bangor.ac.uk.',
        sourceUrls: [
          'https://www.bangor.ac.uk/international/scholarship',
          'https://www.bangor.ac.uk/international/fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can the Bangor Alumni/Existing Students/Family Discount be combined with the International Scholarship?',
        answerEn:
          'Yes. Bangor University’s international scholarship table specifies that the GBP 1,000 Alumni/Existing Students/Family Discount (per year for UG, or GBP 1,000 for PGT) is offered in addition to the Bangor International Scholarship for eligible countries excluding the UK and Ireland.',
      },
      {
        questionEn: 'What institutional tuition discounts does Bangor University offer international PhD students?',
        answerEn:
          'Bangor University lists a Deans Scholarship providing a 20% tuition fee discount each year and a Heads of School Scholarship providing a 10% tuition fee discount each year for eligible countries excluding the UK and Ireland, alongside a GBP 1,000 Alumni/Existing Students/Family Discount.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-bangor-university'],
    relatedCollegeSlugs: ['bangor-university'],
    sources: [
      {
        label: 'Bangor University — Scholarships for International Students (UG, PGT & PhD Tables)',
        url: 'https://www.bangor.ac.uk/international/scholarship',
      },
      {
        label: 'Bangor University — International Tuition Fees (2026/27 Bands A–D & Executive MBA 8% Aid)',
        url: 'https://www.bangor.ac.uk/international/fees',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Bangor University international scholarships Vice-Chancellor Deans GBP 10000',
      'Bangor University PhD 20 percent tuition discount 2026 27 fees',
    ],
  },

  // ── 2. Canada — Thompson Rivers University ──────────────────────────────────
  {
    slug: 'thompson-rivers-university-entrance-and-graduate-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'TRU Entrance, International & BC Graduate Scholarships',
    descriptionEn:
      'Thompson Rivers University domestic entrance awards (up to CAD 30,000), TRU World international awards (up to CAD 4,000), and CAD 17,500 BCGS STEM.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Thompson Rivers University (Kamloops, British Columbia, Canada)' },
      { label: 'Domestic UG entrance', value: 'CAD 2,000–CAD 30,000 (Grunert, Ambassador’s, Leadership, President’s); Mar 1 / Apr 1' },
      { label: 'International UG awards', value: 'Exceptional Student up to CAD 4,000; Academic Excellence up to CAD 2,000; Diversity' },
      { label: 'Graduate awards', value: 'NEW 2026 BCGS STEM CAD 17,500 (Dec 1); Ken Lepin CAD 6,600; Sherman Jen CAD 6,000' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate domestic entrance scholarships and deadlines',
        bodyEn:
          '**Thompson Rivers University (TRU)** offers more than **CAD 500,000** annually in undergraduate entrance scholarships and awards to new Canadian citizen and permanent resident students through the TRU Applicant Portal.\n\n- **March 1 scholarship cluster (one application covers all five; minimum 80% in top four Grade 11 courses including English 11, short essays under 500 words, activity table, and two PDF references uploaded by the applicant):** **Alvin & Lydia Grunert Entrance Scholarship** (1 award, **CAD 30,000** over four years, renewable), **TRU Ambassador’s Entrance Scholarship** (minimum 6 awards, up to **CAD 24,000** equating to four-year tuition and fees), **TRU Leadership Entrance Scholarship** (minimum 15 awards, **CAD 8,000–CAD 12,000** over four years), **TRU President’s Entrance Scholarship** (10–15 awards, **CAD 4,000–CAD 6,000** over two or three years; **minimum 92%** average, based solely on marks so references/essays are not required), plus top-ups including **TRU Study Abroad Entrance Scholarship** (10+ awards, **CAD 2,000**) and **TRU Relocation Top-up Award** (15 awards, **CAD 500**).\n- **April 1 entrance awards:** **TRU Undergraduate Entrance Awards** offer a minimum of 40 awards worth **CAD 2,000–CAD 4,000** (minimum 70% Grade 11 average or 3.00/4.33 transfer GPA; preference for first-generation students, with 10 reserved for regional BC secondary schools outside Kamloops), alongside **10 CIBC Entrance Awards** of **CAD 4,000** each for Computer Science, Software Engineering, or designated degree entrants.',
        sourceUrls: ['https://www.tru.ca/awards/awards/entrance.html'],
      },
      {
        headingEn: 'TRU World international scholarships and application fee waivers',
        bodyEn:
          'New international students at Thompson Rivers University are assessed for TRU World scholarships, several of which require no separate scholarship form.\n\n- **Exceptional Student Award (up to CAD 4,000):** Candidates with at least an **80% (A-) GPA** in their final year of prior study who gain direct academic entry (**IELTS 6.5+**) are identified upon programme application and receive **CAD 1,000** in semester one plus **CAD 1,000** per subsequent semester (up to three more semesters) while maintaining a **3.33 GPA**.\n- **Academic Excellence Award (up to CAD 2,000):** Candidates with a minimum **86% (A) GPA** receive **CAD 1,000** initially and a second **CAD 1,000** after maintaining a **3.0 GPA** in semester one.\n- **Diversity Scholarships & regional/programme awards:** Automatically applied at admission for new international students from underrepresented countries (five or fewer students on campus) meeting **3.0 GPA**, **6.5 IELTS**, or **88 TOEFL iBT**. TRU World also lists **International Athletic Scholarships**, **Engineering Transfer Scholarships**, **Jorge Campos Award** (Mexican citizens studying full-time in Mexico), **Bahamas & Caribbean** Tourism/Adventure awards, **International Social Media Ambassador Awards**, and limited **CAD 100** international application fee waivers (published on TRU’s international fees page alongside 2026–2027 guaranteed tuition rates).',
        sourceUrls: [
          'https://www.tru.ca/truworld/future-students/scholarships.html',
          'https://www.tru.ca/truworld/future-students/fees.html',
        ],
      },
      {
        headingEn: 'Graduate awards including the 2026 BC Graduate Scholarship (STEM)',
        bodyEn:
          'TRU’s Student Awards & Financial Aid Office administers distinct graduate scholarships and bursaries with single-PDF submission requirements.\n\n- **BC Graduate Scholarships — NEW 2026 HQP STEM Stream (CAD 17,500 each, deadline December 1):** Funded under British Columbia’s Look West Highly Qualified Professionals strategy for full-time on-campus Canadian citizens and permanent residents in **Master of Engineering Science**, **Master of Science in Environmental Science**, and **Master of Science in Data Science** (preference to thesis-based, newly admitted, and Indigenous students).\n- **Institutional graduate awards:** **Ken Lepin Graduate Student Award** (8 awards of **CAD 6,600**, Canadian/PR, deadline **August 15**), **Dr. Sherman Jen Graduate Entrance Award** (8 awards of **CAD 6,000** for first-year MSc Environmental Science, MSc Data Science, or MEd students, deadline **June 1**), **TRU MBA Entrance Award** (up to 15/year for Canadian/PR full-time MBA admits; automatic on admission), and **Drs. Anne and Roland Neave Nurse Practitioner Fund** (3 entrance bursaries covering one year’s tuition, renewable for year two, deadline **May 31**).\n\nThis guide provides general educational guidance, not Canadian financial or immigration advice — confirm active deadlines, single-PDF rules, and study-permit conditions directly on tru.ca.',
        sourceUrls: ['https://www.tru.ca/awards/awards/graduate.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'What GPA and English score are required for TRU’s CAD 4,000 Exceptional Student Award?',
        answerEn:
          'TRU World states that new international students must have a minimum 80% (A-) GPA in their final year of high school, college, or university and gain direct academic entry (IELTS 6.5+). Recipients receive CAD 1,000 in their first semester and CAD 1,000 for up to three additional semesters by maintaining a 3.33 GPA.',
      },
      {
        questionEn: 'Which TRU graduate programmes qualify for the 2026 CAD 17,500 BC Graduate Scholarship?',
        answerEn:
          'For 2026 forward under the BCGS HQP STEM stream, TRU lists three eligible full-time on-campus degrees for Canadian citizens and permanent residents: Master of Engineering Science, Master of Science in Environmental Science, and Master of Science in Data Science (deadline December 1).',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['thompson-rivers-university-admission-guide'],
    relatedCollegeSlugs: ['thompson-rivers-university'],
    sources: [
      {
        label: 'TRU — Undergraduate Entrance Scholarships, Awards & Bursaries (March 1 & April 1)',
        url: 'https://www.tru.ca/awards/awards/entrance.html',
      },
      {
        label: 'TRU World — International Student Scholarships (Exceptional, Academic Excellence & Diversity)',
        url: 'https://www.tru.ca/truworld/future-students/scholarships.html',
      },
      {
        label: 'TRU — Graduate Awards & Bursaries (2026 BCGS CAD 17,500, Ken Lepin & Sherman Jen)',
        url: 'https://www.tru.ca/awards/awards/graduate.html',
      },
      {
        label: 'TRU World — 2026–2027 International Student Tuition Fees & CAD 100 Fee Waiver',
        url: 'https://www.tru.ca/truworld/future-students/fees.html',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Thompson Rivers University scholarships CAD 30000 Exceptional Student Award',
      'TRU BC Graduate Scholarship 2026 STEM CAD 17500 Kamloops',
    ],
  },

  // ── 3. Australia & New Zealand — Southern Institute of Technology ───────────
  {
    slug: 'southern-institute-of-technology-zero-fees-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'SIT Zero Fees English Scholarship & Domestic Scheme',
    descriptionEn:
      'SIT Zero Fees English Scholarship bond credit (NZD 6,000–NZD 9,520) for international students plus domestic Zero Fees Scheme and scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campuses', value: 'Southern Institute of Technology (Invercargill, Queenstown, Telford, Gore & Online, NZ)' },
      { label: 'International English bond', value: 'NZD 6,000 (17-wk NZCEL L3/4/5) or NZD 9,520 (26-wk General English) credited to mainstream' },
      { label: 'Domestic Zero Fees Scheme', value: 'Zero base tuition for eligible NZ/AU citizens & NZ residents (direct material costs apply)' },
      { label: 'Retention condition', value: 'Satisfactory progress, >=80% attendance (excl. SIT Online), and Code of Conduct' },
    ],
    sections: [
      {
        headingEn: 'International Zero Fees English Scholarship tuition bond pathway',
        bodyEn:
          '**Southern Institute of Technology (SIT)** offers international students the **SIT Zero Fees English Scholarship**, which converts an upfront English-language tuition bond into credit toward a mainstream qualification.\n\n- **Eligible introductory English programmes & upfront bond:** **New Zealand Certificate in English Language (NZCEL)** at Applied Level 3, Academic Level 4, or Academic Level 5 (**17 weeks full-time**, bond **NZD 6,000**) or **General English plus Examination Preparation** (**26 weeks full-time**, weekly Monday starts, bond **NZD 9,520**). Direct material costs remain payable by the student.\n- **How the bond credits to mainstream tuition:** After paying the upfront English tuition bond, meeting the English entry requirement, and receiving a **Conditional Offer of Place** into an SIT mainstream programme of **at least one year full-time**, the full bond is credited toward mainstream tuition and the student pays only the remaining balance and applicable resource fees.\n- **Extensions & non-eligible repeat study:** Students who need extra time to meet English entry criteria may apply **in writing to hold the bond for up to one year** (usable only toward the mainstream programme named in the Conditional Offer). If a student enrols in further General English (minimum 12 weeks at **NZD 330/week** plus **NZD 20/week** insurance) or an additional NZCEL course, that further enrolment is **not eligible** for the Zero Fees Scholarship and its fee will not be credited.',
        sourceUrls: ['https://www.sit.ac.nz/international/begin/zero-fees-english-scholarship/'],
      },
      {
        headingEn: 'Domestic Zero Fees Scheme and external domestic scholarships',
        bodyEn:
          'For domestic learners, SIT operates New Zealand’s institutional **Zero Fees Scheme** alongside external and regional scholarships.\n\n- **Zero Fees Scheme eligibility:** Open to **New Zealand citizens**, **New Zealand residents/permanent residents** living in New Zealand during study, and **Australian citizens residing in New Zealand** during study across most certificate, diploma, degree, and postgraduate courses in Southland, Queenstown, and SIT Online. The scheme covers the **base tuition fee**; students still pay **Direct Material Costs** (uniforms, texts, tools, activities, and NZQA charges) upfront or via a student loan.\n- **Retention conditions:** Domestic students must maintain satisfactory academic progress, **at least 80% (or programme-specific) attendance** (not applicable to SIT Online), programme rules, and the SIT Student Code of Conduct; breach after due notice can withdraw Zero Fees status and make the student liable for remaining tuition.\n- **Published domestic scholarships:** SIT’s domestic scholarships directory lists externally and jointly administered awards including **He Toki Training Scheme** (fully funded Māori and Pasifika trades/health education for ages 16–40), **Gill Family Award** (accessibility/neurodiversity), **Kā Pūtea Māori Scholarships** (registered Ngāi Tahu members, Year 2+), **Southern Cross Nursing Scholarship**, **Clutha Agricultural Development Board (CADB) Telford Scholarship**, **Telford Bursary**, and **Telford Clutha Veterinary Association Bursary** (up to **NZD 1,000** for 2 applicants/year).\n\nThis guide provides general educational guidance, not New Zealand financial or immigration advice — confirm active terms, resource fees, and Immigration New Zealand visa rules directly on sit.ac.nz.',
        sourceUrls: [
          'https://www.sit.ac.nz/applications-fees-funding/zero-fees-scheme/',
          'https://www.sit.ac.nz/applications-fees-funding/study-for-free/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does SIT’s Zero Fees English Scholarship work for international students?',
        answerEn:
          'International students pay an upfront tuition bond (NZD 6,000 for 17-week NZCEL Level 3/4/5 or NZD 9,520 for 26-week General English). Once they meet English entry criteria and hold a Conditional Offer into a mainstream SIT qualification of at least one year full-time, the bond is credited toward mainstream tuition (material costs still apply).',
      },
      {
        questionEn: 'Does SIT’s Domestic Zero Fees Scheme cover international students or material costs?',
        answerEn:
          'No. The Domestic Zero Fees Scheme applies only to New Zealand citizens, New Zealand residents/permanent residents living in New Zealand, and Australian citizens residing in New Zealand during study, and covers base tuition only — students still pay Direct Material Costs.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['southern-institute-of-technology-admission-guide'],
    relatedCollegeSlugs: ['southern-institute-of-technology'],
    sources: [
      {
        label: 'SIT — Zero Fees English Scholarship (NZD 6,000 / NZD 9,520 Bond Rules)',
        url: 'https://www.sit.ac.nz/international/begin/zero-fees-english-scholarship/',
      },
      {
        label: 'SIT — Domestic Zero Fees Scheme (Eligibility, Direct Material Costs & 80% Attendance)',
        url: 'https://www.sit.ac.nz/applications-fees-funding/zero-fees-scheme/',
      },
      {
        label: 'SIT — Domestic Scholarships Directory (He Toki, Gill Family & Telford Awards)',
        url: 'https://www.sit.ac.nz/applications-fees-funding/study-for-free/scholarships/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'SIT Zero Fees English Scholarship NZD 6000 NZD 9520 bond',
      'Southern Institute of Technology Zero Fees Scheme domestic scholarships',
    ],
  },

  // ── 4. Europe — Technical University of Denmark (DTU) ───────────────────────
  {
    slug: 'dtu-denmark-non-eu-msc-tuition-fee-waivers-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'DTU Denmark Non-EU MSc Tuition Fee Waivers Guide',
    descriptionEn:
      'DTU non-EU/EEA MSc tuition fee waivers (EUR 16,000/yr; 15 January Autumn deadline), separate academic statement rule, exemptions, and national funds.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Technical University of Denmark — DTU (Kongens Lyngby, Denmark)' },
      { label: 'Waiver value & scope', value: 'Full 2-year MSc tuition waiver (EUR 16,000/yr = EUR 32,000); Autumn intake only' },
      { label: 'Mandatory deadline & rule', value: 'Apply by 15 January + separate personal statement on Bachelor’s academic record' },
      { label: 'Statutory exemptions', value: 'Permanent/qualifying Danish permit, EU dual citizenship, 9M child, §19(6) grant' },
    ],
    sections: [
      {
        headingEn: 'DTU non-EU/EEA MSc tuition fee waiver eligibility and 15 January rule',
        bodyEn:
          '**Technical University of Denmark (DTU)** awards a limited number of merit-based **tuition fee waivers** each year to newly admitted non-EU/EEA MSc students, covering the full two-year MSc tuition (**EUR 16,000 per year**, **EUR 32,000** total).\n\n- **Autumn intake only & strict 15 January deadline:** Waivers are **only offered for the Autumn intake** (not the Spring intake). Candidates must submit their MSc application by **15 January** even if a later general application deadline would otherwise apply.\n- **Mandatory separate academic personal statement:** Applicants must include a **separate personal statement** explicitly stating they are applying for the tuition fee waiver. DTU specifies this statement must focus on **Bachelor’s-level academic achievements** — not motivation for choosing DTU or the programme. Applications missing this separate statement are not considered for a waiver.\n- **Two-stage assessment & criteria:** Applications are first assessed for MSc admission through DTU’s normal process; admitted candidates are then assessed separately for waivers against **GPA or equivalent grades**, **standing of the Bachelor’s awarding university**, **research experiences or publications**, **relevant work experience**, **relevant teaching experience**, and **academic competition awards or extracurricular achievements**. If awarded, the waiver is formally granted once the admission offer is accepted.',
        sourceUrls: [
          'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/tuition-fee-waivers',
          'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/tuition-fees',
        ],
      },
      {
        headingEn: 'Statutory tuition exemptions, payment deadlines, and national funding agreements',
        bodyEn:
          'Non-EU/EEA MSc applicants who do not receive a waiver should verify whether they qualify for statutory Danish fee exemption or a national scholarship partner listed by DTU.\n\n- **Tuition payment & SIRI consequences:** Non-exempt non-EU/EEA students pay **EUR 16,000 per year** (first payment covers the full first year; third and fourth semesters may be paid semester by semester). Payment deadlines for newly admitted students are **1 May** (Autumn start) and **1 November** (Spring start); instalments and extensions are not permitted, and non-payment causes DTU to cancel enrolment and notify **SIRI**.\n- **Statutory fee exemptions:** Non-EU/EEA citizens are exempt from MSc tuition if they hold a **permanent Danish residence permit** or **time-limited permit with a possibility of permanent residence**, hold **dual citizenship** with an EU/EEA state, hold a **family reunification permit (9M, accompanying children only)** or **EU residence card**, study on a reciprocal exchange agreement, hold a **Danish government scholarship under Section 19(6) of the Danish Act on Universities**, or are children of workers from non-EU/EEA countries (upload a valid SIRI residence permit letter and residence card).\n- **External national funds listed by DTU:** DTU lists external national funding channels including **LPDP** (Indonesia — DTU is a foreign partner), **Bolashaq Presidential Scholarship** (Kazakhstan — DTU is a listed university), **COLFUTURO** (Colombia — loan up to USD 50,000 with 20%/40% waiver paths), **CONAPE** (Costa Rica — signed agreement), **R.D. Sethna Scholarship Fund** (India — merit loan scholarships), and **FIDERH** / **Fundacion Beca** (Mexico).\n\nThis guide provides general educational guidance, not Danish legal or immigration advice — verify active tuition rules and SIRI residence-permit regulations directly on dtu.dk and nyidanmark.dk.',
        sourceUrls: [
          'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/tuition-fees',
          'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/exemption-from-fees',
          'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for a DTU non-EU/EEA MSc tuition fee waiver for the Spring intake?',
        answerEn:
          'No. DTU states that tuition fee waivers for non-EU/EEA MSc students are only offered for the Autumn intake, and applicants must submit their application plus a separate academic-achievement personal statement by 15 January.',
      },
      {
        questionEn: 'What does a DTU MSc tuition fee waiver cover?',
        answerEn:
          'DTU’s merit-based tuition fee waiver covers the full two-year MSc tuition fee (EUR 16,000 per year, or EUR 32,000 total for non-EU/EEA students). It is formally granted once an admitted student accepts their offer of admission.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-dtu-denmark'],
    relatedCollegeSlugs: ['technical-university-of-denmark'],
    sources: [
      {
        label: 'DTU — Tuition Fee Waivers for Non-EU/EEA MSc Students (15 Jan & Statement Rule)',
        url: 'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/tuition-fee-waivers',
      },
      {
        label: 'DTU — MSc Tuition Fees (EUR 16,000/yr, EUR 32,000 Total & May 1 / Nov 1 Deadlines)',
        url: 'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/tuition-fees',
      },
      {
        label: 'DTU — Exemption from Application and Tuition Fees (SIRI Permits & §19(6))',
        url: 'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/exemption-from-fees',
      },
      {
        label: 'DTU — National Scholarships & Partner Funding (LPDP, Bolashaq, COLFUTURO, CONAPE)',
        url: 'https://www.dtu.dk/english/education/graduate/application-and-admission/fees-and-funding/scholarships',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'DTU Denmark tuition fee waiver non EU MSc 15 January',
      'Technical University of Denmark EUR 16000 tuition exemption',
    ],
  },

  // ── 5. Middle East — Curtin University Dubai ────────────────────────────────
  {
    slug: 'curtin-university-dubai-scholarships-and-phd-studentships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Curtin Dubai Scholarships & PhD Research Studentships',
    descriptionEn:
      'Curtin University Dubai merit & KHDA scholarships (Dubai Top Achievers), bursaries, and Fully Funded PhD Studentships (100% tuition + AUD 35,000/yr).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Curtin University Dubai (Dubai, United Arab Emirates)' },
      { label: 'PhD Research Studentship', value: '100% tuition + AUD 35,000/yr stipend (up to 3 yrs) + up to AUD 5,000/yr research' },
      { label: 'KHDA & full UG awards', value: 'Dubai Top Achievers (2 full/yr, all nationalities); Zafar Siddiqi (max 1/yr); Hamdan' },
      { label: 'Full-time vs need rule', value: 'Most merit awards require 75–100 credits/sem; Financial Aid Bursary allows part-time' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate, KHDA, and postgraduate merit and need-based awards',
        bodyEn:
          '**Curtin University Dubai** publishes an extensive portfolio of merit scholarships, KHDA government-partnered schemes, community grants, and need-based bursaries reviewed by the Campus Student Funding Committee (with Transnational Academic Group Middle East FZ LLC holding final authority).\n\n- **Flagship & KHDA full scholarships:** **Dubai Top Achievers Scholarship Program** (with the Government of Dubai and KHDA — **2 fully funded academic scholarships per year for 3 years**, open to students of all nationalities), **Hamdan Bin Mohammed Scholarship Program** (KHDA full academic scholarship for exceptional Emirati high-school graduates), and **Zafar Siddiqi Innovation and Enterprise Scholarship** (maximum 1 fully funded merit-based scholarship per year for an economically disadvantaged domestic or international student).\n- **Academic, STEM & identity grants:** **Women in STEM Scholarship** (high-achieving female undergraduates in Engineering, IT, Cyber Security, or Psychological Science), **The Junction Performing Arts Excellence Scholarship** (with The Junction, Alserkal Avenue), **Alumni Grant** (graduates with grade 6+ from any global Curtin campus joining a Curtin Dubai postgraduate taught programme), **Family Grant** (2+ immediate family members enrolled full-time), **Australian/UAE National Grant**, **Early Bird Bursary**, **Open Day grants**, and **Financial Aid Bursary** (need-based with documentary income/living-circumstance review).\n- **Application & load rules:** Candidates apply for funding using the university application form plus a supporting merit/need letter and must present original academic documents before the census date. Need-based funding permits part-time study, whereas most merit funding requires full-time enrolment (**75 or 100 credits per semester**).',
        sourceUrls: ['https://curtindubai.ac.ae/scholarships-and-financial-aid/'],
      },
      {
        headingEn: 'PhD Research Studentships and published tuition context',
        bodyEn:
          'At the doctoral level, Curtin University Dubai publishes two dedicated research funding tiers alongside its VAT-inclusive UAE tuition table.\n\n- **Fully Funded Research Studentships for PhD candidates:** Provides **100% tuition fee support**, an annual living stipend of **AUD 35,000** for up to **three years**, and up to **AUD 5,000 per year** in research support funding for approved project-related expenses. Studentships are awarded in competitive rounds **every six months**.\n- **Research Excellence Scholarship for PhD candidates:** Merit-based award offering up to **50% tuition fee support**.\n- **Published UAE tuition reference:** Curtin University Dubai’s tuition table lists **Doctor of Philosophy (PhD)** (4 years) at **up to AED 94,500 per year**, 12-month **Master of Artificial Intelligence** and **Master of Cyber Security** at **AED 84,000**, and a one-time **AED 3,500** registration fee (all tuition fees inclusive of VAT; incidental items such as textbooks and lab coats excluded). Flexible trimester payment plans (50% immediate + two 25% post-dated monthly instalments) are available upon documentary proof of need.\n\nThis guide provides general educational guidance, not UAE financial or immigration advice — confirm active funding rounds, KHDA eligibility, and UAE student residence visa rules directly on curtindubai.ac.ae.',
        sourceUrls: [
          'https://curtindubai.ac.ae/scholarships-and-financial-aid/',
          'https://curtindubai.ac.ae/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does Curtin University Dubai’s Fully Funded Research Studentship cover for PhD candidates?',
        answerEn:
          'Curtin University Dubai states that Fully Funded Research Studentships provide 100% tuition fee support, an annual living stipend of AUD 35,000 for up to three years, and up to AUD 5,000 per year for approved project-related research expenses, awarded in rounds every six months.',
      },
      {
        questionEn: 'Can part-time students receive scholarships or financial aid at Curtin University Dubai?',
        answerEn:
          'Curtin University Dubai notes that financial need-based funding (such as the Financial Aid Bursary) allows part-time study, whereas most merit-based funding requires full-time enrolment of 75 or 100 credits per semester.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['curtin-university-dubai-admission-guide'],
    relatedCollegeSlugs: ['curtin-university-dubai'],
    sources: [
      {
        label: 'Curtin University Dubai — Scholarships, Financial Aid Bursaries & PhD Studentships',
        url: 'https://curtindubai.ac.ae/scholarships-and-financial-aid/',
      },
      {
        label: 'Curtin University Dubai — Tuition Fees (VAT-Inclusive Master’s, PhD & AED 3,500 Registration)',
        url: 'https://curtindubai.ac.ae/tuition-fees/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Curtin University Dubai PhD studentship AUD 35000 Dubai Top Achievers',
      'Curtin Dubai scholarships financial aid bursary KHDA UAE',
    ],
  },

  // ── 6. Russia & CIS — Sechenov University ───────────────────────────────────
  {
    slug: 'sechenov-university-state-academic-and-postgraduate-stipends-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Sechenov University State & Postgraduate Stipends',
    descriptionEn:
      'Sechenov University State Academic, Enhanced (PGAS), Social, Aspirantura, and Ordinatura stipends for budget and quota international students.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Sechenov University — First Moscow State Medical University (Moscow, Russia)' },
      { label: 'Foreign quota eligibility', value: 'Full-time federal-budget foreign & stateless students eligible on equal terms (§1.4)' },
      { label: 'Federal base normatives', value: 'RUB 1,484 HE Academic; RUB 2,227 Social; RUB 2,921–7,012 Aspirantura; RUB 7,441 Ordinatura' },
      { label: 'Prep department & index', value: 'RUB 2,000/mo Prep Dept base (Res. 707); statutory bases indexed annually for inflation' },
    ],
    sections: [
      {
        headingEn: 'Stipend categories and foreign quota student eligibility',
        bodyEn:
          '**Sechenov University (First Moscow State Medical University)** administers student stipends and material support under **Federal Law No. 273-FZ ("On Education in the Russian Federation")**, **Ministry of Education and Science Order No. 1663**, and the university’s published **Regulation on Stipend Provision and Other Forms of Material Support**.\n\n- **Published stipend categories (§1.3):** **State Academic Stipends**, **Enhanced State Academic Stipends (PGAS)** for high-achieving full-time students, **State Social Stipends**, **State Stipends for Postgraduate (Aspirantura) and Medical Residency (Ordinatura) trainees**, **Presidential and Government of the Russian Federation Scholarships** (including priority-track awards under Resolution No. 854), **named scholarships**, **sponsor-appointed scholarships**, **Preparatory Department stipends**, and **doctoral stipends**.\n- **Foreign citizen and stateless student eligibility (§1.4):** Sechenov’s Stipend Regulation explicitly provides that **foreign citizens and stateless persons** studying full-time in core professional programmes funded by the **federal budget** — including within the **Russian Government quota** or under **international treaties** — receive State Academic Stipends and postgraduate/residency stipends on the same terms established for Russian citizens.\n- **University housing disclosure:** Sechenov’s statutory grants and student support disclosure also records **5 university dormitories** providing **2,614 spaces** across **1,091 residential rooms** alongside published dormitory fee orders for Russian and foreign students.',
        sourceUrls: [
          'https://www.sechenov.ru/sveden/grants/',
          'https://www.sechenov.ru/education/additional/Polozheniye_o_stipendialnom_obespechenii.pdf',
        ],
      },
      {
        headingEn: 'Federal statutory base normatives and annual inflation indexing',
        bodyEn:
          'Sechenov University’s stipend disclosure links directly to the Russian Government decrees setting the statutory base monthly normatives used to build each federal university’s stipend fund.\n\n- **Government Resolution No. 1390 statutory base normatives (RUB per month):** **Higher education State Academic Stipend** (Bachelor’s, Specialist, Master’s) — **RUB 1,484/month** (secondary vocational **RUB 539/month**); **Higher education State Social Stipend** — **RUB 2,227/month** (secondary vocational **RUB 809/month**); **Postgraduate (Aspirantura)** — **RUB 2,921/month** standard, or **RUB 7,012/month** in priority Ministry-designated fields; **Medical Residency (Ordinatura)** — **RUB 7,441/month**; and **Assistant-Internship** — **RUB 2,921/month**.\n- **Preparatory Department stipend (Government Resolution No. 707):** Sets the federal-budget statutory base stipend for Preparatory Department learners at federal higher education institutions at **RUB 2,000/month**.\n- **Annual inflation indexing & active payouts (§1.5–§1.6):** Sechenov’s Regulation confirms that federal stipend normatives are **indexed for inflation** and actual monthly university payouts are set by Sechenov University in consultation with the student council and student trade union within the federal stipend fund — students on self-funded contract places are not covered by federal-budget stipends.\n\nThis guide provides general educational guidance, not Russian legal or financial advice — confirm current indexed monthly stipend orders, PGAS criteria, and Russian Government quota rules directly on sechenov.ru/sveden/grants/.',
        sourceUrls: [
          'https://www.sechenov.ru/education/additional/Polozheniye_o_stipendialnom_obespechenii.pdf',
          'https://www.sechenov.ru/upload/medialibrary/cf3/PP1390.pdf',
          'https://www.sechenov.ru/upload/medialibrary/f48/PP707.pdf',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students at Sechenov University receive Russian state academic stipends?',
        answerEn:
          'Yes, if they study full-time on federally budget-funded places — including under the Russian Government quota or international treaties. Section 1.4 of Sechenov University’s Stipend Regulation grants eligible foreign and stateless budget students State Academic and postgraduate/residency stipends on the same terms as Russian citizens.',
      },
      {
        questionEn: 'Are the Resolution No. 1390 ruble figures the final current monthly payouts at Sechenov?',
        answerEn:
          'No. Resolution No. 1390 sets the federal statutory base normatives (such as RUB 1,484 for higher-education academic stipends and RUB 7,441 for Ordinatura), which Section 1.5 of Sechenov’s Regulation notes are indexed for inflation and updated by university stipend orders; check active orders on sechenov.ru/sveden/grants/.',
      },
    ],
    relatedExamSlugs: ['torfl'],
    relatedGuideSlugs: ['sechenov-university-admission-guide'],
    relatedCollegeSlugs: ['sechenov-university'],
    sources: [
      {
        label: 'Sechenov University — Statutory Grants, Stipends & Dormitory Disclosure (sveden/grants)',
        url: 'https://www.sechenov.ru/sveden/grants/',
      },
      {
        label: 'Sechenov University — Regulation on Stipend Provision and Material Support (PDF)',
        url: 'https://www.sechenov.ru/education/additional/Polozheniye_o_stipendialnom_obespechenii.pdf',
      },
      {
        label: 'Russian Government Resolution No. 1390 — Federal Stipend Fund Normatives (PDF via Sechenov)',
        url: 'https://www.sechenov.ru/upload/medialibrary/cf3/PP1390.pdf',
      },
      {
        label: 'Russian Government Resolution No. 707 — Preparatory Department Stipend Normative (PDF via Sechenov)',
        url: 'https://www.sechenov.ru/upload/medialibrary/f48/PP707.pdf',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Sechenov University state academic stipend PGAS Ordinatura Aspirantura',
      'Sechenov University foreign quota scholarship Russia Moscow',
    ],
  },

  // ── 7. USA — The University of Texas at El Paso (UTEP) ──────────────────────
  {
    slug: 'utep-excellence-presidential-and-paydirt-promise-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UTEP Excellence, Presidential & Paydirt Promise Aid',
    descriptionEn:
      'UTEP ScholarMine scholarships (Excellence USD 8,000–32,000, Presidential full COA, Mining Engineering) for US & international seniors + Paydirt Promise.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & portal', value: 'The University of Texas at El Paso — UTEP (ScholarMine opens October 1)' },
      { label: 'US & international merit', value: 'Excellence USD 8,000–32,000; Presidential full COA + housing; Mining Engg (Jan 31)' },
      { label: 'Texas resident full awards', value: 'Terry Foundation (full COA); Miguel A. Loya Engg (full COA + stipend; Jan 11)' },
      { label: 'Paydirt Promise & TASFA', value: '100% UG tuition & fees for Texas residents <= USD 100,000 income; FAFSA / TASFA Oct 1' },
    ],
    sections: [
      {
        headingEn: 'ScholarMine flagship scholarships for U.S. and international high school seniors',
        bodyEn:
          '**The University of Texas at El Paso (UTEP)** centralises institutional scholarship applications in **ScholarMine** (utep.edu/scholarmine), which opens annually on **October 1**.\n\n**Open to both U.S. and international high school seniors (deadline January 31):**\n\n- **UTEP Excellence Scholarship:** **USD 8,000 to USD 32,000**, divided over four years.\n- **UTEP Presidential Scholarship:** Covers **full cost of attendance** after other grants and scholarships, including **living on campus at no cost**.\n- **Mining Engineering Scholarship:** **USD 5,000** awarded upon admission plus **USD 8,000 to USD 32,000** divided over four years and **on-campus housing support** for incoming Mining Engineering majors.\n\n**Open to U.S. citizen and permanent resident Texas high school seniors (deadline January 11):**\n\n- **Terry Foundation Scholarship:** Covers full cost of attendance after other grants and scholarships, free on-campus housing, and paid study abroad opportunities.\n- **Miguel A. Loya Engineering Scholarship:** Covers full cost of attendance plus a monthly stipend, free on-campus housing, paid study abroad, and an honors graduation bonus of **up to USD 30,000** for engineering majors.\n\n**Donor endowed scholarships:** UTEP also awards hundreds of donor-funded scholarships to new, continuing, and transfer students across majors, with recipients selected by **April 15**.',
        sourceUrls: ['https://www.utep.edu/paying-for-college/'],
      },
      {
        headingEn: 'The Paydirt Promise, grants, and FAFSA vs TASFA financial aid',
        bodyEn:
          'Alongside competitive ScholarMine awards, UTEP highlights need-based grants and Texas tuition coverage where nearly **8 out of 10** undergraduate financial aid applicants receive grants or scholarships.\n\n- **The Paydirt Promise (automatic consideration):** Covers **100% of undergraduate tuition and fees** for **Texas resident** students with an annual family income of **USD 100,000 or less** through combined federal, state, and institutional grants and scholarships. Recipients must enrol in at least **9 credit hours** each fall and spring and earn **21 credits per year** with a **2.0 GPA or higher**.\n- **Need-based grants & student employment:** Eligible students may also qualify for the **Miner Success Grant** (for full-time Paydirt Promise recipients needing books, supplies, and housing help), **TEXAS Grant** (up to **USD 5,000/year**), **Federal Pell Grant** (up to **USD 7,395/year**), **Federal SEOG** (up to **USD 1,000/year**), and part-time campus employment via Handshake (up to **USD 9,500/year**).\n- **FAFSA vs TASFA (both open October 1):** U.S. citizens and eligible permanent residents with a Social Security Number file **FAFSA** (studentaid.gov) for federal, state, and institutional aid; **international, DACA, and DREAMer students** ineligible for federal aid may file the **Texas Application for State Financial Aid (TASFA)** at highered.texas.gov for state and institutional aid.\n\nThis guide provides general educational guidance, not U.S. financial, tax, or immigration advice — confirm active deadlines, Texas residency rules, and scholarship terms directly on utep.edu/paying-for-college/.',
        sourceUrls: ['https://www.utep.edu/paying-for-college/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply for UTEP’s Excellence and Presidential Scholarships?',
        answerEn:
          'Yes. UTEP states that the UTEP Excellence Scholarship (USD 8,000–USD 32,000 over four years), the UTEP Presidential Scholarship (full cost of attendance plus free on-campus housing), and the Mining Engineering Scholarship are open to both U.S. and international high school seniors via ScholarMine by January 31.',
      },
      {
        questionEn: 'Who qualifies for UTEP’s Paydirt Promise tuition-free programme?',
        answerEn:
          'UTEP states that the Paydirt Promise covers 100% of tuition and fees for undergraduate Texas residents with annual family income of USD 100,000 or less who apply for financial aid, enrol in at least 9 credit hours each fall and spring, and earn 21 credits per year with a 2.0+ GPA.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl'],
    relatedGuideSlugs: ['university-of-texas-at-el-paso-admission-guide'],
    relatedCollegeSlugs: ['university-of-texas-at-el-paso'],
    sources: [
      {
        label: 'UTEP — Paying for College (ScholarMine Merit Awards, Paydirt Promise, FAFSA & TASFA)',
        url: 'https://www.utep.edu/paying-for-college/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'UTEP Excellence Scholarship Presidential Scholarship ScholarMine Jan 31',
      'UTEP Paydirt Promise USD 100000 TASFA Mining Engineering Scholarship',
    ],
  },

  // ── 8. East & Southeast Asia — Kumamoto University ──────────────────────────
  {
    slug: 'kumamoto-university-tuition-exemption-and-mext-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Kumamoto University Tuition Exemption & Scholarships',
    descriptionEn:
      'Kumamoto University tuition exemption, AY 2027 JPY 4.25M income support expansion, MEXT stipends (JPY 117,000–145,000/mo), JASSO, and private funds.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Kumamoto University (Kurokami, Chuo-ku, Kumamoto, Japan)' },
      { label: 'Institutional exemption', value: 'Full or half tuition exemption (apply ~Feb full year / ~Jul 2nd sem; regular students only)' },
      { label: 'AY 2027 support expansion', value: 'Tuition revises JPY 535,800 -> JPY 594,600; increase waived up to JPY 4.25M income' },
      { label: 'MEXT, JASSO & foundations', value: 'MEXT JPY 117k–145k/mo; JASSO JPY 48k/mo; CWAJ JPY 2M/yr; Honjo JPY 180k–230k/mo' },
    ],
    sections: [
      {
        headingEn: 'Institutional tuition fee exemption and AY 2027 support expansion',
        bodyEn:
          '**Kumamoto University** operates an institutional **Tuition Fee Exemption** system for regular degree-seeking students facing financial difficulty and has announced expanded fee-increase protection alongside its **2027 academic year** tuition revision.\n\n- **Tuition Fee Exemption rules:** **Full** or **half** exemptions are offered for the academic year following entrance (exemption is competitive and not guaranteed). Application windows open around **February** for the full academic year and around **July** for the second semester through the Student Life Division. **Research students and non-regular students are not eligible** to apply.\n- **AY 2027 tuition revision & support expansion:** From **AY 2027**, annual tuition for Undergraduate and Graduate regular students revises from **JPY 535,800** to **JPY 594,600** (+JPY 58,800; Special Education and Yogo Teacher Training courses revise from **JPY 273,900** to **JPY 303,900**; entrance exam and admission fees remain unchanged). To protect lower-income students, Kumamoto University waives the AY 2027 increase for households receiving 1/3 or 2/3 reductions under Japan’s **National Higher Education Study Support System** AND expands its own institutional household income threshold from **JPY 3.8 million** to **JPY 4.25 million or below** (covering newly eligible undergraduate and graduate households).',
        sourceUrls: [
          'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/',
          'https://www.kumamoto-u.ac.jp/whatsnew/koho/4r8b66/260630zyugyouryou',
        ],
      },
      {
        headingEn: 'Japanese Government (MEXT), JASSO, and private foundation scholarships',
        bodyEn:
          'International applicants admitted to Kumamoto University can also pursue national and private foundation awards documented on the university’s prospective student portal.\n\n- **Japanese Government (MEXT) Scholarships (Embassy or University Recommendation):** Monthly stipends published by Kumamoto University are **JPY 145,000** (Doctoral students), **JPY 144,000** (Master’s students), **JPY 143,000** (Non-regular Research and Teacher Training students), and **JPY 117,000** (Undergraduate and Japanese Studies students). Kumamoto also participates in Phase 3 of the **Korea-Japan Joint Government Scholarship Program** (expanded since 2020 to graduate students across fields beyond science and engineering).\n- **JASSO Monbukagakusho Honors Pre-arrival Reservation:** Provides **JPY 48,000 per month** for **6 or 12 months** to privately financed international students entering regular graduate programmes via pre-arrival admission with official graduate-school recommendation.\n- **Private foundation awards listed by Kumamoto University:** **College Women’s Association of Japan (CWAJ)** (**JPY 2,000,000/year**, female graduate students, apply July–early October), **Japan-Taiwan Exchange Association Scholarship** (**JPY 144,000–JPY 145,000/month**, privately funded Taiwanese graduate students in Japan, apply September–late October), and **Honjo International Scholarship Foundation** (**JPY 230,000/month** for 1–2 years, **JPY 210,000/month** for 3 years, or **JPY 180,000/month** for 4–5 years, Master’s and Doctoral students, apply September–October).\n\nThis guide provides general educational guidance, not Japanese financial or immigration advice — confirm active application calendars, income-exemption documentation, and visa rules directly on kumamoto-u.ac.jp.',
        sourceUrls: [
          'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/before/',
          'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/other/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are research or non-regular students eligible for Kumamoto University’s Tuition Fee Exemption?',
        answerEn:
          'No. Kumamoto University explicitly states on its prospective student fees page that research students and non-regular students are not eligible to apply for institutional full or half tuition fee exemption.',
      },
      {
        questionEn: 'How is Kumamoto University supporting lower-income students when AY 2027 tuition rises to JPY 594,600?',
        answerEn:
          'Kumamoto University announced it will waive the JPY 58,800 increase for National Higher Education Study Support System (1/3 and 2/3) households and raise its own institutional support threshold from JPY 3.8 million to JPY 4.25 million annual household income across undergraduate and graduate students.',
      },
    ],
    relatedExamSlugs: ['eju', 'ielts', 'toefl'],
    relatedGuideSlugs: ['kumamoto-university-admission-guide'],
    relatedCollegeSlugs: ['kumamoto-university'],
    sources: [
      {
        label: 'Kumamoto University — Prospective Student Fees & Tuition Fee Exemption Rules',
        url: 'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/',
      },
      {
        label: 'Kumamoto University — AY 2027 Tuition Revision & JPY 4.25M Support Expansion Notice',
        url: 'https://www.kumamoto-u.ac.jp/whatsnew/koho/4r8b66/260630zyugyouryou',
      },
      {
        label: 'Kumamoto University — Japanese Government (MEXT) & JASSO Scholarships',
        url: 'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/before/',
      },
      {
        label: 'Kumamoto University — Private Foundation Scholarships (CWAJ, Honjo & JTEA)',
        url: 'https://ewww.kumamoto-u.ac.jp/en/prospective/fees/other/',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'Kumamoto University tuition fee exemption AY 2027 JPY 594600 JPY 4.25 million',
      'Kumamoto University MEXT JASSO Honjo CWAJ scholarships Japan',
    ],
  },

  // ── 9. India — IIT Delhi ────────────────────────────────────────────────────
  {
    slug: 'iit-delhi-mcm-donor-scholarships-and-phd-assistantships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Delhi MCM Donor Scholarships & PhD Assistantships',
    descriptionEn:
      'IIT Delhi donor Merit-Cum-Means undergraduate scholarships (INR 22,500–INR 1,00,000) and full-time PhD Teaching Assistantships (INR 31,000–35,000/mo).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & campus', value: 'Indian Institute of Technology Delhi — IIT Delhi (Hauz Khas, New Delhi, India)' },
      { label: 'UG donor MCM catalogue', value: '125 listed donor awards (examples INR 22,500–INR 1,00,000; JEE Adv & income criteria)' },
      { label: 'PhD Teaching Assistantship', value: 'INR 31,000/month (first 2 yrs) -> INR 35,000/month (next 2 yrs; 8 hrs/wk TA duty)' },
      { label: 'PhD extension & travel', value: '5th-year extension subject to review; conference travel support per institute norms' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate Merit-Cum-Means (MCM) and donor scholarships',
        bodyEn:
          '**Indian Institute of Technology Delhi (IIT Delhi)** publishes an official **125-award Donor Scholarships catalogue** administered primarily on **Merit-Cum-Means (MCM)**, **JEE (Advanced) rank**, academic department, parental income ceilings, and semester CGPA/SGPA renewal standards.\n\n- **INR 1,00,000 donor awards (selected published examples):** **Budhwanti Mrig Memorial Educational Scholarships** (2 first-year female B.Tech./Dual Degree students, MCM + JEE Advanced rank, family income **INR 5–9 lakh** paying full tuition, renewable with **CGPA 7.0+**), **1968 Electrical Batch Endowment Scholarship** (2 first-year B.Tech. students with lowest family income and highest JEE Advanced rank, awarded afresh each year), **Nikunj Agarwal Scholarship** (3rd-year B.Tech./Dual Degree Mathematics & Computing, **CGPA 7.0+**, family income up to **INR 12 lakh**, paying full tuition and not on a Vidhya Laxmi loan), **Shri Surendra Narayan Scholarship** (2nd-year Electrical Engineering B.Tech., income **INR 5–10 lakh**, paying 100% tuition, renewable 3 years with **CGPA 6.0**), and **Nirmal Prasad Jain Scholarship** (2nd-year B.Tech., income **INR 5–10 lakh**, renewable 3 years with **CGPA 6.0**).\n- **Additional published undergraduate donor tiers:** **Buti Foundation Scholarship** (**INR 45,000**, 1st-year B.Tech., income up to **INR 8 lakh**, renewable **CGPA 8.0**), **Kalpna Chawla Scholarship** (**INR 35,000 / INR 25,000**), **Bhatia Scholarship** (**INR 30,000**, income up to **INR 8 lakh**, **CGPA 8.0**), **INR 25,000** awards including **ABB** (2nd-year Electrical Power & Automation), **Bina Dewan Singh** (1st-year UG, income up to **INR 6 lakh**), **Gyan** & **IITDAA** (1st-year UG, income up to **INR 4.5 lakh**, **CGPA 7.5** & 22 credits), **CS&E 1998 Batch** (2nd-year CSE, non-stackable with other MCM), and **Gobind H. Keswani** (income up to **INR 5 lakh**, non-waiver students), plus **G.S. Bhasin Scholarship** (**INR 22,500**, Chemical Engineering, income up to **INR 5 lakh**).',
        sourceUrls: ['https://academics.iitd.ac.in/wp-content/uploads/2024/11/scholarships.pdf'],
      },
      {
        headingEn: 'Full-time PhD Teaching Assistantships and conference support',
        bodyEn:
          'For full-time doctoral scholars holding a **B.E., B.Tech., M.Sc., M.Tech., or equivalent qualification**, IIT Delhi’s Financial Aid portal publishes structured **Teaching Assistantship (TA)** stipends.\n\n- **Published monthly TA stipends:** **INR 31,000 per month** during the **first 2 years of registration**, rising to **INR 35,000 per month** during the **next 2 years of registration**.\n- **Academic duty & fifth-year extension:** Teaching Assistants perform **8 hours per week** of academic duty (excluding their own research work), assisting faculty with course content development, tutorials, and grading. Fellowship extension into the **fifth year** is granted strictly on the basis of academic work review.\n- **Conference travel support:** Full-time doctoral students are also eligible for financial support to attend national and international conferences in accordance with IIT Delhi institute norms.\n\nThis guide provides general educational guidance, not financial or legal advice — confirm active donor scholarship portals, income-verification affidavits, and Ministry/Institute doctoral fellowship revisions directly on iitd.ac.in.',
        sourceUrls: ['https://home.iitd.ac.in/financial-aid.php'],
      },
    ],
    faqs: [
      {
        questionEn: 'What Teaching Assistantship stipend does IIT Delhi list for full-time PhD students?',
        answerEn:
          'IIT Delhi’s Financial Aid page lists INR 31,000 per month for the first two years of registration and INR 35,000 per month for the next two years (with 8 hours per week of academic TA duty excluding research), with fifth-year extension subject to review.',
      },
      {
        questionEn: 'Are IIT Delhi undergraduate donor scholarships open to students already receiving full tuition waivers?',
        answerEn:
          'Eligibility varies by donor deed. Several INR 1,00,000 awards (such as Budhwanti Mrig, Nikunj Agarwal, Shri Surendra Narayan, and Nirmal Prasad Jain) specifically target students required to pay 100% tuition within INR 5–12 lakh parental income bands, while others (such as G.S. Bhasin and Gobind H. Keswani) explicitly exclude students availing external tuition fee support.',
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'gate'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-delhi'],
    relatedCollegeSlugs: ['iit-delhi'],
    sources: [
      {
        label: 'IIT Delhi Academics — List of 125 Donor & MCM Scholarships (PDF)',
        url: 'https://academics.iitd.ac.in/wp-content/uploads/2024/11/scholarships.pdf',
      },
      {
        label: 'IIT Delhi — Full-Time Doctoral Financial Aid & Teaching Assistantships',
        url: 'https://home.iitd.ac.in/financial-aid.php',
      },
    ],
    lastVerified: '2026-12-16',
    keywords: [
      'IIT Delhi donor scholarships MCM INR 100000 JEE Advanced',
      'IIT Delhi PhD Teaching Assistantship INR 31000 INR 35000',
    ],
  },
];

const WAVE37A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-bangor-university': [
    'bangor-university-international-scholarships-guide',
  ],
  'thompson-rivers-university-admission-guide': [
    'thompson-rivers-university-entrance-and-graduate-scholarships-guide',
  ],
  'southern-institute-of-technology-admission-guide': [
    'southern-institute-of-technology-zero-fees-scholarships-guide',
  ],
  'how-to-get-admission-in-dtu-denmark': [
    'dtu-denmark-non-eu-msc-tuition-fee-waivers-guide',
  ],
  'curtin-university-dubai-admission-guide': [
    'curtin-university-dubai-scholarships-and-phd-studentships-guide',
  ],
  'sechenov-university-admission-guide': [
    'sechenov-university-state-academic-and-postgraduate-stipends-guide',
  ],
  'university-of-texas-at-el-paso-admission-guide': [
    'utep-excellence-presidential-and-paydirt-promise-scholarships-guide',
  ],
  'kumamoto-university-admission-guide': [
    'kumamoto-university-tuition-exemption-and-mext-scholarships-guide',
  ],
  'how-to-get-admission-in-iit-delhi': [
    'iit-delhi-mcm-donor-scholarships-and-phd-assistantships-guide',
  ],
};

export function applyWave37AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE37A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-16'
      ? { contentUpdated: '2026-12-16' }
      : {}),
  };
}
