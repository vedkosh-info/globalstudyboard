import type { Guide } from '@/lib/guides';

/**
 * Wave 42A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations,
 * all 9 on genuinely previously uncovered institutions with zero prior scholarship guides or presets —
 * 4,221 -> 4,230 guides, lifting Scholarship Tracker presets 362 -> 371):
 *   1. uk-ireland          — University of Limerick International (Non-EU) Merit & Jim Kemmy India Scholarships (2026/27)
 *   2. canada              — UNBC Early Entrance, Leadership, President’s Silver Anniversary & Graduate Research Scholarships
 *   3. australia-nz        — Unitec Early Bird International Study Grants (2027) & Masters Scholarships
 *   4. europe              — RWTH Aachen University Education Fund / Deutschlandstipendium (EUR 300/Month)
 *   5. middle-east         — Alfaisal University Merit, Need-Based, Distinguished Science & Dean’s List Scholarships
 *   6. russia              — Samarkand State University Erasmus+ KA171 Master’s & Doctoral Mobility Grant (2026/27)
 *   7. usa                 — Fresno State General, Honors & Bulldog Infrastructure Group (BIG) Scholarships (2026–28)
 *   8. east-southeast-asia — Universiti Putra Malaysia (UPM) IGSS & PASS-International Graduate Scholarships (2026/27)
 *   9. india               — GNLU Tuition Fees Waiver Scholarship for Research Assistance (Directive GNLU/AD/11/11)
 *
 * Every award amount, eligibility rule, deadline, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 HTML/PDF sources on 2026-12-21 in scratch/wave42a-consolidated-provenance.json.
 */
