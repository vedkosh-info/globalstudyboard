import type { Guide } from '@/lib/guides';

/**
 * Wave 18A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Southampton Presidential Bursaries (Southampton, England)
 *   2. europe              — University of Amsterdam Merit Scholarship — AMS (Amsterdam, Netherlands)
 *   3. canada              — Dalhousie University General Entrance & Separate-Application Awards (Halifax, Nova Scotia)
 *   4. usa                 — Claremont McKenna College McKenna Achievement Awards (Claremont, California)
 *   5. australia-nz        — UWA Global Excellence Scholarship (Perth, Australia)
 *   6. middle-east         — American University in Dubai (AUD) Sheikh Mohammed Bin Rashid & Merit Scholarships (Dubai, UAE)
 *   7. east-southeast-asia — Tohoku University International Excellence Scholarship (Sendai, Japan)
 *   8. russia              — SPbPU Russian Government Quota Scholarship & Arrival Procedures (St. Petersburg, Russia)
 *   9. india               — IIT Kanpur Merit-cum-Means (MCM) & Institute Scholarships (Kanpur, India)
 *
 * Every award amount, GPA/grade bar, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-13.
 */
export const WAVE18A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Southampton Presidential Bursaries ────
  {
    slug: 'university-of-southampton-presidential-bursaries-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Southampton Presidential Bursaries Guide',
    descriptionEn:
      'Official guide to University of Southampton Presidential Bursaries for international PhD researchers: UK-to-international fee difference, first-class degree bar, and faculty nomination.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Southampton Doctoral College, Southampton, England, UK' },
      { label: 'Award value', value: 'Fee reduction covering the exact difference between UK and international PhD tuition fees' },
      { label: 'Academic & intake criteria', value: 'First-class undergraduate degree (or equivalent), accepted PhD offer, programme start between published August–January window' },
      { label: 'Application route', value: 'No separate student application — Faculty applies to the Doctoral College on a first-come, first-served basis by programme application date' },
    ],
    sections: [
      {
        headingEn: 'How the Southampton Presidential Bursary bridges international PhD fees',
        bodyEn:
          'The **University of Southampton Presidential Bursaries** support international postgraduate researchers (PhD candidates) demonstrating exceptional academic performance. Rather than issuing a cash living stipend, the bursary operates as a **tuition fee reduction** funding the **difference between UK and international tuition fees** for eligible overseas doctoral candidates.\n\n- **Academic standard:** Candidates must hold (or meet the equivalent of) a **first-class undergraduate degree** and hold an **accepted offer** for an eligible PhD programme at Southampton.\n- **Start-date window:** The bursary page lists eligible programme starts across the published August–January intake window (citing **1 August 2027 to 31 January 2028** under Overview/Eligibility and **1 August 2026 to 31 January 2028** under How to apply — confirm the exact intake window applicable to your offer with the Doctoral College).\n- **Country scope:** Open to international candidates across the broad eligible-countries list published directly on the Presidential Bursaries page.',
        sourceUrls: [
          'https://www.southampton.ac.uk/study/fees-funding/scholarships/presidential-bursaries',
        ],
      },
      {
        headingEn: 'First-come, first-served faculty nomination and broader Southampton funding',
        bodyEn:
          'Applicants **do not submit a separate scholarship form** for a Presidential Bursary. If you meet the eligibility criteria after applying for and accepting an eligible PhD offer, **your Faculty applies to the Doctoral College on your behalf** and notifies you by email. Because the bursary carries **no fixed closing date** and is awarded on a **first-come, first-served basis determined by the date you submit your PhD programme application**, submitting your doctoral application early directly strengthens consideration (enquiries: **DoctoralCollege-Admissions@soton.ac.uk**).\n\n- **Check living-cost and remaining-fee funding:** Because the bursary covers the gap between overseas and UK fees rather than full maintenance costs, international PhD candidates must budget for the remaining UK-rate fee and living expenses.\n- **Other Southampton awards:** Undergraduate, postgraduate, international, and sports candidates can also browse active schemes on Southampton’s central scholarship portal.\n\nThis guide is general educational information, not financial or UK immigration advice — always confirm current PhD fee bands, bursary availability, and UKVI Student visa financial-evidence rules on southampton.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.southampton.ac.uk/study/fees-funding/scholarships/presidential-bursaries',
          'https://www.southampton.ac.uk/study/fees-funding/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate application form for the University of Southampton Presidential Bursary?',
        answerEn:
          'No. The University of Southampton states that no separate bursary application is required; if you hold a first-class equivalent degree and accept an eligible PhD offer, your Faculty applies to the Doctoral College on your behalf on a first-come, first-served basis.',
        sourceUrls: ['https://www.southampton.ac.uk/study/fees-funding/scholarships/presidential-bursaries'],
      },
      {
        questionEn: 'Does the Southampton Presidential Bursary pay all international PhD tuition and living costs?',
        answerEn:
          'No. It is a fee reduction that funds the difference between UK and international tuition fees, leaving recipients responsible for covering the UK-level fee portion and living costs through other sources or studentships.',
        sourceUrls: ['https://www.southampton.ac.uk/study/fees-funding/scholarships/presidential-bursaries'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-southampton', 'solent-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-southampton', 'solent-university-admission-guide'],
    sources: [
      { label: 'University of Southampton — Presidential Bursaries (Eligibility, Value & Faculty Nomination)', url: 'https://www.southampton.ac.uk/study/fees-funding/scholarships/presidential-bursaries' },
      { label: 'University of Southampton — Scholarships Overview Portal', url: 'https://www.southampton.ac.uk/study/fees-funding/scholarships' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['University of Southampton Presidential Bursary', 'Southampton PhD international fee reduction', 'Doctoral College bursary UK'],
  },

  // ── 2. Europe — University of Amsterdam Merit Scholarship (AMS) ───────────
  {
    slug: 'university-of-amsterdam-merit-scholarship-ams-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'University of Amsterdam Merit Scholarship (AMS) Guide',
    descriptionEn:
      'Official guide to the University of Amsterdam Merit Scholarship (AMS) for non-EU/EEA Master’s students: €26,125 Science grant, 15 January deadline, top-10% GPA bar, and monthly payouts.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Amsterdam (UvA) Faculties & Graduate Schools, Amsterdam, Netherlands' },
      { label: 'Target group', value: 'Outstanding non-EU/EEA (non-Swiss) degree applicants ineligible for Dutch DUO grants/loans or EEA statutory fees' },
      { label: 'Published Science award (Sep 2027)', value: '1 AMS award of €26,125 paid in monthly instalments (not an upfront tuition waiver); deadline 15 January' },
      { label: 'Academic benchmark (Science)', value: 'Top 10% of graduating class (generally GPA 3.5/4.0 US, 1st-class honours UK, or 8+/10 Dutch), degree completed <= 3 years ago' },
    ],
    sections: [
      {
        headingEn: 'Faculty-administered AMS structure and eligibility for non-EU/EEA applicants',
        bodyEn:
          'The **Amsterdam Merit Scholarship (AMS)** is the **University of Amsterdam’s (UvA)** merit grant for outstanding **non-EU/EEA** degree applicants. Rather than running a single university-wide pool, UvA administers the AMS separately through its **Graduate Schools and Faculties** — spanning **Child Development and Education**, **Communication Science**, **Economics and Business**, **Humanities**, **Law**, **Medicine**, **Psychology**, **Science**, and **Social Sciences** — each publishing its own deadlines, selection criteria, and application instructions.\n\n- **Core eligibility across UvA:** Applicants must hold a **non-EU/EEA passport** and have applied for a degree programme at UvA. Specific criteria are set per faculty — for example, the Faculty of Science specifies non-Swiss nationality, first-time MSc admission at UvA, ineligibility for Dutch **DUO** study grants/loans and the reduced EEA statutory tuition fee, and holding no other full-coverage scholarship for the same study period.\n- **Where to apply:** Applications are submitted directly to the **Admissions Office of the relevant Graduate School**, not through a central university form.',
        sourceUrls: [
          'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/amsterdam-merit-scholarship',
          'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/science',
        ],
      },
      {
        headingEn: 'Faculty of Science benchmark: €26,125 September 2027 grant, 15 January cutoff & payment mechanics',
        bodyEn:
          'UvA’s **Faculty of Science** illustrates how competitive and tightly structured a single faculty AMS allocation is for **September 2027** entry:\n\n- **Single allocation & payout model:** Only **one AMS of €26,125** is awarded for the September 2027 Science intake. Crucially, the AMS **cannot be used as an upfront tuition fee waiver** — recipients still pay the full institutional tuition fee (monthly instalments are available) while receiving the **€26,125 grant in monthly instalments**.\n- **Deadline & timeline:** The application deadline is **15 January**, selection takes place in **March**, and candidates are notified in **April**.\n- **Academic & document criteria:** Applicants must have completed their previous academic programme **no longer than 3 years ago**, rank in the **top 10% of their class** (generally **3.5/4.0 US GPA**, **1st-class honours UK**, or **8+/10 Dutch scale**), submit a **motivation letter (maximum 500 words)**, demonstrate sufficient funds for all remaining expenses, and comply with Dutch visa rules.\n\nThis guide is general educational information, not Dutch immigration or DUO legal advice — confirm active faculty AMS allocations, institutional tuition rates, and Dutch residence-permit proof on uva.nl and ind.nl.',
        sourceUrls: [
          'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/science',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Amsterdam Merit Scholarship waive tuition fees upfront at the University of Amsterdam?',
        answerEn:
          'No. On its Faculty of Science AMS page, UvA explicitly states that the scholarship cannot be used as a tuition fee waiver; recipients pay full tuition (with a monthly instalment option) while receiving the grant in monthly instalments.',
        sourceUrls: ['https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/science'],
      },
      {
        questionEn: 'When is the University of Amsterdam Faculty of Science AMS deadline for September 2027 entry?',
        answerEn:
          'The Faculty of Science AMS application deadline is 15 January, with selection in March and notification in April; other UvA faculties set their own AMS deadlines on their Graduate School pages.',
        sourceUrls: [
          'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/science',
          'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/amsterdam-merit-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-amsterdam'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-amsterdam'],
    sources: [
      { label: 'University of Amsterdam — Amsterdam Merit Scholarships (AMS) Overview & Participating Faculties', url: 'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/amsterdam-merit-scholarship' },
      { label: 'University of Amsterdam — Faculty of Science AMS (€26,125 Sep 2027, 15 January Deadline & Top-10% Rules)', url: 'https://www.uva.nl/en/education/fees-and-funding/masters-scholarships-and-loans/science' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Amsterdam Merit Scholarship AMS', 'UvA non-EU scholarship 2027', 'University of Amsterdam Science AMS 26125'],
  },

  // ── 3. Canada — Dalhousie University General Entrance & Separate Awards ───
  {
    slug: 'dalhousie-university-general-entrance-awards-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Dalhousie University General Entrance Awards Guide',
    descriptionEn:
      'Official 2027–28 guide to Dalhousie University entrance awards: 2,000+ scholarships ($1K–$80K), 15 February 2027 General Entrance deadline, 80% / 26 IB baseline, and 1 March faculty awards.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Dalhousie University, Halifax & Truro, Nova Scotia, Canada (domestic & international Fall entrants)' },
      { label: 'Scale & value range', value: '2,000+ entrance awards yearly ranging approximately CAD 1,000 to CAD 80,000 (one-time or renewable up to 4 years)' },
      { label: '2027–28 General Entrance dates', value: 'Opens 1 October 2026; deadline 15 February 2027 (CAD 70 admission fee + official first-semester transcript / NS or OUAC ID)' },
      { label: 'Baseline & separate awards', value: 'Typically 80% five-course average or 26 predicted IB points; separate 1 March deadlines for Computer Science, Leacross Women in Tech, Performing Arts & Harrison McCain' },
    ],
    sections: [
      {
        headingEn: '2027–2028 General Entrance Award application: 15 February 2027 deadline & eligibility',
        bodyEn:
          '**Dalhousie University** distributes **more than 2,000 entrance awards each year**, spanning approximately **CAD 1,000 to CAD 80,000** (either one-time or renewable for up to four years) across merit scholarships, need-based bursaries, and hybrid awards combining academic achievement, leadership, extracurricular involvement, community service, financial need, and cultural identity.\n\n- **Who is eligible:** **Domestic and international** direct-from-high-school applicants (plus gap-year or mature applicants with **no transferable post-secondary study**) starting in the **Fall term** who typically hold an **80% average** across their five programme-required courses or **26 predicted/anticipated IB points** (transfer students are generally ineligible, except Maritime Indigenous Black and First Nations applicants considered for the FNIB Scholarship, where admission average is not weighed).\n- **2027–28 timeline & required documents:** The General Entrance Award application opens **1 October 2026** and closes **15 February 2027**. Before that deadline, applicants must submit an undergraduate admission application (with the **CAD 70** admission fee if not yet admitted), complete the **General Entrance Award application** inside the Dalhousie application portal, and ensure official **Grade 12 first-semester transcripts** (sent directly by the school to **admissions.documents@dal.ca**, or automatically via an **OUAC** or **Nova Scotia Student ID** number) reach Admissions. Dalhousie notes that awards are decided on first-semester final grades and are not reassessed on later marks.',
        sourceUrls: [
          'https://www.dal.ca/admissions/scholarships-financial-aid/scholarships/future-undergraduate-student-awards.html',
        ],
      },
      {
        headingEn: 'Separate-application scholarships with 1 March deadlines and national STEM awards',
        bodyEn:
          'Alongside the single-form General Entrance Award pool, Dalhousie highlights several major undergraduate entrance awards that require a **separate application** (typically closing **1 March**):\n\n- **Schulich Leader Scholarships (CAD 120,000 Engineering / CAD 100,000 Science, Technology & Math):** Awarded to Canadian high-school entrants in STEM programmes based on academic merit, leadership, and financial need through the national Schulich Leader nomination process.\n- **Faculty of Computer Science awards (1 March deadline):** **Bachelor of Computer Science / Bachelor of Applied Computer Science Entrance Scholarships** (up to **CAD 5,000** each for direct high-school entrants) and the **Leacross Women in Technology Entrance Scholarship** (**CAD 10,000 over 2 years** for Canadian and international BCS/BACS applicants, with preference for applicants identifying as female).\n- **Fountain Performing Arts Undergraduate Scholarships (CAD 24,000; CAD 6,000/year, 1 March deadline):** For direct high-school Music or Theatre entrants via the Fountain School of Performing Arts.\n- **Harrison McCain Scholarships (CAD 16,000, 1 March deadline):** For Canadian citizens or permanent residents demonstrating financial need, initiative, and leadership (excluding veterinary-track programmes), submitted online with documentation emailed to **awards@dal.ca**.\n\nThis guide is general educational information, not Canadian immigration or student-loan advice — always confirm active award terms, Winter/Summer current-student funding, and IRCC study-permit rules on dal.ca and canada.ca.',
        sourceUrls: [
          'https://www.dal.ca/admissions/scholarships-financial-aid/scholarships/future-undergraduate-student-awards.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Dalhousie General Entrance Award deadline for 2027–2028 Fall entry?',
        answerEn:
          'Dalhousie’s 2027–2028 General Entrance Award application opens on 1 October 2026 and closes on 15 February 2027; your admission application, CAD 70 fee, entrance award form, and first-semester transcript (or NS/OUAC ID) must be completed by that deadline.',
        sourceUrls: ['https://www.dal.ca/admissions/scholarships-financial-aid/scholarships/future-undergraduate-student-awards.html'],
      },
      {
        questionEn: 'Are international students eligible for Dalhousie University’s General Entrance Award application?',
        answerEn:
          'Yes. Dalhousie states that both domestic and international direct-entry Fall applicants with no transferable post-secondary study are eligible to apply through the General Entrance Award application, even if they do not qualify for financial aid.',
        sourceUrls: ['https://www.dal.ca/admissions/scholarships-financial-aid/scholarships/future-undergraduate-student-awards.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'international-baccalaureate'],
    relatedCollegeSlugs: ['dalhousie-university'],
    relatedGuideSlugs: ['dalhousie-university-admission-guide'],
    sources: [
      { label: 'Dalhousie University — Future Undergraduate Student Awards (2027–28 General Entrance & Separate Applications)', url: 'https://www.dal.ca/admissions/scholarships-financial-aid/scholarships/future-undergraduate-student-awards.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Dalhousie University General Entrance Award 2027', 'Dalhousie undergraduate scholarships Halifax', 'Dalhousie Leacross Computer Science scholarship'],
  },

  // ── 4. USA — Claremont McKenna College McKenna Achievement Awards ─────────
  {
    slug: 'claremont-mckenna-mckenna-achievement-award-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Claremont McKenna McKenna Achievement Award Guide',
    descriptionEn:
      'Official guide to the Claremont McKenna College McKenna Achievement Award: $15,000/year renewable for 4 years, up to $5,000 summer internship grant, and 1 December application deadline.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Claremont McKenna College (CMC), Claremont, California, USA' },
      { label: 'Annual merit award', value: 'USD 15,000 per year renewable for up to 4 years (maintaining a B average each semester)' },
      { label: 'Experiential stipend', value: 'Up to USD 5,000 to support a qualifying summer internship or experience between the first and second years' },
      { label: 'Application deadline', value: '1 December via the Common Application or Coalition Application (no separate scholarship form stated on the McKenna page)' },
    ],
    sections: [
      {
        headingEn: 'USD 15,000/year McKenna Achievement Award & USD 5,000 summer internship funding',
        bodyEn:
          'At **Claremont McKenna College (CMC)**, the **McKenna Achievement Award** pairs a four-year institutional merit scholarship with dedicated experiential-learning funding:\n\n- **Tuition scholarship value:** **USD 15,000 per year**, renewable for **four years** provided the recipient maintains at least a **B average per semester**.\n- **Summer experience stipend:** Recipients also receive **up to USD 5,000** to support a qualifying **summer internship or experience** between their first and second years at CMC.\n- **How to be considered (1 December deadline):** Students wishing to be considered for the McKenna Achievement Award must submit their admission application to CMC via the **Common Application** or **Coalition Application** no later than **1 December**.',
        sourceUrls: [
          'https://www.cmc.edu/admission/scholarships/mckenna',
        ],
      },
      {
        headingEn: 'How CMC merit awards fit alongside 2026–27 costs and need-based aid',
        bodyEn:
          'Planning your budget at CMC requires checking how merit awards interact with total billed costs and institutional financial aid:\n\n- **2026–27 published cost baseline:** CMC Student Accounts lists full-time **2026–27 tuition at USD 75,300** (USD 37,650 per semester), **USD 420** ASCMC student activity fee, standard **USD 12,490** housing, and **USD 10,780** food (19 meals/week), bringing direct costs to **USD 98,990** and estimated total cost of attendance to **USD 101,990** before financial aid or scholarships.\n- **Broad scholarship and need-based aid review:** CMC’s Financial Aid scholarships portal details how institutional merit scholarships and need-based grants combine inside a student’s aid package, and prospective students should review renewal standards and external-scholarship reporting rules directly with CMC Financial Aid.\n\nThis guide is general educational information, not U.S. tax, federal financial-aid, or F-1 immigration advice — always confirm current merit-deadline details, renewal rules, and international financial-aid eligibility directly on cmc.edu.',
        sourceUrls: [
          'https://www.cmc.edu/student-accounts/tuition',
          'https://www.cmc.edu/financial-aid/types/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the deadline to be considered for the McKenna Achievement Award at Claremont McKenna College?',
        answerEn:
          'Students must submit their CMC admission application via the Common Application or Coalition Application no later than 1 December to be considered for the McKenna Achievement Award.',
        sourceUrls: ['https://www.cmc.edu/admission/scholarships/mckenna'],
      },
      {
        questionEn: 'What GPA is required to renew the McKenna Achievement Award each year?',
        answerEn:
          'The USD 15,000 per year McKenna Achievement Award is renewable for four years provided the recipient maintains a B average per semester, and also provides up to USD 5,000 for a qualifying summer experience between the first and second years.',
        sourceUrls: ['https://www.cmc.edu/admission/scholarships/mckenna'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['claremont-mckenna-college', 'harvey-mudd-college'],
    relatedGuideSlugs: ['claremont-mckenna-college-admission-guide', 'harvey-mudd-college-claremont-admission-guide'],
    sources: [
      { label: 'Claremont McKenna College — McKenna Achievement Awards (USD 15,000/yr, USD 5,000 Summer Grant & 1 December Deadline)', url: 'https://www.cmc.edu/admission/scholarships/mckenna' },
      { label: 'Claremont McKenna College — Financial Aid Types: Scholarships', url: 'https://www.cmc.edu/financial-aid/types/scholarships' },
      { label: 'Claremont McKenna College — 2026–27 Tuition and Fees (USD 75,300 Full-Time Tuition)', url: 'https://www.cmc.edu/student-accounts/tuition' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['McKenna Achievement Award CMC', 'Claremont McKenna College merit scholarship', 'CMC December 1 merit deadline'],
  },

  // ── 5. Australia & New Zealand — UWA Global Excellence Scholarship ────────
  {
    slug: 'uwa-global-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'UWA Global Excellence Scholarship Guide (2027)',
    descriptionEn:
      'Official 2027 guide to The University of Western Australia Global Excellence Scholarship: automatic 10% or 20% full-duration tuition fee discounts by ATAR/WAM and excluded courses.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Western Australia (UWA), Perth, Western Australia' },
      { label: 'Award structure', value: 'Automatic annual 10% or 20% tuition fee discount for the normal full-time duration of the offer course (2027 entry)' },
      { label: 'Undergraduate thresholds', value: 'Equivalent ATAR 85.00+ for 10% off; equivalent ATAR 90.00+ for 20% off (open to all nationalities)' },
      { label: 'Postgraduate thresholds', value: 'UWA equivalent WAM 65.00+ for 10% off; equivalent WAM 75.00+ for 20% off (excludes JD, MD, DMD, Optometry & Micro-credentials)' },
    ],
    sections: [
      {
        headingEn: 'Automatic 10% and 20% full-duration tuition discounts for 2027 entry',
        bodyEn:
          'The **UWA Global Excellence Scholarship** at **The University of Western Australia (Perth)** provides an **annual tuition fee discount** across the **normal full-time duration** of an eligible 2027 undergraduate or postgraduate coursework degree (as specified in the student’s letter of offer). **Students from all countries are eligible**, and **no separate scholarship application is required** — UWA Admissions automatically assesses eligibility from your final academic transcripts once you apply for an eligible course.\n\n- **Undergraduate, Combined Bachelor’s, Combined Bachelor’s & Master’s (CBM) & Assured Pathway tiers:**\n  - **10% off annual tuition:** Equivalent **ATAR 85.00** minimum.\n  - **20% off annual tuition:** Equivalent **ATAR 90.00** minimum.\n- **Postgraduate coursework tiers:**\n  - **10% off annual tuition:** Equivalent **UWA WAM 65.00** minimum.\n  - **20% off annual tuition:** Equivalent **UWA WAM 75.00** minimum.',
        sourceUrls: [
          'https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/international-scholarships/global-excellence-scholarship',
        ],
      },
      {
        headingEn: 'Course exclusions, offer-letter confirmation, and international fee planning',
        bodyEn:
          'Before factoring the Global Excellence Scholarship into a Perth study budget, check UWA’s published programme exclusions and terms:\n\n- **Undergraduate exclusions:** The **Assured Pathway to Medicine** and **Assured Pathway to Dental Medicine** are excluded (all other Combined Bachelor’s and Combined Bachelor’s and Master’s degrees are eligible).\n- **Postgraduate exclusions:** **Juris Doctor (20820)**, **Doctor of Medicine (91850)**, **Doctor of Dental Medicine (91860)**, **Doctor of Optometry (91590)**, and **UWA Micro-credentials** are excluded.\n- **Assessment & acceptance:** UWA notifies successful candidates of their discount tier directly in their **course offer letter** after reviewing final transcripts; overseas qualifications are converted to UWA ATAR/WAM equivalents during admissions assessment, and full terms and conditions govern ongoing enrolment and fee payment.\n\nThis guide is general educational information, not Australian migration or financial advice — always confirm current 2027 international course fees, official terms and conditions, and Australian Subclass 500 student-visa financial rules on uwa.edu.au and immi.homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/international-scholarships/global-excellence-scholarship',
          'https://www.uwa.edu.au/study/scholarships-and-fees/international-student-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to file a separate scholarship application for the UWA Global Excellence Scholarship?',
        answerEn:
          'No. UWA states that a separate scholarship application is not required; once you apply to an eligible 2027 course and submit your final transcripts, UWA Admissions automatically assesses your ATAR or WAM equivalency and confirms any 10% or 20% discount in your offer letter.',
        sourceUrls: ['https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/international-scholarships/global-excellence-scholarship'],
      },
      {
        questionEn: 'Which UWA degrees are excluded from the 2027 Global Excellence Scholarship?',
        answerEn:
          'UWA excludes the Assured Pathway to Medicine and Assured Pathway to Dental Medicine at the undergraduate level, and the Juris Doctor (20820), Doctor of Medicine (91850), Doctor of Dental Medicine (91860), Doctor of Optometry (91590), and UWA Micro-credentials at the postgraduate level.',
        sourceUrls: ['https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/international-scholarships/global-excellence-scholarship'],
      },
    ],
    relatedExamSlugs: ['atar', 'ielts', 'toefl', 'international-baccalaureate'],
    relatedCollegeSlugs: ['university-of-western-australia'],
    relatedGuideSlugs: ['university-of-western-australia-admission-guide'],
    sources: [
      { label: 'The University of Western Australia — Global Excellence Scholarship (2027 Tiers, Exclusions & Auto-Assessment)', url: 'https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/international-scholarships/global-excellence-scholarship' },
      { label: 'The University of Western Australia — International Student Fees', url: 'https://www.uwa.edu.au/study/scholarships-and-fees/international-student-fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UWA Global Excellence Scholarship 2027', 'University of Western Australia 20 percent discount', 'UWA ATAR 90 WAM 75 scholarship'],
  },

  // ── 6. Middle East — American University in Dubai (AUD) Scholarships ──────
  {
    slug: 'aud-sheikh-mohammed-bin-rashid-and-merit-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'American University in Dubai (AUD) Scholarships Guide',
    descriptionEn:
      'Official guide to American University in Dubai scholarships: H.H. Sheikh Mohammed Bin Rashid UG Scholarship (90% bar, all nationalities), MBRSC Arabic-track awards, and Betha AI MS waiver.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'American University in Dubai (AUD), Dubai, United Arab Emirates (via AUD Scholarship Portal)' },
      { label: 'Flagship UG scholarship', value: 'H.H. Sheikh Mohammed Bin Rashid Al Maktoum Scholarship — 90%+ high-school average + financial need, all nationalities & all UG programmes, partial/full tuition waiver (Fall only)' },
      { label: 'Communication awards', value: 'MBRSC Scholarship (Arab nationals, Arabic-track B.C.I.S., 90%+ average) & Gebran Tueni Media Scholarship (2 Lebanese awards, 100% tuition, dorms & visa)' },
      { label: 'Graduate AI funding (UAE Nationals)', value: 'Betha Scholarship Program (TDRA ICT Funds, UAE Nationals only) — full 2-year tuition waiver for M.S. in Artificial Intelligence (deadlines 25 July Fall / 15 December Spring)' },
    ],
    sections: [
      {
        headingEn: 'H.H. Sheikh Mohammed Bin Rashid Undergraduate Scholarship and MBRSC media awards',
        bodyEn:
          'The **American University in Dubai (AUD)** manages its institutional and partner-sponsored scholarships through its dedicated **Scholarship Portal**. Its primary university-wide undergraduate award is open globally:\n\n- **H.H. Sheikh Mohammed Bin Rashid Al Maktoum Scholarship for Undergraduate Study (created 1999):** Rewards academic excellence and responds to demonstrated financial need. Open to **all nationalities** across **all AUD undergraduate programmes**, it requires at least a **90% high-school grade average** (or equivalent) and documented financial need. Approved recipients receive a **partial or full tuition waiver** granted for the first academic year and maintained until graduation provided eligibility conditions remain satisfied. Awarded in **Fall semesters only**.\n- **Mohammed Bin Rashid School for Communication (MBRSC) Scholarship:** Targeted at **Arab nationals** applying to the **Arabic track** of the **B.C.I.S.** degree (majoring in Digital Production and Storytelling or Journalism) with at least a **90% high-school average** and financial need.\n- **The Gebran Tueni Media Scholarship:** Offered in collaboration with the Gebran Tueni Foundation for **two Lebanese undergraduate students** in the MBRSC Arabic track (requiring a portfolio and Admissions Committee interview), covering a **100% tuition waiver** for one academic year (Fall and Spring) through graduation plus **dorms and visa charges** (Fall semesters only).',
        sourceUrls: [
          'https://www.aud.edu/admissions/scholarships/',
        ],
      },
      {
        headingEn: 'Graduate Betha ICT Funds Scholarship for M.S. in Artificial Intelligence & application steps',
        bodyEn:
          'At the graduate level, AUD’s scholarships portal highlights full-tuition technology funding in partnership with **TDRA ICT Funds**:\n\n- **Betha Scholarship Program (TDRA ICT Funds — UAE Nationals only):** Open **exclusively to UAE Nationals**, this TDRA ICT Fund award supports new students admitted to AUD’s **Master of Science in Artificial Intelligence** who satisfy both AUD admission requirements and TDRA ICT criteria. Recipients receive a **full tuition waiver for the entire 2-year Master’s programme**, contingent on maintaining the required GPA and scholarship terms.\n- **Two-step process & deadlines:** Applicants first submit an online admission application to AUD and obtain an **AUD Acceptance Letter**, then submit their separate **Betha Scholarship application** by **25 July** for the Fall semester or **15 December** for the Spring semester.\n\nThis guide is general educational information, not UAE immigration or financial advice — always verify active Scholarship Portal deadlines, GPA renewal thresholds, and UAE student-visa regulations directly on aud.edu and official UAE government portals.',
        sourceUrls: [
          'https://www.aud.edu/admissions/scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Who can apply for the H.H. Sheikh Mohammed Bin Rashid Scholarship at American University in Dubai?',
        answerEn:
          'High-school applicants of any nationality applying to any AUD undergraduate programme for the Fall semester with at least a 90% grade average (or equivalent) and demonstrated financial need may apply via AUD’s Scholarship Portal for a partial or full tuition waiver.',
        sourceUrls: ['https://www.aud.edu/admissions/scholarships/'],
      },
      {
        questionEn: 'What are the application deadlines for the Betha (TDRA ICT Funds) M.S. in Artificial Intelligence scholarship at AUD?',
        answerEn:
          'Open exclusively to UAE Nationals, candidates must first obtain an AUD Acceptance Letter for the Master of Science in Artificial Intelligence and then submit their Betha Scholarship application by 25 July for the Fall semester or 15 December for the Spring semester.',
        sourceUrls: ['https://www.aud.edu/admissions/scholarships/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['american-university-in-dubai'],
    relatedGuideSlugs: ['american-university-in-dubai-admission-guide'],
    sources: [
      { label: 'American University in Dubai (AUD) — Official Scholarships Catalogue (Undergraduate & Graduate)', url: 'https://www.aud.edu/admissions/scholarships/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['American University in Dubai scholarships', 'Sheikh Mohammed Bin Rashid Scholarship AUD', 'AUD Betha ICT Funds AI scholarship'],
  },

  // ── 7. East & SE Asia — Tohoku University International Excellence Scholarship ──
  {
    slug: 'tohoku-university-international-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Tohoku University International Excellence Scholarship Guide',
    descriptionEn:
      'Official guide to the Tohoku University International Excellence Scholarship launching for 2027 entrants: half or full tuition support for top one-third UG/Master’s students and LEAP doctoral continuity.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Tohoku University Global Learning Center, Sendai, Miyagi Prefecture, Japan' },
      { label: 'Launch cohort & scope', value: 'Launches for 2027 academic-year entrants across undergraduate (including 2027 Gateway College), Master’s & professional degrees' },
      { label: 'Coverage & selection scale', value: 'Equivalent of half or full tuition fees (does not cover travel or living costs); targets approximately the top one-third of eligible students' },
      { label: 'Eligibility & doctoral bridge', value: 'International students on “Student” visa status with no other government/public scholarship (no nationality or age limits); links to 2026 LEAP doctoral support' },
    ],
    sections: [
      {
        headingEn: '2027 launch, half-or-full tuition coverage, and seamless LEAP doctoral continuity',
        bodyEn:
          '**Tohoku University** (Sendai) is establishing the **Tohoku University International Excellence Scholarship** beginning with international students enrolling in the **2027 academic year**. Designed to create a seamless funding bridge alongside Tohoku’s **LEAP Comprehensive Support Package for doctoral students** (launched in the 2026 academic year), the scheme focuses on high-achieving degree entrants:\n\n- **Eligible degree levels:** Covers international students enrolled in **undergraduate programmes** (including Tohoku’s **Gateway College**, scheduled to launch in 2027), **Master’s programmes**, and **professional degree programmes**.\n- **Coverage & cohort breadth:** The scholarship covers the **equivalent of half or full tuition fees** (it explicitly **does not cover travel or living expenses**) and is designed to support **approximately the top one-third of eligible students** in each programme.\n- **Zero nationality or age barriers:** Tohoku’s FAQ confirms there are **no nationality or age restrictions**; candidates must hold **“Student” visa status**, demonstrate excellent academic performance, and **not receive any other government-funded or public scholarship**.',
        sourceUrls: [
          'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/',
        ],
      },
      {
        headingEn: 'Entrance-exam vs post-enrolment screening and broader Tohoku international aid',
        bodyEn:
          'Selection procedures differ by level and graduate school:\n\n- **Selection basis:** Recipients are chosen on **entrance examination results** or **academic performance after enrolment** alongside other relevant criteria. For graduate programmes, Tohoku states that application guidelines are distributed to eligible students after enrolment and screening details vary widely by Graduate School — prospective candidates should contact their target Graduate School directly.\n- **Other Tohoku scholarships:** Students requiring living-cost stipends or applying prior to 2027 can also inspect Tohoku University’s central international scholarship directory (which covers MEXT, JASSO, and private-foundation listings maintained by the Global Learning Center).\n\nThis guide is general educational information, not Japanese immigration or financial advice — always confirm current PDF guidelines, Gateway College schedules, and Japan Student visa rules on insc.tohoku.ac.jp and mofa.go.jp.',
        sourceUrls: [
          'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/',
          'https://www.insc.tohoku.ac.jp/english/scholarship-for-international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Tohoku University International Excellence Scholarship cover travel or living expenses?',
        answerEn:
          'No. Tohoku University’s official FAQ states that the scholarship covers only the equivalent of half or full tuition fees and does not cover travel or living expenses.',
        sourceUrls: ['https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/'],
      },
      {
        questionEn: 'Are there nationality or age limits for the Tohoku University International Excellence Scholarship?',
        answerEn:
          'No. Tohoku University confirms there are no nationality or age restrictions, provided the applicant is an international student holding Student visa status, demonstrates strong academic performance, and receives no other government-funded or public scholarship.',
        sourceUrls: ['https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['tohoku-university', 'miyagi-university-of-education', 'tohoku-institute-of-technology'],
    relatedGuideSlugs: ['tohoku-university-admission-guide', 'miyagi-university-of-education-sendai-admission-guide'],
    sources: [
      { label: 'Tohoku University Global Learning Center — International Excellence Scholarship (2027 Overview, LEAP & FAQ)', url: 'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/' },
      { label: 'Tohoku University Global Learning Center — Scholarships for International Students Directory', url: 'https://www.insc.tohoku.ac.jp/english/scholarship-for-international-students/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Tohoku University International Excellence Scholarship 2027', 'Tohoku Gateway College scholarship', 'Tohoku LEAP doctoral support Sendai'],
  },

  // ── 8. Russia & CIS — SPbPU Russian Government Quota Scholarship ──────────
  {
    slug: 'spbstu-russian-government-quota-scholarship-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'international',
    titleEn: 'SPbPU Russian Government Quota Scholarship Guide',
    descriptionEn:
      'Official guide to studying at Peter the Great St. Petersburg Polytechnic University (SPbPU) on a Russian Government state scholarship: education-in-russia.com, SPbPU recommendation letters, and arrival steps.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Host university & portal', value: 'Peter the Great St. Petersburg Polytechnic University (SPbPU), St. Petersburg, Russia via education-in-russia.com' },
      { label: 'SPbPU priority tip', value: 'Listing SPbPU as first-priority university lets applicants request an SPbPU recommendation letter (umo_study@spbstu.ru) for extra competitive points' },
      { label: 'What is excluded', value: 'Dormitory fees and mandatory 1-year medical insurance are NOT included in the state scholarship' },
      { label: 'Key post-approval portals', value: 'Visa invitation tracked via russia-edu.minobrnauki.gov.ru; migration registration required within 3 days of border crossing' },
    ],
    sections: [
      {
        headingEn: 'Applying via education-in-russia.com and requesting an SPbPU recommendation letter',
        bodyEn:
          'International candidates pursuing a **Russian Federation government-sponsored quota scholarship** at **Peter the Great St. Petersburg Polytechnic University (SPbPU)** follow a Ministry-coordinated workflow published directly on SPbPU’s international admissions portal:\n\n- **Step 1 — Register on education-in-russia.com:** Applicants complete the national quota application on **education-in-russia.com**, following home-country selection instructions and uploading their passport, prior education documents and transcripts, **documents of achievements from the last 2 years**, medical certificates, and a motivation letter (if requested).\n- **SPbPU first-priority recommendation letter:** SPbPU states that applicants who select **SPbPU as their first-priority university** may email **umo_study@spbstu.ru** to request an institutional **letter of recommendation** that awards additional competitive points during quota screening.\n- **Step 2 — Ministry approval & SPbPU placement:** Once the **Ministry of Science and Higher Education of the Russian Federation** approves a candidature, SPbPU confirms placement with the relevant SPbPU Institute, contacts the candidate (approximately within a month of Ministry confirmation), and issues a link to the SPbPU online application system along with enrolment documents and a student-status certificate.',
        sourceUrls: [
          'https://english.spbstu.ru/education/admissions/scholarships/',
        ],
      },
      {
        headingEn: 'Visa invitation, excluded dormitory/insurance costs, and mandatory arrival compliance',
        bodyEn:
          'SPbPU’s scholarship page outlines several essential financial and compliance obligations that state-funded recipients must plan for before and after landing in St. Petersburg:\n\n- **Excluded costs:** SPbPU explicitly warns that **dormitory fees are not included in the state scholarship** (dormitory places should be booked by email via **dormitory@spbstu.ru** two weeks before arrival) and every arriving student must hold or purchase an **annual medical insurance policy**.\n- **Visa & document legalisation:** Personal visa invitation numbers are published inside the applicant’s account on **russia-edu.minobrnauki.gov.ru** for Russian Embassy visa filing. Original diplomas and transcripts must undergo **Apostille or consular legalisation** in the issuing country before arrival and carry **notarised Russian translations** (matching the exact passport/visa spelling).\n- **Arrival registration & mandatory checks:** Students mark **STUDY (УЧЕБА)** on the customs migration card, present their passport, visa, and migration card to the **SPbPU Visa Department** (Grazhdansky pr. 30; **pvo@spbstu.ru**) **within 3 days** of crossing the Russian border (visas must be extended **45 days** before expiry), complete mandatory **fingerprint registration, photographing, and medical examination**, and finalise enrolment at the International Student Department (Grazhdansky prospect 28, IMOP building; **10 photos 3×4 cm** for degree students or **6 photos** for Foundation students).\n\nThis guide is general educational information, not Russian immigration or legal advice — always confirm active quota windows, Open Doors pathways, and migration rules directly on english.spbstu.ru and education-in-russia.com.',
        sourceUrls: [
          'https://english.spbstu.ru/education/admissions/scholarships/',
          'https://english.spbstu.ru/education/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can an applicant get extra competitive points for SPbPU under the Russian Government scholarship?',
        answerEn:
          'SPbPU states that applicants who specify SPbPU as their first-priority university on education-in-russia.com can email umo_study@spbstu.ru to request an SPbPU letter of recommendation, which awards additional competitive points.',
        sourceUrls: ['https://english.spbstu.ru/education/admissions/scholarships/'],
      },
      {
        questionEn: 'Does the Russian Government state scholarship at SPbPU cover dormitory accommodation and medical insurance?',
        answerEn:
          'No. SPbPU explicitly states that dormitory fees are not included in the state scholarship and that every arriving student must purchase or present a valid 1-year medical insurance policy.',
        sourceUrls: ['https://english.spbstu.ru/education/admissions/scholarships/'],
      },
    ],
    relatedExamSlugs: ['torfl', 'ielts'],
    relatedCollegeSlugs: ['spbstu'],
    relatedGuideSlugs: ['spbstu-admission-guide'],
    sources: [
      { label: 'SPbPU — State-Funded Scholarship Guide (education-in-russia.com, Recommendation Letters & Arrival Rules)', url: 'https://english.spbstu.ru/education/admissions/scholarships/' },
      { label: 'SPbPU — How to Apply (Self-Funded vs State-Funded & Open Doors Overview)', url: 'https://english.spbstu.ru/education/admissions/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['SPbPU Russian Government scholarship', 'Peter the Great Polytechnic education-in-russia', 'SPbPU quota scholarship recommendation letter'],
  },

  // ── 9. India — IIT Kanpur Merit-cum-Means (MCM) & Institute Scholarships ──
  {
    slug: 'iit-kanpur-merit-cum-means-mcm-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Kanpur Merit-cum-Means (MCM) Scholarship Guide',
    descriptionEn:
      'Official 2026–27 guide to IIT Kanpur’s Merit-cum-Means (MCM) Scholarship: revised INR 8.0 lakh family-income ceiling, 25% batch quota, 6.5 CPI bar, and annual SSPC application rounds.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & office', value: 'IIT Kanpur Senate Scholarships and Prizes Committee (SSPC), FB 272 E, DoSA Office, Kanpur, India' },
      { label: '2026–27 income limit', value: 'Total Family Annual Income (TFAI) up to INR 8.0 lakhs from all sources (applicable from AY 2026–27 onwards)' },
      { label: 'Batch quota & reservation', value: 'Up to 25% of students per batch; 20% of MCM awards reserved for SC/ST students (evaluated separately from GN/OBC)' },
      { label: 'Academic standing & renewal', value: 'CPI >= 6.5 for full MCM (tuition freeship + pocket allowance); CPI below 6.5 (above 6.0) withdraws pocket allowance; zero “F” grades in last 2 regular semesters; renew annually (Aug & Jan notices)' },
    ],
    sections: [
      {
        headingEn: 'Revised 2026–27 MCM income ceiling (INR 8.0 lakhs), 25% batch cap, and CPI thresholds',
        bodyEn:
          'At the **Indian Institute of Technology Kanpur (IIT Kanpur)**, the **Merit-cum-Means (MCM) Scholarship** is administered by the **Senate Scholarships and Prizes Committee (SSPC)** to combine tuition-fee relief with a pocket allowance for financially eligible undergraduates:\n\n- **Revised AY 2026–27 family-income cap:** Starting from **Academic Year 2026–27**, a student’s **Total Family Annual Income (TFAI)** from all sources must be **up to INR 8.0 lakhs**.\n- **Batch quota & category reservation:** Up to **25% of students in a batch** may receive the MCM scholarship. Within that pool, **20%** is reserved for **SC/ST students** (assessed independently rather than compared against General/OBC candidates), while unutilised slots in a batch or category may be transferred under institute rules.\n- **Academic criteria & non-stacking rule:** First-year undergraduates are selected using **common JEE-AIR or entrance marks**. Continuing students must hold a **CPI of 6.5 or above** for the full MCM package (**freeship plus pocket allowance**); if CPI falls below **6.5** while staying above **6.0**, the **pocket allowance is withdrawn**. Recipients must have **no “F” grade** across the preceding **two regular semesters** and must **not hold any other scholarship** from IIT Kanpur or external sources.',
        sourceUrls: [
          'https://www.iitk.ac.in/sspc/sspc-mcm-scholarship',
        ],
      },
      {
        headingEn: 'Annual SSPC application calendar and companion IIT Kanpur scholarship schemes',
        bodyEn:
          'IIT Kanpur’s Office of the Dean of Student Affairs (**DoSA**) clarifies how undergraduate scholarships operate across each academic year (helpline: **0512-259-6187**, SSPC Office **FB 272 E**, c/o DoSA Office):\n\n- **Four institute-run undergraduate schemes:** Alongside **Merit-cum-Means (MCM)**, IIT Kanpur administers **Free Basic Mess (FBM)**, **INSPIRE scholarships**, and **Donor scholarships** (whereas postgraduate M.Tech/MSR/Ph.D. assistantships and stipends are handled separately through the **DOAA Office**).\n- **Yearly application & renewal cycle:** All institute scholarships are awarded **yearly rather than semester-wise**, and students must **re-apply separately every academic year**. SSPC sends the first announcement notice in **August** and a second announcement in **January** for MCM, Free Basic Mess, and INSPIRE.\n- **External scholarship verification:** Students seeking institute signatures or bonafide certificates for external awards (such as KVPY, NTSE, or corporate scholarships) submit filled forms with 1st-semester fee receipts and prior-year grade sheets to the SSPC Office.\n\nThis guide is general educational information, not financial or legal advice — always verify current academic-year forms, income-certificate formats, and pocket-allowance figures directly on iitk.ac.in/sspc/.',
        sourceUrls: [
          'https://www.iitk.ac.in/dosa/scholarships',
          'https://www.iitk.ac.in/sspc/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the family income limit for the IIT Kanpur Merit-cum-Means (MCM) Scholarship from AY 2026–27?',
        answerEn:
          'IIT Kanpur’s SSPC page states that Total Family Annual Income (TFAI) from all sources must be up to INR 8.0 lakhs, applicable from Academic Year 2026–27 onwards.',
        sourceUrls: ['https://www.iitk.ac.in/sspc/sspc-mcm-scholarship'],
      },
      {
        questionEn: 'Do IIT Kanpur students have to re-apply for the MCM scholarship every year?',
        answerEn:
          'Yes. IIT Kanpur’s DoSA Scholarships FAQ confirms that institute scholarships are yearly rather than semester-wise, so students must apply separately for each academic year following the August or January SSPC announcement emails.',
        sourceUrls: ['https://www.iitk.ac.in/dosa/scholarships'],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'jee-main'],
    relatedCollegeSlugs: ['iit-kanpur', 'hbtu-kanpur', 'csjmu-kanpur'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-kanpur', 'hbtu-kanpur-admission-guide'],
    sources: [
      { label: 'IIT Kanpur SSPC — Merit-cum-Means (MCM) Scholarship Criteria (AY 2026–27 INR 8.0 Lakh Cap & 6.5 CPI)', url: 'https://www.iitk.ac.in/sspc/sspc-mcm-scholarship' },
      { label: 'IIT Kanpur DoSA — Undergraduate Scholarships FAQ (MCM, FBM, INSPIRE & Annual August/January Cycle)', url: 'https://www.iitk.ac.in/dosa/scholarships' },
      { label: 'IIT Kanpur — Senate Scholarships and Prizes Committee (SSPC) Portal', url: 'https://www.iitk.ac.in/sspc/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IIT Kanpur MCM scholarship 2026-27', 'IIT Kanpur 8 lakh income limit scholarship', 'IIT Kanpur SSPC Free Basic Mess'],
  },
];

/**
 * Bidirectional reverse links from Wave 18A paired institution admission guides
 * to their new single-award scholarship guides. Preserves each guide's original
 * `lastVerified` and sets `contentUpdated: '2026-12-13'` only on earlier-verified records.
 */
const WAVE18A_REVERSE_SCHOLARSHIP_LINKS: Readonly<Record<string, string>> = {
  'how-to-get-admission-in-university-of-southampton': 'university-of-southampton-presidential-bursaries-guide',
  'how-to-get-admission-in-university-of-amsterdam': 'university-of-amsterdam-merit-scholarship-ams-guide',
  'dalhousie-university-admission-guide': 'dalhousie-university-general-entrance-awards-guide',
  'claremont-mckenna-college-admission-guide': 'claremont-mckenna-mckenna-achievement-award-guide',
  'university-of-western-australia-admission-guide': 'uwa-global-excellence-scholarship-guide',
  'american-university-in-dubai-admission-guide': 'aud-sheikh-mohammed-bin-rashid-and-merit-scholarships-guide',
  'tohoku-university-admission-guide': 'tohoku-university-international-excellence-scholarship-guide',
  'spbstu-admission-guide': 'spbstu-russian-government-quota-scholarship-guide',
  'how-to-get-admission-in-iit-kanpur': 'iit-kanpur-merit-cum-means-mcm-scholarship-guide',
};

export function applyWave18AReverseScholarshipLinks(guide: Guide): Guide {
  const scholarshipSlug = WAVE18A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!scholarshipSlug) return guide;
  if (guide.relatedGuideSlugs.includes(scholarshipSlug)) return guide;
  const relatedGuideSlugs = [...guide.relatedGuideSlugs, scholarshipSlug];
  if (guide.lastVerified && guide.lastVerified >= '2026-12-13') {
    return { ...guide, relatedGuideSlugs };
  }
  const contentUpdated =
    guide.contentUpdated && guide.contentUpdated > '2026-12-13'
      ? guide.contentUpdated
      : '2026-12-13';
  return { ...guide, relatedGuideSlugs, contentUpdated };
}
