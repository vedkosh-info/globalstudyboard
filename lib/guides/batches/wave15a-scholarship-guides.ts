import type { Guide } from '@/lib/guides';

/**
 * Wave 15A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — UCC Quercus Talented Students’ Programme (University College Cork, Ireland)
 *   2. europe              — TU/e Scholarship for Excellence: Shaping the Future of Microchip Innovation (Eindhoven, Netherlands)
 *   3. canada              — Western University National Scholarship Program (London, Ontario, Canada)
 *   4. usa                 — Ohio State University President’s Ohio, Stamps Eminence & Morrill Scholarships (Columbus, Ohio, USA)
 *   5. australia-nz        — Flinders University Vice-Chancellor & Global International Academic Scholarships (Adelaide, Australia)
 *   6. middle-east         — Ajman University High School Excellence & College Honor Scholarships (Ajman, UAE)
 *   7. east-southeast-asia — HKUST University Admissions Scholarship (Other Qualifications & BAAS) (Hong Kong)
 *   8. russia              — Vladivostok State University (VVSU) State Academic & Named Achievement Scholarships (Vladivostok, Russia)
 *   9. india               — IIT Madras Institute Merit-cum-Means (MCM) Scholarship (Chennai, India)
 *
 * Every award amount, GPA/score bar, deadline, exclusion, and URL verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false) official Tier-1 provider pages on 2026-12-13.
 */
