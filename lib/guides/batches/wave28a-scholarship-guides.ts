import type { Guide } from '@/lib/guides';

/**
 * Wave 28A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Glasgow World Changers Global Excellence Scholarship (Glasgow, UK)
 *   2. europe              — Karolinska Institutet Global Master’s Scholarship (Stockholm, Sweden)
 *   3. canada              — Carleton University Prestige Scholarships (Ottawa, Canada)
 *   4. usa                 — University of Washington Purple & Gold Scholarship (Seattle, USA)
 *   5. australia-nz        — University of Canberra Snow Scholarships (Canberra, Australia)
 *   6. middle-east         — Amity University Dubai Merit Scholarships & Bursaries (Dubai, UAE)
 *   7. east-southeast-asia — Waseda University Scholarship for Fostering Researchers in Doctoral Programs (Tokyo, Japan)
 *   8. russia              — Tomsk State University (TSU) Scholarships & Student Support (Tomsk, Russia)
 *   9. india               — IIM Kozhikode Need-Based Financial Assistance (NBFA) & Merit Scholarships (Kozhikode, India)
 *
 * Every award value, eligibility criterion, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-15.
 */
export const WAVE28A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Glasgow World Changers Global Excellence Scholarship ──
  {
    slug: 'university-of-glasgow-world-changers-global-excellence-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'University of Glasgow World Changers Global Excellence',
    descriptionEn:
      'University of Glasgow World Changers Global Excellence Scholarship 2027: £7,000–£10,000/year tuition discount (up to £40,000) for International and EU undergraduates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Glasgow, Glasgow, Scotland, United Kingdom' },
      { label: 'Award value (2027/28)', value: '£10,000/year (£40,000 over 4 years) in MVLS & Science/Engineering; £7,000/year (£28,000 over 4 years) in Arts & Social Sciences' },
      { label: 'Eligible applicants', value: 'New International and EU (non-UK) undergraduate offer holders for 2027 entry meeting published A Level / IB grade thresholds' },
      { label: 'Renewal & exclusions', value: 'Renewable each year subject to satisfactory academic progress; excludes Medicine, Dentistry, and Veterinary Medicine' },
    ],
    sections: [
      {
        headingEn: 'Annual tuition discount tiers for 2027/28 entry',
        bodyEn:
          'For **2027** undergraduate entry, the **University of Glasgow** awards the **World Changers Global Excellence Scholarship** as an annual tuition fee discount to new **International and EU (non-UK)** undergraduate students, worth up to **£40,000** across a four-year Scottish honours degree.\n\n- **College of Medical, Veterinary & Life Sciences (MVLS) and College of Science & Engineering:** **£10,000 per year of study** (**£40,000 over four years**), against published 2027/28 international tuition of **£33,708 per year** before discount (equivalent to more than one year of tuition fees).\n- **College of Arts & Humanities and College of Social Sciences:** **£7,000 per year of study** (**£28,000 over four years**), against published 2027/28 international tuition of **£28,275 per year** before discount (equivalent to approximately one year of tuition fees).\n- **Companion Glasgow undergraduate awards:** Glasgow also publishes the **World Changers Glasgow Scholarship UG (EU)** (**£5,000 per year** for incoming EU students), **World Changers RUK Excellence Scholarship** (**£3,000** in Year 1 for England, Wales, and Northern Ireland entrants achieving A*AA, or A*A*A on Faster Route courses), **World Changers RUK Access Bursary** (£1,500–£2,500/year by household income), and **Undergraduate Talent Scholarships** (typically £1,500/year for Scottish-domiciled students).',
        sourceUrls: [
          'https://www.gla.ac.uk/scholarships/worldchangersglobalexcellencescholarship/',
          'https://www.gla.ac.uk/undergraduate/fees/intlfees/',
          'https://www.gla.ac.uk/undergraduate/fees/ukfees/',
          'https://www.gla.ac.uk/undergraduate/fees/scottish/',
        ],
      },
      {
        headingEn: 'Published A Level and IB thresholds, exclusions, and renewal',
        bodyEn:
          'Eligibility requires International or EU (non-UK) fee status, an offer for an eligible 2027 undergraduate programme, and either achieved or predicted grades matching Glasgow’s published school-level thresholds (or local equivalents). Where an award is offered on predicted grades, Glasgow notes the scholarship may be withdrawn if final examination results fall below the threshold.\n\n- **Standard AAB / IB 36 threshold:** Applies across most programmes in the **College of Arts** (MA Hons, excluding Psychology), **MVLS** (excluding Medicine, Dentistry, Veterinary Medicine, and BSc Psychology), **College of Social Sciences** (MA SocSci, excluding Psychology, Law, Adam Smith Business School, and Social & Environmental Sustainability), **Chemistry**, **Mathematics & Statistics**, **Physics & Astronomy**, and **James Watt School of Engineering (BEng)**.\n- **Higher thresholds:** **AAA / IB 38** applies to Psychology (Arts, MVLS, and SocSci) and the **Adam Smith Business School**; A*AA / **IB 39** applies to **School of Law**, **James Watt School of Engineering (MEng)**, and **Computing Science (First year entry)**; and A*A*A / **IB 40** applies to **Computing Science (Faster Route)**. **Geographical & Earth Sciences (BSc/MA)** requires **AAB / IB 34** (MA SocSci: **AAA / IB 36**), and **Social & Environmental Sustainability** requires **ABB / IB 34**.\n- **Key exclusions & renewal:** **Medicine (MBChB)**, **Dentistry (BDS)**, and **Veterinary Medicine (BVMS)** are excluded from the MVLS table. Scholarships renew each year subject to satisfactory academic progress.\n\nThis guide provides general educational guidance, not UK immigration or financial advice — confirm current 2027/28 country lists, qualification equivalencies, and UKVI Student visa rules directly on gla.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.gla.ac.uk/scholarships/worldchangersglobalexcellencescholarship/',
          'https://www.gla.ac.uk/undergraduate/fees/intlfees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the University of Glasgow World Changers Global Excellence Scholarship worth?',
        answerEn:
          'For 2027/28 entry, the tuition fee discount is £10,000 per year (£40,000 over four years) in the College of Medical, Veterinary & Life Sciences and College of Science & Engineering, and £7,000 per year (£28,000 over four years) in the College of Arts and College of Social Sciences, renewable annually subject to satisfactory academic progress.',
        sourceUrls: [
          'https://www.gla.ac.uk/scholarships/worldchangersglobalexcellencescholarship/',
        ],
      },
      {
        questionEn: 'Are Medicine, Dentistry, and Veterinary Medicine eligible for Glasgow’s World Changers Global Excellence Scholarship?',
        answerEn:
          'No. Glasgow’s published MVLS eligibility table explicitly excludes Medicine, Dentistry, and Veterinary Medicine from the World Changers Global Excellence Scholarship.',
        sourceUrls: [
          'https://www.gla.ac.uk/scholarships/worldchangersglobalexcellencescholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-glasgow'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-glasgow',
      'lancaster-university-undergraduate-international-excellence-scholarship-guide',
    ],
    sources: [
      {
        label: 'University of Glasgow — World Changers Global Excellence Scholarship (2027 Entry)',
        url: 'https://www.gla.ac.uk/scholarships/worldchangersglobalexcellencescholarship/',
      },
      {
        label: 'University of Glasgow — International & EU Undergraduate Tuition Fees (2026/27 & 2027/28)',
        url: 'https://www.gla.ac.uk/undergraduate/fees/intlfees/',
      },
      {
        label: 'University of Glasgow — Rest of UK (RUK) Undergraduate Tuition Fees & Scholarships',
        url: 'https://www.gla.ac.uk/undergraduate/fees/ukfees/',
      },
      {
        label: 'University of Glasgow — Scottish Home Undergraduate Tuition Fees & Bursaries',
        url: 'https://www.gla.ac.uk/undergraduate/fees/scottish/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Glasgow World Changers Global Excellence Scholarship',
      'Glasgow 40000 28000 international undergraduate scholarship 2027',
      'University of Glasgow A Level IB scholarship grades',
    ],
  },

  // ── 2. Europe — Karolinska Institutet Global Master’s Scholarship (Sweden) ─
  {
    slug: 'karolinska-institutet-global-masters-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Karolinska Institutet Global Master’s Scholarship',
    descriptionEn:
      'Karolinska Institutet Global Master’s Scholarship 2027: tuition-fee waiver for first-choice fee-paying master’s applicants, CV merit rating, and Feb 2027 window.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Karolinska Institutet (KI), Stockholm, Sweden' },
      { label: 'Award coverage', value: 'Covers tuition fees only (does not cover living expenses, accommodation, or travel)' },
      { label: '2027 timeline', value: '8–24 February 2027 application window; results 26 April 2027; acceptance deadline 30 April 2027' },
      { label: 'Selection & selectivity', value: 'KI CV form merit rating per programme (12 awardees out of 1,002 scholarship applicants and 484 admitted fee-paying students in 2026)' },
    ],
    sections: [
      {
        headingEn: 'Coverage, first-choice rule, and excluded joint master’s programmes',
        bodyEn:
          'The **KI Global Master’s Scholarship** supports tuition-fee-paying international students admitted to one of **Karolinska Institutet’s** global master’s programmes in Stockholm. KI awards around **10–12 scholarships per year** distributed across eligible global master’s programmes.\n\n- **Tuition-only coverage:** The scholarship covers **tuition fees only**; awardees must fund living expenses, accommodation, and travel themselves. (Non-EU/EEA students pay full tuition; EU/EEA and Swiss citizens are tuition-exempt upon documenting citizenship.)\n- **First-choice requirement:** Applicants must be tuition-fee-paying students throughout their studies, apply for a KI global master’s programme via **universityadmissions.se**, and **rank a KI master’s programme as their first choice**. Students who rank KI first remain eligible for the scholarship even if admitted to a lower-ranked KI option.\n- **Excluded joint programmes:** Two joint master’s programmes are **not eligible** for the KI Global Master’s Scholarship: **Molecular Techniques in Life Science** and **Biostatistics and Data Science** (KI directs applicants in those tracks to KTH scholarship opportunities).\n- **Companion Swedish funding:** KI’s scholarship overview also highlights the **Swedish Institute (SI) Scholarship for Global Professionals** (8 KI awardees in 2026; covers tuition, monthly allowance, and travel grant; all 2027 KI global master’s programmes eligible except the Erasmus Mundus Joint Master’s in Public Health in Disasters) and the **SI Scholarship Pioneering Women in STEM** (1 KI awardee in 2026; eligible 2027 KI tracks: Health Informatics, Nutrition Science, and Toxicology).',
        sourceUrls: [
          'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students',
          'https://education.ki.se/bachelors-masters-studies/scholarships',
          'https://education.ki.se/bachelors-masters-studies/tuition-fees',
        ],
      },
      {
        headingEn: '2027 dates, CV merit rating, and recent awardee statistics',
        bodyEn:
          'The scholarship requires a **separate online application submitted directly to KI** after submitting your programme application on universityadmissions.se, though only admitted students enter final scholarship selection.\n\n- **2027 cycle dates:** Scholarship applications open **8 to 24 February 2027**, results publish on **26 April 2027** (with email notification), and selected awardees must submit the acceptance form by **30 April 2027**.\n- **CV merit rating & tie-breaker:** Academic staff in each programme assess candidates using the merit rating from the **KI CV form**. The highest-rated applicant in each programme receives the offer; if two or more applicants hold the same merit rating, **a lottery is used**. If an awardee declines, the offer passes to the second-highest-rated applicant.\n- **Published selectivity:** KI reports **1,002** scholarship applicants and **12** awardees in **2026** (out of **484** admitted fee-paying master’s students), compared with **687** scholarship applicants and **10** awardees in **2025**. Because scholarship applications close before admission decisions publish, total applicant counts exceed the final admitted pool.\n\nThis guide provides general educational information, not Swedish immigration or financial advice — verify active 2027 deadlines, programme fees, and Swedish Migration Agency residence-permit rules directly on education.ki.se and universityadmissions.se.',
        sourceUrls: [
          'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students',
          'https://education.ki.se/bachelors-masters-studies/apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Karolinska Institutet Global Master’s Scholarship cover living expenses?',
        answerEn:
          'No. Karolinska Institutet states that the KI Global Master’s Scholarship covers tuition fees only; recipients must fund their own living expenses, accommodation, and travel.',
        sourceUrls: [
          'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students',
        ],
      },
      {
        questionEn: 'Must I rank Karolinska Institutet first on universityadmissions.se to qualify?',
        answerEn:
          'Yes. You must rank a KI global master’s programme as your first choice on universityadmissions.se to be eligible, though you remain eligible if you are admitted to a lower-ranked KI option. Molecular Techniques in Life Science and Biostatistics and Data Science are excluded.',
        sourceUrls: [
          'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['karolinska-institute'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-karolinska-institute',
      'swedish-institute-scholarships-global-professionals-sisgp-guide',
    ],
    sources: [
      {
        label: 'Karolinska Institutet — Apply for the KI Global Master’s Scholarship (2027 Timeline)',
        url: 'https://education.ki.se/bachelors-masters-studies/scholarships/the-ki-global-masters-scholarships-for-fee-paying-students',
      },
      {
        label: 'Karolinska Institutet — Scholarships for Prospective Master’s Students',
        url: 'https://education.ki.se/bachelors-masters-studies/scholarships',
      },
      {
        label: 'Karolinska Institutet — Tuition Fees for Entry in 2026/2027',
        url: 'https://education.ki.se/bachelors-masters-studies/tuition-fees',
      },
      {
        label: 'Karolinska Institutet — Apply to Global Bachelor’s and Master’s Programmes',
        url: 'https://education.ki.se/bachelors-masters-studies/apply',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Karolinska Institutet Global Masters Scholarship 2027',
      'KI Global Masters Scholarship Sweden tuition waiver',
      'Karolinska Institutet CV form merit rating scholarship',
    ],
  },

  // ── 3. Canada — Carleton University Prestige Scholarships (Ottawa, ON) ─────
  {
    slug: 'carleton-university-prestige-scholarships-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'common',
    titleEn: 'Carleton University Prestige Scholarships Guide (2027)',
    descriptionEn:
      'Carleton University Prestige Scholarships 2027: 24 renewable four-year undergraduate awards from CAD 20,000 up to domestic full tuition; March 1, 2027 deadline.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Carleton University (Awards and Financial Aid), Ottawa, Ontario, Canada' },
      { label: 'Award count & value', value: '24 four-year renewable scholarships ranging from CAD 20,000 (CAD 5,000/yr) up to domestic full tuition (Riordon Scholarship)' },
      { label: 'Core eligibility', value: '90%+ admission average, school/community extracurricular leadership, entering directly from high school or CEGEP (first post-secondary study)' },
      { label: '2027 deadline & stacking', value: 'March 1, 2027 (11:59 p.m. EST) via one email application; replaces automatic Entrance Scholarship (cannot combine)' },
    ],
    sections: [
      {
        headingEn: 'All 24 four-year Prestige Scholarship awards and values',
        bodyEn:
          'Carleton University’s **Prestige Scholarships** represent its highest-valued undergraduate entrance awards, offering **24 renewable four-year scholarships** assessed through a **single combined application**.\n\n- **Riordon Scholarship (1 award):** Full tuition over four years, **capped at the Canadian domestic full tuition fee amount**.\n- **Chancellor’s Scholarship (10 awards):** **CAD 8,000 per year** (**CAD 32,000** over four years).\n- **Richard Lewar Entrance Scholarship (7 awards):** **CAD 6,500 in first year**, then **CAD 5,000 per year** thereafter (**CAD 21,500** over four years).\n- **Carleton University Scholarship of Excellence (3 awards):** **CAD 5,000 per year** (**CAD 20,000** over four years).\n- **Carleton University SHAD Scholarship (2 awards):** **CAD 5,000 per year** (**CAD 20,000** over four years).\n- **Jay Woo and CAA Scholarship (1 award):** **CAD 5,000 per year** (**CAD 20,000** over four years).',
        sourceUrls: [
          'https://carleton.ca/awards/awards/scholarships/prestige/',
          'https://carleton.ca/awards/awards/scholarships/',
        ],
      },
      {
        headingEn: 'Eligibility criteria, March 1, 2027 deadline, and non-stacking rules',
        bodyEn:
          'Unlike Carleton’s automatic Entrance Scholarships, Prestige Scholarships require an active application highlighting leadership and community contributions alongside top secondary marks.\n\n- **Four eligibility conditions:** Applicants must hold an **admission average of 90% or higher**, demonstrate **leadership through extracurricular involvement** in school or community (such as student organizations, volunteering, athletics, arts, community initiatives, or personal projects), enter Carleton **directly from high school or CEGEP**, and be pursuing **post-secondary studies for the first time** (excluding CEGEP attendance).\n- **Application submission (March 1, 2027):** Download the **2027–2028 Prestige Scholarship application**, complete it in Adobe Acrobat Reader, obtain a **signed letter of recommendation**, and submit both by email to **awards@carleton.ca** with your Carleton student number by **March 1, 2027 at 11:59 p.m. EST**.\n- **Renewal & replacement rule:** Prestige Scholarships are renewable for four years under Carleton’s Scholarship Renewal regulations. If awarded a Prestige Scholarship, it **replaces** your standard Carleton Entrance Scholarship — the two awards **cannot be combined**.\n\nThis guide provides general educational guidance, not Canadian immigration or financial advice — verify active 2027/28 application forms, renewal GPA conditions, and IRCC study-permit rules directly on carleton.ca and canada.ca.',
        sourceUrls: [
          'https://carleton.ca/awards/awards/scholarships/prestige/',
          'https://carleton.ca/awards/awards/scholarships/entrance-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can a Carleton Prestige Scholarship be combined with an automatic Entrance Scholarship?',
        answerEn:
          'No. Carleton states that if you receive a Prestige Scholarship, it replaces your Entrance Scholarship and the two awards cannot be combined.',
        sourceUrls: [
          'https://carleton.ca/awards/awards/scholarships/prestige/',
        ],
      },
      {
        questionEn: 'What is the 2027 deadline and minimum average for Carleton Prestige Scholarships?',
        answerEn:
          'The 2027–2028 Prestige Scholarship application and signed letter of recommendation must be emailed to awards@carleton.ca by March 1, 2027 at 11:59 p.m. EST. Applicants must have an admission average of 90% or higher and be entering directly from high school or CEGEP.',
        sourceUrls: [
          'https://carleton.ca/awards/awards/scholarships/prestige/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['carleton-university'],
    relatedGuideSlugs: [
      'carleton-university-admission-guide',
      'toronto-metropolitan-university-entrance-scholarships-and-isla-guide',
    ],
    sources: [
      {
        label: 'Carleton University — Prestige Scholarships (2027–2028 Application & Award Table)',
        url: 'https://carleton.ca/awards/awards/scholarships/prestige/',
      },
      {
        label: 'Carleton University — Scholarships Overview (Awards and Financial Aid)',
        url: 'https://carleton.ca/awards/awards/scholarships/',
      },
      {
        label: 'Carleton University — Entrance Scholarships for New Students',
        url: 'https://carleton.ca/awards/awards/scholarships/entrance-scholarships/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Carleton University Prestige Scholarships 2027',
      'Carleton Riordon Chancellor Richard Lewar Scholarship',
      'Carleton March 1 2027 entrance scholarship application',
    ],
  },

  // ── 4. USA — University of Washington Purple & Gold Scholarship (Seattle) ──
  {
    slug: 'university-of-washington-purple-and-gold-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'University of Washington Purple & Gold Scholarship',
    descriptionEn:
      'University of Washington Purple & Gold Scholarship: four-year Seattle campus merit award for non-resident U.S. undergraduates, May 1 confirmation, and credit rules.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & campus', value: 'University of Washington (Office of Admissions), Seattle campus only, Washington, USA' },
      { label: 'Eligible students', value: 'U.S. citizens, permanent residents, refugees, and undocumented residents who are non-residents of Washington state' },
      { label: 'Duration & enrollment', value: 'Four years (renewable with good academic standing); full-time enrollment of at least 12 credits/quarter for 3 quarters per year' },
      { label: 'International policy', value: 'UW states it does not provide financial aid or scholarships to undergraduate international students' },
    ],
    sections: [
      {
        headingEn: 'Who qualifies for Purple & Gold and how it differs from UW resident awards',
        bodyEn:
          'The **Purple & Gold Scholarship** is the **University of Washington’s** merit scholarship for incoming non-resident U.S. first-year students at the **Seattle campus**, where published 2026–27 non-resident undergraduate tuition is **USD 45,789** per nine-month academic year (compared with **USD 13,873** for Washington residents).\n\n- **Eligible citizenship/residency groups:** Awarded to **U.S. students** — specifically **U.S. citizens, permanent residents, refugees, and undocumented residents** — who are **not residents of the state of Washington**. Award amounts vary by recipient and apply **only to the Seattle campus**.\n- **Important note for international undergraduates:** Both UW’s Scholarships page and its Cost of Attendance page state explicitly that **the UW does not provide financial aid or scholarships to undergraduate international students**, who pay non-resident tuition and must cover all expenses.\n- **Companion Washington-resident awards:** For incoming **Washington state residents**, UW lists the **Presidential Scholar** award (**USD 10,000**, renewable up to four years, automatic with the admission application), the **Costco Scholarship for First-Year** (**USD 10,000 per year for four years** for high-achieving, high-need Washington residents from traditionally underserved communities; file FAFSA/WASFA after October 1 and before February 28), and central **Office of Student Financial Aid** scholarships (FAFSA/WASFA priority filing date **February 1**).',
        sourceUrls: [
          'https://admit.washington.edu/costs/scholarships/',
          'https://admit.washington.edu/costs/coa/',
        ],
      },
      {
        headingEn: 'Four-year conditions, May 1 deadline, and exclusions',
        bodyEn:
          'Recipients must meet four published conditions to activate and renew the Purple & Gold Scholarship across four academic years.\n\n- **Non-resident tuition status:** Recipients must neither currently be nor become residents of Washington state or eligible for Washington resident tuition during the four-year duration of the award.\n- **May 1 confirmation:** Recipients must confirm their intention to enroll at the UW for **autumn quarter by May 1** of their entry year.\n- **Full-time credit load & academic standing:** Recipients must enroll full-time — defined as a minimum of **12 credits per quarter** for **three quarters** of the academic year — and maintain **good academic standing**.\n- **Non-deferrable & UW Academy exclusion:** The scholarship **cannot be deferred**, and students admitted to **UW Academy** are not eligible for the Purple & Gold Scholarship.\n\nThis guide provides general educational information, not U.S. immigration or financial-aid advice — verify current award policies, residency statutes, and Seattle undergraduate budgets directly on admit.washington.edu.',
        sourceUrls: [
          'https://admit.washington.edu/costs/scholarships/',
          'https://admit.washington.edu/costs/coa/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students receive the University of Washington Purple & Gold Scholarship?',
        answerEn:
          'No. The Purple & Gold Scholarship is limited to non-resident U.S. students (U.S. citizens, permanent residents, refugees, and undocumented residents). UW states explicitly that it does not provide financial aid or scholarships to undergraduate international students.',
        sourceUrls: [
          'https://admit.washington.edu/costs/scholarships/',
          'https://admit.washington.edu/costs/coa/',
        ],
      },
      {
        questionEn: 'What enrollment and confirmation deadlines apply to the Purple & Gold Scholarship?',
        answerEn:
          'Recipients must confirm autumn-quarter enrollment by May 1, stay non-residents of Washington for the four-year award, enroll full-time in at least 12 credits per quarter for three quarters per year, and maintain good academic standing. The award applies only to the Seattle campus and cannot be deferred.',
        sourceUrls: [
          'https://admit.washington.edu/costs/scholarships/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-washington'],
    relatedGuideSlugs: [
      'how-to-get-into-university-of-washington',
      'uc-santa-cruz-undergraduate-deans-award-and-regents-scholarship-guide',
    ],
    sources: [
      {
        label: 'University of Washington — Office of Admissions Scholarships (Purple & Gold)',
        url: 'https://admit.washington.edu/costs/scholarships/',
      },
      {
        label: 'University of Washington — Seattle Undergraduate Cost of Attendance (2026–27)',
        url: 'https://admit.washington.edu/costs/coa/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Washington Purple and Gold Scholarship',
      'UW Seattle non-resident merit scholarship May 1',
      'University of Washington undergraduate international financial aid policy',
    ],
  },

  // ── 5. Australia & NZ — University of Canberra Snow Scholarships ───────────
  {
    slug: 'university-of-canberra-snow-scholarships-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'domestic',
    titleEn: 'University of Canberra Snow Scholarships Guide',
    descriptionEn:
      'University of Canberra Snow Scholarships: up to AUD 30,000/year (16 awards/year) covering 52-week campus accommodation, stipend, and mentoring for ACT/regional NSW CSP undergraduates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & partner', value: 'University of Canberra and the Snow Foundation (AUD 20 million partnership), Bruce, ACT, Australia' },
      { label: 'Annual value & places', value: 'Up to AUD 30,000 per year (approx. AUD 15,000 accommodation + approx. AUD 10,000 stipend + support); up to 16 new scholarships/year' },
      { label: 'Eligible students', value: 'Commencing full-time Commonwealth Supported Place (CSP) undergraduates residing in ACT/Queanbeyan or regional/rural NSW (not open to international students)' },
      { label: 'Selection stages', value: 'Separate application (Stage 1 closes 12 July; 2027 round closed); Stage 2 detailed info; ~30 shortlisted for late-September Stage 3 interviews' },
    ],
    sections: [
      {
        headingEn: 'Up to AUD 30,000/year package: housing, stipend, and Snow Centre support',
        bodyEn:
          'Co-created by the **Snow Foundation** and the **University of Canberra** through a **AUD 20 million** partnership, the **Snow Scholarships** offer up to **16 new undergraduate scholarships each year** for commencing students from Canberra and regional or rural New South Wales who face barriers to higher education.\n\n- **Financial & residential inclusions (up to AUD 30,000/year):** Each package includes **52 weeks of on-campus accommodation per year** (standard room in a 5-bed share apartment, valued at approximately **AUD 15,000**; accessibility alternatives available), an **annual living stipend of approximately AUD 10,000** for everyday expenses, **travel and relocation support** (including family visits and unexpected needs), and assistance with essential study supplies.\n- **Wrap-around academic, health & leadership support:** Scholars receive extra tutoring and placement support, GP visits, psychological counselling, a gym or sporting membership, skill-building workshops (mental health first aid, financial literacy, cultural awareness, and job-readiness), access to the dedicated on-campus **Snow Centre**, and the **Snow Scholars growth and leadership program** (including First Nations cultural experiences and mentoring).',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships',
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-features-benefits',
        ],
      },
      {
        headingEn: 'CSP citizenship, ACT/regional NSW residency, and three-stage selection',
        bodyEn:
          'The Snow Scholarship requires a **separate application** (it is not assessed automatically with course admission); UC’s page notes that the **2027 round has closed**, with Stage 1 typically closing on **12 July**.\n\n- **Who is eligible (and who is excluded):** Applicants must be commencing an undergraduate degree at UC (not already enrolled), qualify for a **Commonwealth Supported Place (CSP)** (Australian Citizens, Australian Permanent Residents, New Zealand Citizens, Permanent Humanitarian Visa holders, Pacific Engagement Visa holders, or New Zealand Special Category Visa holders — **international students are not eligible**), commit to full-time enrolment, live in on-campus accommodation for at least Year 1, and prove residency in **ACT/Queanbeyan or regional/rural NSW** (outside major cities). Australian Permanent Residents and New Zealand Citizens remain eligible to apply but must pay tuition fees upfront each teaching period.\n- **Cohort priorities & entry pathways:** UC aims for roughly a quarter of places to support **First Nations scholars** and a quarter for **outstanding academic achievement**, giving priority to Aboriginal and/or Torres Strait Islander students, regional/rural NSW residents, students facing financial hardship, disability, caring responsibilities, or pathway graduates (**UC Prep**, **UC Aboriginal & Torres Strait Islander Foundation Program**, **CIT ACT Senior Secondary Certificate Pathway**, **TAFE Tertiary Preparation Certificate**).\n- **Three-stage selection:** Stage 1 reviews two 1,000-character personal reflections (course motivation and background/community impact) with no initial document uploads required; shortlisted candidates submit detailed Stage 2 information; and approximately **30 applicants** attend **late-September Stage 3 interviews** before selecting up to **16 Snow Scholars**.\n\nThis guide provides general educational guidance, not Australian government-benefit or immigration advice — confirm future intake opening dates and full Conditions of Award directly on canberra.edu.au.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships',
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-eligibility',
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-application',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are international students eligible for University of Canberra Snow Scholarships?',
        answerEn:
          'No. The University of Canberra states that international students are not eligible; applicants must qualify for a Commonwealth Supported Place (CSP) and reside in the ACT/Queanbeyan or regional/rural New South Wales.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-eligibility',
        ],
      },
      {
        questionEn: 'What does the AUD 30,000 per year Snow Scholarship cover?',
        answerEn:
          'Up to AUD 30,000 per year covers 52 weeks of on-campus accommodation (approx. AUD 15,000), an annual living stipend (approx. AUD 10,000), travel and relocation support, essential study supplies, tutoring, GP/counselling and gym access, and the Snow Scholars leadership program.',
        sourceUrls: [
          'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-features-benefits',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-canberra'],
    relatedGuideSlugs: [
      'university-of-canberra-admission-guide',
      'bond-university-international-undergraduate-excellence-scholarship-guide',
    ],
    sources: [
      {
        label: 'University of Canberra — Snow Scholarships Overview',
        url: 'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships',
      },
      {
        label: 'University of Canberra — Snow Scholarships Benefits & Inclusions',
        url: 'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-features-benefits',
      },
      {
        label: 'University of Canberra — Snow Scholarships Eligibility & Selection FAQ',
        url: 'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-eligibility',
      },
      {
        label: 'University of Canberra — Apply for Snow Scholarships (Application Guide)',
        url: 'https://www.canberra.edu.au/future-students/study-at-uc/scholarships/snow-scholarships/snow-scholarships-application',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Canberra Snow Scholarships 30000',
      'Snow Foundation University of Canberra accommodation stipend',
      'University of Canberra ACT regional NSW undergraduate scholarship',
    ],
  },

  // ── 6. Middle East — Amity University Dubai Merit Scholarships & Bursaries ─
  {
    slug: 'amity-university-dubai-merit-scholarships-and-bursaries-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Amity University Dubai Scholarships & Bursaries Guide',
    descriptionEn:
      'Amity University Dubai Scholarships and Bursaries: annual CGPA merit-list reassessment, 30% UAE National, DEWA and RTA awards, and CAA degree tuition context.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Provider & location', value: 'Amity University Dubai, Dubai International Academic City (DIAC), United Arab Emirates' },
      { label: 'Published 30% awards', value: '30% scholarship on selected programmes for the entire degree duration for UAE Nationals, DEWA employees, and RTA employees (2025/26 list)' },
      { label: 'Annual reassessment', value: 'Granted annually and reassessed each subsequent year by academic performance (Merit List based on CGPA)' },
      { label: 'Additional merit aid', value: 'Additional merit scholarships and bursaries assessed via admissions@amityuniversity.ae; published tuition excludes bursaries and VAT' },
    ],
    sections: [
      {
        headingEn: 'Published 30% institutional scholarships and annual CGPA reassessment',
        bodyEn:
          'Licensed by the **UAE Ministry of Higher Education and Scientific Research (MoHESR)** and **KHDA** with **CAA-accredited** degrees in **Dubai International Academic City (DIAC)**, **Amity University Dubai** publishes institutional scholarships and bursaries that reduce standard per-credit tuition rates.\n\n- **Annual CGPA renewal rule:** Amity states that scholarships are **granted annually** and **reassessed for subsequent years according to academic performance (Merit List based on CGPA)**, subject to institutional terms and conditions.\n- **Published 2025/26 full-duration 30% categories:** Three categories are listed explicitly for a **30% scholarship on selected programmes for the entire duration of the degree**: **all UAE Nationals**, **all DEWA (Dubai Electricity and Water Authority) employees**, and **all RTA (Roads and Transport Authority) employees**.\n- **Additional merit scholarships & bursaries:** Amity directs students seeking other merit scholarships or bursaries to contact an admissions counsellor at **admissions@amityuniversity.ae** (or helpline **800 AMITY / +971 4 455 4900**).',
        sourceUrls: [
          'https://amityuniversity.ae/scholarships',
        ],
      },
      {
        headingEn: 'How bursaries interact with Amity Dubai’s per-credit tuition and refund rules',
        bodyEn:
          'Amity University Dubai’s Bachelor’s and Master’s fee schedules note explicitly that listed tuition figures **do not include bursaries or financial aid** (additional bursaries may be applied) and are quoted **excluding VAT**.\n\n- **Published per-credit tuition context:** CAA-accredited Bachelor’s degrees are billed at **AED 2,100 / USD 580** or **AED 2,200 / USD 605 per credit** (total 120–180 credit hours over 3–5 years depending on degree), while published Master’s rates are **AED 2,200 / USD 605 per credit** for MBA (1 year, 30 credits) and EMBA (2 years part-time, 33 credits), **AED 2,500 / USD 685 per credit** for MSc Forensic Sciences (45 credits), and **AED 3,000 / USD 825 per credit** for MSc Psychology (45 credits), plus a **AED 100 (USD 30)** application fee, **AED 500 (USD 140)** per-semester registration fee, and refundable security deposit (**AED 2,000** Business/Foundation or **AED 3,000** Engineering/Humanities).\n- **International payment & visa-refusal refund rule:** International students must pay the **annual fee in one installment**. If a student is unsuccessful in obtaining a UAE student visa, advance tuition and registration fees are refundable except the visa fee.\n\nThis guide provides general educational guidance, not UAE immigration or financial advice — verify active 2026/27 scholarship percentages, CGPA thresholds, VAT treatment, and UAE student-visa rules directly on amityuniversity.ae.',
        sourceUrls: [
          'https://amityuniversity.ae/scholarships',
          'https://amityuniversity.ae/join-amity/fees/bachelors-degree',
          'https://amityuniversity.ae/join-amity/fees/masters-degrees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are Amity University Dubai scholarships renewed after the first year?',
        answerEn:
          'Amity University Dubai states that scholarships are granted annually and reassessed for following years according to academic performance on its CGPA-based Merit List, subject to terms and conditions.',
        sourceUrls: [
          'https://amityuniversity.ae/scholarships',
        ],
      },
      {
        questionEn: 'Which 30% scholarships are published on Amity University Dubai’s scholarships page?',
        answerEn:
          'Amity’s published 2025/26 list specifies a 30% scholarship on selected programmes for the entire degree duration for UAE Nationals, DEWA employees, and RTA employees, with additional merit scholarships and bursaries arranged through admissions@amityuniversity.ae.',
        sourceUrls: [
          'https://amityuniversity.ae/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['amity-university-dubai'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-amity-dubai',
      'weizmann-institute-of-science-msc-and-phd-fellowships-guide',
    ],
    sources: [
      {
        label: 'Amity University Dubai — Scholarships and Bursaries',
        url: 'https://amityuniversity.ae/scholarships',
      },
      {
        label: 'Amity University Dubai — Bachelor’s Degree Tuition Fees & Refund Policy',
        url: 'https://amityuniversity.ae/join-amity/fees/bachelors-degree',
      },
      {
        label: 'Amity University Dubai — Master’s Degree Tuition Fees & Refund Policy',
        url: 'https://amityuniversity.ae/join-amity/fees/masters-degrees',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Amity University Dubai scholarships bursaries 30 percent',
      'Amity Dubai CGPA merit list scholarship renewal',
      'Dubai International Academic City CAA tuition bursary',
    ],
  },

  // ── 7. East & SE Asia — Waseda University Doctoral Researchers Scholarship ─
  {
    slug: 'waseda-university-doctoral-researchers-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Waseda Doctoral Researchers Scholarship Guide (Japan)',
    descriptionEn:
      'Waseda University Scholarship for Fostering Researchers in Doctoral Programs: JPY 400,000–600,000 annual grant, AY2023+ eligibility rules, and July / Oct–Nov deadlines.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Waseda University (Scholarships and Financial Assistance Section), Tokyo, Japan' },
      { label: 'Annual grant tiers', value: 'JPY 400,000, JPY 500,000, or JPY 600,000 per year depending on Graduate School (granted 1 year at a time; max 3x / 5x for 5-year track)' },
      { label: 'AY2023+ eligibility', value: 'Regular doctoral student (Yr 1–3 or Yr 1–5), master’s within 8 years (or bachelor’s within 10), prior-year own income <= JPY 4.42 million' },
      { label: 'Application windows', value: 'July (for April enrollees) and October–November (for September enrollees) via each Graduate School' },
    ],
    sections: [
      {
        headingEn: 'Annual grant bands by Waseda Graduate School (JPY 400,000–600,000)',
        bodyEn:
          'Established in **Academic Year 2009** (and renamed from “Scholarship for Young Doctoral Students” starting in **AY2023**), Waseda University’s **Scholarship for Fostering Researchers in Doctoral Programs** awards annual non-repayable research grants to regular doctoral candidates within their standard years for degree — **first to third year** in 3-year doctoral programmes or **first to fifth year** in consistent 5-year doctoral programmes.\n\n- **JPY 400,000 per year:** Graduate Schools of **Political Science**, **Economics**, **Law**, **Letters, Arts and Sciences**, **Commerce**, **Education**, **Social Sciences**, and **International Culture and Communication Studies**.\n- **JPY 500,000 per year:** Graduate Schools of **Fundamental Science and Engineering**, **Creative Science and Engineering**, **Advanced Science and Engineering**, **Information Production and Systems**, and **Environment and Energy Engineering**.\n- **JPY 600,000 per year:** Graduate Schools of **Education (Content Studies of Mathematics)**, **Human Sciences**, **Sport Sciences**, **Asia-Pacific Studies**, and (for AY2023+ entrants) **Japanese Applied Linguistics**.\n- **Annual re-application & lifetime cap:** Each grant covers **one year only**; continuing doctoral students must reapply every academic year up to a maximum of **three times** (or **five times** in a consistent five-year doctoral programme).',
        sourceUrls: [
          'https://www.waseda.jp/inst/scholarship/en/doctoral/',
        ],
      },
      {
        headingEn: 'AY2023+ vs pre-AY2022 criteria, exclusions, and application calendar',
        bodyEn:
          'Waseda publishes two distinct eligibility tracks based on doctoral enrollment year, alongside standard rules for international scholarship holders.\n\n- **Entrants in AY2023 or later (current rule):** Must be regular (non-readmitted) doctoral students within standard years who earned a master’s or professional degree within **eight years** of April 1 of the award year (or within **10 years** of undergraduate graduation if holding no master’s/professional degree) and had **personal income of JPY 4.42 million or less** in the prior year. (Entrants by **AY2022** instead follow an age limit of **under 30** as of April 1.)\n- **Tuition-exemption exclusion:** Students already **exempted from paying tuition fees** — such as **government-sponsored international students** or **Waseda University research associates** — are **not eligible** to apply.\n- **Application timing & international context:** Each Graduate School distributes application guidelines in **July** (for April enrollees) and **October to November** (for September enrollees; Fall 2026 guidelines are published on the page), with special May–June / Oct–Nov provisions for students returning from leave of absence. International scholarship recipients must hold a regular degree-seeking **“Student” (Ryugaku) visa**, register a bank account on **MyWASEDA**, and note Waseda’s disciplinary repayment policy.\n\nThis guide provides general educational guidance, not Japanese immigration or tax advice — confirm active graduate-school guidelines, grant amounts, and Immigration Services Agency of Japan rules directly on waseda.jp.',
        sourceUrls: [
          'https://www.waseda.jp/inst/scholarship/en/doctoral/',
          'https://www.waseda.jp/inst/scholarship/en/for-international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does Waseda’s Scholarship for Fostering Researchers in Doctoral Programs pay?',
        answerEn:
          'Annual grant amounts are set by Graduate School: JPY 400,000 for humanities/social-science schools, JPY 500,000 for science and engineering schools, and JPY 600,000 for Education (Mathematics), Human Sciences, Sport Sciences, Asia-Pacific Studies, and (AY2023+ entrants) Japanese Applied Linguistics.',
        sourceUrls: [
          'https://www.waseda.jp/inst/scholarship/en/doctoral/',
        ],
      },
      {
        questionEn: 'Can MEXT or other tuition-exempt doctoral students apply for this Waseda scholarship?',
        answerEn:
          'No. Waseda states that students exempted from paying tuition fees — including government-sponsored international students and Waseda University research associates — are not eligible to apply.',
        sourceUrls: [
          'https://www.waseda.jp/inst/scholarship/en/doctoral/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['waseda-university'],
    relatedGuideSlugs: [
      'waseda-university-admission-guide',
      'nagoya-university-global-30-undergraduate-scholarship-and-waivers-guide',
    ],
    sources: [
      {
        label: 'Waseda University — Scholarship for Fostering Researchers in Doctoral Programs',
        url: 'https://www.waseda.jp/inst/scholarship/en/doctoral/',
      },
      {
        label: 'Waseda University — Scholarships for International Students (Eligibility & Rules)',
        url: 'https://www.waseda.jp/inst/scholarship/en/for-international-students/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Waseda University Scholarship for Fostering Researchers in Doctoral Programs',
      'Waseda PhD scholarship 400000 500000 600000 yen',
      'Waseda doctoral scholarship AY2023 income 4.42 million yen',
    ],
  },

  // ── 8. Russia & CIS — Tomsk State University (TSU) Scholarships ────────────
  {
    slug: 'tomsk-state-university-scholarships-and-student-support-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'Tomsk State University (TSU) Scholarships & Support',
    descriptionEn:
      'Tomsk State University (TSU) scholarships under Order No. 1458/OD (Dec 2026): state academic, enhanced 10% merit, social, postgraduate, and foreign-quota stipends.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'National Research Tomsk State University (TSU), Tomsk, Russian Federation' },
      { label: 'Governing regulation', value: 'TSU Scholarship Regulation approved by Academic Council (25 Nov 2026) and Order No. 1458/OD (30 Nov 2026; effective 7 Dec 2026)' },
      { label: 'Core stipend categories', value: 'State Academic, Enhanced Academic (up to 10% of academic-stipend cohort), State Social, Postgraduate (Aspirantura), Presidential/Government & Named' },
      { label: 'Foreign-student rule', value: 'Full-time federal-budget and Russian Government quota international students receive state academic/postgraduate stipends throughout study' },
    ],
    sections: [
      {
        headingEn: 'TSU’s December 2026 scholarship framework (Order No. 1458/OD)',
        bodyEn:
          'Under **National Research Tomsk State University (TSU)** Order **No. 1458/OD** (issued **30 November 2026**, effective **7 December 2026**, superseding the 2017 regulation) published on TSU’s official statutory disclosure page (**tsu.ru/sveden/grants/**), federal-budget stipends and material support are allocated to full-time students, postgraduate researchers (aspiranty), and pre-university preparatory learners funded by the Russian federal budget.\n\n- **State Academic Scholarship (Section 4):** Awarded at least twice per academic year following intermediate examinations to full-time federal-budget students in bachelor’s, specialist, basic higher, master’s, and specialized higher programmes who have **no “satisfactory” grades** and **no academic arrears**.\n- **Enhanced State Academic Scholarship (Section 5):** Awarded competitively by Rector’s order to full-time federal-budget students (explicitly **including foreign citizens and stateless persons**) for outstanding achievements in **academic, scientific-research, civic/community, cultural-creative, or sports activities**. Total recipients cannot exceed **10% of students receiving the State Academic Scholarship**, and holding an enhanced stipend does not prevent receiving other eligible stipends.\n- **Postgraduate (Aspirantura) & Named Scholarships (Sections 7 & 9):** Full-time federal-budget aspiranty receive State Postgraduate Stipends subject to passing intermediate assessments with no “satisfactory” grades or arrears. TSU also administers **Presidential and Government of the Russian Federation Scholarships** and **Named Scholarships** established by federal/regional bodies, municipalities, and legal or private sponsors.',
        sourceUrls: [
          'https://tsu.ru/sveden/grants/',
          'https://tsu.ru/upload/medialibrary/035/a5kob9tyrb3a0vsg83mhcplmg0lxh183/1458-OD-Ob-aktualizatsii-Polozheniya-o-stipendialnom-obespechenii_dlya-sayta....pdf',
        ],
      },
      {
        headingEn: 'International-student quota stipends, social support, and appeal rights',
        bodyEn:
          'Sections 6, 10, and 11 of Order No. 1458/OD codify how international quota students, eligible social-category students, and students needing material assistance access TSU funds.\n\n- **Foreign citizens & Russian Government Quota (Section 10):** Full-time foreign citizens and stateless persons studying on federal-budget places — including within the **Russian Government Quota** or under international treaties — receive State Academic or Postgraduate Stipends. Quota-admitted international students receive the baseline state stipend **throughout their period of study regardless of academic performance**, and may additionally qualify for differentiated or enhanced academic stipends based on intermediate exam results.\n- **State Social Scholarship & Material Assistance (Sections 6 & 11):** Full-time federal-budget students in designated statutory social-support categories (such as orphans, students with Group I/II or childhood disabilities, or recipients of state social aid) qualify for the **State Social Scholarship**. Separate monthly **Material Assistance** funds are allocated across faculties by TSU’s Planning and Finance Directorate with grant decisions formalized by Rector’s order (Order No. 569/OD of 13 May 2025 governs material-aid procedures). Applicants who disagree with a faculty commission refusal may request reconsideration directly from that commission — which must review the request within **5 working days** of receipt — and, if unresolved, escalate to TSU’s Dispute Resolution Commission or university leadership.\n\nThis guide provides general educational guidance, not Russian immigration or legal advice — confirm active 2026/27 monthly RUB stipend amounts, quota application procedures, and Russian student-visa rules directly on tsu.ru and official Russian government portals.',
        sourceUrls: [
          'https://tsu.ru/sveden/grants/',
          'https://tsu.ru/upload/medialibrary/035/a5kob9tyrb3a0vsg83mhcplmg0lxh183/1458-OD-Ob-aktualizatsii-Polozheniya-o-stipendialnom-obespechenii_dlya-sayta....pdf',
          'https://en.tsu.ru/international_cooperation/visa_to_russia.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students at Tomsk State University qualify for state stipends?',
        answerEn:
          'Yes, if they study full-time on federal-budget places — including under the Russian Government Quota or international treaties. Under Section 10 of TSU Order No. 1458/OD, Russian Government Quota international students receive the baseline state academic or postgraduate stipend throughout study regardless of exam results and can compete for enhanced academic stipends.',
        sourceUrls: [
          'https://tsu.ru/upload/medialibrary/035/a5kob9tyrb3a0vsg83mhcplmg0lxh183/1458-OD-Ob-aktualizatsii-Polozheniya-o-stipendialnom-obespechenii_dlya-sayta....pdf',
        ],
      },
      {
        questionEn: 'What percentage of TSU students can receive the Enhanced State Academic Scholarship?',
        answerEn:
          'Under Section 5 of TSU Order No. 1458/OD (effective 7 December 2026), Enhanced State Academic Scholarships are awarded competitively across five achievement areas to no more than 10% of students receiving the standard State Academic Scholarship.',
        sourceUrls: [
          'https://tsu.ru/upload/medialibrary/035/a5kob9tyrb3a0vsg83mhcplmg0lxh183/1458-OD-Ob-aktualizatsii-Polozheniya-o-stipendialnom-obespechenii_dlya-sayta....pdf',
        ],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['tomsk-state-university'],
    relatedGuideSlugs: [
      'tomsk-state-university-admission-guide',
      'siberian-state-medical-university-funding-and-scholarships-guide',
    ],
    sources: [
      {
        label: 'Tomsk State University — Official Scholarships & Student Support Disclosure (sveden/grants)',
        url: 'https://tsu.ru/sveden/grants/',
      },
      {
        label: 'Tomsk State University — Scholarship Regulation (Order No. 1458/OD, 30 Nov 2026, PDF)',
        url: 'https://tsu.ru/upload/medialibrary/035/a5kob9tyrb3a0vsg83mhcplmg0lxh183/1458-OD-Ob-aktualizatsii-Polozheniya-o-stipendialnom-obespechenii_dlya-sayta....pdf',
      },
      {
        label: 'Tomsk State University — International Student Visa & Arrival Information',
        url: 'https://en.tsu.ru/international_cooperation/visa_to_russia.php',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Tomsk State University scholarships 2026 2027',
      'TSU Order 1458 OD state academic social postgraduate stipends',
      'Tomsk State University international quota student stipend Russia',
    ],
  },

  // ── 9. India — IIM Kozhikode NBFA, Merit & International MBA Scholarships ──
  {
    slug: 'iim-kozhikode-nbfa-and-merit-scholarships-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'common',
    titleEn: 'IIM Kozhikode NBFA, Merit & International Scholarships',
    descriptionEn:
      'IIM Kozhikode Scholarships: Need-Based Financial Assistance (INR 8 lakh income cap), 1-in-20 CGPA Merit Scholarship, and 50%/25% international MBA fee waivers.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Management Kozhikode (IIMK), Kozhikode, Kerala, India' },
      { label: 'IIMK NBFA criteria', value: 'Gross annual family income <= INR 8 lakh, scheduled commercial bank education loan, clean disciplinary record, Financial Aid Committee ranking' },
      { label: 'IIMK Merit Scholarship', value: 'Awarded to Year 1 and Year 2 PGP, PGP-LSM, and PGP-Finance students by CGPA (ratio: 1 scholarship per 20 students)' },
      { label: 'International waivers', value: '50% or 25% tuition fee waivers for foreign nationals across PGP, PGP-Finance, and PGP-LSM (50% GMAT/CAT, 30% interview, 20% socioeconomic)' },
    ],
    sections: [
      {
        headingEn: 'IIMK Need-Based Financial Assistance (NBFA) and 1-in-20 Merit Scholarship',
        bodyEn:
          'The **Indian Institute of Management Kozhikode (IIMK)** operates two flagship institute-funded schemes for Post Graduate Programme students alongside external government and corporate scholarships.\n\n- **IIMK Need-Based Financial Assistance (NBFA):** Eligible students must satisfy **all three** published criteria: (1) gross annual family income for the last financial year of **INR 8 lakh or less**, (2) an **education loan from a scheduled commercial bank** funding their IIMK studies (with bank-certified disbursement details required for Year 2 eligibility), and (3) **no record of indiscipline or misconduct** at the Institute. The **Financial Aid Committee (FAC)** prepares a rank list by financial score (breaking ties in favour of the lowest gross annual income) and determines the final assistance quantum.\n- **IIMK Merit Scholarship:** Awarded to first-year and second-year students across **PGP**, **PGP-LSM**, and **PGP-Finance** based on academic year **CGPA**, at a published ratio of **one scholarship for every 20 students** in Year 1 and Year 2.\n- **Corporate & external awards hosted at IIMK:** IIMK’s scholarship portal also lists corporate programmes including **Mirae Asset Foundation (MAF)** (INR 5,00,000; combined family income under INR 8 lakh), **Aditya Birla Group** (INR 1,75,000/year; top 20 Year 1 students, continuing in Year 2 if top 25 by CGPA), **OPJEMS** (INR 1,50,000/year; top 10 in Year 1 and Year 2), and **IDFC First Bank MBA Scholarship** (INR 1,00,000/year; Indian nationals with family income up to INR 6 lakh), plus Central Government schemes for SC (Top Class Education), ST (National Fellowship and Scholarship for Higher Education), and students with 40%+ disabilities (Top Class Education).',
        sourceUrls: [
          'https://www.iimk.ac.in/iimk-scholarships',
        ],
      },
      {
        headingEn: 'International MBA fee waivers (50% and 25%) and single-scholarship rule',
        bodyEn:
          'Foreign nationals admitted to IIMK’s full-time MBA programmes qualify for dedicated merit-cum-socioeconomic tuition fee waivers administered through the **International Relations Office**.\n\n- **Waiver distribution (per 10 international students):** **PGP** allocates **3** awards at **50% fee waiver** and **6** awards at **25% fee waiver**; **PGP-Finance** allocates **1** at 50% and **2** at 25%; and **PGP-LSM** allocates **1** at 50% and **2** at 25%.\n- **Selection weights & timeline:** Candidates are scored **50% on GMAT/CAT performance**, **30% on the IIMK personal interview**, and **20% on socioeconomic background** (giving preference to candidates from limited financial means). After the Admission Office issues the offer letter, the International Relations Office shares the scholarship form; applicants submit it alongside the seat confirmation payment, and awards finalize **within 15 days after admissions close**.\n- **No-stacking refund policy:** Across both domestic NBFA and international fee waivers, IIMK enforces a strict **single-scholarship rule** — any student receiving more than one scholarship, stipend, or grant in the same academic year must refund all awards except the single award they choose to keep.\n\nThis guide provides general educational guidance, not financial-aid or tax advice — verify active income limits, loan-documentation templates, and fee schedules directly on iimk.ac.in.',
        sourceUrls: [
          'https://www.iimk.ac.in/ir-scholarships',
          'https://www.iimk.ac.in/iimk-scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the eligibility requirements for IIM Kozhikode Need-Based Financial Assistance (NBFA)?',
        answerEn:
          'Applicants must have gross annual family income of INR 8 lakh or less in the previous financial year, hold an education loan from a scheduled commercial bank to fund IIMK studies (with bank disbursement proof for Year 2), and maintain a clean disciplinary record. The Financial Aid Committee ranks applicants by financial score and sets the assistance amount.',
        sourceUrls: [
          'https://www.iimk.ac.in/iimk-scholarships',
        ],
      },
      {
        questionEn: 'Can an IIM Kozhikode student hold two scholarships in the same academic year?',
        answerEn:
          'No. Under IIMK policy, students receiving more than one scholarship, stipend, grant, or assistance in the same academic year must refund all except the single scholarship they choose to retain.',
        sourceUrls: [
          'https://www.iimk.ac.in/iimk-scholarships',
          'https://www.iimk.ac.in/ir-scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['cat', 'gmat'],
    relatedCollegeSlugs: ['iim-kozhikode'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-kozhikode',
      'vit-vellore-viteee-gvsdp-and-institutional-scholarships-guide',
    ],
    sources: [
      {
        label: 'IIM Kozhikode — Institute, Government & Corporate Scholarships (NBFA & Merit)',
        url: 'https://www.iimk.ac.in/iimk-scholarships',
      },
      {
        label: 'IIM Kozhikode — Scholarships for International Students (50% & 25% Fee Waivers)',
        url: 'https://www.iimk.ac.in/ir-scholarships',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'IIM Kozhikode Need Based Financial Assistance NBFA 8 lakh',
      'IIMK Merit Scholarship 1 in 20 CGPA PGP',
      'IIM Kozhikode international student scholarship 50 25 fee waiver',
    ],
  },
];

// Bidirectional reverse links: attach each Wave 28A scholarship guide to its paired existing admission guide
// (all 9 paired guides carry lastVerified <= 2026-12-01 < 2026-12-15, so stamp contentUpdated: '2026-12-15').
const WAVE28A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-glasgow': [
    'university-of-glasgow-world-changers-global-excellence-scholarship-guide',
  ],
  'how-to-get-admission-in-karolinska-institute': [
    'karolinska-institutet-global-masters-scholarship-guide',
  ],
  'carleton-university-admission-guide': [
    'carleton-university-prestige-scholarships-guide',
  ],
  'how-to-get-into-university-of-washington': [
    'university-of-washington-purple-and-gold-scholarship-guide',
  ],
  'university-of-canberra-admission-guide': [
    'university-of-canberra-snow-scholarships-guide',
  ],
  'how-to-get-admission-in-amity-dubai': [
    'amity-university-dubai-merit-scholarships-and-bursaries-guide',
  ],
  'waseda-university-admission-guide': [
    'waseda-university-doctoral-researchers-scholarship-guide',
  ],
  'tomsk-state-university-admission-guide': [
    'tomsk-state-university-scholarships-and-student-support-guide',
  ],
  'how-to-get-admission-in-iim-kozhikode': [
    'iim-kozhikode-nbfa-and-merit-scholarships-guide',
  ],
};

export function applyWave28AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE28A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
