import type { Guide } from '@/lib/guides';

const DHS_I20 = 'https://studyinthestates.dhs.gov/students/prepare/students-and-the-form-i-20';

// ─────────────────────────────────────────────────────────────────────────────
// USA Financial Aid, Fellowship & Application Portal Guides (Batch 2D)
//
// Authoritative explainers covering Federal Pell Grant / FSEOG / Federal
// Work-Study, the NSF Graduate Research Fellowship Program (NSF GRFP),
// AACOMAS (DO) & TMDSAS (Texas medical/dental/vet) centralized portals, and
// U.S. Military Service Academies admissions & nominations. Verified against
// live HTTP-200 official U.S. federal (.gov) and university (.edu) sources on
// 2026-11-29.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_PROCESS_GUIDES: Guide[] = [
  {
    slug: 'federal-pell-grant-fseog-and-work-study-explained',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'Federal Pell Grant, FSEOG & Federal Work-Study Explained',
    descriptionEn:
      'How U.S. undergraduates qualify via the FAFSA for Federal Pell Grants (up to US$7,395), campus-based FSEOG grants (up to US$4,000) and Federal Work-Study payroll earnings.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Three Title IV non-loan aid programmes triggered by one FAFSA',
        bodyEn:
          'When U.S. citizens and eligible non-citizens submit the Free Application for Federal Student Aid (FAFSA), colleges evaluate them automatically for three foundational federal non-loan programmes: the **Federal Pell Grant**, the **Federal Supplemental Educational Opportunity Grant (FSEOG)**, and **Federal Work-Study (FWS)**.\n\nPell Grants and FSEOG are gift aid that do not have to be repaid (provided you maintain enrollment and Satisfactory Academic Progress), whereas Federal Work-Study is earned through hourly student employment rather than credited upfront to your tuition bill.',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/grants/pell',
          'https://www.finaid.caltech.edu/typesofaid/grants/federal',
          'https://finaid.cornell.edu/work-study',
        ],
      },
      {
        headingEn: 'Federal Pell Grant: entitlement rules, US$7,395 cap & 6-year limit',
        bodyEn:
          'The Federal Pell Grant forms the base of an undergraduate financial aid package for students with exceptional financial need who have not yet earned a first bachelor’s or professional degree. Unlike campus-capped grants, Pell is a federal entitlement: every eligible student who files a valid FAFSA receives their scheduled award.\n\nPublished federal grant tables list a maximum Pell Grant of up to **US$7,395** per award year, scaled according to your FAFSA Student Aid Index (SAI), your institution’s Cost of Attendance, and your enrollment intensity (full-time vs part-time). Federal law caps lifetime Pell usage at the equivalent of **six full-time academic years** (12 semesters or 18 quarters — 600% Lifetime Eligibility Used).',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/grants/pell',
          'https://www.finaid.caltech.edu/typesofaid/grants/federal',
        ],
      },
      {
        headingEn: 'FSEOG: campus-based supplemental grants up to US$4,000',
        bodyEn:
          'The **Federal Supplemental Educational Opportunity Grant (FSEOG)** adds between US$100 and **US$4,000** per year for undergraduates with the lowest Student Aid Index, with mandatory priority given to students who also receive a Federal Pell Grant.\n\nCrucially, FSEOG is a **campus-based** programme: each participating college receives a fixed annual federal allocation from the U.S. Department of Education, and once a university’s FSEOG pool is exhausted for that cycle, late FAFSA filers cannot receive FSEOG even if their financial need is identical.',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/grants/fseog',
          'https://www.finaid.caltech.edu/typesofaid/grants/federal',
        ],
      },
      {
        headingEn: 'Federal Work-Study (FWS): how campus payroll subsidies work',
        bodyEn:
          'Under **Federal Work-Study**, eligible students with FAFSA-demonstrated financial need earn part-time wages in on-campus labs, libraries, administrative offices or approved off-campus community-service roles. Federal Work-Study subsidizes a major share of the student’s hourly wage (for example, 70% at participating research universities), making FWS-eligible students attractive to campus departments.\n\nKeep two practical budgeting points in mind: receiving an FWS allotment on your aid offer does not guarantee a job — you still apply for open campus postings and earn wages biweekly/monthly as you work — and FWS earnings are excluded from need-based SAI penalization on future FAFSAs. Always confirm annual award maximums and campus priority FAFSA dates on studentaid.gov and your college’s financial aid portal.',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/work-study',
          'https://finaid.cornell.edu/work-study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why did one college offer me FSEOG while another did not with the same FAFSA?',
        answerEn:
          'Unlike the Federal Pell Grant, not every college participates in FSEOG, and participating schools receive a limited campus-based allotment that can run out after early priority FAFSA deadlines.',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/grants/fseog',
          'https://www.finaid.caltech.edu/typesofaid/grants/federal',
        ],
      },
      {
        questionEn: 'Is my Federal Work-Study award deducted directly from my first-semester tuition bill?',
        answerEn:
          'No. Federal Work-Study is earned through hourly student payroll as you work hours in an eligible position, so you typically use FWS paychecks for ongoing books and living expenses rather than upfront semester tuition.',
        sourceUrls: [
          'https://studentaid.gov/understand-aid/types/work-study',
          'https://finaid.cornell.edu/work-study',
        ],
      },
    ],
    keyFacts: [
      { label: 'Application form', value: 'Free Application for Federal Student Aid (FAFSA) — studentaid.gov' },
      { label: 'Federal Pell Grant', value: 'Up to US$7,395/year; lifetime cap of 6 full-time equivalent years (12 semesters / 18 quarters)' },
      { label: 'FSEOG', value: 'Up to US$4,000/year campus-based grant; priority to Pell Grant recipients' },
      { label: 'Federal Work-Study', value: 'Need-based part-time campus/community employment paid via hourly payroll' },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['california-institute-of-technology', 'cornell-university', 'university-of-colorado-boulder'],
    relatedGuideSlugs: ['fafsa-explained-how-to-apply', 'can-international-students-get-fafsa-federal-aid', 'plus-loans-and-private-student-loans-explained'],
    sources: [
      { label: 'Federal Student Aid (U.S. Dept. of Education) — Federal Pell Grants', url: 'https://studentaid.gov/understand-aid/types/grants/pell' },
      { label: 'Federal Student Aid (U.S. Dept. of Education) — FSEOG Grants', url: 'https://studentaid.gov/understand-aid/types/grants/fseog' },
      { label: 'Federal Student Aid (U.S. Dept. of Education) — Federal Work-Study', url: 'https://studentaid.gov/understand-aid/types/work-study' },
      { label: 'Caltech Financial Aid — Federal Pell Grant & FSEOG Limits', url: 'https://www.finaid.caltech.edu/typesofaid/grants/federal' },
      { label: 'Cornell Financial Aid — Federal Work-Study (FWS) Mechanics', url: 'https://finaid.cornell.edu/work-study' },
    ],
    lastVerified: '2026-11-29',
    contentUpdated: '2026-12-13',
    keywords: ['Federal Pell Grant explained', 'FSEOG vs Pell Grant', 'Federal Work Study how it works', 'FAFSA grant amounts'],
    tags: ['financial-aid-usa', 'us-financial-aid-deep-dive', 'scholarships', 'scholarships-deep-dive-usa'],
  },
  {
    slug: 'nsf-grfp-and-federal-stem-phd-fellowships-explained',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'NSF GRFP Fellowship Guide: Stipend, Eligibility & Deadlines',
    descriptionEn:
      'Step-by-step guide to the U.S. National Science Foundation Graduate Research Fellowship Program (NSF GRFP): US$37,000 stipend + US$16,000 education allowance, eligibility levels and Research.gov filing.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'What the NSF Graduate Research Fellowship Program (GRFP) funds',
        bodyEn:
          'The **U.S. National Science Foundation Graduate Research Fellowship Program (NSF GRFP)** is the oldest federally funded graduate fellowship in the United States for research-based master’s and doctoral students in NSF-supported science, technology, engineering, mathematics and STEM-education disciplines at accredited, non-profit U.S. institutions.\n\nEach fellowship provides three years of financial support usable across a five-year fellowship period: a **US$37,000 annual stipend** paid to the fellow plus a **US$16,000 annual cost-of-education allowance** paid directly to the graduate university in lieu of required tuition and fees.',
        sourceUrls: [
          'https://www.nsf.gov/funding/initiatives/grfp',
          'https://www.nsf.gov/funding/initiatives/grfp/about',
        ],
      },
      {
        headingEn: 'Citizenship, academic levels and NSF-supported field boundaries',
        bodyEn:
          'To apply for NSF GRFP, you must be a U.S. citizen, U.S. national, or U.S. permanent resident by the application deadline, and intend to enroll full-time in an eligible research-based master’s or Ph.D. programme in an NSF-supported field (such as Engineering, Computer and Information Science and Engineering, Mathematical/Physical Sciences, Geosciences, Life Sciences, Chemistry, Materials Research, Psychology, Social Sciences, or STEM Education).\n\nApplicants select an academic **Level** on the form (such as Level 1 for graduating bachelor’s seniors and post-baccalaureates with no prior graduate study, or early graduate levels subject to strict one-time graduate-student application rules). Clinical/practice-oriented degrees (such as M.D., D.D.S., J.D., MBA or clinical counselling/disease-treatment research) are ineligible — verify your exact project scope against the active NSF GRFP Notice of Funding Opportunity.',
        sourceUrls: [
          'https://www.nsf.gov/funding/initiatives/grfp/eligibility',
          'https://www.nsf.gov/funding/initiatives/grfp/how-to-apply',
        ],
      },
      {
        headingEn: 'Preparing the Research.gov dossier and October field deadlines',
        bodyEn:
          'Applications are submitted online through the **GRFP Application Module on Research.gov**, which typically opens in late summer (July or August) with staggered **mid-to-late October deadlines** by major field of study (for instance, in the 2027 competition cycle, reference letters closed October 16, 2026 and applicant submissions closed October 19–23, 2026 at 8:00 p.m. ET depending on field).\n\nYour application centers on two tightly page-limited essays — the **Personal, Relevant Background and Future Goals Statement** and the **Graduate Research Plan Statement** — alongside academic transcripts and required reference letters.',
        sourceUrls: [
          'https://www.nsf.gov/funding/initiatives/grfp',
          'https://www.nsf.gov/funding/initiatives/grfp/how-to-apply',
        ],
      },
      {
        headingEn: 'Merit review criteria: Intellectual Merit & Broader Impacts',
        bodyEn:
          'Unlike university admissions committees that fund you to work on a specific professor’s grant, NSF GRFP evaluates *you* as an emerging researcher portable across eligible U.S. graduate schools. Every statement and reference letter is scored against the National Science Board’s two statutory criteria: **Intellectual Merit** (potential to advance knowledge) and **Broader Impacts** (potential to benefit society and contribute to desired societal outcomes). Both criteria must be addressed explicitly under their own headings to remain compliant with the annual solicitation.',
        sourceUrls: [
          'https://www.nsf.gov/funding/initiatives/grfp/about',
          'https://www.nsf.gov/funding/initiatives/grfp/how-to-apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does an NSF GRFP award follow the student or belong to one university?',
        answerEn:
          'NSF GRFP is awarded to the individual fellow rather than a specific lab, so graduating seniors can apply before knowing which accredited, non-profit U.S. graduate school they will attend.',
        sourceUrls: ['https://www.nsf.gov/funding/initiatives/grfp/about'],
      },
      {
        questionEn: 'Are international students on F-1 or J-1 visas eligible for NSF GRFP?',
        answerEn:
          'No. NSF GRFP statutory eligibility is restricted to U.S. citizens, U.S. nationals, and U.S. permanent residents; international Ph.D. students instead receive departmental RA/TA stipends, institutional fellowships or bilateral awards such as Fulbright.',
        sourceUrls: ['https://www.nsf.gov/funding/initiatives/grfp/eligibility'],
      },
    ],
    keyFacts: [
      { label: 'Sponsor', value: 'U.S. National Science Foundation (NSF)' },
      { label: 'Annual support', value: 'US$37,000 stipend + US$16,000 cost-of-education allowance (3 funded years over 5 years)' },
      { label: 'Portal', value: 'GRFP Application Module on Research.gov' },
      { label: 'Annual window', value: 'Opens July/August; field-specific deadlines in mid-to-late October' },
    ],
    relatedExamSlugs: ['gre'],
    relatedCollegeSlugs: ['massachusetts-institute-of-technology', 'california-institute-of-technology', 'stanford-university'],
    relatedGuideSlugs: ['phd-in-usa-funding-and-admission', 'ms-engineering-cs-admissions-funding-usa', 'how-to-write-statement-of-purpose'],
    sources: [
      { label: 'U.S. National Science Foundation — NSF GRFP Overview & Deadlines', url: 'https://www.nsf.gov/funding/initiatives/grfp' },
      { label: 'U.S. National Science Foundation — About NSF GRFP (US$37k Stipend & US$16k Allowance)', url: 'https://www.nsf.gov/funding/initiatives/grfp/about' },
      { label: 'U.S. National Science Foundation — NSF GRFP Applicant Eligibility', url: 'https://www.nsf.gov/funding/initiatives/grfp/eligibility' },
      { label: 'U.S. National Science Foundation — How to Apply on Research.gov', url: 'https://www.nsf.gov/funding/initiatives/grfp/how-to-apply' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['NSF GRFP explained', 'NSF Graduate Research Fellowship stipend', 'Research.gov GRFP deadlines', 'STEM PhD fellowships USA'],
    tags: ['us-grad-school', 'scholarships', 'scholarships-deep-dive-usa', 'graduate-programs-by-field-usa'],
  },
  {
    slug: 'aacomas-and-tmdsas-medical-school-applications-explained',
    category: 'admissions',
    region: 'usa',
    titleEn: 'AACOMAS (DO) & TMDSAS (Texas) Medical Applications Explained',
    descriptionEn:
      'When U.S. medical applicants use AACOMAS for Osteopathic (D.O.) schools and TMDSAS for Texas public M.D./D.O./dental/vet schools alongside AMCAS: fees, timelines and the TMDSAS Match.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Why AMCAS is not the only U.S. medical school portal',
        bodyEn:
          'Pre-medical students planning U.S. medical school applications often assume every school uses AAMC’s AMCAS portal. In reality, three centralized primary systems divide U.S. medical admissions: **AMCAS** covers most LCME-accredited M.D. schools outside Texas; **AACOMAS** (run by the American Association of Colleges of Osteopathic Medicine) covers COCA-accredited Doctor of Osteopathic Medicine (D.O.) schools nationwide; and **TMDSAS** (Texas Medical & Dental Schools Application Service) covers participating medical, dental, podiatry and veterinary schools across Texas.',
        sourceUrls: [
          'https://www.tmdsas.com/medical/index.html',
          'https://som.rowan.edu/education/admissions/apply.html',
        ],
      },
      {
        headingEn: 'AACOMAS: applying to Doctor of Osteopathic Medicine (D.O.) schools',
        bodyEn:
          'Doctors of Osteopathic Medicine (D.O.) complete four years of medical school, sit USMLE and/or COMLEX-USA licensure exams, and enter the same ACGME residency match (NRMP) as M.D. graduates with full physician practice rights across all 50 states.\n\nApplicants to D.O. colleges — such as Michigan State University College of Osteopathic Medicine or Rowan-Virtua School of Osteopathic Medicine — submit a primary application through AACOMAS with official transcripts, MCAT scores, clinical/shadowing experiences, and pre-medical committee or science-faculty letters (plus physician letters where requested), followed by school-specific secondary applications and interviews.',
        sourceUrls: [
          'https://som.rowan.edu/education/admissions/apply.html',
          'https://grad.msu.edu/apply',
        ],
      },
      {
        headingEn: 'TMDSAS: US$235 flat fee, May–October timeline & the Texas Match',
        audience: 'domestic',
        bodyEn:
          'TMDSAS is mandatory for first-year entry across **21 participating Texas health schools** (including 14 Texas M.D. and D.O. medical schools, 4 dental schools, 2 veterinary schools and 1 podiatry school). Unlike AMCAS or AACOMAS, which charge per additional school, TMDSAS charges a single **flat US$235 fee** covering as many participating Texas schools as you select.\n\nTMDSAS runs on an earlier calendar: the portal opens **May 1**, submissions open **May 15**, and the strict primary deadline is **October 1 at 11:59 p.m. CST** (with letters due October 15 and zero deadline extensions). Uniquely, Texas-resident medical applicants participate in the **TMDSAS Match** in winter to confirm pre-match offers and match into remaining Texas medical school seats; Texas public medical schools also fill at least 90% of seats with statutory Texas residents.',
        sourceUrls: [
          'https://www.tmdsas.com/medical/index.html',
          'https://www.tmdsas.com/explore/about-application.html',
          'https://www.tmdsas.com/apply-now/deadlines.html',
        ],
      },
      {
        headingEn: 'International pre-med applicants: citizenship rules, NACES & visas',
        audience: 'international',
        bodyEn:
          'International applicants (non-U.S. citizens/non-permanent residents) face tighter eligibility across both TMDSAS and AACOMAS than in general graduate admissions: many public Texas TMDSAS medical schools restrict seats to U.S. citizens and permanent residents, whereas select private/public D.O. colleges (such as MSUCOM, which maintains a strong Canadian/international cohort) review international applicants who completed prerequisite science credits in the U.S. or Canada.\n\nAlways check each individual D.O. or Texas medical school’s citizenship matrix, escrow/financial-guarantee policy and F-1 Form I-20 sponsorship rules before paying primary fees, and verify current U.S. student visa rules on official `.gov` websites.',
        sourceUrls: [
          'https://www.tmdsas.com/medical/index.html',
          'https://som.rowan.edu/education/admissions/apply.html',
          DHS_I20,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does TMDSAS cost if I apply to all 14 participating Texas medical schools?',
        answerEn:
          'TMDSAS charges a single non-refundable flat application fee of US$235 regardless of how many participating Texas medical schools you designate on your primary application (individual schools may still charge separate secondary fees).',
        sourceUrls: ['https://www.tmdsas.com/explore/about-application.html'],
      },
      {
        questionEn: 'Do Osteopathic (D.O.) medical students take the MCAT for admission?',
        answerEn:
          'Yes. Accredited D.O. medical schools require the MCAT alongside prerequisite undergraduate biology, chemistry, organic chemistry/biochemistry and physics coursework through AACOMAS (or TMDSAS for participating Texas D.O. schools).',
        sourceUrls: ['https://som.rowan.edu/education/admissions/apply.html'],
      },
    ],
    keyFacts: [
      { label: 'AACOMAS scope', value: 'COCA-accredited Doctor of Osteopathic Medicine (D.O.) schools across the U.S.' },
      { label: 'TMDSAS scope & fee', value: '21 Texas schools (14 medical, 4 dental, 2 vet, 1 podiatry); flat US$235 primary fee' },
      { label: 'TMDSAS window', value: 'Opens May 1, submission opens May 15, strict primary deadline October 1 (11:59 p.m. CST)' },
      { label: 'Required exam', value: 'MCAT for M.D./D.O. medical tracks (DAT for Texas dental)' },
    ],
    relatedExamSlugs: ['mcat', 'dat', 'casper', 'usmle'],
    relatedCollegeSlugs: ['michigan-state-university', 'university-of-texas-at-austin', 'texas-a-and-m-university'],
    relatedGuideSlugs: ['mcat-and-amcas-medical-school-application-guide', 'dental-and-pharmacy-school-admissions-usa', 'physician-assistant-school-admissions-usa'],
    sources: [
      { label: 'TMDSAS — Texas Medical School Application Overview & TMDSAS Match', url: 'https://www.tmdsas.com/medical/index.html' },
      { label: 'TMDSAS — About the Application & Flat US$235 Fee', url: 'https://www.tmdsas.com/explore/about-application.html' },
      { label: 'TMDSAS — Entry Year 2027 Application Deadlines', url: 'https://www.tmdsas.com/apply-now/deadlines.html' },
      { label: 'Rowan-Virtua School of Osteopathic Medicine — How to Apply via AACOMAS', url: 'https://som.rowan.edu/education/admissions/apply.html' },
      { label: 'Michigan State University — Graduate & Professional Admissions (MD/DO/DVM)', url: 'https://grad.msu.edu/apply' },
      { label: 'DHS Study in the States — Students and the Form I-20', url: DHS_I20 },
    ],
    lastVerified: '2026-11-29',
    keywords: ['AACOMAS vs AMCAS vs TMDSAS', 'how to apply to DO medical school', 'TMDSAS Match explained', 'Texas medical school application'],
    tags: ['us-admissions', 'professional-school-admissions-usa', 'health-profession-majors-usa', 'us-graduate-admissions-by-field'],
  },
  {
    slug: 'us-military-service-academies-admissions-and-nominations',
    category: 'admissions',
    region: 'usa',
    titleEn: 'U.S. Military Service Academies: Nominations & Admissions',
    descriptionEn:
      'How to apply to West Point (USMA), Annapolis (USNA), Air Force, Coast Guard and Merchant Marine Academies: Congressional nominations, Coast Guard merit exception, DoDMERB and international cadets.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Tuition-free Bachelor of Science education & active-duty commission',
        bodyEn:
          'The five federal U.S. Service Academies — the **U.S. Military Academy (West Point)**, **U.S. Naval Academy (Annapolis)**, **U.S. Air Force Academy (Colorado Springs)**, **U.S. Coast Guard Academy (New London)**, and **U.S. Merchant Marine Academy (Kings Point)** — award fully funded four-year Bachelor of Science degrees covering tuition, room, board, medical/dental care and a monthly cadet/midshipman stipend in exchange for a post-graduation service obligation as a commissioned officer.',
        sourceUrls: [
          'https://www.westpoint.edu/admissions/steps-to-admission',
          'https://www.usna.edu/Admissions/Apply/index.php',
          'https://uscga.edu/admissions/',
        ],
      },
      {
        headingEn: 'U.S. eligibility, Congressional nominations, CFA & DoDMERB',
        audience: 'domestic',
        bodyEn:
          'To apply as a U.S. candidate, you must be a U.S. citizen, unmarried, with no legal obligation to support children, and meet statutory age bounds (for example, age 17–22 on July 1 of the entry year at West Point and Annapolis). For **West Point, the Naval Academy, the Air Force Academy, and the Merchant Marine Academy**, you must secure an official **nomination** — candidates are encouraged to apply in spring/autumn of junior-to-senior year to all sources for which they qualify: their U.S. Representative, both U.S. Senators, and the Vice President of the United States (plus Presidential, ROTC/JROTC or service-connected categories where eligible); you do not need to know a member of Congress personally.\n\nAlongside strong STEM/English grades, SAT/ACT scores and interviews (Field Force / Blue and Gold Officer), candidates must pass the **Candidate Fitness Assessment (CFA)** and a **Department of Defense Medical Examination Review Board (DoDMERB)** medical exam.',
        sourceUrls: [
          'https://www.westpoint.edu/admissions/steps-to-admission',
          'https://www.usna.edu/Admissions/Apply/Nomination-Sources.php',
        ],
      },
      {
        headingEn: 'The U.S. Coast Guard Academy exception: zero Congressional nomination',
        bodyEn:
          'Unlike the other four federal service academies, the **United States Coast Guard Academy (USCGA)** in New London, Connecticut selects cadets strictly through a nationwide merit competition — **Congressional nominations are neither required nor considered**. USCGA applicants apply directly through the Academy’s portal (Early Action or Regular Admission) while still completing physical fitness and DoDMERB medical qualification.',
        sourceUrls: ['https://uscga.edu/admissions/'],
      },
      {
        headingEn: 'International Cadets & Midshipmen: foreign-ministry nomination only',
        audience: 'international',
        bodyEn:
          'Under federal law, U.S. Service Academies admit a small number of **International Cadets and Midshipmen** each year from invited partner countries to complete the full four-year B.S. curriculum and return home to serve in their own country’s armed forces or coast guard (they are not commissioned into the U.S. military).\n\nForeign nationals cannot self-apply directly without home-country sponsorship: your nation must receive an official U.S. Department of Defense / Department of Homeland Security invitation, and your country’s Ministry of Defense or U.S. Embassy Defense Attaché Office must nominate you before academic, SAT/ACT/TOEFL and physical evaluations proceed. Always verify annual country invitations and visa rules through official U.S. and home-government channels.',
        sourceUrls: [
          'https://www.usna.edu/Admissions/Apply/International-Candidates.php',
          'https://uscga.edu/admissions/international-cadets/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which U.S. Service Academy does not require a Congressional nomination?',
        answerEn:
          'The United States Coast Guard Academy (USCGA) admits cadets solely on nationwide merit and states explicitly that Congressional nominations are neither required nor considered.',
        sourceUrls: ['https://uscga.edu/admissions/'],
      },
      {
        questionEn: 'Do I have to know my Senator or Representative personally to get a Service Academy nomination?',
        answerEn:
          'No. As the U.S. Naval Academy’s Nomination Sources page notes, applicants do not need any personal connection to a member of Congress and should apply to their Representative, both U.S. Senators and the Vice President simultaneously.',
        sourceUrls: ['https://www.usna.edu/Admissions/Apply/Nomination-Sources.php'],
      },
    ],
    keyFacts: [
      { label: 'Nominations required', value: 'USMA (West Point), USNA (Annapolis), USAFA (Air Force) & USMMA (Merchant Marine)' },
      { label: 'No nomination required', value: 'U.S. Coast Guard Academy (USCGA) — nationwide merit competition' },
      { label: 'Key evaluations', value: 'Academics + SAT/ACT, Leadership, Candidate Fitness Assessment (CFA) & DoDMERB medical' },
      { label: 'Tuition & obligation', value: '100% federally funded B.S. + stipend, paired with commissioned service commitment' },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl'],
    relatedCollegeSlugs: ['georgia-tech', 'virginia-tech', 'texas-a-and-m-university'],
    relatedGuideSlugs: ['rotc-and-military-scholarships-explained', 'how-us-college-admissions-work'],
    sources: [
      { label: 'U.S. Military Academy West Point — Steps to Admission & Eligibility', url: 'https://www.westpoint.edu/admissions/steps-to-admission' },
      { label: 'U.S. Naval Academy — Apply to USNA Overview', url: 'https://www.usna.edu/Admissions/Apply/index.php' },
      { label: 'U.S. Naval Academy — Official Nomination Sources', url: 'https://www.usna.edu/Admissions/Apply/Nomination-Sources.php' },
      { label: 'U.S. Naval Academy — International Candidates', url: 'https://www.usna.edu/Admissions/Apply/International-Candidates.php' },
      { label: 'U.S. Coast Guard Academy — Admissions & No-Nomination Policy', url: 'https://uscga.edu/admissions/' },
      { label: 'U.S. Coast Guard Academy — International Cadets', url: 'https://uscga.edu/admissions/international-cadets/' },
    ],
    lastVerified: '2026-11-29',
    keywords: ['US military service academies admissions', 'Congressional nomination West Point USNA', 'Coast Guard Academy no nomination', 'DoDMERB CFA explained'],
    tags: ['us-admissions', 'us-undergrad-admissions-strategy', 'scholarships-deep-dive-usa'],
  },
];