export const WAVE15A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — UCC Quercus Talented Students' Programme ────────────
  {
    slug: 'ucc-quercus-talented-students-programme-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'common',
    titleEn: 'UCC Quercus Talented Students’ Programme Scholarship Guide',
    descriptionEn:
      'Official guide to University College Cork’s Quercus Talented Students’ Programme: four talent strands (9 Feb 2027 deadline) plus automatic Quercus Entrance and University Academic Scholarships.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University College Cork (UCC), Cork, Ireland' },
      { label: 'Four talent strands', value: 'Active Citizenship, Creative & Performing Arts, Innovation/Entrepreneurship, and Sport (separate application per strand)' },
      { label: '2027–28 closing date', value: '4:30 pm on Tuesday 9 February 2027 (late applications are not accepted; apply via UCC portal)' },
      { label: 'Three Academic tiers', value: 'Quercus Entrance Scholarship (automatic on 6 highest Leaving Certificate subjects at first sitting — 168 awarded in 2025), College Medal, and University Scholarship (up to 4/year by invitation)' },
    ],
    sections: [
      {
        headingEn: 'Four application-based Quercus talent strands and 9 February 2027 deadline',
        bodyEn:
          'University College Cork’s **Quercus Talented Students’ Programme** supports both prospective Level 8 undergraduate applicants and currently registered UCC students who demonstrate high achievement outside or alongside examination marks. Four talent strands require a dedicated online application through UCC’s portal for **Academic Year 2027–28**: **Active Citizenship**, **Creative & Performing Arts** (allowing up to **3** talent areas on one form), **Innovation/Entrepreneurship**, and **Sport** (allowing up to **5** sports on one form).\n\nApplicants may apply to multiple strands, with a separate form per strand, by **4:30 pm on Tuesday 9 February 2027** — UCC states explicitly that applications are not accepted outside the portal or after the closing date. Where a student is offered more than one Quercus Scholarship, UCC applies the bursary from the **highest-valued scholarship only**. Always verify current bursary values, strand guidelines, and mentoring commitments directly on ucc.ie/en/quercus.',
        sourceUrls: [
          'https://www.ucc.ie/en/quercus/',
          'https://www.ucc.ie/en/quercus/about/',
          'https://www.ucc.ie/en/quercus/quercusapplicationinstructions/',
        ],
      },
      {
        headingEn: 'Automatic Quercus Entrance, College Medal, and University Academic Scholarships',
        bodyEn:
          'Alongside its four talent strands, UCC awards three tiers of **Quercus Academic Scholarships**:\n\n- **Quercus Entrance Scholarship:** Awarded automatically in order of merit based on a student’s **six highest Leaving Certificate subjects taken at the first attempt in the same sitting** (or EU equivalent under UCC’s undergraduate entry guidelines) — **no separate application is required**, and **168** Entrance Scholarships were awarded across UCC’s four colleges in 2025. Students who previously registered for a third-level degree are ineligible, and holders who withdraw or fail to meet attendance and examination rules may be asked to repay all or part of the award.\n- **Quercus College Scholarship (Medal):** Awarded on end-of-year UCC examinations completed in minimum time at minimum **first-class honours** standard, tenable for the following academic year at UCC.\n- **Quercus University Scholarship:** Up to **4** scholarships awarded annually by College invitation to current non-final-year UCC students based on summer results, renewable subject to academic progression and retention rules.\n\nThis guide is general educational information, not financial advice — confirm current award amounts, Irish CAO timelines, and funding availability on ucc.ie before applying.',
        sourceUrls: [
          'https://www.ucc.ie/en/quercus/about/',
          'https://www.ucc.ie/en/quercus/about/academic/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need to apply separately for the UCC Quercus Entrance Scholarship?',
        answerEn:
          'No — UCC’s Academic Scholarships page states that no separate application is required for Quercus Entrance Scholarships; eligible first-time third-level registrants are notified directly based on their six highest Leaving Certificate (or EU equivalent) subjects from a single sitting.',
        sourceUrls: ['https://www.ucc.ie/en/quercus/about/academic/'],
      },
      {
        questionEn: 'What is the 2027–28 application deadline for Quercus talent-strand scholarships?',
        answerEn:
          'UCC’s Quercus Application Instructions state that the closing date for Active Citizenship, Creative & Performing Arts, Innovation/Entrepreneurship, and Sport applications for Academic Year 2027–28 is 4:30 pm on Tuesday 9 February 2027, with no late submissions accepted.',
        sourceUrls: ['https://www.ucc.ie/en/quercus/quercusapplicationinstructions/'],
      },
    ],
    relatedExamSlugs: ['irish-leaving-certificate'],
    relatedCollegeSlugs: ['university-college-cork', 'griffith-college-cork'],
    relatedGuideSlugs: ['how-to-get-admission-in-university-college-cork', 'griffith-college-cork-admission-guide'],
    sources: [
      { label: 'University College Cork — Quercus Talented Students’ Programme Home', url: 'https://www.ucc.ie/en/quercus/' },
      { label: 'University College Cork — About the Quercus Talented Students’ Programme', url: 'https://www.ucc.ie/en/quercus/about/' },
      { label: 'University College Cork — Quercus Academic Scholarships (Entrance, College & University)', url: 'https://www.ucc.ie/en/quercus/about/academic/' },
      { label: 'University College Cork — Quercus Application Instructions (9 February 2027 Deadline)', url: 'https://www.ucc.ie/en/quercus/quercusapplicationinstructions/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['UCC Quercus scholarship', 'University College Cork Quercus Talented Students', 'Quercus Entrance Scholarship Ireland'],
  },

  // ── 2. Europe — TU/e Scholarship for Excellence (Microchip Innovation) ────
  {
    slug: 'tue-scholarship-for-excellence-microchip-innovation-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'TU/e Scholarship for Excellence (Microchip Innovation) Guide',
    descriptionEn:
      'Beethoven Program-funded Master’s scholarship at Eindhoven University of Technology (TU/e): €7,500/year for two years (~35 awards, GPA 7.5/10+, 1 January 2027 deadline).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & funding', value: 'Eindhoven University of Technology (TU/e), Eindhoven, Netherlands — funded by the Dutch government’s national Beethoven Program' },
      { label: 'Award value & volume', value: '€7,500 per academic year for two years (partial award, not a full scholarship); approx. 35 awards (20 EEA, 15 non-EEA; ~2% selection rate)' },
      { label: '2027–28 deadline', value: '1 January 2027 at 23:59 CET (for 1 September 2027 MSc entry); selection outcomes confirmed by end of March 2027' },
      { label: 'Eligibility floor', value: 'GPA 7.5/10 or higher, non-Dutch high school or Bachelor’s degree, no prior completed Dutch higher education (exchange permitted)' },
    ],
    sections: [
      {
        headingEn: 'Beethoven Program microchip-sector MSc award: €7,500/year across 12 programmes',
        bodyEn:
          'Funded through the Dutch government’s national **Beethoven Program** to expand microchip-sector talent, the **TU/e Scholarship for Excellence: Shaping the Future of Microchip Innovation** supports incoming full-time Master’s students starting at **Eindhoven University of Technology (TU/e)** on **1 September 2027**. TU/e states that it does **not** offer institutional scholarships for bachelor’s students; this Master’s scheme awards **€7,500 per academic year for two years** (subject to enrolment and study progress) across approximately **35 scholarships** (**20 for EEA students** and **15 for non-EEA students**), with roughly **2% of applicants** selected.\n\nEligible programmes span **12 Master’s degrees** across four TU/e departments — **Applied Physics**, **Electrical Engineering**, **Mechanical Engineering**, and **Mathematics & Computer Science** — including MSc Applied Physics, AI and Engineering Systems, Automotive Technology, Computer Science and Engineering (incl. Cybersecurity & Systems and AI tracks), Data Science and AI, Electrical Engineering, Embedded Systems, Industrial and Applied Mathematics (incl. Quantum Science & Technology and AI Fundamentals), Mechanical Engineering (incl. Aerospace Systems Engineering), Science and Technology of Nuclear Fusion, Sustainable Energy Technology, and Systems and Control. Joint Tilburg/JADS Master’s and European Double Degree programmes are excluded.',
        sourceUrls: [
          'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants',
          'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants/tue-scholarship-for-excellence-shaping-the-future-of-microchip-innovation',
        ],
      },
      {
        headingEn: '1 January 2027 deadline, GPA 7.5/10 bar, and remaining tuition planning',
        bodyEn:
          'To be considered for the 2027–2028 cycle, applicants must submit a complete Master’s application by **1 January 2027 at 23:59 CET**, confirm scholarship interest with a brief motivation statement inside the application, hold a **GPA of at least 7.5/10** on their latest transcript, have completed a non-Dutch secondary diploma or university bachelor’s degree without prior completed Dutch higher education (exchange semesters are permitted), and meet Dutch entry-visa and residence-permit rules. Applications are checked by the TU/e International Office and ranked by the Scholarship Selection Committee, with results issued by the **end of March 2027** (awards cannot be appealed, deferred, or transferred to ineligible departments).\n\nBecause **€7,500/year** is a partial award rather than a full scholarship, recipients remain responsible for paying any remaining TU/e tuition balance (**€2,771** statutory or **€22,400** non-EEA Master’s institutional tuition for 2027–2028) and living costs prior to enrolment. This guide is general educational information, not financial or Dutch immigration advice — verify final programme tracks, IND visa solvency sums, and tuition updates on tue.nl.',
        sourceUrls: [
          'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants/tue-scholarship-for-excellence-shaping-the-future-of-microchip-innovation',
          'https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/tuition-fee',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the TU/e Scholarship for Excellence cover full Master’s tuition and living costs?',
        answerEn:
          'No — TU/e states explicitly that the award is €7,500 per academic year for two years and is not a full scholarship; recipients must cover any remaining statutory (€2,771 in 2027–28) or non-EEA institutional (€22,400 in 2027–28) tuition and living costs themselves.',
        sourceUrls: [
          'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants/tue-scholarship-for-excellence-shaping-the-future-of-microchip-innovation',
          'https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/tuition-fee',
        ],
      },
      {
        questionEn: 'Are EU/EEA students eligible for the TU/e Microchip Innovation scholarship?',
        answerEn:
          'Yes — of the roughly 35 awards available for 2027–2028, TU/e allocates 20 scholarships to EEA students and 15 to non-EEA students who hold a non-Dutch secondary or bachelor’s credential and have not completed prior Dutch higher education.',
        sourceUrls: ['https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants/tue-scholarship-for-excellence-shaping-the-future-of-microchip-innovation'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['eindhoven-university-of-technology', 'fontys-university-of-applied-sciences', 'design-academy-eindhoven'],
    relatedGuideSlugs: ['how-to-get-admission-in-eindhoven-university-of-technology', 'fontys-university-of-applied-sciences-eindhoven-admission-guide'],
    sources: [
      { label: 'Eindhoven University of Technology — TU/e Scholarship for Excellence: Shaping the Future of Microchip Innovation (2027–2028)', url: 'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants/tue-scholarship-for-excellence-shaping-the-future-of-microchip-innovation' },
      { label: 'Eindhoven University of Technology — Scholarships and Grants Overview', url: 'https://www.tue.nl/en/education/become-a-tue-student/scholarships-and-grants' },
      { label: 'Eindhoven University of Technology — 2026–2027 and 2027–2028 Tuition Fee Schedule', url: 'https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/tuition-fee' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['TU/e Scholarship for Excellence', 'Eindhoven Beethoven microchip scholarship', 'TU Eindhoven Master scholarship 2027'],
  },

  // ── 3. Canada — Western University National Scholarship Program ───────────
  {
    slug: 'western-university-national-scholarship-program-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Western University National Scholarship Program Guide',
    descriptionEn:
      'Official guide to Western University’s National Scholarship Program in London, Ontario: four-year awards up to CAD 100,000, 90% Grade 12U/M floor, school nomination, and 14 February 2027 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'Western University (main campus only), London, Ontario, Canada' },
      { label: 'Headline awards', value: 'Neen Hodgins National (1 × CAD 100,000), International President’s (3 × CAD 100,000 + 1 Neen Hodgins Intl up to CAD 100,000), Beryl Ivey (CAD 96,000), President’s (CAD 50,000–93,000), Faculty (up to 15 × CAD 30,000)' },
      { label: 'Academic & nomination bar', value: 'Minimum 90% overall average on Grade 12U/M courses (or IB/CEGEP equivalent) plus school nomination (up to 5 nominees per school)' },
      { label: '2027–28 deadline', value: 'Online application and all supporting documents due 14 February 2027 (OUAC reference number required)' },
    ],
    sections: [
      {
        headingEn: 'Four-year National, President’s, International, and Faculty award structure',
        bodyEn:
          'Administered by Western University’s Office of the Registrar in **London, Ontario**, the **National Scholarship Program** recognises incoming full-time main-campus undergraduates for academic performance, creative thought, extracurricular achievement in arts or athletics, and sustained community service. Published award tiers include:\n\n- **Neen Hodgins National Entrance Scholarship:** **1 award at CAD 100,000** (CAD 25,000/year for four years).\n- **International President’s Entrance Scholarships & Neen Hodgins President’s International Entrance Scholarship:** **3 awards at CAD 100,000** plus **1 award at up to CAD 100,000** (CAD 25,000/year for four years), open to international applicants.\n- **Beryl Ivey Continuing Entrance Scholarship:** **1 award at CAD 96,000** (CAD 24,000/year for four years; includes a financial-need component requiring a supplemental application).\n- **President’s Entrance Scholarships:** **2 at CAD 93,000** (CAD 27,000 Year 1 + CAD 22,000/year in Years 2–4), **1 at CAD 70,000** (CAD 25,000 Year 1 + CAD 15,000/year), and **up to 15 at CAD 50,000** (CAD 20,000 Year 1 + CAD 10,000/year), alongside **5 James Jenkins President’s Entrance Scholarships for Black Students** at **CAD 50,000**.\n- **Faculty Entrance Scholarships, Study Abroad & National Merit Awards:** Up to **15 Faculty awards at CAD 30,000** (CAD 12,000 Year 1 + CAD 6,000/year), up to **46 Study Abroad Awards** (CAD 2,500 for one term / CAD 5,000 for longer), and a one-year **CAD 2,000 National Merit Award** for interviewed candidates who are not offered a National or Schulich Leader Scholarship yet enrol at main campus.',
        sourceUrls: ['https://registrar.uwo.ca/student_finances/scholarships_awards/admission/national_scholarship_program.html'],
      },
      {
        headingEn: '90% Grade 12U/M threshold, school nomination, and 14 February 2027 deadline',
        bodyEn:
          'With the exception of the International President’s awards and the James Jenkins President’s Entrance Scholarship for Black Students, National Scholarship applicants must be **Canadian Citizens or Permanent Residents**. Every candidate must hold a **minimum 90% overall academic average** across all Grade 12U/M courses (or equivalent; **International Baccalaureate** and **CEGEP** applicants are explicitly eligible), submit an **OUAC** admission application selecting Western’s **main campus** to obtain an OUAC reference number, and secure a **school nomination** (each school may nominate up to **5 students**).\n\nFor the **2027–28 academic year**, the online National Scholarship application and all supporting documents are due by **14 February 2027**. Recipients of a National Scholarship or Schulich Leader Scholarship cannot combine it with Western’s Automatic Admission, Welcome to Canada, or Continue in Canada scholarships (National Merit recipients retain eligibility for CAD 2,500–8,000 admission scholarships). This guide is general educational information, not financial advice — verify current nomination rules and continuation averages directly on registrar.uwo.ca.',
        sourceUrls: ['https://registrar.uwo.ca/student_finances/scholarships_awards/admission/national_scholarship_program.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students apply for Western University’s National Scholarship Program?',
        answerEn:
          'Yes — while most National Scholarships require Canadian citizenship or permanent residency, Western includes three CAD 100,000 International President’s Entrance Scholarships and one up-to-CAD 100,000 Neen Hodgins President’s International Entrance Scholarship within the same nominated competition.',
        sourceUrls: ['https://registrar.uwo.ca/student_finances/scholarships_awards/admission/national_scholarship_program.html'],
      },
      {
        questionEn: 'What is the minimum academic average and deadline for 2027–28 Western National Scholarships?',
        answerEn:
          'Candidates need a minimum 90% overall average on Grade 12U/M courses (or IB/CEGEP equivalent), a school nomination (up to 5 nominees per school), an OUAC reference number for Western’s main campus, and full submission by 14 February 2027.',
        sourceUrls: ['https://registrar.uwo.ca/student_finances/scholarships_awards/admission/national_scholarship_program.html'],
      },
    ],
    relatedExamSlugs: ['ossd', 'international-baccalaureate'],
    relatedCollegeSlugs: ['western-university', 'oiart-london'],
    relatedGuideSlugs: ['western-university-admission-guide', 'oiart-london-ontario-admission-guide'],
    sources: [
      { label: 'Western University Office of the Registrar — National Scholarship Program (Awards, 90% Floor, Nomination & 14 February 2027 Deadline)', url: 'https://registrar.uwo.ca/student_finances/scholarships_awards/admission/national_scholarship_program.html' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Western University National Scholarship Program', 'Western Presidents Entrance Scholarship', 'London Ontario university scholarship'],
  },

  // ── 4. USA — Ohio State President's Ohio, Stamps Eminence & Morrill ───────
  {
    slug: 'ohio-state-presidents-ohio-and-morrill-scholarships-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'Ohio State President’s Ohio, Stamps Eminence & Morrill Scholarships Guide',
    descriptionEn:
      'Merit scholarships for incoming Columbus-campus first-year students at The Ohio State University: President’s Ohio (ACT 36 / SAT 1600), Stamps Eminence (Nov 9), and Morrill Scholarship Program.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'The Ohio State University — Columbus campus incoming first-year students (first bachelor’s degree only)' },
      { label: 'Eligibility boundary', value: 'U.S. citizens and permanent residents (Ohio residents only for President’s Ohio); international and transfer students are not eligible' },
      { label: 'Award tiers', value: 'President’s Ohio & Stamps Eminence: full Cost of Attendance + up to USD 5,000 enrichment grant; Morrill: Distinction (COA), Prominence (tuition + non-resident fee), Excellence (in-state tuition)' },
      { label: 'Key deadlines', value: 'November 1 Early Action admission deadline; November 9 separate Stamps Eminence application; February 1 FAFSA priority date' },
    ],
    sections: [
      {
        headingEn: 'President’s Ohio, Stamps Eminence, and Morrill Scholarship award structures',
        bodyEn:
          'The **Ohio State University** funds three flagship merit and leadership scholarships for incoming first-year students admitted to the **Columbus campus** pursuing their first bachelor’s degree:\n\n- **President’s Ohio Scholarship Program:** Automatically considers incoming first-year **Ohio residents** who achieve a **perfect ACT (36) or SAT (1600) on a single test date** (superscoring does not apply to this award) and submit all admission materials by **November 1**. Recipients receive **full cost of attendance** plus a **USD 5,000 enrichment grant** accessible after Year 1 for research, study abroad, or hands-on learning, subject to full-time enrolment and Honors/Scholars GPA maintenance.\n- **Stamps Eminence Scholarship Program:** Open to **U.S. citizens and permanent residents** indicating interest in the University Honors Program or Ohio State Scholars Program on the Common Application. Awards **full cost of attendance for eight semesters** plus an enrichment grant up to **USD 5,000** after Year 1; finalists are selected via Common App, a separate **Stamps Eminence essay and video introduction due November 9**.\n- **Morrill Scholarship Program (MSP):** Awarded competitively to **U.S. citizens and legal permanent residents** demonstrating academic achievement, leadership, service, and civic engagement across three tiers — **Distinction** (full cost of attendance), **Prominence** (in-state tuition plus the non-resident surcharge for non-residents), and **Excellence** (in-state tuition for Ohio residents) — applied for by selecting MSP and completing the MSP essay inside the admission application.',
        sourceUrls: ['https://undergrad.osu.edu/cost-and-aid/merit-based-scholarships'],
      },
      {
        headingEn: 'November 1 Early Action rule, non-stacking policy, and Choose Ohio First',
        bodyEn:
          'Ohio State states explicitly that **international students and transfer students are not eligible** for these Columbus-campus first-year merit awards, and university merit scholarships **cannot be combined** except with the National Buckeye Scholarship. For context, Ohio State’s published **2026–2027 Columbus-campus Cost of Attendance** lists **USD 14,034** in direct Ohio-resident tuition and fees (**USD 34,142** total living on campus) and **USD 44,254** in non-resident tuition plus fees (**USD 64,990** total living on campus).\n\nApplicants are encouraged to apply by the **November 1** Early Action deadline and file the **FAFSA** plus create a **Scholarship Universe** profile by Ohio State’s **February 1** priority date for special-eligibility awards; Ohio STEMM students may also review the state-funded **Choose Ohio First (COF)** scholarship administered with the Ohio Department of Higher Education. This guide is general educational information, not financial advice — verify current test rules, award sums, and renewal GPAs on undergrad.osu.edu and sfa.osu.edu.',
        sourceUrls: [
          'https://undergrad.osu.edu/cost-and-aid/merit-based-scholarships',
          'https://sfa.osu.edu/incoming-freshmen/about-aid/types-of-aid/scholarships',
          'https://sfa.osu.edu/incoming-freshmen/about-aid/financial-aid-eligibility',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Ohio State superscore ACT or SAT results for the President’s Ohio Scholarship?',
        answerEn:
          'No — while Ohio State superscores for general admission and other merit awards, undergrad.osu.edu specifies that the President’s Ohio Scholarship Program requires a perfect ACT (36) or SAT (1600) score from a single test date.',
        sourceUrls: ['https://undergrad.osu.edu/cost-and-aid/merit-based-scholarships'],
      },
      {
        questionEn: 'Are international students eligible for Ohio State’s Columbus-campus merit scholarships?',
        answerEn:
          'No — Ohio State’s Merit Scholarships page states explicitly that incoming international students and transfer students are not eligible for Columbus-campus university-funded first-year merit scholarships.',
        sourceUrls: ['https://undergrad.osu.edu/cost-and-aid/merit-based-scholarships'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['ohio-state-university', 'columbus-state-community-college', 'franklin-university'],
    relatedGuideSlugs: ['columbus-state-community-college-admission-guide', 'franklin-university-columbus-ohio-admission-guide'],
    sources: [
      { label: 'The Ohio State University — Merit Scholarships (President’s Ohio, Stamps Eminence & Morrill Scholarship Program)', url: 'https://undergrad.osu.edu/cost-and-aid/merit-based-scholarships' },
      { label: 'The Ohio State University Student Financial Aid — Incoming Freshmen Scholarships, Scholarship Universe & Choose Ohio First', url: 'https://sfa.osu.edu/incoming-freshmen/about-aid/types-of-aid/scholarships' },
      { label: 'The Ohio State University Student Financial Aid — 2026–2027 Cost of Attendance (Columbus Campus)', url: 'https://sfa.osu.edu/incoming-freshmen/about-aid/financial-aid-eligibility' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Ohio State Presidents Ohio Scholarship', 'Ohio State Morrill Scholarship Program', 'Stamps Eminence Scholarship OSU'],
  },

  // ── 5. Australia & New Zealand — Flinders International Academic Scholarships
  {
    slug: 'flinders-university-international-academic-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Flinders University International Academic Scholarships Guide',
    descriptionEn:
      'Full-duration international tuition reductions at Flinders University in Adelaide (20%–50%): Vice-Chancellor Excellence, Global Excellence, Global, and Kickstart Scholarship score thresholds and exclusions.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Flinders University (CRICOS 00114A / TEQSA PRV12097), Adelaide, South Australia' },
      { label: 'Four full-duration tiers', value: 'Vice-Chancellor Excellence (50%), Global Excellence (30%), Global Scholarship (25%), and Kickstart Scholarship (20%)' },
      { label: 'Published score thresholds', value: '50%: ATAR 95+ / GPA 6.5+ (+ video); 30%: ATAR 80+ / Foundation 80%+ / GPA 6.0+; 25%: ATAR 70.00–79.95 (+5 pts over entry) / GPA 5.5+' },
      { label: 'Excluded courses', value: 'Medicine (MD & Clinical Science/MD), Graduate Entry Nursing, Clinical Psychology, Physiotherapy, and HDR (PhD/Master by Research)' },
    ],
    sections: [
      {
        headingEn: 'Four full-duration tuition reduction tiers: 50%, 30%, 25%, and 20%',
        bodyEn:
          'Flinders University’s **International Academic Scholarships** provide full-duration tuition fee reductions for commencing full fee-paying international coursework students (excluding Australian/New Zealand citizens, permanent residents, and students transferring more than one-third of course credit from another institution):\n\n- **Vice-Chancellor Excellence Scholarship (50% full duration):** Competitive award requiring an equivalent minimum **ATAR 95 or above** for undergraduate applicants or **6.5 GPA or above** for postgraduate applicants. Shortlisted applicants submit a **video presentation**, and recipients participate in the Flinders International Ambassador Program.\n- **Global Excellence Scholarship (30% full duration):** Requires an equivalent minimum **ATAR 80.00+**, a Flinders University Academy International Foundation Studies overall grade of **80%+**, or a Flinders-equivalent **GPA of 6.00+** for postgraduate or eligible tertiary-transfer entry.\n- **Global Scholarship (25% full duration):** Requires an **ATAR 70.00–79.95** exceeding the minimum course entry score by **5 points**, Foundation Studies **70–79%** exceeding entry by 5 points, or **GPA 5.50+**.\n- **Kickstart Scholarship (20% full duration):** Available to new commencing full fee-paying international coursework students meeting course entry criteria (students forced to defer solely due to visa refusal or delay retain commencing status if the scholarship remains open).',
        sourceUrls: [
          'https://www.flinders.edu.au/international/apply/scholarships',
          'https://www.flinders.edu.au/international/apply/scholarships/academic',
        ],
      },
      {
        headingEn: 'Course exclusions, 2027 indicative fee context, and official verification',
        bodyEn:
          'Flinders publishes explicit course exclusions across its Global, Global Excellence, and Kickstart tiers: **Bachelor of Clinical Science/Doctor of Medicine**, **Doctor of Medicine**, **Bachelor and Master of Nursing (Graduate Entry)**, **Master of Physiotherapy**, **Master of Psychology (Clinical)** (plus Master of Professional Psychology on Kickstart), **Master by Research**, and **Doctor of Philosophy** (plus Graduate Certificates and Graduate Diplomas on Global/Global Excellence). Separate Higher Degree by Research scholarships exist for PhD/MRes candidates, and Flinders alumni may check the **20% Alumni Scholarship**.\n\nTo budget net out-of-pocket costs, pair percentage reductions with Flinders’ **2027 annual indicative international full-fee rates** (for instance, **AUD 40,900** for Bachelor of Business, **AUD 45,600** for Bachelor of Science, and **AUD 49,600** for Bachelor of Engineering [Civil] [Honours], subject to annual indexation). This guide is general educational information, not financial or Australian migration advice — confirm Semester 1 2027 deadlines, country grade equivalencies, and Student Visa (Subclass 500) financial evidence on flinders.edu.au.',
        sourceUrls: [
          'https://www.flinders.edu.au/international/apply/scholarships/academic',
          'https://www.flinders.edu.au/international/apply/fees',
          'https://www.flinders.edu.au/study/courses/bachelor-business',
          'https://www.flinders.edu.au/study/courses/bachelor-science',
          'https://www.flinders.edu.au/study/courses/bachelor-engineering-civil-honours',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are medicine, nursing, or physiotherapy degrees eligible for Flinders Global or Kickstart scholarships?',
        answerEn:
          'No — Flinders explicitly excludes Doctor of Medicine (and Clinical Science/MD), Graduate Entry Bachelor/Master of Nursing, Master of Physiotherapy, Master of Psychology (Clinical), and HDR degrees from the Global, Global Excellence, and Kickstart scholarships.',
        sourceUrls: ['https://www.flinders.edu.au/international/apply/scholarships/academic'],
      },
      {
        questionEn: 'What does the 50% Flinders Vice-Chancellor Excellence Scholarship require?',
        answerEn:
          'It requires an equivalent minimum ATAR 95+ (undergraduate) or 6.5 GPA+ (postgraduate), competitive selection including a shortlisted video submission, and participation in the Flinders International Ambassador Program.',
        sourceUrls: ['https://www.flinders.edu.au/international/apply/scholarships/academic'],
      },
    ],
    relatedExamSlugs: ['sace', 'atar', 'ielts'],
    relatedCollegeSlugs: ['flinders-university'],
    relatedGuideSlugs: ['flinders-university-admission-guide'],
    sources: [
      { label: 'Flinders University — International Academic Scholarships (Vice-Chancellor 50%, Global Excellence 30%, Global 25% & Kickstart 20%)', url: 'https://www.flinders.edu.au/international/apply/scholarships/academic' },
      { label: 'Flinders University — International Scholarships Hub', url: 'https://www.flinders.edu.au/international/apply/scholarships' },
      { label: 'Flinders University — International Tuition Fees & 2027 Course Fee Schedules', url: 'https://www.flinders.edu.au/international/apply/fees' },
      { label: 'Flinders University — Bachelor of Business (2027 Annual Indicative Fees)', url: 'https://www.flinders.edu.au/study/courses/bachelor-business' },
      { label: 'Flinders University — Bachelor of Science (2027 Annual Indicative Fees)', url: 'https://www.flinders.edu.au/study/courses/bachelor-science' },
      { label: 'Flinders University — Bachelor of Engineering (Civil) (Honours) (2027 Annual Indicative Fees)', url: 'https://www.flinders.edu.au/study/courses/bachelor-engineering-civil-honours' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Flinders University Vice-Chancellor Excellence Scholarship', 'Flinders Global Excellence Scholarship', 'Adelaide international scholarships'],
  },

  // ── 6. Middle East — Ajman University High School Excellence & Honor ──────
  {
    slug: 'ajman-university-high-school-excellence-and-honor-scholarships-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Ajman University High School Excellence & College Honor Scholarships Guide',
    descriptionEn:
      'Official breakdown of Ajman University’s Office of Scholarship & Financial Aid (OSFA) merit awards in the UAE: 20%–30% high school entry discounts, 50%–100% toppers awards, and College Honor tiers.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & office', value: 'Ajman University — Office of Scholarship & Financial Aid (OSFA), Ajman, United Arab Emirates' },
      { label: 'High school entry tiers', value: '99%+: 30% first-semester discount (first five in Medicine); 95%+ in Medicine/Dentistry: 20%; 90%+ in other colleges: 20% (Fall/Spring only)' },
      { label: 'Full-duration toppers awards', value: '100% (1st), 75% (2nd), and 50% (3rd) for UAE nationwide and Emirate of Ajman high school toppers throughout duration of study' },
      { label: 'Continuing College Honor tiers', value: '15+ earned credits in prior semester: 20% (GPA 4.00), 15% (3.80–3.99), 10% (3.60–3.799); first three achievers per college receive 100%, 75%, or 50%' },
    ],
    sections: [
      {
        headingEn: 'Entry high school discounts (20%–30%) and full-duration toppers scholarships (50%–100%)',
        bodyEn:
          'Ajman University’s **Office of Scholarship & Financial Aid (OSFA)** publishes structured undergraduate merit awards for incoming high school graduates in the UAE:\n\n- **High School 99% or Above (30% First-Semester Scholarship):** Granted for the first Fall or Spring semester across all colleges, except that in the College of Medicine it applies to the **first five highest-scoring applicants** achieving 99%+ (Graduate Entry Medicine is excluded).\n- **High School 95% or Above in Medicine & Dentistry (20% First-Semester Discount):** Applies for the first Fall or Spring semester only (non-transferable; excludes Graduate Entry Medicine).\n- **High School 90% or Above in Non-Medical Colleges (20% First-Semester Discount):** Applies for the first Fall or Spring semester across all colleges outside Medicine and Dentistry (non-transferable).\n- **High School Toppers Nationwide (UAE) & Emirate of Ajman Toppers:** **100%** tuition scholarship for the first-ranked student, **75%** for second-ranked, and **50%** for third-ranked across the UAE or the Emirate of Ajman, awarded **throughout the duration of study** subject to Ajman University regulations, alongside a dedicated category for first-ranked high school students from **24 listed countries** (including India, Saudi Arabia, Oman, Kuwait, Bahrain, Egypt, Jordan, Pakistan, Kazakhstan, Korea, China, and the Philippines).',
        sourceUrls: ['https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid'],
      },
      {
        headingEn: 'Continuing College Honor discounts, Top Three Achievers, and special categories',
        bodyEn:
          'Once enrolled, undergraduates can earn semester-by-semester tuition reductions based on prior-semester performance:\n\n- **College Honor Discounts (15+ earned credit hours in previous semester):** **20%** tuition discount for a **4.00 GPA**, **15%** for **3.80–3.99**, and **10%** for **3.60–3.799** in the following semester.\n- **First Three Achievers in Each College:** **100%** tuition discount for first-ranked, **75%** for second-ranked, and **50%** for third-ranked students in each college for the following semester.\n- **Additional Institutional Categories:** **Students of Determination** receive Chancellor-approved scholarships across their entire study period (maintaining **2.00 CGPA**, verified through the Office of Medical Services); **Ajman local and federal government employees** receive **20%** off undergraduate programmes (excluding the College of Medicine, College of Dentistry, Doctor of Pharmacy, and Bachelor of Pharmacy; 2.00 CGPA, via e-request on ors.ajman.ac.ae); **first-degree relatives** qualify for **5%–20%** sibling/family discounts without a minimum CGPA; and **AU alumni spouses/children** receive **10%** (2.00 CGPA).\n\nThis guide is general educational information, not financial or UAE immigration advice — verify current Academic Year 2026–2027 fee booklets, combining restrictions, and e-request deadlines on ajman.ac.ae.',
        sourceUrls: [
          'https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid',
          'https://www.ajman.ac.ae/en/admissions/undergraduate/tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Ajman University’s 90% or 95% high school discount renew automatically after Semester 1?',
        answerEn:
          'No — Ajman University’s OSFA policy states that the 90%+, 95%+, and 99%+ high school discounts apply to the first Fall or Spring semester only and are non-transferable; continuing students instead compete for semester-based College Honor discounts (10%–20% on 15+ credits) or First Three Achiever discounts (50%–100%).',
        sourceUrls: ['https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid'],
      },
      {
        questionEn: 'What credit load and GPA are required for Ajman University’s College Honor discounts?',
        answerEn:
          'Undergraduates must earn at least 15 credit hours in the preceding semester and achieve a GPA of 3.60–3.799 (10% discount), 3.80–3.99 (15% discount), or 4.00 (20% discount).',
        sourceUrls: ['https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ajman-university'],
    relatedGuideSlugs: ['how-to-get-admission-in-ajman-university', 'how-to-apply-to-universities-in-the-uae'],
    sources: [
      { label: 'Ajman University — Office of Scholarship & Financial Aid (OSFA Full Scholarship & Discount Rules)', url: 'https://www.ajman.ac.ae/en/admissions/office-of-scholarship-financial-aid' },
      { label: 'Ajman University — Undergraduate Tuition Fees (Academic Year 2026–2027)', url: 'https://www.ajman.ac.ae/en/admissions/undergraduate/tuition-fees' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Ajman University scholarships', 'Ajman University high school discount', 'Ajman University College Honor scholarship UAE'],
  },

  // ── 7. East & SE Asia — HKUST University Admissions Scholarship & BAAS ────
  {
    slug: 'hkust-university-admissions-scholarship-other-qualifications-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'HKUST University Admissions Scholarship (Other Qualifications & BAAS) Guide',
    descriptionEn:
      'Automatic holistic merit awards up to Full Tuition + HKD 65,000/year at HKUST plus the HKD 50,000 Beyond Academic Admissions Scholarship (BAAS) for 2027/28 undergraduate entrants.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'The Hong Kong University of Science and Technology (HKUST), Hong Kong SAR' },
      { label: 'Maximum academic award', value: 'Up to Full Tuition Fee + HKD 65,000 per academic year allowance, renewable for normative study duration (no separate application)' },
      { label: 'Non-academic BAAS award', value: 'HKD 50,000 (one-off) plus favourable admissions consideration (separate application required)' },
      { label: '2027/28 tuition & BAAS dates', value: 'Non-local 2027/28 tuition: HKD 260,000/yr (local: HKD 49,500/yr); BAAS/SAAS international priority deadline: 25 November 2026 (JUPAS: early January 2027)' },
    ],
    sections: [
      {
        headingEn: 'Automatic holistic academic scholarships up to Full Tuition + HKD 65,000/year',
        bodyEn:
          'Through its **University Admissions Scholarship for Other Qualifications Holders**, **The Hong Kong University of Science and Technology (HKUST)** evaluates all undergraduate applicants presenting non-HKDSE / international curricula (such as IB, GCE A-Levels, SAT/AP, Canadian, Indian Standard XII, STPM, or Gaokao) holistically for merit scholarships — **no separate scholarship application is required**, and recipients are normally notified alongside their admissions offer.\n\nAwards may be **one-off or renewable** and cover full or partial tuition fees. The maximum academic award equals **Full Tuition Fee plus an allowance of HKD 65,000 per academic year**, renewable across the normative duration of study subject to satisfactory academic performance (School or Program Offices may offer top-ups provided total funding does not exceed the Full Tuition + HKD 65,000/year cap). For context, HKUST’s published **2027/28 undergraduate tuition** is **HKD 260,000 per academic year** for non-local students and **HKD 49,500 per academic year** for government-subsidised local students (with the five-year Dual Degree Program in Technology and Management fifth-year local fee listed at **HKD 75,000** for 2027/28).',
        sourceUrls: [
          'https://join.hkust.edu.hk/fees-and-scholarships',
          'https://join.hkust.edu.hk/university-admissions-scholarship-for-other-qualifications-holders',
        ],
      },
      {
        headingEn: 'Beyond Academic Admissions Scholarship (BAAS), Olympiad tracks, and status rules',
        bodyEn:
          'Applicants with notable non-academic talents may apply separately for HKUST’s **Beyond Academic Admissions Scholarship (BAAS)**, which awards **HKD 50,000 (one-off)** together with favourable admissions consideration, alongside the **Student Athletes Admissions Scheme (SAAS)**, **Global Learners Scholarship**, and **Scholarship Scheme for International/Asian Olympiad Medalists**. Separate non-academic scholarship applications follow a published **Priority Round deadline of 25 November 2026** for applicants with international qualifications and **early January 2027** for JUPAS applicants (late SAAS applications are considered case by case until late March 2027).\n\nHKUST stresses that local versus non-local status is verified strictly against HKSAR Immigration Department identity documentation — any post-submission change in status automatically changes applicable tuition rates, admissions scheme, and scholarship eligibility, and inaccurate declarations result in offer revocation without refund. This guide is general educational information, not financial or Hong Kong immigration advice — confirm current renewal GPA rules and hall fees on join.hkust.edu.hk.',
        sourceUrls: [
          'https://join.hkust.edu.hk/fees-and-scholarships',
          'https://join.hkust.edu.hk/beyond-academic-admissions-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international applicants need a separate application for HKUST’s academic merit scholarships?',
        answerEn:
          'No — HKUST states that all applicants are automatically considered holistically for the University Admissions Scholarship for Other Qualifications Holders with no separate application; only non-academic awards such as BAAS and SAAS require separate applications.',
        sourceUrls: [
          'https://join.hkust.edu.hk/fees-and-scholarships',
          'https://join.hkust.edu.hk/university-admissions-scholarship-for-other-qualifications-holders',
        ],
      },
      {
        questionEn: 'What is the maximum value of the HKUST University Admissions Scholarship for Other Qualifications?',
        answerEn:
          'The maximum academic scholarship equals Full Tuition Fee (HKD 260,000/year for non-local 2027/28 entrants) plus an annual allowance of HKD 65,000, renewable for the normative duration of study subject to satisfactory academic performance.',
        sourceUrls: [
          'https://join.hkust.edu.hk/fees-and-scholarships',
          'https://join.hkust.edu.hk/university-admissions-scholarship-for-other-qualifications-holders',
        ],
      },
    ],
    relatedExamSlugs: ['international-baccalaureate', 'a-levels', 'sat', 'hkdse'],
    relatedCollegeSlugs: ['hong-kong-university-of-science-and-technology'],
    relatedGuideSlugs: ['hong-kong-jupas-and-singapore-domestic-university-admission-guide'],
    sources: [
      { label: 'HKUST — Undergraduate Fees and Scholarships (2027/28 Tuition & Deadlines)', url: 'https://join.hkust.edu.hk/fees-and-scholarships' },
      { label: 'HKUST — University Admissions Scholarship for Other Qualifications Holders (Full Tuition + HKD 65,000 Cap)', url: 'https://join.hkust.edu.hk/university-admissions-scholarship-for-other-qualifications-holders' },
      { label: 'HKUST — Beyond Academic Admissions Scholarship (BAAS — HKD 50,000 One-Off)', url: 'https://join.hkust.edu.hk/beyond-academic-admissions-scholarship' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['HKUST University Admissions Scholarship', 'HKUST BAAS scholarship', 'Hong Kong non-local undergraduate scholarship 2027'],
  },

  // ── 8. Russia & CIS — VVSU State Academic & Named Achievement Scholarships
  {
    slug: 'vladivostok-state-university-named-and-state-scholarships-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Vladivostok State University (VVSU) State & Named Scholarships Guide',
    descriptionEn:
      'Official guide to Vladivostok State University’s federal state academic, enhanced academic, preparatory-faculty, and VVSU Named Achievement Scholarships (for both budget and fee-paying students).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Vladivostok State University (VVSU), 41 Gogolya Street, Vladivostok, Russian Federation' },
      { label: 'Core stipend tracks', value: 'Presidential & Russian Government scholarships, State Academic & Enhanced State Academic, State Social, Postgraduate (Aspirantura), Preparatory Faculty, and VVSU Named Achievement Scholarships' },
      { label: 'Contract-student access', value: 'VVSU publishes dedicated First-Year Named Scholarship orders for both budget-funded AND contract (fee-paying) students across Higher Education (VO) and SPO' },
      { label: 'Campus dormitory support', value: '6 campus dormitories totalling 2,134 beds; provided to all first-year and priority-category students before second-year academic rating' },
    ],
    sections: [
      {
        headingEn: 'Federal state stipends and VVSU Named Achievement Scholarships (budget and contract)',
        bodyEn:
          'Under its statutory financial-support disclosure (**vvsu.ru/sveden/grants/**) and the **VVSU Scholarship Regulations (20 May 2025)** plus **June–July 2026 stipend-rate orders**, **Vladivostok State University (VVSU)** administers six statutory scholarship categories across Higher Education (VO), Secondary Vocational (SPO), and Postgraduate (Aspirantura) tracks:\n\n- **Scholarships of the President and Government of the Russian Federation:** Federal competitive stipends nominated through university academic councils for strong academic and research performance.\n- **State Academic & Enhanced State Academic Scholarships:** Monthly stipends for full-time budget-funded students (including international students admitted under the federal Russian Government Scholarship Quota) meeting examination-session criteria, with enhanced rates for documented academic, scientific, cultural, public, or athletic achievements.\n- **VVSU Named Achievement Scholarships (Именные стипендии ВВГУ):** Notably, VVSU’s June–July 2026 institutional orders establish first-year and continuing named achievement scholarships for **both budget-funded and fee-paying (contract) students** across Higher Education (VO) and SPO programmes under the 23 June 2026 Special Achievements Regulation.\n- **Postgraduate (Aspirantura), State Social & Preparatory Faculty Stipends:** Separate monthly allowances cover full-time doctoral researchers, legally eligible social-support categories, and Preparatory Faculty students.',
        sourceUrls: ['https://www.vvsu.ru/sveden/grants/'],
      },
      {
        headingEn: 'Dormitory allocation rules, paid-education disclosures, and official verification',
        bodyEn:
          'VVSU pairs financial stipends with campus housing across **6 dormitories** spanning **30,014 m² total area** (**2,134 beds**, including accessible rooms). Per VVSU’s statutory housing disclosure, dormitory rooms are provided to **all priority-category students in need and all incoming first-year students**; from the **second year onward**, bed allocation follows an institutional rating system factoring in academic standing.\n\nBecause exact monthly ruble amounts are set each semester by individual Rector orders (posted on vvsu.ru/sveden/grants/ and vvsu.ru/sveden/paid_edu/ as signed PDF decrees) and international fee-paying versus Russian Government Quota eligibility differs sharply, applicants should confirm exact ruble rates, contract tuition decrees, and Russian student-visa documentation directly with VVSU’s Admissions Office before enrolling. This guide is general educational information, not financial or Russian immigration advice.',
        sourceUrls: [
          'https://www.vvsu.ru/sveden/grants/',
          'https://www.vvsu.ru/sveden/paid_edu/',
          'https://www.vvsu.ru/admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can fee-paying (contract) students receive scholarships at Vladivostok State University?',
        answerEn:
          'While federal State Academic Scholarships apply to budget-funded seats, VVSU’s June–July 2026 statutory orders on vvsu.ru/sveden/grants/ explicitly include First-Year Named Scholarships for contract (fee-paying) students as well as institutional achievement awards.',
        sourceUrls: ['https://www.vvsu.ru/sveden/grants/'],
      },
      {
        questionEn: 'How are dormitory places assigned to incoming VVSU students?',
        answerEn:
          'VVSU operates 6 campus dormitories (2,134 beds) and states on vvsu.ru/sveden/grants/ that housing is provided to all eligible priority-category students and all incoming first-year students, transitioning to an academic rating system from Year 2 onward.',
        sourceUrls: ['https://www.vvsu.ru/sveden/grants/'],
      },
    ],
    relatedExamSlugs: ['ege-russia', 'torfl'],
    relatedCollegeSlugs: ['vladivostok-state-university', 'pacific-state-medical-university'],
    relatedGuideSlugs: ['vladivostok-state-university-vvsu-admission-guide', 'pacific-state-medical-university-vladivostok-admission-guide'],
    sources: [
      { label: 'Vladivostok State University (VVSU) — Scholarships, Stipend Orders & Dormitory Disclosure (/sveden/grants/)', url: 'https://www.vvsu.ru/sveden/grants/' },
      { label: 'Vladivostok State University (VVSU) — Paid Educational Services & Tuition Orders (/sveden/paid_edu/)', url: 'https://www.vvsu.ru/sveden/paid_edu/' },
      { label: 'Vladivostok State University (VVSU) — Admissions Portal', url: 'https://www.vvsu.ru/admission/' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['Vladivostok State University scholarship', 'VVSU named achievement stipend Russia', 'VVSU dormitory and state academic scholarship'],
  },

  // ── 9. India — IIT Madras Institute Merit-cum-Means (MCM) Scholarship ─────
  {
    slug: 'iit-madras-merit-cum-means-mcm-scholarship-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIT Madras Institute Merit-cum-Means (MCM) Scholarship Guide',
    descriptionEn:
      'Official guide to IIT Madras’s Institute Merit-cum-Means (MCM) Scholarship: 67% tuition fee exemption for up to 25% of admitted students (parental income up to INR 4.5 lakh, GPA 5.0 renewal).',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Technology Madras (IIT Madras), Chennai, Tamil Nadu, India' },
      { label: 'MCM benefit & quota', value: '67% tuition fee exemption available to up to 25% of admitted students' },
      { label: 'Income & renewal bar', value: 'Parental annual income not exceeding INR 4,50,000; renewed every semester subject to minimum GPA 5.0 in the previous semester' },
      { label: 'Companion institute schemes', value: 'Institute Free Studentship (67% tuition exemption, 25%), Institute Notional Prize (INR 1,000 one-time, 7%), Institute SC/ST Scholarship (free messing + INR 250/month), and donor awards (e.g. Girish Reddy INR 25,000/yr)' },
    ],
    sections: [
      {
        headingEn: 'IIT Madras Institute Merit-cum-Means (MCM) Scholarship and Free Studentship',
        bodyEn:
          'The **Indian Institute of Technology Madras (IIT Madras)** publishes a structured financial-assistance portfolio for admitted undergraduate students through its Office of Academic Services (**iitm.ac.in**). Its primary institute-funded means-tested tuition award is the **Institute Merit-cum-Means (MCM) Scholarship**:\n\n- **Benefit:** **67% tuition fee exemption**.\n- **Quota:** Available to up to **25% of students admitted**.\n- **Parental income cap:** Combined parental annual income **not exceeding INR 4,50,000**.\n- **Semester renewal requirement:** Renewed every semester subject to maintaining a **minimum GPA of 5.0** in the preceding semester.\n\nIIT Madras also administers the **Institute Free Studentship** with identical published criteria (**67% tuition fee exemption**, up to **25%** of admitted students, parental annual income not exceeding **INR 4,50,000**, and **GPA 5.0** semester renewal). Every scholarship application undergoes formal institutional income and academic verification before approval.',
        sourceUrls: ['https://www.iitm.ac.in/academics/academic-services/scholarships-and-financial-assistance'],
      },
      {
        headingEn: 'Companion IIT Madras SC/ST, Notional Prize, and secular donor awards',
        bodyEn:
          'Beyond MCM and Free Studentship, IIT Madras lists several institute and alumni-endowed schemes on its official Scholarships & Financial Assistance schedule:\n\n- **Institute SC/ST Scholarship:** Provides **free messing and a pocket allowance of INR 250 per month** over and above tuition fee exemption for eligible students whose parental annual income does not exceed **INR 4,50,000**, renewed each semester on minimum **GPA 5.0**.\n- **Institute Notional Prize:** One-time **INR 1,000** grant awarded to **7% of admitted students** based on **JEE rank** and parental annual income not exceeding **INR 4,50,000**.\n- **Secular Donor & Alumni Scholarships:** Examples include the **Girish Reddy Scholarship** (**INR 25,000/year**, income up to INR 5,00,000, renewal minimum **GPA 8.0** — 2 awards by highest JEE rank plus 1 by school all-round performance), **Dr. K. Vasanth Rau Scholarship** (**INR 25,000/year**, JEE rank, income up to INR 5,50,000, renewal **GPA 6.5+**), **Indian Women’s Association at Bonn Scholarship** (**INR 1,250/month** for 12 months to one B.Tech student, income up to INR 5,00,000), and **M. Sankaraiah and M. Saradha (Mithigiri) Scholarship** (**INR 20,000** one-time for B.Tech/Dual Degree Electrical Engineering by 4th-semester CGPA).\n\nThis guide is general educational information, not financial advice — confirm current semester tuition rules, income-certificate formats, and central government portal timelines directly on iitm.ac.in.',
        sourceUrls: ['https://www.iitm.ac.in/academics/academic-services/scholarships-and-financial-assistance'],
      },
    ],
    faqs: [
      {
        questionEn: 'What percentage of tuition does the IIT Madras Merit-cum-Means (MCM) Scholarship waive?',
        answerEn:
          'IIT Madras’s official Scholarships & Financial Assistance schedule lists a 67% tuition fee exemption for up to 25% of admitted students whose parental annual income does not exceed INR 4,50,000.',
        sourceUrls: ['https://www.iitm.ac.in/academics/academic-services/scholarships-and-financial-assistance'],
      },
      {
        questionEn: 'What GPA is required to renew the IIT Madras MCM Scholarship each semester?',
        answerEn:
          'Renewal of the Institute Merit-cum-Means Scholarship (as well as the Institute Free Studentship and Institute SC/ST Scholarship) every semester requires a minimum GPA of 5.0 in the previous semester.',
        sourceUrls: ['https://www.iitm.ac.in/academics/academic-services/scholarships-and-financial-assistance'],
      },
    ],
    relatedExamSlugs: ['jee-advanced', 'jee-main'],
    relatedCollegeSlugs: ['iit-madras'],
    relatedGuideSlugs: ['how-to-get-admission-in-iit-madras', 'how-to-get-admission-in-iit-bombay'],
    sources: [
      { label: 'IIT Madras — Scholarships and Financial Assistance (Institute MCM, Free Studentship, SC/ST & Donor Schemes)', url: 'https://www.iitm.ac.in/academics/academic-services/scholarships-and-financial-assistance' },
    ],
    lastVerified: '2026-12-13',
    keywords: ['IIT Madras Merit-cum-Means scholarship', 'IIT Madras MCM 67% tuition waiver', 'IIT Madras financial assistance'],
  },
];
