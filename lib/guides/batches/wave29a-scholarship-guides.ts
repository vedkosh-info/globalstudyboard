import type { Guide } from '@/lib/guides';

/**
 * Wave 29A — 9 Single-Award Scholarship Guides (1 per peer destination across all 9 destinations):
 *   1. uk-ireland          — University of Strathclyde SBS International Masters Scholarship (Glasgow, UK)
 *   2. europe              — University of Copenhagen Danish Government Scholarship (Copenhagen, Denmark)
 *   3. canada              — University of Windsor Global Lancer Scholarship (Windsor, Canada)
 *   4. usa                 — Virginia Tech Stamps Scholarship (Blacksburg, USA)
 *   5. australia-nz        — Massey University Undergraduate International Study Grants (Palmerston North, NZ)
 *   6. middle-east         — UDST Amiri Scholarship (Doha, Qatar)
 *   7. east-southeast-asia — National Tsing Hua University (NTHU) International Student Scholarship (Hsinchu, Taiwan)
 *   8. russia              — NWSMU (I.I. Mechnikov) State Academic & Social Stipends (St. Petersburg, Russia)
 *   9. india               — IIM Indore Need Based Financial Assistance (NBFA) (Indore, India)
 *
 * Every award value, eligibility rule, deadline, exclusion, and URL was verified directly against live HTTP 200
 * (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true) official Tier-1 pages on 2026-12-15.
 */