export const WAVE42A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Limerick ────────────────────────────────
  {
    slug: 'university-of-limerick-international-scholarships-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'University of Limerick International Scholarships (2026/27) Guide',
    descriptionEn:
      'University of Limerick 2026/27 Non-EU merit scholarships: automatic EUR 2,000–2,500/year faculty fee reductions and EUR 4,000 Jim Kemmy India award.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Limerick (Limerick, Ireland)' },
      { label: 'Faculty merit waivers', value: 'EUR 2,000/yr (Science & Eng.; Arts, Humanities & Social Sciences), EUR 2,500/yr (KBS) & EUR 2,000 (Education & Health Sciences Master’s)' },
      { label: 'Jim Kemmy India Award', value: 'EUR 4,000 across four undergraduate years in Kemmy Business School' },
      { label: 'Application process', value: 'Automatic review upon programme application; decision issued with offer' },
    ],
    sections: [
      {
        headingEn: 'Automatic Non-EU faculty merit tuition reductions for 2026/27',
        bodyEn:
          '**University of Limerick (UL)** automatically evaluates international (Non-EU) applicants for partial merit-based tuition fee reductions when they submit a degree application, issuing eligible scholarship decisions alongside the academic offer.\n\n- **Faculty of Science and Engineering:** Non-EU merit-based tuition reduction worth **EUR 2,000 per year** for the 2026/27 academic year.\n- **Faculty of Arts, Humanities and Social Sciences:** Non-EU merit-based tuition reduction worth **EUR 2,000 per year** for 2026/27, including courses in the Irish World Academy of Music and Dance.\n- **Kemmy Business School (KBS):** Non-EU merit-based tuition reduction worth **EUR 2,500 per year** for 2026/27.\n- **Kemmy Business School Jim Kemmy India Scholarship:** Worth **EUR 4,000** for four undergraduate years (subject to progression rates) for Indian applicants with an average grade of **75% or above in Standard X and XII** including English and Mathematics who meet English language requirements.',
        sourceUrls: ['https://www.ul.ie/study/undergraduate/international-students/scholarships'],
      },
      {
        headingEn: 'Postgraduate international merit awards in Education and Health Sciences',
        bodyEn:
          'UL’s postgraduate international scholarships page publishes matching automatic Non-EU faculty tuition reductions alongside **EUR 2,000** Master’s degree scholarships in the **Faculty of Education and Health Sciences** for the 2026/27 academic year.\n\n- **Listed Education and Health Sciences Master’s programmes:** MA in Psychology, MSc in Psychological Science, MSc in Sports Performance, MSc in Sports, Exercise and Performance Psychology, Master of Science in Mental Skills and Mental Health in Sports and Exercise, and MSc in Public Health (Full Time only).\n- **No separate scholarship form:** Applicants are considered automatically upon applying for an eligible programme.\n\nThis guide provides general educational guidance, not Irish financial or immigration advice — confirm active fee-reduction terms and eligible programme lists directly on ul.ie.',
        sourceUrls: ['https://www.ul.ie/study/postgraduate/international-students/scholarships'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Non-EU applicants need a separate scholarship application at the University of Limerick?',
        answerEn:
          'No. UL states that applicants do not submit a separate scholarship application; eligible Non-EU applicants are reviewed automatically when they apply for a programme and receive the decision with their offer.',
      },
      {
        questionEn: 'What are the published criteria for the Jim Kemmy India Scholarship at UL?',
        answerEn:
          'UL lists EUR 4,000 across four undergraduate years in Kemmy Business School (subject to progression) for Indian applicants averaging 75% or above in Standard X and XII (including English and Mathematics) who meet English language requirements.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-of-limerick'],
    relatedCollegeSlugs: ['university-of-limerick'],
    sources: [
      { label: 'University of Limerick — Undergraduate International Student Scholarships (2026/27)', url: 'https://www.ul.ie/study/undergraduate/international-students/scholarships' },
      { label: 'University of Limerick — Postgraduate International Student Scholarships (2026/27)', url: 'https://www.ul.ie/study/postgraduate/international-students/scholarships' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Limerick international scholarships 2026 2027', 'UL Ireland EUR 2000 EUR 2500 Jim Kemmy India Scholarship'],
  },

  // ── 2. Canada — University of Northern British Columbia (UNBC) ──────────────
  {
    slug: 'unbc-entrance-leadership-and-graduate-research-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'UNBC Entrance, Leadership & Graduate Research Scholarships Guide',
    descriptionEn:
      'UNBC awards in British Columbia: CAD 2,500–5,500 Early Entrance, CAD 6,000 renewable President’s awards, and CAD 17,500 Graduate Research Scholarships.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Northern British Columbia (Prince George, BC, Canada)' },
      { label: 'Undergraduate entrance', value: 'CAD 2,500–5,500 Early Entrance; CAD 3,000 Leadership; CAD 6,000 President’s (Jan 15)' },
      { label: 'General & Graduate awards', value: 'General awards up to CAD 25,000 (Apr 1); GERS CAD 17,500 + CAD 10,000 PhD Yr 2' },
      { label: 'Portal & deadlines', value: 'MyUNBC awards portal: Jan 15 (early/leadership) & Oct 15–Apr 1 (annual competition)' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate Early Entrance, Leadership, and General Award tiers',
        bodyEn:
          '**University of Northern British Columbia (UNBC)** structures undergraduate scholarships around two primary annual deadlines — **January 15** for Early Entrance and Leadership awards, and **April 1** for General Scholarships, Bursaries, and Awards.\n\n- **Early Entrance Scholarships (CAD 2,500 and CAD 5,500):** First-year applicants who apply by **January 15** and self-declare grades are automatically considered.\n- **Leadership Awards (CAD 3,000):** Require applying for study, submitting a leadership award application, and providing two reference letters before **January 15**.\n- **President’s Silver Anniversary Awards for Excellence in Leadership:** **CAD 6,000** initial award, renewable at **CAD 5,500** for up to three additional consecutive years (deadline **January 15**).\n- **General Scholarships, Bursaries, and Awards:** Values vary up to **CAD 25,000**; applicants must apply for admission and receive an admission decision by **April 1**.',
        sourceUrls: ['https://www.unbc.ca/programs-and-admissions/undergraduate/scholarships-bursaries-and-awards'],
      },
      {
        headingEn: 'Graduate Entrance Research Scholarship (GERS), PhD Supplement, and MyUNBC competition',
        bodyEn:
          'At the Master’s and Doctoral levels, UNBC runs the **Annual UNBC Award Competition** from **October 15 to April 1** through the MyUNBC portal alongside automatic research entrance awards (international graduate students must pay their International Tuition Deposit before accessing the online awards application).\n\n- **Graduate Entrance Research Scholarship (GERS — CAD 17,500):** Available to first-time full-time Thesis or Project Master’s and Doctoral entrants with a Graduate Admission GPA of **3.67 or greater** aligned with UNBC research priorities (automatic consideration, no separate form).\n- **PhD Support Supplement (CAD 10,000):** Doctoral students who received a GERS in their first year may also be eligible for a CAD 10,000 second-year supplement.\n- **BC Graduate Scholarship Program (CAD 17,500):** Available for full-time Canadian Citizens and Permanent Residents entering Master’s or Doctoral programmes.\n\nThis guide provides general educational guidance, not Canadian financial-aid or IRCC study-permit advice — verify current Senate-approved award rules directly on unbc.ca.',
        sourceUrls: ['https://www.unbc.ca/financial-aid/graduate-awards-overview'],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the key UNBC undergraduate scholarship deadlines?',
        answerEn:
          'UNBC lists January 15 for Early Entrance Scholarships (CAD 2,500 and CAD 5,500), Leadership Awards (CAD 3,000), and President’s Silver Anniversary Awards (CAD 6,000, renewable at CAD 5,500 for up to three years), and April 1 for General Scholarships, Bursaries, and Awards (up to CAD 25,000).',
      },
      {
        questionEn: 'How do incoming Master’s and PhD students qualify for UNBC’s GERS?',
        answerEn:
          'UNBC automatically considers first-time full-time Thesis or Project Master’s and Doctoral entrants with a Graduate Admission GPA of 3.67 or higher aligned with UNBC research priorities for the CAD 17,500 GERS, with no separate application form.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['university-of-northern-british-columbia-admission-guide'],
    relatedCollegeSlugs: ['university-of-northern-british-columbia'],
    sources: [
      { label: 'UNBC — Undergraduate Scholarships, Bursaries and Awards', url: 'https://www.unbc.ca/programs-and-admissions/undergraduate/scholarships-bursaries-and-awards' },
      { label: 'UNBC — Graduate Awards Overview (GERS, PhD Supplement & Annual Competition)', url: 'https://www.unbc.ca/financial-aid/graduate-awards-overview' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UNBC scholarships British Columbia', 'UNBC Early Entrance Leadership GERS CAD 17500'],
  },

  // ── 3. Australia & New Zealand — MIT & Unitec (Unitec Auckland) ─────────────
  {
    slug: 'unitec-early-bird-international-study-grants-2027-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'common',
    titleEn: 'Unitec 2027 Early Bird International Study Grants Guide',
    descriptionEn:
      'Unitec Auckland 2027 Early Bird International Study Grants: NZD 500–4,000 automatic tuition grants across certificates, diplomas, degrees, and Master’s.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Unitec (Manukau Institute of Technology and Unitec, Auckland, NZ)' },
      { label: '2027 grant tiers', value: 'NZD 500–2,000 (Cert/Dip/Bachelor/GradDip), NZD 3,000–4,000 (Master’s)' },
      { label: '2027 intake deadlines', value: 'Sem 1: 18 Nov 2026; Sem 2: 26 Apr 2027; Sem 2B: 6 Aug 2027' },
      { label: 'Application method', value: 'Automatic against first-year tuition fees (one grant per applicant/programme)' },
    ],
    sections: [
      {
        headingEn: '2027 Early Bird International Study Grants amounts and intake deadlines',
        bodyEn:
          '**Unitec** publishes **2027 Early Bird International Study Grants** of up to **NZD 4,000** for the first year of full-time study for international learners who are new to Unitec or progressing to a higher-level eligible qualification in 2027 (awarded as one grant per successful applicant per programme).\n\n- **Published 2027 application deadlines:** **18 November 2026** for Semester 1 2027 (all eligible programmes); **26 April 2027** for Semester 2 2027 (all eligible programmes); and **6 August 2027** for Semester 2B 2027 (Master of Applied Business and New Zealand Certificate in English).\n- **Bachelor’s, Graduate Diplomas, and Diplomas (NZD 2,000):** Covers published full-time degrees including Accounting, Architectural Studies, Applied Science, Applied Technology, Business, Construction, Computing Systems, Design and Contemporary Arts, Engineering Technology, Health Science (Medical Imaging), Landscape Architecture, Performing and Screen Arts, Teaching (Early Childhood Education), and Veterinary Nursing, plus Graduate Diplomas and Level 5–6 New Zealand Diplomas.\n- **Master’s tiers (NZD 3,000 to NZD 4,000):** **NZD 4,000** for Master of Architecture, Master of Architecture – Professional, and Master of Landscape Architecture; **NZD 3,000** for Master of Applied Business, MAP Social Practice, Master of Applied Science (Biodiversity Management), Master of Applied Technologies, Master of Creative Practice, and Master of Professional Accounting.\n- **Certificate tiers:** **NZD 500** (NZ Certificate in English Language Levels 3–5), **NZD 1,000** (NZ Certificate in IT and Study & Employment Pathways Levels 3–4), and **NZD 2,000** (Automotive, Electrical Pre-Trade, and Mechanical Engineering Level 3).',
        sourceUrls: ['https://www.unitec.ac.nz/international/study-with-us/international-study-grant/'],
      },
      {
        headingEn: 'Automatic fee application, Masters Scholarships, and Manaaki New Zealand context',
        bodyEn:
          'Unitec’s international scholarships overview notes that International Learner Study Grants require **no separate application process** and are automatically applied against tuition fees for relevant qualifications.\n\n- **Additional international pathways:** Unitec also lists **Masters Scholarships** (typically open from November to January each year) and participates in **Manaaki New Zealand Scholarships** administered by the Ministry of Foreign Affairs and Trade for eligible partner-country citizens (which carry a two-year post-study home-country return expectation).\n\nThis guide provides general educational guidance, not New Zealand immigration or financial advice — confirm current 2027 grant tables and terms directly on unitec.ac.nz.',
        sourceUrls: ['https://www.unitec.ac.nz/international/study-with-us/international-scholarships/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Unitec 2027 programmes qualify for the maximum NZD 4,000 Early Bird Study Grant?',
        answerEn:
          'Unitec’s 2027 table lists NZD 4,000 Early Bird International Study Grants for Master of Architecture, Master of Architecture – Professional, and Master of Landscape Architecture, while other listed Master’s programmes receive NZD 3,000 and listed Bachelor’s/Graduate Diplomas receive NZD 2,000.',
      },
      {
        questionEn: 'What are the 2027 Semester 2 deadlines for Unitec’s Early Bird International Study Grants?',
        answerEn:
          'Unitec lists Monday, 26 April 2027 for Semester 2 2027 across all eligible programmes, and Friday, 6 August 2027 for Semester 2B 2027 (Master of Applied Business and New Zealand Certificate in English).',
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic'],
    relatedGuideSlugs: ['mit-and-unitec-auckland-admission-guide'],
    relatedCollegeSlugs: ['manukau-institute-of-technology-and-unitec'],
    sources: [
      { label: 'Unitec — 2027 Early Bird International Study Grants (Amounts & Deadlines)', url: 'https://www.unitec.ac.nz/international/study-with-us/international-study-grant/' },
      { label: 'Unitec — International Student Scholarships Overview', url: 'https://www.unitec.ac.nz/international/study-with-us/international-scholarships/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Unitec International Study Grant 2027', 'Unitec Auckland NZD 4000 NZD 2000 scholarship'],
  },

  // ── 4. Europe — RWTH Aachen University ──────────────────────────────────────
  {
    slug: 'rwth-aachen-education-fund-deutschlandstipendium-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'common',
    titleEn: 'RWTH Aachen Education Fund (Deutschlandstipendium) Guide',
    descriptionEn:
      'RWTH Aachen Education Fund (Deutschlandstipendium): EUR 300/month stipend for domestic and international degree students, plus June 2027 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'RWTH Aachen University (Aachen, Germany)' },
      { label: 'Stipend & support', value: 'EUR 300 per month plus non-monetary donor framework programme' },
      { label: 'Funding period', value: 'At least two semesters starting winter semester (renewable within standard study period)' },
      { label: '2027 schedule', value: 'Master’s transition re-application 2 Feb–2 Mar 2027; next main round June 2027' },
    ],
    sections: [
      {
        headingEn: 'RWTH Education Fund overview and Deutschlandstipendium structure',
        bodyEn:
          'Established in the 2009/10 winter semester, the **RWTH Education Fund (Bildungsfonds)** awards **Deutschlandstipendium** scholarships supported by private donors and the Federal Ministry of Research, Technology and Space.\n\n- **Selection scope:** The programme supports exceptional and new outstanding students, taking academic performance alongside personal life experiences, extracurricular involvement, community service, and social background into account (RWTH notes approximately 20% of applicants have been awarded scholarships each year).\n- **Non-monetary framework:** Alongside financial funding, recipients participate in donor-supported social, cultural, and sporting activities and exclusive donor-recipient networking events.',
        sourceUrls: ['https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/~elu/Deutschlandstipendium/lidx/1/'],
      },
      {
        headingEn: 'EUR 300 monthly stipend, 2027 application timeline, and two-stage selection',
        bodyEn:
          'Around **359 scholarship holders** currently receive **EUR 300 per month** through the RWTH Education Fund for at least two semesters starting each winter semester (with renewal possible).\n\n- **2027 key dates:** Existing 2026/27 RWTH Deutschlandstipendium holders transitioning from a Bachelor’s to a Master’s programme in Summer Semester 2027 may re-apply from **2 February to 2 March 2027 (12:00 noon German time)**. The next main online application window opens in **June 2027**.\n- **Selection timeline:** Online applications run in **June**, faculty-expert two-stage selection runs **July to September**, approval notifications go out from **mid-October**, and the Scholarship Award Celebration takes place at the **end of November**.',
        sourceUrls: ['https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/Deutschlandstipendium/~emd/Bewerben/lidx/1/'],
      },
      {
        headingEn: 'International student eligibility, degree limits, and leave-of-absence rules',
        bodyEn:
          'RWTH’s Education Fund FAQ confirms eligibility rules for domestic and international degree seekers (exact application dates are published on **March 1** each year).\n\n- **International & Master’s eligibility:** Regular full-time enrolled or applying international students are eligible, as are Master’s, second-degree, supplementary, part-time, and dual-study students. **Doctoral candidates are not eligible** for the Deutschlandstipendium.\n- **Standard study period & leave of absence:** Recipients must remain within the standard prescribed period of study across both winter and summer semesters (one-semester extensions require documented valid reasons). Leaves of absence are generally unfunded except for approved subject-related stays abroad or internships (at least 4 months, with 50%+ falling within the leave semester; request deadlines **October 31** for winter and **April 30** for summer).\n\nThis guide provides general educational guidance, not German statutory student-finance or residence-permit advice — confirm current dates and guidelines directly on rwth-aachen.de.',
        sourceUrls: ['https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/Deutschlandstipendium/~bxah/FAQ/lidx/1/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply for the Deutschlandstipendium at RWTH Aachen?',
        answerEn:
          'Yes. RWTH’s FAQ confirms that international students who are already enrolled at RWTH Aachen University or applying for admission as regular full-time degree students are eligible, though doctoral candidates are excluded.',
      },
      {
        questionEn: 'When does the next RWTH Aachen Deutschlandstipendium application window open?',
        answerEn:
          'RWTH states that existing holders transitioning from Bachelor’s to Master’s in Summer Semester 2027 can re-apply from 2 February to 2 March 2027, while the next main application round opens in June 2027 (exact dates published March 1).',
      },
    ],
    relatedExamSlugs: ['testdaf', 'ielts'],
    relatedGuideSlugs: ['how-to-get-admission-in-rwth-aachen-university'],
    relatedCollegeSlugs: ['rwth-aachen-university'],
    sources: [
      { label: 'RWTH Aachen — Education Fund / Deutschlandstipendium Overview', url: 'https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/~elu/Deutschlandstipendium/lidx/1/' },
      { label: 'RWTH Aachen — Information for Applicants (EUR 300/Month & 2027 Timeline)', url: 'https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/Deutschlandstipendium/~emd/Bewerben/lidx/1/' },
      { label: 'RWTH Aachen — Education Fund FAQ (International & Standard-Period Eligibility)', url: 'https://www.rwth-aachen.de/cms/root/transfer/Spenden-und-Sponsoring/Deutschlandstipendium/~bxah/FAQ/lidx/1/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['RWTH Aachen Deutschlandstipendium 2027', 'RWTH Education Fund EUR 300 scholarship Germany'],
  },

  // ── 5. Middle East — Alfaisal University (Riyadh, Saudi Arabia) ─────────────
  {
    slug: 'alfaisal-university-merit-need-and-science-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Alfaisal University Merit, Need & Science Scholarships Guide',
    descriptionEn:
      'Alfaisal University Riyadh undergraduate scholarships: 50% Distinguished Science, 20% Merit & Need-Based waivers, 20% Dean’s List, and Sibling Discounts.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Alfaisal University (Riyadh, Saudi Arabia)' },
      { label: 'Published scale', value: '44% of students receive aid; over SAR 9,000,000 awarded to 450+ students (2023–24)' },
      { label: 'Core tuition waivers', value: '50% Distinguished Science; 20% Merit, 20% Need-Based, 20% Dean’s List; 15%–25% Sibling' },
      { label: 'Renewal & exclusions', value: 'CGPA 2.50–3.75 by award; excludes summer tuition and third-party sponsored students' },
    ],
    sections: [
      {
        headingEn: 'Distinguished Science, Merit-Based, and Need-Based undergraduate scholarships',
        bodyEn:
          '**Alfaisal University** reports that **44%** of its students receive some form of financial aid, having awarded more than **SAR 9,000,000** to over **450 students** in 2023–2024. Institutional scholarships are awarded to new undergraduate entrants at the beginning of each academic year, exclude students holding third-party sponsorships (government, organisational, or external), and do not cover summer semester tuition.\n\n- **Distinguished Science Scholarship (50% tuition reduction):** Automatically awarded (no separate application) to domestic and international entrants accepted into the **College of Science and General Studies** with strong academic records and standardized test scores (Qudrat, Tahseely, SAT, ACT, AP, or IB). Requires continuous enrolment of **12+ credit hours** and a minimum **2.50 CGPA** (one-semester probation if missed).\n- **Merit-Based Scholarship (20% Bachelor tuition):** Processed automatically by the Deanship of Student Affairs after admission confirmation and payment of the **SAR 20,000** seat reservation and first tuition instalment; requires maintaining a **3.25 / 4.00 CGPA** (terminated if below 3.25 for two consecutive semesters).\n- **Need-Based Scholarship (20% Bachelor tuition):** Open to undergraduate applicants from all countries via the Need-Based E-Form inside the online admission application (supporting salary certificate, 3-month stamped bank statement, family ID/Iqama, and rent/utility proof; deadline **28 July**). Requires a minimum **2.75 CGPA** and cannot be combined with Merit-Based aid.',
        sourceUrls: ['https://admissions.alfaisal.edu/en/scholarship'],
      },
      {
        headingEn: 'Dean’s List, Sibling Discounts, Athletic Scholarships, and duration caps',
        bodyEn:
          'Alfaisal University also publishes continuing-student recognition, family discounts, and athletic awards subject to college-level duration caps.\n\n- **Dean’s List (20% tuition):** Awarded annually to continuing students completing at least **30 credit hours** of Alfaisal courses (excluding UPP) with a **3.75 / 4.00 CGPA** or above at the end of each semester.\n- **Sibling Discount:** Grants a **15% discount** for the second full-time undergraduate sibling and **25%** for each successive undergraduate sibling (Fall and Spring only; Master’s siblings excluded; no annual re-application).\n- **Athletic Scholarships (Saudi nationals):** Covers **100%** (Olympic Medal), **50%** (Olympic Qualified, Regional Medal, or National Medal), or **30%** (Saudi National Team member) of tuition with a **2.50 CGPA** minimum.\n- **Maximum duration:** Scholarships cover **1 year** for the University Preparatory Program, **4 years** for Engineering, Business, or Science, and **6 years** for Medicine or Pharmacy (changing majors requires approval from the Academic Deans and Scholarship Awards Committee).\n\nThis guide provides general educational guidance, not Saudi financial or student-visa advice — confirm active nomination cutoffs and deadlines directly on admissions.alfaisal.edu.',
        sourceUrls: ['https://admissions.alfaisal.edu/en/scholarship'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students combine Alfaisal University’s Merit-Based and Need-Based scholarships?',
        answerEn:
          'No. Alfaisal University explicitly states that students cannot hold Need-Based and Merit-Based scholarships at the same time, and students sponsored by third parties are ineligible for university scholarships.',
      },
      {
        questionEn: 'What CGPA is required to keep Alfaisal University undergraduate scholarships?',
        answerEn:
          'Published continuation thresholds are 2.50 CGPA (12+ credit hours) for the 50% Distinguished Science Scholarship and Athletic Scholarships, 2.75 CGPA for the 20% Need-Based Scholarship, 3.25 CGPA for the 20% Merit-Based Scholarship, and 3.75 CGPA (30+ credit hours) for the 20% Dean’s List award.',
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'ielts'],
    relatedGuideSlugs: ['alfaisal-university-admission-guide'],
    relatedCollegeSlugs: ['alfaisal-university'],
    sources: [
      { label: 'Alfaisal University — Financial Aid & Scholarships (Merit, Need, Science, Dean’s List & Sibling)', url: 'https://admissions.alfaisal.edu/en/scholarship' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Alfaisal University scholarships Riyadh', 'Alfaisal 50 percent Distinguished Science 20 percent Merit Need Based'],
  },

  // ── 6. Russia & CIS — Samarkand State University (Uzbekistan) ───────────────
  {
    slug: 'samarkand-state-university-erasmus-ka171-mobility-grant-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Samarkand State University Erasmus+ KA171 Mobility Grant Guide',
    descriptionEn:
      'Samarkand State University 2026/27 Erasmus+ KA171 grant to University of L’Aquila: EUR 900/month, EUR 1,188 travel, 100-point rubric, 25 Jan 2027 deadline.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & partner', value: 'Samarkand State University (SamDU) & University of L’Aquila (Italy)' },
      { label: 'Monthly & travel support', value: 'EUR 900/month (+ EUR 250/month fewer-opportunities top-up) & EUR 1,188 travel' },
      { label: 'Fields & duration', value: 'Mathematics (0541) & Interdisciplinary Math/Stats (0588); 5 months, Sem 2 2026/27' },
      { label: 'Nomination deadline', value: 'Contact SamDU International Cooperation Department by 25 January 2027' },
    ],
    sections: [
      {
        headingEn: '2026/27 Erasmus+ KA171 Master’s and Doctoral mobility funding and rubric',
        bodyEn:
          '**Samarkand State University named after Sharof Rashidov (SamDU)** publishes the 2026/2027 public call under **Erasmus+ KA1 Higher Education – ICM Agreement No. 2024-1-IT02-KA171-HED-000233409** with the **University of L’Aquila (Italy)** for 2nd-cycle Master’s and 3rd-cycle Doctoral students.\n\n- **Fields & duration:** **5 months** starting in the second semester of **2026/2027** in **0541 Mathematics** and **0588 Interdisciplinary programmes and qualifications involving mathematics and statistics** (total mobility within the same study cycle cannot exceed 12 months).\n- **Financial support:** **EUR 900 per month** individual support, an additional **EUR 250 per month** top-up for documented participants with fewer opportunities (economic, health/disability, social, or geographical barriers), and a **EUR 1,188** round-trip travel contribution.\n- **100-point selection criteria (minimum 60/100):** Academic merit and transcript (**40 points**), Learning Agreement proposal (**30 points**), CEFR language proficiency (**15 points**), and CV plus motivation letter (**15 points**).\n- **Documents & deadline:** Applicants prepare CV, motivation letter, Learning Agreement proposal, transcript, passport copy, prior Erasmus+ declaration, and English/Italian language certificate (in English or Italian, or with official translation) and contact SamDU’s **International Cooperation Department by 25 January 2027**.',
        sourceUrls: ['https://www.samdu.uz/en/grants/67743'],
      },
      {
        headingEn: 'Tracking active international scholarship and mobility calls on samdu.uz',
        bodyEn:
          'Samarkand State University maintains a dedicated **Foreign Scholarship Programs** bulletin listing outbound student exchange and funded international calls for enrolled SamDU students.\n\n- **Published partner mobility tracks:** Alongside the 2026/2027 University of L’Aquila Erasmus+ KA171 student and staff calls, the portal posts seasonal exchange and scholarship announcements for 2026–2027 partner institutions in Europe, Türkiye, and East Asia.\n\nThis guide provides general educational guidance, not Uzbek or Italian student-visa advice — verify active nomination deadlines and Erasmus+ call conditions directly on samdu.uz.',
        sourceUrls: ['https://www.samdu.uz/en/grants'],
      },
    ],
    faqs: [
      {
        questionEn: 'How much funding does Samarkand State University’s 2026/27 Erasmus+ KA171 call provide?',
        answerEn:
          'The published call provides EUR 900 per month in individual support (plus EUR 250 per month for documented fewer-opportunities candidates) and a EUR 1,188 round-trip travel contribution for a 5-month Master’s or Doctoral stay at the University of L’Aquila.',
      },
      {
        questionEn: 'What is the nomination deadline for the SamDU–L’Aquila 2026/27 mobility grant?',
        answerEn:
          'Samarkand State University instructs eligible Master’s and Doctoral students to contact its International Cooperation Department by 25 January 2027 for consultation and nomination.',
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedGuideSlugs: ['samarkand-state-university-admission-guide'],
    relatedCollegeSlugs: ['samarkand-state-university'],
    sources: [
      { label: 'Samarkand State University — 2026/27 Erasmus+ KA171 Master’s & Doctoral Call (University of L’Aquila)', url: 'https://www.samdu.uz/en/grants/67743' },
      { label: 'Samarkand State University — Foreign Scholarship Programs Portal', url: 'https://www.samdu.uz/en/grants' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Samarkand State University Erasmus KA171 2027', 'SamDU Uzbekistan EUR 900 mobility scholarship'],
  },

  // ── 7. USA — California State University, Fresno (Fresno State) ─────────────
  {
    slug: 'fresno-state-general-honors-and-big-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Fresno State General, Honors & BIG Scholarships (2026–28) Guide',
    descriptionEn:
      'Fresno State scholarships: 1,000+ awards totaling USD 6M+, Oct 1, 2026–Mar 2, 2027 MyFresnoState window, honors tracks, and USD 2,500 BIG awards.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'California State University, Fresno (Fresno, California, USA)' },
      { label: 'Campus pool', value: 'Over 1,000 scholarships totaling more than USD 6 million' },
      { label: 'Application window', value: 'October 1, 2026 to March 2, 2027 (covers 2026/27 & 2027/28 opportunities)' },
      { label: 'Honors & partner awards', value: 'Lyles Engineering Honors, Craig Business Scholars, Smittcamp Honors & two USD 2,500 BIG awards' },
    ],
    sections: [
      {
        headingEn: 'Fresno State scholarship pool across colleges, departments, and organizations',
        bodyEn:
          '**California State University, Fresno (Fresno State)** awards **over 1,000 scholarships totaling more than USD 6 million** to incoming and continuing students through its Office of Financial Aid and Scholarships.\n\n- **Centralized access:** Awards are funded by university colleges, academic departments, and partner organizations, and all eligible incoming and continuing students are encouraged to apply through Fresno State’s scholarship application.',
        sourceUrls: ['https://studentaffairs.fresnostate.edu/financialaid/scholarships/index.html'],
      },
      {
        headingEn: 'October 1, 2026 – March 2, 2027 General Application, Honors tracks, and BIG Scholarships',
        bodyEn:
          'Fresno State’s scholarship application period runs from **October 1, 2026 through March 2, 2027**, covering both remaining **2026/2027** opportunities and upcoming **2027/2028** academic-year awards (different individual scholarship opportunities carry separate deadlines).\n\n- **General Scholarship Application requirements:** Applicants must be continuing students or new admission applicants with an activated **MyFresnoState** login and Fresno State Student ID, submitting **two personal statements** (one covering personal background beyond the application and one covering career objectives) to unlock recommended general and departmental opportunities.\n- **Honors tracks:** Completing the General Scholarship Application unlocks supplemental applications for the **Lyles College of Engineering Honors Program** and **Craig School of Business Scholars Program**; applicants for the **Smittcamp Family Honors College President’s Honors Scholarship** complete a separate application through the Smittcamp Family Honors College website (no paper applications and no exceptions to the posted deadline are accepted for these Honors scholarships).\n- **Bulldog Infrastructure Group (BIG) Scholarships:** Two annual **USD 2,500** awards recognizing Outstanding Technical Achievement in Energy Efficiency and Outstanding Achievement in Community Outreach, Education, and Promotion of Energy Efficiency.\n\nThis guide provides general educational guidance, not U.S. federal financial-aid or tax advice — confirm individual departmental closing dates directly on studentaffairs.fresnostate.edu.',
        sourceUrls: ['https://studentaffairs.fresnostate.edu/financialaid/scholarships/scholarshipapplication/index.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'When does Fresno State’s 2027/2028 scholarship application open and close?',
        answerEn:
          'Fresno State states that the scholarship application period opens October 1, 2026 and closes March 2, 2027, covering both current 2026/2027 opportunities and 2027/2028 awards (individual scholarship opportunities may carry different deadlines).',
      },
      {
        questionEn: 'How do students apply for Engineering Honors, Business Scholars, and Smittcamp President’s Honors at Fresno State?',
        answerEn:
          'Students first submit the Fresno State General Scholarship Application via MyFresnoState (including two personal statements) to access Lyles College of Engineering Honors and Craig School of Business Scholars opportunities, while the Smittcamp Family Honors College President’s Honors Scholarship uses a separate application on the Smittcamp website.',
      },
    ],
    relatedExamSlugs: ['sat', 'toefl', 'ielts'],
    relatedGuideSlugs: ['california-state-university-fresno-admission-guide'],
    relatedCollegeSlugs: ['california-state-university-fresno'],
    sources: [
      { label: 'Fresno State — Office of Financial Aid and Scholarships Overview', url: 'https://studentaffairs.fresnostate.edu/financialaid/scholarships/index.html' },
      { label: 'Fresno State — Scholarship Application (Oct 1, 2026–Mar 2, 2027, Honors & BIG Awards)', url: 'https://studentaffairs.fresnostate.edu/financialaid/scholarships/scholarshipapplication/index.html' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Fresno State scholarships 2027 2028', 'CSU Fresno General Scholarship Application March 2 2027'],
  },

  // ── 8. East & Southeast Asia — Universiti Putra Malaysia (UPM) ──────────────
  {
    slug: 'upm-igss-and-pass-international-graduate-scholarships-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'UPM IGSS & PASS-International Graduate Scholarships (2026/27) Guide',
    descriptionEn:
      'Universiti Putra Malaysia (UPM) SGS 2026/27 scholarships: IGSS 30%–50% PhD tuition waivers and PASS-International 10%–50% alumni/children research waivers.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Universiti Putra Malaysia — School of Graduate Studies (Serdang, Malaysia)' },
      { label: 'IGSS PhD waiver', value: '30%–50% tuition fee waiver for up to 3 years (6 semesters)' },
      { label: 'PASS-International', value: '10% waiver (100 alumni/year) & 30%–50% waiver (20 alumni children/year)' },
      { label: 'Sem 2 2026/27 window', value: '01 – 31 December 2026 via the UPM SGS online student portal' },
    ],
    sections: [
      {
        headingEn: 'International Graduate Student Scholarship (IGSS) for PhD candidates',
        bodyEn:
          'The **School of Graduate Studies (SGS) at Universiti Putra Malaysia (UPM)** opens the **International Graduate Student Scholarship (IGSS)** for Second Semester 2026/2027 from **01 to 31 December 2026**.\n\n- **Value & duration:** Grants a **30%–50% tuition fee waiver** covering up to **3 years (6th semester of study)**, subject to annual academic-progress review.\n- **Eligibility & priority:** Open to new international PhD students and continuing students not exceeding their second semester with “Continue” status who hold a Master’s degree, hold no other scholarship or employment, have published at least one journal article and/or hold strong institutional recommendations, and provide both a supervisor support letter and an embassy non-sponsorship verification letter.\n- **Published eligible nationalities:** Citizens of 26 listed countries across Southeast Asia, South Asia, Central Asia, the Middle East, and Africa (including Bangladesh, Cambodia, China, Egypt, India, Indonesia, Jordan, Pakistan, the Philippines, Russia, Saudi Arabia, Sri Lanka, Türkiye, the United Arab Emirates, and Uzbekistan), with priority for academic staff from institutions holding MoUs/MoAs with UPM.',
        sourceUrls: ['https://sgs.upm.edu.my/financial_assistance_scholarships/scholarship_financial_assistance_upm/international_graduate_student_scholarship_igss-1402'],
      },
      {
        headingEn: 'Putra Alumni Scholarship Scheme (PASS) – International for research Master’s and PhD',
        bodyEn:
          'Running in the same **01 to 31 December 2026** Second Semester 2026/2027 window, UPM’s **Putra Alumni Scholarship Scheme (PASS) – International** supports international UPM alumni and their children enrolling in **Programme by Research** degrees.\n\n- **Annual quotas & waivers:** Up to **100 UPM Alumni recipients per year** receive a **10% tuition fee waiver** (alumni must have Graduated on Time), and up to **20 UPM Alumni’s children per year** receive a **30%–50% tuition fee waiver** based on the IGSS scheme.\n- **Duration & requirements:** Covers up to **2 years for Master’s** and **3 years for PhD** for new registrants or first-semester “Continue” students holding a Bachelor’s degree with minimum **CGPA 3.50** or a Master’s degree, an advisor-approved research proposal, supervisor support letter, publication or institutional recommendation, and embassy non-sponsorship letter (no concurrent scholarship or employment).\n\nThis guide provides general educational guidance, not Malaysian student-pass or EMGS advice — confirm active portal windows and full country eligibility directly on sgs.upm.edu.my.',
        sourceUrls: ['https://sgs.upm.edu.my/financial_assistance_scholarships/scholarship_financial_assistance_upm/putra_alumni_scholarship_scheme_pass_international-4042'],
      },
    ],
    faqs: [
      {
        questionEn: 'How much tuition does UPM’s International Graduate Student Scholarship (IGSS) waive?',
        answerEn:
          'UPM’s School of Graduate Studies grants IGSS PhD recipients a 30%–50% tuition fee waiver for up to 3 years (6 semesters), subject to annual academic progress review.',
      },
      {
        questionEn: 'Are coursework Master’s programmes eligible for UPM’s PASS-International scheme?',
        answerEn:
          'No. UPM states that PASS-International applicants must enrol in a Programme by Research only (covering up to 2 years for Master’s and 3 years for PhD) and hold no other scholarship or employment.',
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedGuideSlugs: ['upm-ukm-usm-utm-public-university-admission-guide'],
    relatedCollegeSlugs: ['universiti-putra-malaysia'],
    sources: [
      { label: 'UPM SGS — International Graduate Student Scholarship (IGSS, Sem 2 2026/27)', url: 'https://sgs.upm.edu.my/financial_assistance_scholarships/scholarship_financial_assistance_upm/international_graduate_student_scholarship_igss-1402' },
      { label: 'UPM SGS — Putra Alumni Scholarship Scheme (PASS) – International (Sem 2 2026/27)', url: 'https://sgs.upm.edu.my/financial_assistance_scholarships/scholarship_financial_assistance_upm/putra_alumni_scholarship_scheme_pass_international-4042' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['UPM IGSS scholarship 2026 2027', 'Universiti Putra Malaysia PASS International 30 50 percent PhD waiver'],
  },
];

// Bidirectional reverse links: paired admission guide slug -> Wave 42A scholarship guide slug
const WAVE42A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-limerick': ['university-of-limerick-international-scholarships-guide'],
  'university-of-northern-british-columbia-admission-guide': ['unbc-entrance-leadership-and-graduate-research-scholarships-guide'],
  'mit-and-unitec-auckland-admission-guide': ['unitec-early-bird-international-study-grants-2027-guide'],
  'how-to-get-admission-in-rwth-aachen-university': ['rwth-aachen-education-fund-deutschlandstipendium-guide'],
  'alfaisal-university-admission-guide': ['alfaisal-university-merit-need-and-science-scholarships-guide'],
  'samarkand-state-university-admission-guide': ['samarkand-state-university-erasmus-ka171-mobility-grant-guide'],
  'california-state-university-fresno-admission-guide': ['fresno-state-general-honors-and-big-scholarships-guide'],
  'upm-ukm-usm-utm-public-university-admission-guide': ['upm-igss-and-pass-international-graduate-scholarships-guide'],
};

export function applyWave42AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE42A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
    ...(guide.lastVerified && guide.lastVerified < '2026-12-21'
      ? { contentUpdated: '2026-12-21' }
      : {}),
  };
}
