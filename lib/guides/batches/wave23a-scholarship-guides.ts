import type { Guide } from '@/lib/guides';

/**
 * Wave 23A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Leeds International Excellence Scholarships (Leeds, UK)
 *   2. europe              — Lund University Global Scholarship (Lund, Sweden)
 *   3. canada              — University of Manitoba International Excellence Entrance Scholarship (Winnipeg, MB)
 *   4. usa                 — UT Dallas Academic Excellence Scholarship (AES) (Richardson, Texas)
 *   5. australia-nz        — RMIT Foundation Academic Scholarships (Melbourne, Victoria)
 *   6. middle-east         — Murdoch University Dubai Academic Merit Scholarships (Dubai, UAE)
 *   7. east-southeast-asia — Shanghai Jiao Tong University (SJTU) Scholarship (Shanghai, China)
 *   8. russia              — WIUT Tashkent Scholarship Programme (Tashkent, Uzbekistan)
 *   9. india               — Ashoka University Undergraduate Scholarships & Financial Aid (Sonipat, Haryana)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true, text/html) official Tier-1 pages on 2026-12-14.
 */
export const WAVE23A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Leeds International Excellence Scholarships
  {
    slug: 'university-of-leeds-international-excellence-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Leeds International Excellence Scholarships',
    descriptionEn:
      'University of Leeds International Excellence Scholarships: 500 taught Master’s awards of £3,000, £6,000, or £16,000, eligibility, and rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Leeds, Leeds, West Yorkshire, United Kingdom' },
      { label: 'Number & value of awards', value: '500 scholarships worth £3,000, £6,000, or £16,000 (first-year tuition fee reduction only)' },
      { label: 'Minimum academic threshold', value: 'Predicted or achieved minimum UK 2:1 (Hons) Bachelor’s degree or equivalent + offer for eligible taught Master’s' },
      { label: 'Excluded courses', value: 'MBA (separate MBA Excellence Scholarship scheme) and all fully-online courses' },
    ],
    sections: [
      {
        headingEn: '500 Master’s awards (£3,000, £6,000, or £16,000), eligibility, and excluded courses',
        bodyEn:
          'The **International Excellence Scholarships** at the **University of Leeds** allocate **500 merit awards** valued at **£3,000**, **£6,000**, or **£16,000** for eligible international students entering a taught Master’s degree.\n\n- **Eligibility criteria:** Applicants must be classified as an **international student for fee purposes**, hold a conditional or unconditional offer for an eligible taught Master’s programme, be **self-funded or partially-funded**, demonstrate a predicted or achieved minimum **2:1 (Hons) Bachelor’s degree** (or international equivalent), and evidence professional and personal skills through work experience and/or extracurricular activities.\n- **Excluded programmes:** Two programme groups are explicitly ineligible: the **MBA** (which operates its own MBA Excellence Scholarship scheme) and **all fully-online courses**.\n- **Tuition-reduction restriction:** The scholarship is applied strictly as a **tuition fee reduction for the first year of study only** and cannot be used for maintenance, accommodation, or other non-tuition expenses.',
        sourceUrls: [
          'https://www.leeds.ac.uk/masters-scholarships-bursaries/doc/international-excellence-scholarships',
        ],
      },
      {
        headingEn: 'Stacking rules, International Partner Agreements, deferral limits, and cycle timing',
        bodyEn:
          'Leeds publishes clear combining and transfer conditions that applicants should check before accepting funding alongside other offers.\n\n- **Combining awards:** The International Excellence Scholarship may be combined with Leeds’s **International Regional Scholarship** or external funding provided total funding does **not exceed 100% of tuition fees**, and may also be combinable with a School or Faculty scholarship depending on that award’s terms.\n- **Partner Agreement cap & non-deferral:** Applicants applying through an **International Partner Agreement** who receive multiple University of Leeds scholarships may accept **only one** scholarship (the highest-value award). Awards **cannot be deferred** to a subsequent academic year and are **non-transferable** to other courses at the University of Leeds.\n- **Cycle timing:** For the September 2026 cohort, applications closed on **29 May** with outcome notifications issued by **26 June** (applications for the 2026 round are closed; prospective 2027 applicants should watch the official Leeds funding page for the next opening).\n\nThis guide provides general educational information, not financial or UK immigration advice — verify active 2027 award dates, fee-status assessments, and UKVI Student route requirements on leeds.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.leeds.ac.uk/masters-scholarships-bursaries/doc/international-excellence-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can the University of Leeds International Excellence Scholarship be used for living costs or deferred?',
        answerEn:
          'No. Leeds states that the award is paid strictly as a tuition fee reduction for the first year of study only (never toward maintenance or accommodation costs), cannot be deferred to the following year, and cannot be transferred to another course.',
        sourceUrls: [
          'https://www.leeds.ac.uk/masters-scholarships-bursaries/doc/international-excellence-scholarships',
        ],
      },
      {
        questionEn: 'Are Leeds MBA or fully-online Master’s students eligible for this scholarship?',
        answerEn:
          'No. Both the MBA (which has its own MBA Excellence Scholarship scheme) and all fully-online courses are explicitly excluded from the International Excellence Scholarships.',
        sourceUrls: [
          'https://www.leeds.ac.uk/masters-scholarships-bursaries/doc/international-excellence-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-leeds'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-leeds',
      'imperial-college-london-presidents-phd-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Leeds — International Excellence Scholarships (Values, Eligibility & Terms)',
        url: 'https://www.leeds.ac.uk/masters-scholarships-bursaries/doc/international-excellence-scholarships',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Leeds International Excellence Scholarships',
      'Leeds Masters scholarship £16000 £6000 £3000',
      'UK international postgraduate tuition reduction Leeds',
    ],
  },

  // ── 2. Europe — Lund University Global Scholarship (Sweden) ───────────────
  {
    slug: 'lund-university-global-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Lund University Global Scholarship Guide',
    descriptionEn:
      'Lund University Global Scholarship in Sweden: ~SEK 26M annual pool, partial to full tuition waivers, first-choice rule, and 600-word letter.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Lund University, Lund, Sweden' },
      { label: 'Annual pool & coverage', value: 'Approx. SEK 26 million (€2.3M / $2.7M) annually; partial or full tuition fee waiver only (no living costs)' },
      { label: 'Eligible applicants', value: 'Fee-liable non-EU/EEA/Swiss citizens applying for Master’s or 4 designated Bachelor’s programmes as first choice' },
      { label: 'Application window & essay', value: 'Opens early February (2026 deadline: 16 February 2026); separate portal + max 600-word Scholarship Motivation Letter' },
    ],
    sections: [
      {
        headingEn: 'Annual SEK 26 million pool, eligible programmes, and strict first-choice requirement',
        bodyEn:
          'Each year, the **Lund University Global Scholarship** distributes approximately **SEK 26 million** (**€2.3 million / $2.7 million**) in selective, merit-only tuition grants for non-EU/EEA and non-Swiss fee-paying students.\n\n- **Who may apply:** Applicants must be citizens of a country **outside the EU/EEA and Switzerland** who are required to pay Swedish tuition fees, and must apply in a regular application round to a degree-leading **Master’s programme** — or, exceptionally, to one of four designated **Bachelor’s programmes**: **Development Studies**, **Mathematics**, **Physics**, or **Physical Geography** (special conditions may apply to Music and Fine Arts).\n- **First-choice rule:** The Lund University degree programme for which you seek the scholarship **must be ranked as your first choice** on **universityadmissions.se**. Financial need is **not** considered in selection.\n- **Coverage scope:** Grants cover **part or all of tuition fees** (the awarded percentage reflects faculty/programme budget rather than ranking within recipients) and are deducted automatically from the tuition invoice. Living costs are **never** included — recipients must independently satisfy Swedish Migration Agency maintenance-of-funds rules.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship',
        ],
      },
      {
        headingEn: 'Two-step portal workflow, 600-word motivation letter, and early payment deadline',
        bodyEn:
          'Applying requires two linked steps because the scholarship portal is **separate** from Sweden’s national admissions system.\n\n- **Step 1 — National programme application:** Submit a complete application and pay the application fee on **www.universityadmissions.se** during the regular admissions window, placing your chosen Lund programme first.\n- **Step 2 — Scholarship portal & motivation letter:** Once the scholarship round opens (typically **early February**; the 2026 round closed **16 February 2026**), submit **one** Lund University Global Scholarship application per application round via the dedicated portal posted on Lund’s scholarship page. You must upload a personal **Scholarship Motivation Letter (maximum 600 words)** explaining why your academic record and programme fit support your candidacy — distinct from any programme statement of purpose. You remain free to apply for external schemes such as Swedish Institute scholarships simultaneously.\n- **Accepting an award:** Outcomes are emailed shortly after admission results. Selected scholars must accept both the scholarship and the study place by the stated deadline and pay any remaining tuition instalment by the date in the scholarship offer email — which **may be earlier** than the general tuition payment deadline.\n\nThis guide provides general educational information, not financial or Swedish immigration advice — verify active annual round dates, tuition invoices, and residence-permit living-cost requirements on lunduniversity.lu.se, universityadmissions.se, and migrationsverket.se.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Lund University Global Scholarship cover living costs in Sweden?',
        answerEn:
          'No. Lund University states that the scholarship covers partial or full tuition fees only and does not include living expenses; recipients must independently meet Swedish Migration Agency financial requirements.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship',
        ],
      },
      {
        questionEn: 'Do I have to rank my Lund University programme first on universityadmissions.se?',
        answerEn:
          'Yes. Ranking the target Lund University programme as your first choice on universityadmissions.se and completing the programme application with fee payment are mandatory eligibility conditions.',
        sourceUrls: [
          'https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['lund-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-lund-university',
      'university-of-helsinki-scholarship-programme-guide',
    ],
    sources: [
      {
        label: 'Lund University — Lund University Global Scholarship (Eligibility, Motivation Letter & Deadlines)',
        url: 'https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Lund University Global Scholarship Sweden',
      'Lund scholarship 600 word motivation letter',
      'Sweden non-EU Master tuition waiver Lund University',
    ],
  },

  // ── 3. Canada — University of Manitoba International Excellence Entrance ───
  {
    slug: 'university-of-manitoba-international-excellence-entrance-scholarship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'University of Manitoba International Excellence Scholarship',
    descriptionEn:
      'University of Manitoba International Excellence Entrance Scholarship: 1 × CAD 25,000 and 2 × CAD 10,000 awards, 90% floor, Dec 1 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Manitoba (Fort Garry Campus), Winnipeg, Manitoba, Canada' },
      { label: 'Annual awards & values', value: '3 awards/year: one CAD 25,000 scholarship and two CAD 10,000 scholarships' },
      { label: 'Academic & course-load floor', value: 'Direct Entry (incl. University 1); CAD 25,000 requires min 80% full-time Year 1 load & ≥90% across 5 senior subjects' },
      { label: '2027/28 key deadlines', value: 'December 1 (admission, fee, award application & 1 teacher/principal reference); March 1 (predicted/interim transcripts)' },
    ],
    sections: [
      {
        headingEn: 'CAD 25,000 and CAD 10,000 awards, 90% subject-average floor, and direct-entry scope',
        bodyEn:
          'Each year, the **University of Manitoba International Excellence Entrance Scholarship** awards **three** high-value entrance scholarships to incoming international high school graduates who combine academic achievement with leadership and community involvement.\n\n- **Top award (1 × CAD 25,000):** Offered to an international student currently in high school applying to a **Direct Entry** programme (including **University 1**), enrolling full-time (minimum **80% course load**) in Year 1, and holding a **minimum 90% admission average** across **five** senior-level high school subjects chosen from Math, Biology, Chemistry, Physics, Computer Sciences, English, First Language Literature, Geography, History, Music, and Visual Arts.\n- **Runner-up awards (2 × CAD 10,000 each):** Offered to two international undergraduate direct-entry applicants who meet minimum admission requirements for University 1 or any direct-entry faculty, college, or school and demonstrate strong leadership qualities and sustained, meaningful community involvement.\n- **Ranking method:** Short-listed candidates are ranked into **first, second, and third place** based jointly on the award application and the University of Manitoba admissions application.',
        sourceUrls: [
          'https://umanitoba.ca/financial-aid-and-awards/entrance-awards/international-excellence-entrance-scholarship',
        ],
      },
      {
        headingEn: 'December 1 application and reference cut-off, March 1 transcripts, and recommender rules',
        bodyEn:
          'Unlike automatic general entrance scholarships at Manitoba, this programme requires a **separate award submission** and an external academic recommendation by a strict winter deadline.\n\n- **December 1 deadline (strict):** For the **2027/28** competition, applicants must complete their University of Manitoba admission application, pay the application fee, submit the scholarship application, and ensure their **recommender’s form/letter is received by December 1** — regardless of when the request was sent to the referee.\n- **Required referee:** Exactly **one letter of recommendation** is required from a **current teacher or principal** (translated into English if issued in another language).\n- **March 1 transcript deadline:** Predicted or interim high school grades/transcripts must be submitted by **March 1**.\n\nThis guide provides general educational information, not financial or Canadian immigration advice — verify active annual deadlines, course-load retention rules, and IRCC study-permit requirements on umanitoba.ca and canada.ca.',
        sourceUrls: [
          'https://umanitoba.ca/financial-aid-and-awards/entrance-awards/international-excellence-entrance-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many International Excellence Entrance Scholarships does the University of Manitoba award each year?',
        answerEn:
          'Three awards are granted annually to incoming direct-entry international high school graduates: one top award valued at CAD 25,000 and two awards valued at CAD 10,000 each.',
        sourceUrls: [
          'https://umanitoba.ca/financial-aid-and-awards/entrance-awards/international-excellence-entrance-scholarship',
        ],
      },
      {
        questionEn: 'Who can write the required recommendation letter and when is it due?',
        answerEn:
          'Manitoba requires one letter of recommendation from a current teacher or principal (translated into English if necessary), and the completed recommendation must be received by the December 1 deadline alongside the admission and scholarship applications.',
        sourceUrls: [
          'https://umanitoba.ca/financial-aid-and-awards/entrance-awards/international-excellence-entrance-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-manitoba'],
    relatedGuideSlugs: [
      'university-of-manitoba-admission-guide',
      'simon-fraser-university-uses-entrance-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Manitoba — International Excellence Entrance Scholarship (2027/28 Eligibility & Deadlines)',
        url: 'https://umanitoba.ca/financial-aid-and-awards/entrance-awards/international-excellence-entrance-scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Manitoba International Excellence Entrance Scholarship',
      'Manitoba $25000 international entrance scholarship Canada',
      'University of Manitoba December 1 scholarship deadline',
    ],
  },

  // ── 4. USA — UT Dallas Academic Excellence Scholarship (AES) ──────────────
  {
    slug: 'ut-dallas-academic-excellence-scholarship-aes-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'UT Dallas Academic Excellence Scholarship (AES) Guide',
    descriptionEn:
      'UT Dallas Academic Excellence Scholarship (AES): automatic Dec 1 freshman review, 8 funded semesters, Graduate Usage Policy, and 3.0 GPA pacing.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The University of Texas at Dallas, Richardson, Texas, United States' },
      { label: 'Funding span & usage', value: '8 funded semesters (Fall & Spring); unused semesters eligible for UT Dallas graduate school under Graduate Usage Policy' },
      { label: 'Application & acceptance dates', value: 'Automatic review via complete ApplyTexas/Common App file by December 1; June 1 strict acceptance deadline' },
      { label: 'Renewal & pacing floor', value: 'Minimum 3.0 semester & cumulative GPA, full-time load (12 hrs UG / 9 hrs Grad), and 15 hrs/sem (30 hrs/yr) 4-year pacing' },
    ],
    sections: [
      {
        headingEn: 'Automatic December 1 freshman review, holistic criteria, and June 1 acceptance',
        bodyEn:
          'The **Academic Excellence Scholarship (AES)** is the flagship merit award for incoming **first-time-in-college freshmen** admitted to **The University of Texas at Dallas** for the fall term immediately following high school graduation.\n\n- **No separate scholarship application:** Your completed **ApplyTexas** or **Common Application** admission file serves as your AES application, provided all required materials arrive by the **December 1** AES deadline (official high school transcripts, SAT/ACT scores if submitted prior to December 1, and optional supplemental materials including an essay, résumé, and up to **three** letters of recommendation).\n- **Holistic cohort review:** Award criteria and amounts vary by applicant cohort; no specific test score or metric guarantees an award. Reviewers evaluate overall academic grades and trends, curriculum rigor (AP, IB, dual credit), high school rank/GPA, SAT/ACT scores if provided, and optional essay, résumé, and recommendations.\n- **Strict acceptance deadline:** Recipients must formally accept their AES offer by **June 1** (UT Dallas notes there are **no exceptions** to the June 1 deadline).',
        sourceUrls: [
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/',
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/aes-for-prospective-freshmen/',
        ],
      },
      {
        headingEn: 'Eight funded semesters, Graduate Usage Policy, 3.0 GPA, and 4-year credit pacing',
        bodyEn:
          'AES supports up to **eight funded semesters** (required Fall and Spring enrollment; summer optional) and unlocks additional academic benefits alongside strict semester-by-semester continuation standards.\n\n- **Graduate Usage & Study Abroad:** Under UT Dallas’s **Graduate Usage Policy**, students who finish their bachelor’s degree early (for instance using AP, IB, or dual credit) may request to apply remaining AES semesters toward a **UT Dallas graduate degree** if graduate matriculation begins in the immediately following long semester (excluding second bachelor’s degrees, post-baccalaureate study, or graduate certificates). AES funds may also support approved study-abroad programmes (including the Archer Program in Washington, D.C.) and freshman participation in the **Anson L. Clark Summer Research Program**.\n- **Renewal & 4-Year Pacing milestones:** Recipients must maintain at least a **3.0 semester GPA** and **3.0 cumulative GPA**, enroll full-time (**12 credit hours** undergraduate / **9 hours** graduate), adhere to the UT Dallas Student Code of Conduct, and hit cumulative degree-credit milestones every term (**15** after Year 1 Fall, **30** Year 1 Spring, **45** Year 2 Fall, **60** Year 2 Spring, **75** Year 3 Fall, **90** Year 3 Spring, **105** Year 4 Fall, graduating Year 4 Spring; AP/IB/dual credit counting toward the degree helps satisfy pacing).\n- **Probation & termination:** Falling below GPA, pacing, or full-time rules places a scholar on semester probation (requiring participation in the **AES Student Success Program** via SOAR); continued non-compliance triggers final probation or suspension, and suspension/expulsion for Code of Conduct violations terminates AES without probation.\n\nThis guide provides general educational information, not financial or U.S. immigration advice — verify active cohort award structures, FAFSA/TASFA coordination, and F-1 status requirements on enroll.utdallas.edu and travel.state.gov.',
        sourceUrls: [
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/',
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/aes-for-current-recipients/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a separate application for the UT Dallas Academic Excellence Scholarship (AES)?',
        answerEn:
          'No. Completing your ApplyTexas or Common Application freshman admission file — with official transcripts and any test scores or supplemental documents — by the December 1 deadline automatically enters you for AES review.',
        sourceUrls: [
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/aes-for-prospective-freshmen/',
        ],
      },
      {
        questionEn: 'Can unused UT Dallas AES semesters be carried into graduate school?',
        answerEn:
          'Yes, under the Graduate Usage Policy. Recipients who complete their bachelor’s degree in fewer than eight semesters and matriculate into a UT Dallas graduate degree in the immediately following long semester may request approval during their final undergraduate semester to apply remaining AES semesters (not valid for a second bachelor’s or graduate certificate).',
        sourceUrls: [
          'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['university-of-texas-at-dallas'],
    relatedGuideSlugs: [
      'how-to-get-into-ut-dallas',
      'boston-university-presidential-scholarship-guide',
    ],
    sources: [
      {
        label: 'UT Dallas — Academic Excellence Scholarship (AES) Overview & Graduate Usage Policy',
        url: 'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/',
      },
      {
        label: 'UT Dallas — AES for Prospective Freshmen (December 1 & June 1 Deadlines)',
        url: 'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/aes-for-prospective-freshmen/',
      },
      {
        label: 'UT Dallas — AES for Current Recipients (3.0 GPA, 4-Year Pacing & Probation)',
        url: 'https://enroll.utdallas.edu/affordability/freshman-scholarships/academic-excellence-scholarship/aes-for-current-recipients/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'UT Dallas Academic Excellence Scholarship AES',
      'UTD AES December 1 deadline 3.0 GPA pacing',
      'UT Dallas Graduate Usage Policy scholarship',
    ],
  },

  // ── 5. Australia & NZ — RMIT Foundation Academic Scholarships ─────────────
  {
    slug: 'rmit-foundation-academic-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'RMIT Foundation Academic Scholarships (2027) Guide',
    descriptionEn:
      'RMIT Foundation Academic Scholarships (2027): 40 AUD 5,000 international tuition awards, Jan 28 & Jul 14 deadlines, and ELICOS rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'RMIT University (RMIT Training / RMIT UP), Melbourne, Victoria, Australia' },
      { label: 'Value & 2027 quota', value: 'AUD 5,000 one-off tuition payment (paid after first census date); 40 scholarships available for 2027' },
      { label: '2027 closing dates', value: 'Semester 1 2027: 28 January 2027 · Semester 2 2027: 14 July 2027 (rolling until exhausted)' },
      { label: 'Application & stacking', value: 'Automatic via RMIT study application; compatible with English to Foundation Studies Pathway Bursary' },
    ],
    sections: [
      {
        headingEn: 'AUD 5,000 tuition credit, 40 places for 2027, and global international eligibility',
        bodyEn:
          'The **Foundation Academic Scholarships** at **RMIT University** in Melbourne allocate **40 scholarships for 2027** to high-achieving international students commencing any stream of RMIT’s **Foundation Studies** pathway programme.\n\n- **Award value & disbursement:** Each scholarship provides a **one-off AUD 5,000** reduction applied strictly toward future tuition fees and credited into the student’s university account **after the first census date** (non-refundable).\n- **Eligibility:** Open globally to international students who hold (or plan to apply for) a valid Australian student visa prior to commencement and hold a **full or conditional offer** to start any stream of RMIT’s Foundation Studies programme in **Semester 1 or Semester 2, 2027**.\n- **ELICOS packaged offers:** Applicants holding an **ELICOS packaged offer** may qualify provided they commence the eligible Foundation Studies programme during **2027**.',
        sourceUrls: [
          'https://www.rmit.edu.au/scholarships/international-scholarships/foundation-academic-scholarships',
        ],
      },
      {
        headingEn: '2027 closing dates, rolling selection, non-deferral, and stacking rules',
        bodyEn:
          'RMIT assesses applicants automatically from their study application — no separate scholarship portal is needed — and awards places on a **rolling basis until the 40-award allocation is exhausted**.\n\n- **2027 deadlines:** Closing dates are **28 January 2027** for the **Semester 1 2027** intake and **14 July 2027** for the **Semester 2 2027** intake. Selection is based on academic merit; successful recipients receive scholarship terms in their offer letter, while unsuccessful applicants are not contacted.\n- **Exclusions & stacking:** Recipients must **not** hold another external scholarship or government-funded sponsorship covering tuition fees. However, students awarded RMIT’s **English to Foundation Studies Pathway Bursary** remain explicitly eligible to hold this scholarship.\n- **No deferral:** The award applies solely to the eligible programme and duration listed on the initial offer letter and **cannot be deferred** to another intake or academic year.\n\nThis guide provides general educational information, not financial or Australian immigration advice — verify active 2027 quota availability, census dates, and Student visa (subclass 500) requirements on rmit.edu.au and homeaffairs.gov.au.',
        sourceUrls: [
          'https://www.rmit.edu.au/scholarships/international-scholarships/foundation-academic-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the AUD 5,000 RMIT Foundation Academic Scholarship paid?',
        answerEn:
          'RMIT credits the AUD 5,000 one-off tuition payment directly into the student’s university account after the first census date; it applies only toward tuition fees and is non-refundable.',
        sourceUrls: [
          'https://www.rmit.edu.au/scholarships/international-scholarships/foundation-academic-scholarships',
        ],
      },
      {
        questionEn: 'Can I defer the RMIT Foundation Academic Scholarship to a later intake?',
        answerEn:
          'No. RMIT specifies that the scholarship cannot be deferred to another year or intake and must be used for the 2027 intake stated on the offer letter.',
        sourceUrls: [
          'https://www.rmit.edu.au/scholarships/international-scholarships/foundation-academic-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['rmit-university'],
    relatedGuideSlugs: [
      'rmit-university-admission-guide',
      'university-of-wollongong-excellence-scholarships-guide',
    ],
    sources: [
      {
        label: 'RMIT University — Foundation Academic Scholarships (2027 Allocation, Deadlines & Terms)',
        url: 'https://www.rmit.edu.au/scholarships/international-scholarships/foundation-academic-scholarships',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'RMIT Foundation Academic Scholarships 2027',
      'RMIT AUD 5000 Foundation Studies international scholarship',
      'Melbourne pathway scholarship RMIT 2027 deadlines',
    ],
  },

  // ── 6. Middle East — Murdoch University Dubai Academic Merit Scholarships ─
  {
    slug: 'murdoch-university-dubai-academic-merit-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Murdoch University Dubai Academic Merit Scholarships',
    descriptionEn:
      'Murdoch University Dubai Academic Merit Scholarships: automatic 15%–40% UG & PG tuition waivers by grade band, 5% stacking, and renewal rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Murdoch University Dubai, Dubai Knowledge Park, United Arab Emirates' },
      { label: 'Merit waiver tiers', value: '15%, 25%, 35%, or 40% tuition fee waiver across all Undergraduate & Postgraduate degrees (automatic review)' },
      { label: 'Additional campus awards', value: '50% Foundation / 25% Diploma pathway awards; 100% top current student trimester award (up to 12 credit points, ≥85%)' },
      { label: 'Stacking & credit cap', value: 'Combinable only with Early Bird (5%) and/or Partner School bursary (5%); applies to 72 credits (UG) / 36 credits (PG)' },
    ],
    sections: [
      {
        headingEn: 'Automatic 15%–40% Undergraduate and Postgraduate grade bands and pathway awards',
        bodyEn:
          '**Murdoch University Dubai** automatically assesses commencing students for **Academic Merit Scholarships** ranging from **15% to 40%** of total tuition across all Undergraduate and Postgraduate degrees — **no separate scholarship application is required**.\n\n- **Published Undergraduate grade bands (15% / 25% / 35% / 40%):** Thresholds are published by curriculum, including **IB Diploma** (28–31 / 32–35 / 36–39 / >40), **UK A-Levels & NCUK** (C / B / A / A*), **Australian ATAR & Indian CBSE/CISCE** (65%–74% / 75%–84% / 85%–94% / ≥95%), **Indian State Boards & Pakistan HSSC** (70%–74% / 75%–84% / 85%–94% / ≥95%), **US High School Diploma GPA** (2.8–3.0 / 3.1–3.3 / 3.4–3.7 / ≥3.8), **BTEC Level 3** (Pass / Merit / Distinction / Distinction*), and **Ukraine 12-point scale** (8.0–8.9 to 11.0–12.0).\n- **Published Postgraduate bands (15% / 25% / 35% / 40%):** Based on prior university averages, including **UK** (50% / 60% / 65% / 70%), **4.0-scale GPA (USA, Canada, India)** (2.6–3.0 / 3.1–3.3 / 3.4–3.7 / ≥3.8), **10-point India GPA** (6.5–7.4 / 7.5–8.4 / 8.5–9.4 / ≥9.5), and **percentage systems (Australia, Canada, India, Kenya, Nigeria, Pakistan, RCIS)** (65%–74% / 75%–84% / 85%–94% / ≥95%).\n- **Pathway, MBA & Top-Performer awards:** Commencing pathway students receive **50%** for Foundation and **25%** for Diploma (with progressing GPAs of 2.6 to ≥3.8 earning **15%–40%** into UG); MBA applicants who do not qualify for a higher merit band may access limited **20% MBA Scholarships**; and each trimester one current Murdoch Dubai student achieving at least **85%** receives a **100% scholarship** for up to **12 credit points**.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/study/scholarships/academic-merit-scholarships/',
        ],
      },
      {
        headingEn: 'Stacking limits, 72/36 credit caps, trimester renewal, and non-transferability to Perth',
        bodyEn:
          'Murdoch University Dubai sets explicit stacking, continuation, and campus-scope conditions on all tuition waivers.\n\n- **Stacking rules:** Academic Merit Scholarships may be combined **only** with the **5% Early Bird discount** (paid by published trimester confirmation deadlines) and/or the **5% Partner School bursary** (including GEMS schools; partner-school entrants without a merit scholarship receive a 10% bursary). Separate discounts such as **Esaad Card (20%)** and **Murdoch Alumni postgraduate bursary (20%)** combine only with the 5% Early Bird discount.\n- **Credit caps & exclusions:** Standard scholarships apply across **72 credit points** for Undergraduate degrees and **36 credit points** for Postgraduate degrees, cover **tuition fees only** (never housing, visa, health cover, or transport), and **do not cover repeated units**, which are billed at full price.\n- **Trimester renewal & Dubai-only rule:** Eligibility is reviewed at the end of every trimester — recipients must maintain a **minimum Pass in each unit/subject** and remain in good ethical and judicial standing (extended deferment exceeding **2 consecutive trimesters** cancels the award). Scholarships awarded at Murdoch University Dubai are **not transferable** to Murdoch University in Perth or any other campus.\n\nThis guide provides general educational information, not financial or UAE immigration advice — verify active trimester deadlines, KHDA-recognised fee schedules, and UAE student-visa requirements on murdochuniversitydubai.com and u.ae.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/study/scholarships/academic-merit-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to submit a separate scholarship form at Murdoch University Dubai?',
        answerEn:
          'No. Murdoch University Dubai states that no separate scholarship application is necessary; Academic Merit Scholarships (15%–40%) are assessed automatically from your submitted academic transcripts.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/study/scholarships/academic-merit-scholarships/',
        ],
      },
      {
        questionEn: 'Can a Murdoch University Dubai scholarship transfer if I move to the Perth campus?',
        answerEn:
          'No. Murdoch University Dubai explicitly states that scholarships and fee waivers awarded at the Dubai campus are not transferable to Murdoch University in Perth, Western Australia, or any other Murdoch campus.',
        sourceUrls: [
          'https://www.murdochuniversitydubai.com/study/scholarships/academic-merit-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['murdoch-university-dubai'],
    relatedGuideSlugs: [
      'murdoch-university-dubai-admission-guide',
      'heriot-watt-university-dubai-undergraduate-merit-scholarship-guide',
    ],
    sources: [
      {
        label: 'Murdoch University Dubai — Academic Merit Scholarships (Grade Bands, Discounts & Terms)',
        url: 'https://www.murdochuniversitydubai.com/study/scholarships/academic-merit-scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Murdoch University Dubai Academic Merit Scholarships',
      'Murdoch Dubai 15% 40% scholarship IB CBSE A-Level',
      'Dubai Knowledge Park undergraduate postgraduate tuition waiver',
    ],
  },

  // ── 7. East & SE Asia — Shanghai Jiao Tong University (SJTU) Scholarship ──
  {
    slug: 'sjtu-international-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'Shanghai Jiao Tong University (SJTU) Scholarship Guide',
    descriptionEn:
      'Shanghai Jiao Tong University (SJTU) Scholarship: 4-year UG First/Second/Third-Class tiers (up to full tuition + CNY 2,500/mo) and PG funding.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Shanghai Jiao Tong University (SJTU), Shanghai, China' },
      { label: 'UG First-Class (4 years)', value: 'Full tuition + CNY 2,500/month living allowance + accommodation subsidy (CNY 1,100/mo on EN/FR track) + insurance' },
      { label: 'UG Second & Third-Class', value: 'Chinese track: full tuition or housing subsidy; EN/FR track: 50% tuition + CNY 1,100/mo housing (2nd) or 25% tuition (3rd)' },
      { label: 'Graduate & non-stacking', value: 'Master’s SJTU & Tuition Waiver awards + PhD full package; cannot hold another scholarship simultaneously' },
    ],
    sections: [
      {
        headingEn: 'Four-year Undergraduate First-, Second-, and Third-Class scholarship tiers',
        bodyEn:
          'The **Shanghai Jiao Tong University (SJTU) Scholarship** funds admitted international degree students across Chinese-taught, English/French-taught Undergraduate, Master’s, and Doctoral programmes.\n\n- **Undergraduate Chinese-Taught Programme (4 years):** **First-Class** covers tuition, a **CNY 2,500/month** living allowance, accommodation subsidy, and insurance; **Second-Class** covers tuition, a **CNY 1,100/month** accommodation subsidy, and insurance; **Third-Class** covers the **CNY 1,100/month** accommodation subsidy and insurance.\n- **Undergraduate English & French Programmes (4 years):** **First-Class** covers tuition, a **CNY 2,500/month** living allowance, a **CNY 1,100/month** accommodation subsidy, and insurance; **Second-Class** covers **50% of tuition**, a **CNY 1,100/month** accommodation subsidy, and insurance; **Third-Class** covers **25% of tuition** and insurance.\n- **Graduate SJTU Scholarships:** International **Doctoral** scholarships provide a monthly stipend, tuition waiver, group comprehensive insurance in China, and partial accommodation subsidy. International **Master’s** programmes offer two tiers: the **Master’s SJTU Scholarship** (monthly stipend, standard tuition waiver, comprehensive insurance, and partial accommodation subsidy) and **Tuition Waiver Scholarships** (standard tuition waiver and comprehensive insurance), with additional school/college awards detailed in individual prospectuses.',
        sourceUrls: [
          'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/62',
        ],
      },
      {
        headingEn: 'Integrated online application, interview-weighted selection, and non-duplication rule',
        bodyEn:
          'SJTU integrates its university scholarship directly into the admissions workflow rather than operating a detached post-admission form.\n\n- **How to apply:** Undergraduate Chinese-track applicants select **“Apply for scholarship”** inside SJTU’s online application form (selection is based on the comprehensive ranking of both **academic and interview performance**, announced alongside admission results). Undergraduate English & French track applicants apply through the designated **Common application system** and provide the English-language certificate required by their programme. Graduate applicants follow the scholarship instructions inside SJTU’s **Foreign Students Apply** portal (apply.sjtu.edu.cn).\n- **No double-award holding:** Recipients must be officially admitted by SJTU and **must not simultaneously hold any other scholarship**.\n\nThis guide provides general educational information, not financial or Chinese immigration advice — verify active intake deadlines, HSK/English thresholds, and X1 student-visa rules on global.sjtu.edu.cn and China’s official embassy/consulate portals.',
        sourceUrls: [
          'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/62',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the SJTU First-Class Undergraduate Scholarship cover?',
        answerEn:
          'For four years, the SJTU First-Class Undergraduate Scholarship covers full tuition, a CNY 2,500/month living allowance, an accommodation subsidy (CNY 1,100/month stated for English/French programmes), and insurance.',
        sourceUrls: [
          'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/62',
        ],
      },
      {
        questionEn: 'Can I combine the SJTU Scholarship with another government or external scholarship?',
        answerEn:
          'No. SJTU explicitly states that awardees must be officially admitted by SJTU and cannot be recipients of other scholarships at the same time.',
        sourceUrls: [
          'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/62',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'hsk'],
    relatedCollegeSlugs: ['shanghai-jiao-tong-university'],
    relatedGuideSlugs: [
      'shanghai-jiao-tong-university-admission-for-international-students',
      'cuhk-undergraduate-admission-scholarships-guide',
    ],
    sources: [
      {
        label: 'Shanghai Jiao Tong University — SJTU Scholarship (Undergraduate & Graduate Tiers and Criteria)',
        url: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/62',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Shanghai Jiao Tong University SJTU Scholarship',
      'SJTU First Class Scholarship 2500 CNY stipend',
      'China international undergraduate graduate scholarship SJTU',
    ],
  },

  // ── 8. Russia & CIS — WIUT Tashkent Scholarship Programme (Uzbekistan) ────
  {
    slug: 'wiut-tashkent-scholarship-programme-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'domestic',
    titleEn: 'WIUT Tashkent Scholarship Programme (100% Waiver) Guide',
    descriptionEn:
      'WIUT Tashkent Scholarship Programme: 30 annual 100% CIFS tuition waivers (60% IELTS / 40% Math), 15 Jul 2027 deadline, and Dean’s List renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Westminster International University in Tashkent (WIUT), Tashkent, Uzbekistan' },
      { label: 'Main award & quota', value: '30 annual scholarships (100% fee waiver) for Uzbekistan citizens entering Level 3 (CIFS); non-transferable if declined' },
      { label: 'Selection formula & 2027 date', value: '60% IELTS (only) + 40% WIUT Math Entrance Exam (UZS 300,000, first attempt only) → written contest; IELTS due 15 July 2027' },
      { label: 'Renewal & self-financed tier', value: 'CIFS Distinction + Undergraduate Dean’s List to retain waiver; 15% Dean’s List discount for self-financed students' },
    ],
    sections: [
      {
        headingEn: '30 annual 100% CIFS fee waivers, 60/40 IELTS-Math ranking, and statutory allocations',
        bodyEn:
          'Funded from the university’s own resources, the **WIUT Scholarship Programme** at **Westminster International University in Tashkent** normally grants **30 full (100%) tuition fee waivers** each year to citizens of the **Republic of Uzbekistan** admitted at **Level 3 — Certificate in International Foundation Studies (CIFS)**.\n\n- **Weighted ranking & strict top-30 rule:** Assessment uses a two-stage competitive process weighted **60% IELTS** (IELTS scores only — no alternative English tests) and **40% WIUT Mathematics Entrance Examination**. Only the **top 30** candidates receive awards; under WIUT policy, if a selected applicant declines an offer, that scholarship **is not transferred** to any candidate outside the top 30.\n- **Statutory & special allocations:** Under **Cabinet of Ministers of Uzbekistan Decree № 417 (2 June 2018)**, WIUT allocates **2 additional scholarship places** for applicants with disability degree groups 1 and 2 based on the top two entry exam scores in that cohort and low socio-economic status evidence (submitted in writing via the Executive Office). WIUT also provides Executive Board–determined additional scholarship places for applicants who completed full-term military service, conditional on annual progression.\n- **Self-financed merit incentive:** Self-financed WIUT students who earn a place on the **Dean’s List** (including CIFS completion with Distinction) receive a **15% tuition discount**. Former post-graduation restrictions on receiving degree certificates for scholarship holders have been lifted.',
        sourceUrls: [
          'https://www.wiut.uz/scholarship',
        ],
      },
      {
        headingEn: 'Seven-step 2027 application sequence, UZS 300,000 math exam, and renewal standards',
        bodyEn:
          'WIUT publishes an explicit seven-step sequence on **admission.wiut.uz** for prospective scholarship contestants.\n\n- **Opt-in & first-attempt math rule:** Create your portal application and tick the checkbox **“Do you want to be considered for a WIUT Scholarship?”** — only applicants who opt in at application time are considered. Next, book and pay **UZS 300,000** for the computer-based **Mathematics Entrance Examination**; **only your first attempt** counts for scholarship evaluation.\n- **15 July 2027 IELTS deadline & Stage 2 written test:** Upload a valid **IELTS** certificate through the Admissions Portal by **15 July 2027**. Top-performing applicants across IELTS and computer-based Math are shortlisted to sit the on-campus **written Scholarship Mathematics Examination**, after which the top 30 awards are announced.\n- **Continuation across Undergraduate degree levels:** To retain the 100% waiver beyond Level 3, scholars must graduate from CIFS with **Distinction** and make the **Dean’s List** at every subsequent Undergraduate degree level; failing to meet this standard withdraws the scholarship.\n\nThis guide provides general educational information, not financial or legal advice — verify active exam sittings, UZS fee updates, and Uzbekistan statutory scholarship criteria on wiut.uz.',
        sourceUrls: [
          'https://www.wiut.uz/scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I retake the WIUT Mathematics Entrance Exam to improve my scholarship score?',
        answerEn:
          'No. WIUT explicitly states that only your first attempt at the computer-based Mathematics Entrance Examination (fee UZS 300,000) is considered for scholarship assessment.',
        sourceUrls: [
          'https://www.wiut.uz/scholarship',
        ],
      },
      {
        questionEn: 'What academic standing is required to keep the WIUT 100% scholarship through graduation?',
        answerEn:
          'Scholars must earn Distinction in the Level 3 Certificate in International Foundation Studies (CIFS) and achieve Dean’s List standing across every Undergraduate degree level; otherwise the scholarship is withdrawn.',
        sourceUrls: [
          'https://www.wiut.uz/scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: ['westminster-international-university-in-tashkent'],
    relatedGuideSlugs: [
      'westminster-international-university-in-tashkent-admission-guide',
      'skoltech-msc-and-phd-scholarship-and-stipend-guide',
    ],
    sources: [
      {
        label: 'Westminster International University in Tashkent — WIUT Scholarship Programme (Conditions & 2027 Steps)',
        url: 'https://www.wiut.uz/scholarship',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'WIUT Tashkent Scholarship Programme 2027',
      'Westminster International University Tashkent 100% fee waiver',
      'WIUT 60% IELTS 40% Math scholarship Uzbekistan',
    ],
  },

  // ── 9. India — Ashoka University Undergraduate Scholarships & Financial Aid
  {
    slug: 'ashoka-university-undergraduate-need-based-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'Ashoka University Undergraduate Scholarships (2027) Guide',
    descriptionEn:
      'Ashoka University Undergraduate Scholarships (2027 intake): 20% tuition to 100% tuition + residence + meals waivers across AY 2027–28 fees and 5 rounds.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Ashoka University, Rajiv Gandhi Education City, Sonipat, Haryana, India' },
      { label: 'AY 2027–28 Year 1 baseline', value: 'INR 11,22,000 tuition + INR 2,28,000 residence + INR 5,400 essential services = INR 13,55,400 (excl. meals & deposits)' },
      { label: '2027 waiver brackets', value: '20% tuition (INR 2,24,400) up to 100% tuition (INR 11,22,000), +50%/100% residence (INR 13,55,400), and +meals' },
      { label: '2027 intake rounds', value: '5 rounds: AMC (Oct 2026), Round 1 (Feb 2027), Round 2 (Apr 2027), Round 3 (tentative Jun 2027), Round 4 (tentative Jun–Jul 2027)' },
    ],
    sections: [
      {
        headingEn: 'AY 2027–28 fee baseline, waiver brackets (20% to full fee), and cohort statistics',
        bodyEn:
          'Since launching its Undergraduate Programme in 2014, **Ashoka University** reports that roughly **44%** of undergraduate students have received financial grants — **58%** receiving partial tuition waivers and **42%** receiving at least a **100% tuition waiver** (or tuition plus residence/meals).\n\n- **August 2027 cohort first-year fees (AY 2027–28):** Published annual charges are **INR 11,22,000** tuition, **INR 2,28,000** residence (9-month stay, utilities, pantry, and gym), and **INR 5,400** essential services (medical insurance and laundry) — totalling **INR 13,55,400**, excluding a fixed minimum meal charge of **INR 10,000/semester** (**INR 20,000/year**; full daily meals INR 400/day on actuals) and one-time confirmation payments (**INR 50,000** refundable admissions fee, **INR 85,000** refundable security/meal deposit, and **INR 10,000** non-refundable acceptance fee). Annual fees are subject to inflation revision (approximately 5%–8% annually over the past three years).\n- **2027 scholarship brackets:** Published need-based tiers scale from **20% tuition waiver (INR 2,24,400)** in 10% increments up to **100% tuition waiver (INR 11,22,000)**, **100% tuition + 50% residence (INR 12,38,700)**, **100% tuition + 100% residence (INR 13,55,400)**, and **100% tuition, residence, meals, and essential services**. For the UG 2026–30 class, **7%** also received Exceptional Scholarships covering stipend and stationery allowances.',
        sourceUrls: [
          'https://www.ashoka.edu.in/undergraduate-programme-scholarships/',
        ],
      },
      {
        headingEn: 'Post-offer application rule, payment-deadline extension, and 2027 round calendar',
        bodyEn:
          'Ashoka separates admissions offers from need-based scholarship review so applicants apply for aid **immediately upon receiving an offer of admission**.\n\n- **2027 Undergraduate Scholarships Calendar:** Scholarship forms open the day you receive an admission offer across five published rounds: **AMC Round** (open 7 Oct 2026, close 14 Oct 2026, notify 28 Oct 2026, accept 18 Nov 2026), **Round 1** (open 3 Feb 2027, close 10 Feb 2027, notify 11 Mar 2027), **Round 2** (open 14 Apr 2027, close 21 Apr 2027, notify 18 May 2027), **Round 3** (tentative: open 7 Jun 2027, close 14 Jun 2027, notify 13 Jul 2027), and **Round 4** (tentative: open 30 Jun 2027, close 7 Jul 2027, notify 28 Jul 2027, accept 30 Jul 2027).\n- **Payment deadline protection:** Admitted candidates awaiting a need-based scholarship decision are **not required to make any fee payment** until their final scholarship outcome is communicated, and their payment deadlines are extended accordingly.\n\nThis guide provides general educational information, not financial or legal advice — verify active round schedules, income documentation, and final committee offers directly on ashoka.edu.in.',
        sourceUrls: [
          'https://www.ashoka.edu.in/undergraduate-programme-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I have to pay Ashoka University’s offer confirmation fee before my scholarship result is released?',
        answerEn:
          'No. Ashoka states that admitted applicants who have submitted the need-based scholarship form and are awaiting a decision are not required to make any payment until the final scholarship outcome is communicated, with payment deadlines extended accordingly.',
        sourceUrls: [
          'https://www.ashoka.edu.in/undergraduate-programme-scholarships/',
        ],
      },
      {
        questionEn: 'Can Ashoka’s undergraduate financial aid cover residence and meals in addition to tuition?',
        answerEn:
          'Yes. Beyond 20%–100% tuition waivers (INR 2,24,400 to INR 11,22,000 for AY 2027–28), Ashoka offers brackets covering 100% tuition plus 50% residence (INR 12,38,700), 100% tuition and residence (INR 13,55,400), and full tuition, residence, meals, and essential services.',
        sourceUrls: [
          'https://www.ashoka.edu.in/undergraduate-programme-scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['ashoka-university'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-ashoka-university',
      'plaksha-university-undergraduate-scholarships-and-financial-aid-guide',
    ],
    sources: [
      {
        label: 'Ashoka University — Undergraduate Programme Scholarships (AY 2027–28 Fees, Brackets & Round Calendar)',
        url: 'https://www.ashoka.edu.in/undergraduate-programme-scholarships/',
      },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Ashoka University undergraduate scholarships 2027',
      'Ashoka University need-based financial aid INR 1122000',
      'Ashoka 2027 scholarship brackets and round dates',
    ],
  },
];

/**
 * Bidirectional reverse-link hook for Wave 23A's 9 paired existing university admission guides.
 * Preserves each existing guide's original `lastVerified` and stamps `contentUpdated: '2026-12-14'`
 * strictly where `lastVerified < '2026-12-14'` (§5).
 */
const WAVE23A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-leeds': [
    'university-of-leeds-international-excellence-scholarships-guide',
  ],
  'how-to-get-admission-in-lund-university': [
    'lund-university-global-scholarship-guide',
  ],
  'university-of-manitoba-admission-guide': [
    'university-of-manitoba-international-excellence-entrance-scholarship-guide',
  ],
  'how-to-get-into-ut-dallas': [
    'ut-dallas-academic-excellence-scholarship-aes-guide',
  ],
  'rmit-university-admission-guide': [
    'rmit-foundation-academic-scholarships-guide',
  ],
  'murdoch-university-dubai-admission-guide': [
    'murdoch-university-dubai-academic-merit-scholarships-guide',
  ],
  'shanghai-jiao-tong-university-admission-for-international-students': [
    'sjtu-international-scholarship-guide',
  ],
  'westminster-international-university-in-tashkent-admission-guide': [
    'wiut-tashkent-scholarship-programme-guide',
  ],
  'how-to-get-admission-in-ashoka-university': [
    'ashoka-university-undergraduate-need-based-scholarships-guide',
  ],
};

export function applyWave23AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE23A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
  if (!extra) return guide;
  const merged = Array.from(new Set([...guide.relatedGuideSlugs, ...extra]));
  if (merged.length === guide.relatedGuideSlugs.length) return guide;
  return {
    ...guide,
    relatedGuideSlugs: merged,
    ...(guide.lastVerified < '2026-12-14' ? { contentUpdated: '2026-12-14' } : {}),
  };
}