export const WAVE29A_SCHOLARSHIP_GUIDES: Guide[] = [
  // ── 1. UK & Ireland — University of Strathclyde SBS International Masters Scholarship ──
  {
    slug: 'university-of-strathclyde-sbs-international-masters-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Strathclyde SBS International Masters Scholarship',
    descriptionEn:
      'Strathclyde Business School International Masters Scholarship for Sept 2027: £4,000–£6,000 automatic tuition award, 31 July 2027 deposit cutoff, and eligibility.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Strathclyde Business School (University of Strathclyde), Glasgow, Scotland, UK' },
      { label: 'Award value (Sept 2027)', value: '£4,000–£6,000 tuition-fee deduction (varying by programme and course fee)' },
      { label: 'Key cycle dates', value: 'Opens 29 October 2026; offer acceptance and deposit payment confirmed by 31 July 2027' },
      { label: 'Application route', value: 'Automatic upon holding an eligible full-time MSc offer; notified by email within five days of offer' },
    ],
    sections: [
      {
        headingEn: 'September 2027 award band, automatic consideration, and fee context',
        bodyEn:
          'For full-time international entrants joining **Strathclyde Business School (SBS)** in **September 2027**, the **SBS International Masters Scholarship** provides an automatic tuition-fee deduction ranging from **£4,000 to £6,000**, depending on the specific MSc programme and published course fee.\n\n- **No separate scholarship application:** Candidates holding an offer for an eligible full-time SBS MSc programme are assessed automatically and notified of their award amount by email within **five days** of receiving their offer to study.\n- **Published 2027/28 tuition benchmark:** On Strathclyde’s official **MSc Finance** course page for **2027/28**, published international full-time tuition is **£29,350** (compared with **£15,950** for Scotland and Rest-of-UK fee status), and eligible international offer holders on that programme receive the **£6,000** SBS International Masters Scholarship automatically (alongside automatic consideration for the higher-value **Dean’s Excellence Award** based on the programme application and up-to-date CV).\n- **Application window & deposit deadline:** The September 2027 scholarship cycle opens on **29 October 2026** and closes on **31 July 2027**; the award is applied once the student accepts their offer to study and confirms the required deposit payment by **31 July 2027**.',
        sourceUrls: [
          'https://www.strath.ac.uk/studywithus/scholarships/sbsinternationalmastersscholarshipsseptember2026/',
          'https://www.strath.ac.uk/courses/postgraduatetaught/finance/',
        ],
      },
      {
        headingEn: 'Eligible subjects, self-funded status, and single-award rules',
        bodyEn:
          'Strathclyde Business School enforces clear funding-status and delivery-mode rules across its ten listed postgraduate taught subject areas.\n\n- **Self-funded international fee status required:** Applicants must be deemed **International** for fee status, hold an offer for a full-time **September 2027** SBS MSc programme, and be **self-funded** (not receiving funding from other scholarships or employer sponsorship).\n- **Covered subject areas:** Published eligible subjects span **Accounting & finance**, **Business**, **Data analytics**, **Economics**, **Entrepreneurship**, **Hospitality & tourism**, **Human resource management**, **Management**, **Management science**, and **Marketing**.\n- **Exclusions & stacking cap:** Online and blended learning programmes are **not eligible**. Students may hold only **one University of Strathclyde scholarship per academic year**, so the SBS International Masters Scholarship cannot be combined with other university awards. Strathclyde Business School’s decision on awards is final, and queries go to **sbs.admissions@strath.ac.uk**.\n\nThis guide provides general educational guidance, not UK immigration or financial advice — confirm current 2027/28 course fees, deposit terms, and UKVI Student visa requirements directly on strath.ac.uk and gov.uk.',
        sourceUrls: [
          'https://www.strath.ac.uk/studywithus/scholarships/sbsinternationalmastersscholarshipsseptember2026/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a separate application for the Strathclyde SBS International Masters Scholarship?',
        answerEn:
          'No. International offer holders for eligible full-time September 2027 Strathclyde Business School MSc programmes are assessed automatically and notified of their £4,000–£6,000 tuition award by email within five days of receiving their offer.',
        sourceUrls: [
          'https://www.strath.ac.uk/studywithus/scholarships/sbsinternationalmastersscholarshipsseptember2026/',
        ],
      },
      {
        questionEn: 'What deadline applies to confirm the September 2027 SBS International Masters Scholarship?',
        answerEn:
          'Strathclyde states that the award is applied upon accepting the offer to study and confirming the deposit payment by 31 July 2027, and it cannot be combined with other University of Strathclyde scholarships or used on online or blended programmes.',
        sourceUrls: [
          'https://www.strath.ac.uk/studywithus/scholarships/sbsinternationalmastersscholarshipsseptember2026/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-strathclyde'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-strathclyde',
      'university-of-glasgow-world-changers-global-excellence-scholarship-guide',
    ],
    sources: [
      {
        label: 'University of Strathclyde — SBS International Masters Scholarship (September 2027)',
        url: 'https://www.strath.ac.uk/studywithus/scholarships/sbsinternationalmastersscholarshipsseptember2026/',
      },
      {
        label: 'University of Strathclyde — MSc Finance (2027/28 Tuition Fees & Scholarships)',
        url: 'https://www.strath.ac.uk/courses/postgraduatetaught/finance/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Strathclyde SBS International Masters Scholarship',
      'Strathclyde Business School 4000 6000 scholarship September 2027',
      'Strathclyde automatic international MSc tuition discount',
    ],
  },

  // ── 2. Europe — University of Copenhagen Danish Government Scholarship ──────
  {
    slug: 'university-of-copenhagen-danish-government-scholarship-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'University of Copenhagen Danish Government Scholarship',
    descriptionEn:
      'University of Copenhagen Danish Government Scholarship for non-EU/EEA Master’s students: full tuition waiver plus DKK 11,225/month (2026 level) for 22 months.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Copenhagen (UCPH), Copenhagen, Denmark' },
      { label: 'Award coverage (2026 level)', value: 'Full tuition-fee waiver plus DKK 11,225/month living grant for 22 months' },
      { label: 'Eligible applicants', value: 'Citizens outside the EU, EEA, and Switzerland admitted to an eligible UCPH MA/MSc programme with a Danish study residence permit' },
      { label: 'Application route & cutoff', value: 'Automatic via Master’s admission (no separate scholarship form); non-EU/EEA September intake deadline 15 January (23:59 CET)' },
    ],
    sections: [
      {
        headingEn: 'Full tuition waiver, DKK 11,225 monthly living grant, and automatic review',
        bodyEn:
          'The **University of Copenhagen (UCPH)** awards a limited number of competitive **Danish Government Scholarships** each year to academically outstanding **non-EU/EEA/Swiss** Master’s entrants who are otherwise subject to international tuition fees.\n\n- **Published coverage (2026 level):** Scholarships are granted as **full tuition-fee waivers** together with a monthly supplement to cover basic living expenses for **22 months**, published at **DKK 11,225 per month** at the **2026** level.\n- **Merit-only, automatic selection:** UCPH evaluates eligible non-EU/EEA Master’s applicants automatically using each programme’s academic selection criteria — **financial need is not taken into consideration**, and applicants do **not** submit a separate scholarship application.\n- **Annual programme allocation & acceptance rule:** University Management decides each year which MA/MSc programmes receive scholarship allocations. Nominated applicants are notified directly through the UCPH application portal; if a recipient does not accept the offer by the specified deadline, the award is revoked and reassigned to another candidate.',
        sourceUrls: [
          'https://www.ku.dk/studies/admission/scholarships-for-full-degree-students',
        ],
      },
      {
        headingEn: 'Citizenship eligibility, statutory exclusions, and 15 January deadline',
        bodyEn:
          'Because the Danish Government Scholarship targets fee-paying international Master’s entrants, Danish immigration and SU (State Educational Grant) status determines eligibility alongside the main Master’s admission window.\n\n- **Core eligibility conditions:** Applicants must hold citizenship of a country outside the **EU, EEA, or Switzerland**, gain admission to a UCPH Master’s degree programme, and be granted a time-limited Danish residence permit for higher education study.\n- **Explicit exclusions:** Applicants are **not eligible** if they hold a legal claim to the rights of Danish citizens, qualify for Denmark’s **State Educational Grant and Loan Scheme (SU)**, or hold a Danish residence permit at admission under Section 9c(1) of the Danish Aliens Consolidation Act as the child of a foreign citizen holding a Section 9m permit.\n- **Admission deadline & application fee context:** For September study start, non-EU/EEA/Swiss Master’s applications open on **15 November** and close on **15 January at 23:59 CET** (with replies by **12 March**), and require a **DKK 1,120** (approx. EUR 150) webshop application fee covering up to three programme choices in the same round.\n\nThis guide provides general educational guidance, not Danish immigration or legal advice — confirm active participating Master’s programmes, fee rules, and Danish study residence-permit requirements directly on ku.dk and official Danish immigration portals.',
        sourceUrls: [
          'https://www.ku.dk/studies/admission/scholarships-for-full-degree-students',
          'https://www.ku.dk/studies/admission/masters',
          'https://www.ku.dk/studies/admission/application-and-tuition-fees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the University of Copenhagen Danish Government Scholarship cover?',
        answerEn:
          'UCPH states that the Danish Government Scholarship provides a full tuition-fee waiver plus a basic living-expense grant for 22 months, set at DKK 11,225 per month at the 2026 level.',
        sourceUrls: [
          'https://www.ku.dk/studies/admission/scholarships-for-full-degree-students',
        ],
      },
      {
        questionEn: 'How do non-EU/EEA applicants apply for the Danish Government Scholarship at UCPH?',
        answerEn:
          'There is no separate scholarship application. All eligible non-EU/EEA/Swiss applicants who apply for a full-degree UCPH MA/MSc programme by the 15 January (23:59 CET) September-entry deadline are automatically assessed on academic merit; financial need is not considered.',
        sourceUrls: [
          'https://www.ku.dk/studies/admission/scholarships-for-full-degree-students',
          'https://www.ku.dk/studies/admission/masters',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-copenhagen'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-university-of-copenhagen',
      'aarhus-university-danish-state-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Copenhagen — Danish Government Scholarships for Full-Degree Students',
        url: 'https://www.ku.dk/studies/admission/scholarships-for-full-degree-students',
      },
      {
        label: 'University of Copenhagen — Master’s Application Deadlines & Admission',
        url: 'https://www.ku.dk/studies/admission/masters',
      },
      {
        label: 'University of Copenhagen — Application and Tuition Fees',
        url: 'https://www.ku.dk/studies/admission/application-and-tuition-fees',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Copenhagen Danish Government Scholarship',
      'UCPH DKK 11225 monthly living grant tuition waiver',
      'Copenhagen Master scholarship non EU EEA January 15',
    ],
  },

  // ── 3. Canada — University of Windsor Global Lancer Scholarship ────────────
  {
    slug: 'university-of-windsor-global-lancer-scholarship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'international',
    titleEn: 'University of Windsor Global Lancer Scholarship',
    descriptionEn:
      'University of Windsor Global Lancer Scholarship: automatic CAD 4,000–24,000 over four years (up to 20% tuition savings) by grade tier, with 70% renewal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Windsor, Windsor, Ontario, Canada' },
      { label: 'Published award tiers', value: 'CAD 24,000 (95%+), CAD 20,000 (90–94.99%), CAD 10,000 (80–89.99%), CAD 4,000 (below 80%) over four years' },
      { label: 'Eligible applicants', value: 'International undergraduate entrants coming directly from full-time secondary school paying international tuition rates' },
      { label: 'Renewal & exclusion', value: 'Automatic (no separate form); renewable yearly with a 70% cumulative average; excludes U.S. Neighbour Rate qualifiers' },
    ],
    sections: [
      {
        headingEn: 'Four published grade tiers worth up to CAD 24,000 over four years',
        bodyEn:
          'The **University of Windsor** offers the **Global Lancer Scholarship** to international undergraduate students entering directly from full-time secondary school who pay international tuition rates, providing up to **CAD 24,000 over four years** (described by UWindsor as equivalent to **up to 20% of tuition savings**).\n\n- **95%+ final grade range:** **CAD 24,000** over four years.\n- **90–94.99% final grade range:** **CAD 20,000** over four years.\n- **80–89.99% final grade range:** **CAD 10,000** over four years.\n- **Below 80% final grade range:** **CAD 4,000** over four years.\n\nAwards are renewable each academic year provided the student maintains a **70% cumulative average** at the University of Windsor.',
        sourceUrls: [
          'https://www.future.uwindsor.ca/global-lancer-scholarship/',
        ],
      },
      {
        headingEn: 'Automatic assessment, U.S. Neighbour exclusion, and application timing',
        bodyEn:
          'UWindsor ties Global Lancer consideration directly to undergraduate admission so qualifying secondary-school entrants do not file a separate scholarship form.\n\n- **Automatic consideration:** Applicants applying to any qualifying UWindsor undergraduate programme who enter directly from full-time secondary school and pay international tuition rates are automatically assessed based on their final grade average.\n- **Key fee-tier exclusion:** Students who qualify for UWindsor’s **U.S. Neighbour Rate** are explicitly **not eligible** for the Global Lancer Scholarship.\n- **Recommended international application dates:** To align offer timing with visa processing, UWindsor’s international application guide recommends applying by **May 1** for Fall (September), **September 1** for Winter (January), and **January 1** for Spring (May), via Direct UWindsor application (if applying solely to UWindsor from outside Canada/USA with no Ontario/North American study history) or **OUAC**.\n\nThis guide provides general educational guidance, not Canadian immigration or financial advice — confirm current Global Lancer terms, tuition estimates, and IRCC study-permit rules directly on future.uwindsor.ca and canada.ca.',
        sourceUrls: [
          'https://www.future.uwindsor.ca/global-lancer-scholarship/',
          'https://future.uwindsor.ca/apply-international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the four grade tiers for the University of Windsor Global Lancer Scholarship?',
        answerEn:
          'UWindsor publishes four four-year totals by final high school grade average: CAD 24,000 for 95%+, CAD 20,000 for 90–94.99%, CAD 10,000 for 80–89.99%, and CAD 4,000 for below 80%, each renewable yearly with a 70% cumulative average.',
        sourceUrls: [
          'https://www.future.uwindsor.ca/global-lancer-scholarship/',
        ],
      },
      {
        questionEn: 'Do students paying the U.S. Neighbour Rate qualify for the Global Lancer Scholarship?',
        answerEn:
          'No. UWindsor explicitly states that students who qualify for the U.S. Neighbour Rate are not eligible for the Global Lancer Scholarship, which applies to direct-from-secondary international undergraduates paying international tuition rates.',
        sourceUrls: [
          'https://www.future.uwindsor.ca/global-lancer-scholarship/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-of-windsor'],
    relatedGuideSlugs: [
      'university-of-windsor-admission-guide',
      'carleton-university-prestige-scholarships-guide',
    ],
    sources: [
      {
        label: 'University of Windsor — Global Lancer Scholarship (Tiers & Renewal)',
        url: 'https://www.future.uwindsor.ca/global-lancer-scholarship/',
      },
      {
        label: 'University of Windsor — How to Apply for International Students',
        url: 'https://future.uwindsor.ca/apply-international',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'University of Windsor Global Lancer Scholarship',
      'UWindsor 24000 international undergraduate entrance scholarship',
      'Global Lancer 70 percent renewal Ontario Canada',
    ],
  },

  // ── 4. USA — Virginia Tech Stamps Scholarship ──────────────────────────────
  {
    slug: 'virginia-tech-stamps-scholarship-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'common',
    titleEn: 'Virginia Tech Stamps Scholarship Guide',
    descriptionEn:
      'Virginia Tech Honors College Stamps Scholarship: four-year estimated cost of attendance plus enrichment funding, Early Action rule, and interview stages.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Virginia Tech Honors College (with Stamps Scholars Program), Blacksburg, Virginia, USA' },
      { label: 'Award coverage', value: 'Four years of estimated cost of attendance (tuition, fees, room, and board) plus experiential learning enrichment funding' },
      { label: 'Key admission cutoff', value: 'Must apply by Virginia Tech’s Early Action deadline and indicate Honors College interest (post-EA applicants cannot be considered)' },
      { label: 'Selection timeline', value: 'Semi-finalists contacted mid-January; finalists interviewed in February; VT Stamps Scholars notified in early March' },
    ],
    sections: [
      {
        headingEn: 'Four-year cost-of-attendance package, enrichment fund, and Honors community',
        bodyEn:
          'In partnership with the national **Stamps Scholars Program**, the **Virginia Tech Honors College** awards multi-year merit scholarships to incoming first-year undergraduates demonstrating strong academic achievement and leadership.\n\n- **Four-year estimated cost of attendance:** Virginia Tech Stamps Scholars receive funding for **four years** covering estimated cost of attendance, including **tuition, fees, room, and board**. For context on underlying institutional costs, Virginia Tech’s Board of Visitors approved **2026–27** undergraduate annual tuition and mandatory fees of **USD 17,087** for Virginia residents and **USD 40,180** for out-of-state students.\n- **Experiential enrichment funding:** Each scholar receives an enrichment fund supporting experiential learning such as undergraduate research, internships, study abroad, or academic and co-curricular conferences — including eligibility for Virginia Tech’s Switzerland-based **Presidential Global Scholars** interdisciplinary study-abroad programme.\n- **Honors residential & alumni network:** Recipients reside in student-led Honors communities with enhanced faculty engagement and join the global Stamps Scholars network of more than **2,875** current and alumni scholars.',
        sourceUrls: [
          'https://honorscollege.vt.edu/Scholarships/recruitment/Stamps.html',
          'https://news.vt.edu/articles/2026/04/cm-bovtuition-041426.html',
        ],
      },
      {
        headingEn: 'Early Action requirement, Scholarship Central filing, and two-stage interviews',
        bodyEn:
          'Virginia Tech enforces a strict Early Action gate and a multi-stage selection calendar managed by the Honors College and the Stamps Scholars Program.\n\n- **Strict Early Action cutoff:** First-year applicants must apply to Virginia Tech by the **Early Action** deadline and indicate interest in the **Honors College** on their undergraduate application; Virginia Tech explicitly states that **anyone applying after the Early Action deadline cannot be considered**.\n- **Scholarship Central & screening:** Interested Honors College applicants must check and complete required steps on **VT’s Scholarship Central** by the posted annual deadline alongside their admission application.\n- **Mid-January to early-March interview cadence:** Candidates identified as **semi-finalists** are contacted in **mid-January** to provide additional information; selected candidates complete a virtual interview with the **faculty scholarship committee**, and **finalists** interviewed in **February** complete a second virtual interview with a representative from the **Stamps Scholars Program**. Selected Virginia Tech Stamps Scholars are notified in **early March**.\n\nThis guide provides general educational guidance, not U.S. financial-aid or immigration advice — confirm current Early Action dates, Scholarship Central requirements, and residency or visa rules directly on honorscollege.vt.edu and vt.edu.',
        sourceUrls: [
          'https://honorscollege.vt.edu/Scholarships/recruitment/Stamps.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does the Virginia Tech Stamps Scholarship cover?',
        answerEn:
          'Virginia Tech states that Stamps Scholars receive four years of funding for estimated cost of attendance (tuition, fees, room, and board) plus an enrichment fund for undergraduate research, internships, study abroad, and conferences.',
        sourceUrls: [
          'https://honorscollege.vt.edu/Scholarships/recruitment/Stamps.html',
        ],
      },
      {
        questionEn: 'Can Regular Decision applicants be considered for the Virginia Tech Stamps Scholarship?',
        answerEn:
          'No. Virginia Tech’s Honors College explicitly states that anyone applying after the Early Action deadline cannot be considered for the Stamps Scholarship.',
        sourceUrls: [
          'https://honorscollege.vt.edu/Scholarships/recruitment/Stamps.html',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts'],
    relatedCollegeSlugs: ['virginia-tech'],
    relatedGuideSlugs: [
      'how-to-get-into-virginia-tech',
      'university-of-miami-stamps-scholarship-guide',
    ],
    sources: [
      {
        label: 'Virginia Tech Honors College — Stamps Scholarship',
        url: 'https://honorscollege.vt.edu/Scholarships/recruitment/Stamps.html',
      },
      {
        label: 'Virginia Tech News — 2026–27 Board of Visitors Approved Tuition & Mandatory Fees',
        url: 'https://news.vt.edu/articles/2026/04/cm-bovtuition-041426.html',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Virginia Tech Stamps Scholarship Honors College',
      'VT Stamps full cost of attendance Early Action',
      'Virginia Tech Honors College scholarship interview timeline',
    ],
  },

  // ── 5. Australia & NZ — Massey University Undergraduate International Study Grants ──
  {
    slug: 'massey-university-undergraduate-international-study-grants-guide',
    category: 'scholarships',
    region: 'australia-nz',
    audience: 'international',
    titleEn: 'Massey Undergraduate International Study Grants (2027)',
    descriptionEn:
      'Massey University 2027 Undergraduate International Study Grants: NZD 15,000 one-year tuition contribution across 15 named degrees, automatic on admission offer.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Massey University, New Zealand (onshore campuses)' },
      { label: 'Award value (2027)', value: 'NZD 15,000 towards tuition fees for a one-year duration' },
      { label: 'Eligible applicants', value: 'New-to-Massey international students enrolling full-time onshore in one of 15 named bachelor’s degrees in any 2027 intake' },
      { label: 'Application & exclusions', value: 'Automatic at admission (displayed on Offer of Place); excludes recipients of fully funded government scholarships' },
    ],
    sections: [
      {
        headingEn: 'NZD 15,000 one-year tuition contribution and 15 eligible 2027 bachelor’s degrees',
        bodyEn:
          'For **any 2027 intake**, **Massey University** offers **Undergraduate International Study Grants** providing **NZD 15,000 towards tuition fees** for a **one-year duration** to new-to-Massey international students enrolling **full-time onshore** in specific undergraduate degrees.\n\n- **15 named eligible bachelor’s programmes (2027):** **Bachelor of Accountancy**, **Bachelor of Agribusiness**, **Bachelor of Agricultural Science**, **Bachelor of Arts**, **Bachelor of Aviation Management**, **Bachelor of Commercial Music**, **Bachelor of Communication**, **Bachelor of Design / BDes (Honours)**, **Bachelor of Fine Arts / BFA (Honours)**, **Bachelor of Food Technology with Honours**, **Bachelor of Horticultural and Plant Systems**, **Bachelor of Nursing**, **Bachelor of Resource and Environmental Planning**, **Bachelor of Screen Arts / BSA (Honours)**, and **Bachelor of Sport and Exercise**.\n- **2027 tuition context:** Massey’s published 2027 full-time (120-credit) international undergraduate fee estimates include **NZD 39,230** for Bachelor of Accountancy, Communication, and Aviation Management, **NZD 43,570** for Agricultural Science and Sport and Exercise, and **NZD 46,950** for Bachelor of Food Technology with Honours and Resource and Environmental Planning (all including GST for onshore study; compulsory non-tuition fees are separate).',
        sourceUrls: [
          'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/',
          'https://www.massey.ac.nz/study/fees-and-funding/tuition-fees-for-international-students/',
        ],
      },
      {
        headingEn: 'Automatic offer-stage assessment, onshore rule, and government-scholarship exclusions',
        bodyEn:
          'Massey integrates grant evaluation directly into admission processing while restricting eligibility to self-funded or non-fully-funded onshore entrants.\n\n- **No separate application form:** Applicants do **not** file a separate scholarship application — Massey evaluates eligibility at the point of admission, and successful recipients see the **NZD 15,000** grant displayed directly on their **admission Offer of Place**.\n- **Core eligibility restrictions:** Recipients must be international students from any region, **new to Massey**, studying **full-time** and **onshore** in New Zealand in one of the 15 listed degrees starting in 2027.\n- **Government-scholarship exclusion:** Students holding **fully funded government scholarships** are explicitly ineligible, including (but not limited to) **Fed Aid**, **SACM**, **Manaaki**, or **TSLS**. Questions are directed to **InternationalRecruitment@massey.ac.nz**.\n\nThis guide provides general educational guidance, not New Zealand immigration or financial advice — confirm the 2027 International Study Grants PDF regulations, exact course fees, and Immigration New Zealand student visa rules directly on massey.ac.nz and immigration.govt.nz.',
        sourceUrls: [
          'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the Massey University Undergraduate International Study Grant for 2027?',
        answerEn:
          'For 2027 intakes, the grant provides NZD 15,000 towards tuition fees for a one-year duration for new-to-Massey international students enrolling full-time onshore in one of 15 specified bachelor’s degrees.',
        sourceUrls: [
          'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/',
        ],
      },
      {
        questionEn: 'Do I need to apply separately for the Massey Undergraduate International Study Grant?',
        answerEn:
          'No. Massey assesses applicants automatically at the point of admission and displays successful grants on the Offer of Place. Students receiving fully funded government scholarships such as Manaaki, SACM, TSLS, or Fed Aid are not eligible.',
        sourceUrls: [
          'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['massey-university'],
    relatedGuideSlugs: [
      'massey-and-lincoln-universities-new-zealand-guide',
      'waikato-vice-chancellors-international-excellence-scholarship-guide',
    ],
    sources: [
      {
        label: 'Massey University — Undergraduate International Study Grants (2027)',
        url: 'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/',
      },
      {
        label: 'Massey University — 2027 International Student Tuition Fee Estimates',
        url: 'https://www.massey.ac.nz/study/fees-and-funding/tuition-fees-for-international-students/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'Massey University Undergraduate International Study Grants 2027',
      'Massey NZD 15000 international bachelor tuition grant',
      'Massey automatic international Offer of Place scholarship',
    ],
  },

  // ── 6. Middle East — UDST Amiri Scholarship (Qatar) ────────────────────────
  {
    slug: 'udst-amiri-scholarship-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'international',
    titleEn: 'UDST Amiri Scholarship Guide (Fall 2027)',
    descriptionEn:
      'UDST Amiri Scholarship for Fall 2027 (10 Jan–31 Mar 2027): full bachelor’s tuition waiver, monthly stipend, housing/flights for international students, 90% criteria.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'University of Doha for Science and Technology (UDST), Doha, Qatar' },
      { label: 'Fall 2027 window', value: '10 January – 31 March 2027' },
      { label: 'Published benefits', value: 'Full bachelor’s tuition & textbook waivers + monthly stipend; international recipients also receive health insurance, housing/transport, visa fee coverage, and an annual economy round-trip ticket' },
      { label: 'Academic baseline', value: 'Minimum 90% overall high school average (same or preceding year graduate) plus college-specific 90% Math/Science marks' },
    ],
    sections: [
      {
        headingEn: 'Fall 2027 window and full benefit split (Qatar residents vs international)',
        bodyEn:
          'Described by the **University of Doha for Science and Technology (UDST)** as its most prestigious undergraduate scholarship, the **Amiri Scholarship** supports high-achieving **non-Qatari** high school graduates residing either inside Qatar or internationally to complete a UDST bachelor’s degree in applied fields. For **Fall 2027**, UDST’s published application window runs from **10 January to 31 March 2027**.\n\n- **Benefits for eligible students residing within Qatar:** Full **tuition-fee waiver** for obtaining a bachelor’s degree, a **monthly stipend**, and a **textbook-fee waiver**.\n- **Benefits for international students from outside Qatar:** All three core benefits above (full bachelor’s tuition waiver, monthly stipend, and textbook-fee waiver) **plus** **health insurance**, **accommodation and transportation**, **coverage of visa processing fees**, and **one annual economy-class round-trip ticket**.\n- **Annual fee benchmark:** Against UDST’s published international average annual bachelor’s tuition (**QAR 45,353–QAR 52,461/year** by college, plus QAR 3,800/month shared accommodation), the Amiri Scholarship removes both full tuition and core living/travel expenses.',
        sourceUrls: [
          'https://www.udst.edu.qa/amirischolarship',
          'https://www.udst.edu.qa/admissions/scholarships-financial-aid/scholarships',
          'https://www.udst.edu.qa/international-student-annual-fees',
        ],
      },
      {
        headingEn: '90% overall and college-specific subject thresholds and competitive review',
        bodyEn:
          'Applicants graduating from government, private, or international schools within or outside Qatar must hold a high school certificate approved by Qatar’s **Ministry of Education and Higher Education**, have graduated in the **same academic year or the immediately preceding academic year**, achieve at least a **90% overall high school average** (or approved equivalent across Qatari, American/SABIS, British IGCSE/AS/A Level, IB, and Indian/Pakistani/Bangladeshi HSC systems), satisfy English and Mathematics placement requirements, and meet college-specific final-year **90%** subject thresholds:\n\n- **College of Business:** 90% overall; **Aviation Management** also requires 90% in Mathematics and either Chemistry or Physics (no extra subject minimum for other Business programmes).\n- **College of Computing and Information Technology & College of Engineering and Technology:** 90% in Mathematics and 90% in Chemistry or Physics.\n- **College of Health Sciences:** 90% in Mathematics plus 90% in each of two required sciences (Medical Imaging: Biology and Physics; Nursing: Chemistry plus Biology or Physics; all other Health Sciences: any two of Biology, Chemistry, and Physics).\n- **College of General Education:** 90% in Mathematics and 90% in one science subject (Chemistry or Physics).\n\nSelection is competitive based on academic performance, standardised test results, extracurricular achievements, programme admission requirements, and award availability (inquiries: **amirischolarship@udst.edu.qa**). This guide provides general educational guidance, not Qatar immigration or legal advice — confirm active Fall 2027 dates, grade-conversion policies, and Qatar student visa procedures directly on udst.edu.qa and official Qatari portals.',
        sourceUrls: [
          'https://www.udst.edu.qa/amirischolarship',
          'https://www.udst.edu.qa/admissions/scholarships-financial-aid/scholarships',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the UDST Amiri Scholarship open for Fall 2027?',
        answerEn:
          'UDST’s dedicated Amiri Scholarship page lists the Fall 2027 application window as 10 January to 31 March 2027.',
        sourceUrls: [
          'https://www.udst.edu.qa/amirischolarship',
        ],
      },
      {
        questionEn: 'What academic grades are required for the UDST Amiri Scholarship?',
        answerEn:
          'Applicants must be recent high school graduates (same or immediately preceding academic year) with at least a 90% overall high school average plus college-specific 90% final-year grades in Mathematics and required Science subjects, alongside UDST English and Mathematics placement and standardised test requirements.',
        sourceUrls: [
          'https://www.udst.edu.qa/amirischolarship',
          'https://www.udst.edu.qa/admissions/scholarships-financial-aid/scholarships',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'sat'],
    relatedCollegeSlugs: ['university-of-doha-for-science-and-technology'],
    relatedGuideSlugs: [
      'university-of-doha-for-science-and-technology-admission-guide',
      'qatar-university-excellence-and-international-scholarships-guide',
    ],
    sources: [
      {
        label: 'UDST — Amiri Scholarship (Fall 2027 Dates, Benefits & College Subject Rules)',
        url: 'https://www.udst.edu.qa/amirischolarship',
      },
      {
        label: 'UDST — Scholarships Overview (Undergraduate & Graduate)',
        url: 'https://www.udst.edu.qa/admissions/scholarships-financial-aid/scholarships',
      },
      {
        label: 'UDST — International Student Annual Fees',
        url: 'https://www.udst.edu.qa/international-student-annual-fees',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'UDST Amiri Scholarship Fall 2027 Qatar',
      'University of Doha for Science and Technology full scholarship 90 percent',
      'UDST non Qatari international bachelor stipend flights',
    ],
  },

  // ── 7. East & Southeast Asia — National Tsing Hua University (NTHU, Taiwan) ─
  {
    slug: 'national-tsing-hua-university-international-student-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'NTHU International Student Scholarship Guide (Taiwan)',
    descriptionEn:
      'National Tsing Hua University (NTHU) International Student Scholarship: tuition & credit-fee waiver plus NTD 5,000–40,000/month stipends via the admission portal.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Office of Global Affairs, National Tsing Hua University (NTHU), Hsinchu, Taiwan' },
      { label: 'Published stipend tiers', value: 'Doctoral: NTD 20,000–40,000/month (NTD 10,000/month in CHSS PhD tracks); Master’s: NTD 5,000/month; Bachelor’s: NTD 5,000/month' },
      { label: 'Tuition coverage', value: 'Tuition and credit fees waived for scholarship recipients' },
      { label: 'How to apply', value: 'Select “Apply for NTHU international student scholarship” directly inside NTHU’s online international degree application system' },
    ],
    sections: [
      {
        headingEn: 'Tuition waiver and monthly stipend bands across Bachelor’s, Master’s, and PhD',
        bodyEn:
          'Administered by the **Office of Global Affairs** at **National Tsing Hua University (NTHU)** in Hsinchu, Taiwan, the **NTHU International Student Scholarship** pairs a **tuition and credit-fee waiver** with monthly stipends scaled by degree level.\n\n- **Doctoral students (general tracks):** **NTD 20,000–40,000 per month** alongside waived tuition and credit fees.\n- **Doctoral students (College of Humanities and Social Sciences):** **NTD 10,000 per month** for students pursuing a PhD in the **College of Humanities and Social Sciences (CHSS)** or in the **International Intercollegiate PhD Program** with CHSS supervisors, alongside waived tuition and credit fees.\n- **Master’s students:** **NTD 5,000 per month** plus tuition and credit-fee waiver.\n- **Bachelor’s students:** **NTD 5,000 per month** plus tuition and credit-fee waiver.\n\nNTHU’s Office of Global Affairs also lists external government awards alongside its institutional scholarship — including the **MOFA Taiwan Scholarship** (NTD 33,000/month), **MOE Taiwan Scholarship** (NTD 15,000/month Bachelor’s or NTD 20,000/month Master’s/PhD plus up to NTD 40,000/semester tuition support), and **TaiwanICDF** scholarships for designated partner Master’s programmes.',
        sourceUrls: [
          'https://apply.nthu.edu.tw/en/article/102-nthu-scholarship',
          'https://oga.site.nthu.edu.tw/p/412-1524-18035.php?Lang=en',
        ],
      },
      {
        headingEn: 'Direct portal application, international-status rules, and zero-agent notice',
        bodyEn:
          'NTHU integrates scholarship requests directly into its degree admission workflow and publishes a clear direct-recruitment declaration.\n\n- **Integrated online application:** Prospective degree students apply for the scholarship through the **same online admission system** used for international degree programmes by checking the option **“Apply for NTHU international student scholarship.”**\n- **International applicant eligibility basics:** NTHU’s international admission portal notes that international applicants must hold foreign nationality under Taiwan’s Regulations Regarding International Students Undertaking Studies in Taiwan (with specific nationality and non-Overseas-Chinese-student checks), may reapply at most once if they previously studied in Taiwan at the undergraduate level (with no such restriction for graduate programmes), and cannot apply as international entrants to Medicine, Dentistry, or Traditional Chinese Medicine.\n- **Direct recruitment declaration:** NTHU’s Office of Global Affairs explicitly states that it handles international student recruitment **without commissioning any external agency, institution, or individual** to process admissions (inquiries: **itc@my.nthu.edu.tw**).\n\nThis guide provides general educational guidance, not Taiwan immigration or financial advice — confirm current scholarship regulations, renewal rules, and Taiwan resident visa procedures directly on apply.nthu.edu.tw, oga.site.nthu.edu.tw, and official Taiwan consular channels.',
        sourceUrls: [
          'https://apply.nthu.edu.tw/en/article/102-nthu-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What stipends does the NTHU International Student Scholarship provide?',
        answerEn:
          'NTHU publishes tuition and credit-fee waivers plus monthly stipends of NTD 5,000 for Bachelor’s students, NTD 5,000 for Master’s students, NTD 20,000–40,000 for general Doctoral students, and NTD 10,000 for College of Humanities and Social Sciences Doctoral tracks.',
        sourceUrls: [
          'https://apply.nthu.edu.tw/en/article/102-nthu-scholarship',
        ],
      },
      {
        questionEn: 'How do applicants apply for the NTHU International Student Scholarship?',
        answerEn:
          'Applicants apply directly inside NTHU’s online international degree application portal by selecting the option to apply for the NTHU International Student Scholarship. NTHU does not commission external agents to handle international admission processing.',
        sourceUrls: [
          'https://apply.nthu.edu.tw/en/article/102-nthu-scholarship',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts'],
    relatedCollegeSlugs: ['national-tsing-hua-university'],
    relatedGuideSlugs: [
      'national-tsing-hua-university-taiwan-admission-guide',
      'nkust-scholarship-for-outstanding-international-students-guide',
    ],
    sources: [
      {
        label: 'National Tsing Hua University — NTHU International Student Scholarship (Apply Portal)',
        url: 'https://apply.nthu.edu.tw/en/article/102-nthu-scholarship',
      },
      {
        label: 'NTHU Office of Global Affairs — Institutional & Government Scholarships Overview',
        url: 'https://oga.site.nthu.edu.tw/p/412-1524-18035.php?Lang=en',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'National Tsing Hua University International Student Scholarship',
      'NTHU Taiwan tuition waiver NTD 5000 20000 40000 stipend',
      'NTHU Hsinchu OGA international degree scholarship',
    ],
  },

  // ── 8. Russia & CIS — NWSMU (I.I. Mechnikov) State Academic & Social Stipends ─
  {
    slug: 'nwsmu-mechnikov-state-academic-and-social-stipends-guide',
    category: 'scholarships',
    region: 'russia',
    audience: 'common',
    titleEn: 'NWSMU Mechnikov State Academic & Social Stipends',
    descriptionEn:
      'North-Western State Medical University (I.I. Mechnikov) monthly stipends from February 2026: academic RUB 2,224–2,500, enhanced RUB 18,170, social, and residency rates.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'North-Western State Medical University named after I.I. Mechnikov (NWSMU), St. Petersburg, Russia' },
      { label: 'Academic stipend (from Feb 2026)', value: 'RUB 2,500/mo (“Excellent”), RUB 2,400/mo (“Excellent & Good”), RUB 2,300/mo (“Good”), RUB 2,224/mo (Year 1 / international minimum)' },
      { label: 'Enhanced & postgraduate tiers', value: 'Enhanced State Academic Stipend: RUB 18,170/mo; Clinical Residents (Ordinatura): RUB 11,157/mo; PhD (Aspirantura): RUB 10,513/mo' },
      { label: 'Social stipend tiers', value: 'Standard State Social Stipend: RUB 3,340/mo; Year 1–2 students in need with Good/Excellent grades: RUB 33,700/mo' },
    ],
    sections: [
      {
        headingEn: 'Published February 2026 monthly stipend rates across study levels',
        bodyEn:
          'Under Russian federal higher-education scholarship regulations, **North-Western State Medical University named after I.I. Mechnikov (NWSMU)** in St. Petersburg publishes its official monthly stipend schedule (effective **February 2026**) for eligible federal-budget-funded students, clinical residents (Ordinatura), and PhD candidates (Aspirantura).\n\n- **State Academic Stipend (students):** **RUB 2,500/month** for students earning exclusively “Excellent” grades, **RUB 2,400/month** for “Excellent and Good” grades, **RUB 2,300/month** for “Good” grades, and **RUB 2,224/month** for **Year 1** entrants as well as the **minimum rate for eligible federal-budget-funded international students**.\n- **Enhanced State Academic Stipend:** **RUB 18,170/month** awarded competitively for documented achievements in academic, scientific-research, public, cultural-creative, or sports activities (governed by NWSMU’s published order on filing deadlines and application submission procedures).\n- **State Social Stipend:** **RUB 3,340/month** at the standard statutory rate, rising to **RUB 33,700/month** for eligible **Year 1 and Year 2** students demonstrating statutory financial need while maintaining “Good” and “Excellent” academic standing.\n- **Postgraduate clinical & doctoral trainees:** **Clinical residents (Ordinatura / Ординаторы)** receive **RUB 11,157/month**, and **PhD researchers (Aspirantura / Аспиранты)** receive **RUB 10,513/month**.',
        sourceUrls: [
          'https://szgmu.ru/rus/s/353/',
          'https://szgmu.ru/sveden/grants/',
        ],
      },
      {
        headingEn: 'Statutory governance, St. Petersburg named awards, and official disclosures',
        bodyEn:
          'NWSMU publishes its institutional scholarship regulations, student social-support disclosures, and dormitory information under its statutory /sveden/grants/ portal and its student-stipend office page.\n\n- **Regional St. Petersburg named scholarships:** Alongside federal state academic and social stipends, NWSMU’s stipend section references **St. Petersburg Government Decree No. 921** governing named municipal scholarships for high-achieving higher-education students in St. Petersburg.\n- **Application & verification workflow:** Standard first-year academic stipends attach to eligible budget-funded enrolment, whereas Enhanced State Academic Stipends require timely submission of achievement documentation under NWSMU’s published application order (**Order No. 0841-O**). International candidates should confirm whether their seat is a **federal-budget-funded seat** (which carries the state stipend) or a fee-paying contract seat before budgeting.\n\nThis guide provides general educational guidance, not Russian legal or immigration advice — confirm current stipend regulations, seat-category eligibility, and Russian student visa rules directly on szgmu.ru and official Russian consular portals.',
        sourceUrls: [
          'https://szgmu.ru/rus/s/353/',
          'https://szgmu.ru/sveden/grants/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the State Academic Stipend rates at NWSMU (I.I. Mechnikov) from February 2026?',
        answerEn:
          'NWSMU’s February 2026 schedule sets the monthly State Academic Stipend at RUB 2,500 for “Excellent” grades, RUB 2,400 for “Excellent and Good”, RUB 2,300 for “Good”, and RUB 2,224 for Year 1 students and the minimum baseline for eligible federal-budget-funded international students.',
        sourceUrls: [
          'https://szgmu.ru/rus/s/353/',
          'https://szgmu.ru/sveden/grants/',
        ],
      },
      {
        questionEn: 'How much are the Enhanced Academic, Residency, and PhD stipends at NWSMU?',
        answerEn:
          'Effective February 2026, NWSMU lists RUB 18,170/month for the Enhanced State Academic Stipend, RUB 11,157/month for clinical residents (Ordinatura), RUB 10,513/month for PhD candidates (Aspirantura), RUB 3,340/month for the standard State Social Stipend, and RUB 33,700/month for eligible Year 1–2 students in need with Good/Excellent grades.',
        sourceUrls: [
          'https://szgmu.ru/rus/s/353/',
        ],
      },
    ],
    relatedExamSlugs: ['ege-russia'],
    relatedCollegeSlugs: ['north-western-state-medical-university'],
    relatedGuideSlugs: [
      'north-western-state-medical-university-admission-guide',
      'tomsk-state-university-scholarships-and-student-support-guide',
    ],
    sources: [
      {
        label: 'NWSMU (I.I. Mechnikov) — Monthly Student Stipend Schedule (Effective February 2026)',
        url: 'https://szgmu.ru/rus/s/353/',
      },
      {
        label: 'NWSMU (I.I. Mechnikov) — Statutory Scholarships & Student Support Disclosures (/sveden/grants/)',
        url: 'https://szgmu.ru/sveden/grants/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'NWSMU Mechnikov stipends St Petersburg Russia 2026',
      'North Western State Medical University academic social stipend RUB',
      'SZGMU enhanced scholarship 18170 residency 11157',
    ],
  },

  // ── 9. India — IIM Indore Need Based Financial Assistance (NBFA) ───────────
  {
    slug: 'iim-indore-need-based-financial-assistance-nbfa-guide',
    category: 'scholarships',
    region: 'india',
    audience: 'domestic',
    titleEn: 'IIM Indore Need Based Financial Assistance (NBFA)',
    descriptionEn:
      'IIM Indore Need Based Financial Assistance (NBFA) for PGP, PGP-HRM, and IPM participants with annual family income below INR 12,00,000, plus 2026–28 PGP fees.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Provider & location', value: 'Indian Institute of Management Indore (IIM Indore), Madhya Pradesh, India' },
      { label: 'Eligible programmes', value: 'Post-Graduate Programme in Management (PGP), PGP-HRM (PGPH), and Five-Year Integrated Programme in Management (IPM)' },
      { label: 'Income threshold', value: 'Annual family income below INR 12,00,000 (open across General, EWS, SC, ST, OBC, and PwD admitted participants)' },
      { label: 'Selection workflow', value: 'Two-stage NBFA Committee review: written need application followed by personal interaction and asset/income verification' },
    ],
    sections: [
      {
        headingEn: 'INR 12 lakh income eligibility, covered programmes, and 2026–28 PGP fee context',
        bodyEn:
          '**IIM Indore** administers **Need Based Financial Assistance (NBFA)** so admitted participants are not deprived of management education for financial reasons.\n\n- **Eligible cohorts & INR 12,00,000 income ceiling:** All participants admitted to the **Post-Graduate Programme in Management (PGP)**, **PGP-HRM (PGPH)**, and **Integrated Programme in Management (IPM)** whose **annual family income is below INR 12,00,000** are eligible to apply.\n- **Inclusive admission-category access:** IIM Indore explicitly confirms that participants admitted under **General**, **EWS** (including EWS applicants who secured a General or other seat), **SC**, **ST**, **OBC**, or **physically handicapped (PwD)** categories who meet the income criterion may apply for NBFA.\n- **2026–28 PGP fee benchmark:** For the **PGP Batch 2026–28** (and IPM Years IV–V), IIM Indore’s updated fee schedule (9 January 2026) sets the **Course Fee** for Indian students admitted through CAT at **INR 12,00,000 per academic year** (payable in three INR 4,00,000 instalments each year), alongside a one-time refundable **Caution Deposit of INR 50,000**, Year 1 **Mess Deposit of INR 54,000**, and Year 2 **Alumni Fee of INR 11,800** (including 18% GST). For NRI/Foreign National entrants admitted via GMAT/SAT, the published Course Fee is **INR 18,00,000 per academic year**.',
        sourceUrls: [
          'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/need-based-financial-assistance-nbfa/',
          'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/feestructure/',
        ],
      },
      {
        headingEn: 'Two-stage NBFA Committee evaluation, quantum formula, and filing rules',
        bodyEn:
          'Rather than publishing fixed flat slabs, IIM Indore determines the number of recipients and the percentage of assistance annually through a structured two-step committee review.\n\n- **Stage 1 — Application assessment:** Eligible participants must submit the prescribed application form obtained **directly from the respective PGP or IPM Office**, completed in all respects so the NBFA Committee can evaluate declared family income and financial need.\n- **Stage 2 — Personal interaction & verification:** Based on Stage 1 screening, shortlisted candidates are invited for a **personal interaction with the NBFA Committee** to evaluate financial need in depth and verify the genuineness of submitted income and asset disclosures.\n- **How aid quantum is set:** Each recipient’s actual award is set as a **percentage of the maximum financial assistance** the institute establishes for that academic year, determined from **family income, family assets, and the participant’s disciplinary record**.\n\nThis guide provides general educational guidance, not financial or legal advice — confirm active NBFA filing windows, required income-verification certificates, and current batch fees directly on iimidr.ac.in.',
        sourceUrls: [
          'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/need-based-financial-assistance-nbfa/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the family income limit for IIM Indore Need Based Financial Assistance (NBFA)?',
        answerEn:
          'IIM Indore states that all participants admitted to PGP, PGP-HRM (PGPH), and IPM with an annual family income below INR 12,00,000 are eligible to apply for NBFA, across General, EWS, SC, ST, OBC, and physically handicapped categories.',
        sourceUrls: [
          'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/need-based-financial-assistance-nbfa/',
        ],
      },
      {
        questionEn: 'How does the IIM Indore NBFA Committee decide the scholarship amount?',
        answerEn:
          'The NBFA Committee conducts a two-stage process: evaluating the prescribed application from the PGP/IPM Office, followed by a personal interaction to assess need and verify disclosures. The award is a percentage of the year’s maximum aid based on family income, family assets, and disciplinary record.',
        sourceUrls: [
          'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/need-based-financial-assistance-nbfa/',
        ],
      },
    ],
    relatedExamSlugs: ['cat', 'ipmat'],
    relatedCollegeSlugs: ['iim-indore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iim-indore',
      'iim-kozhikode-nbfa-and-merit-scholarships-guide',
    ],
    sources: [
      {
        label: 'IIM Indore — Need Based Financial Assistance (NBFA) Scheme',
        url: 'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/need-based-financial-assistance-nbfa/',
      },
      {
        label: 'IIM Indore — PGP Batch 2026–28 & IPM Years IV–V Fee Structure (Updated 9 January 2026)',
        url: 'https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/feestructure/',
      },
    ],
    lastVerified: '2026-12-15',
    keywords: [
      'IIM Indore Need Based Financial Assistance NBFA 12 lakh',
      'IIM Indore PGP IPM PGP-HRM financial aid committee',
      'IIM Indore 2026 28 MBA fee structure NBFA',
    ],
  },
];

// Bidirectional reverse links: attach each Wave 29A scholarship guide to its paired existing admission guide
// (all 9 paired guides carry lastVerified <= 2026-12-02 < 2026-12-15, so stamp contentUpdated: '2026-12-15').
const WAVE29A_REVERSE_SCHOLARSHIP_LINKS: Record<string, string[]> = {
  'how-to-get-admission-in-university-of-strathclyde': [
    'university-of-strathclyde-sbs-international-masters-scholarship-guide',
  ],
  'how-to-get-admission-in-university-of-copenhagen': [
    'university-of-copenhagen-danish-government-scholarship-guide',
  ],
  'university-of-windsor-admission-guide': [
    'university-of-windsor-global-lancer-scholarship-guide',
  ],
  'how-to-get-into-virginia-tech': [
    'virginia-tech-stamps-scholarship-guide',
  ],
  'massey-and-lincoln-universities-new-zealand-guide': [
    'massey-university-undergraduate-international-study-grants-guide',
  ],
  'university-of-doha-for-science-and-technology-admission-guide': [
    'udst-amiri-scholarship-guide',
  ],
  'national-tsing-hua-university-taiwan-admission-guide': [
    'national-tsing-hua-university-international-student-scholarship-guide',
  ],
  'north-western-state-medical-university-admission-guide': [
    'nwsmu-mechnikov-state-academic-and-social-stipends-guide',
  ],
  'how-to-get-admission-in-iim-indore': [
    'iim-indore-need-based-financial-assistance-nbfa-guide',
  ],
};

export function applyWave29AReverseScholarshipLinks(guide: Guide): Guide {
  const extra = WAVE29A_REVERSE_SCHOLARSHIP_LINKS[guide.slug];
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
