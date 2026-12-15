import type { Guide } from '../../guides';

/**
 * Wave 10A — Canonical Single-Award Scholarship Guides across Peer Destinations.
 * Every hard fact, eligibility rule, award structure, and portal step was verified
 * against live HTTP 200 Tier-1 official institutional pages on 2026-12-06.
 */
export const WAVE10A_SCHOLARSHIP_GUIDES: Guide[] = [
  {
    slug: 'axel-adler-scholarship-university-of-gothenburg-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Axel Adler Scholarship (University of Gothenburg) Guide',
    descriptionEn: 'How fee-paying international applicants compete for the University of Gothenburg’s Axel Adler Scholarship tuition waiver: first-choice ranking, 3,000-character CV & motivation, and 75% credit retention.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Awarding institution', value: 'University of Gothenburg (funded by Adlerbertska Foundations & UHR)' },
      { label: 'Coverage', value: 'Full tuition-fee waiver for the admitted campus programme (excludes living & travel costs)' },
      { label: '2027 study priority', value: 'First-choice University of Gothenburg campus programme on universityadmissions.se by 15 Jan 2027' },
      { label: 'Continuation rule', value: 'Complete at least 75% of each semester’s credits (non-combinable with other tuition waivers)' },
    ],
    sections: [
      {
        headingEn: 'Tuition-waiver scope and eligible Gothenburg campus programmes',
        bodyEn: 'The Axel Adler Scholarship is the University of Gothenburg’s flagship tuition-fee waiver for fee-paying international applicants entering campus-based Bachelor’s or Master’s programmes in Gothenburg. Funded jointly by the Adlerbertska Scholarship Foundation, the Adlerbertska Grant Foundation and the Swedish Council for Higher Education (UHR), the award pays your full programme tuition fee directly to the University of Gothenburg.\n\nIt does not cover living expenses, accommodation or travel—so non-EU/EEA scholars must still document independent living funds when applying for a Swedish residence permit for studies. One Axel Adler Scholarship is awarded per Master’s programme and per eligible English-taught Bachelor’s programme (Software Engineering and Management, Computer Science and AI, International Relations, Business and Economics, plus four awards across the Artistic Faculty’s Bachelor’s and Master’s programmes), with up to ten extra awards allocated to high-demand programmes when funds allow.',
        bullets: [
          'Covers 100% of programme tuition paid directly by the foundations to the University of Gothenburg',
          'Campus-based programmes only—online/distance programmes are ineligible',
          'Sustainability-focused Master’s applicants may simultaneously apply for the Axel Adler Scholarship for Sustainability (2–12 awards)',
          'Cannot be combined with another scholarship that covers tuition fees',
        ],
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship',
        ],
      },
      {
        headingEn: 'First-choice Universityadmissions.se deadlines and invitation-only portal',
        bodyEn: 'To qualify for the 2027 round, you must be liable to pay tuition fees in Sweden, rank an eligible campus-based programme at the University of Gothenburg as your first priority on universityadmissions.se by 15 January 2027, and pay the application fee plus upload entry-requirement documents by 1 February 2027.\n\nEligible first-choice applicants receive an email invitation around 10 February 2027 at the address registered on universityadmissions.se. Inside the scholarship system, you type a CV (up to 3,000 characters) and a Letter of Motivation (up to 3,000 characters) directly into the form—file uploads and attachments are not accepted. Academic staff rank contenders on program suitability and academic merits, emailing outcomes on 12 April 2027 (Master’s) and 15 April 2027 (Bachelor’s).',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship',
        ],
      },
      {
        headingEn: 'Semester credit progression, study breaks and residence-permit planning',
        bodyEn: 'Retaining the Axel Adler Scholarship across subsequent semesters requires completing at least 75% of each semester’s credits; the International Centre monitors results in Sweden’s Ladok registry, and approved study breaks must be reported to scholarships@gu.se so remaining semesters transfer cleanly.\n\nThis guide provides general educational information rather than financial or immigration advice. Always verify current round dates on gu.se and confirm Swedish Migration Agency (Migrationsverket) maintenance-fund thresholds on official Swedish government channels before accepting an offer.',
        sourceUrls: [
          'https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I upload a PDF CV or reference letters to the Axel Adler Scholarship application?',
        answerEn: 'No. The University of Gothenburg states that you cannot upload or attach documents in the scholarship system; instead, you enter a CV and a Letter of Motivation of up to 3,000 characters each directly in the online form.',
        sourceUrls: ['https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship'],
      },
      {
        questionEn: 'Does the Axel Adler Scholarship cover living expenses in Gothenburg?',
        answerEn: 'No. The scholarship waives tuition fees only (paid directly to the University of Gothenburg) and provides no stipend for living costs or travel.',
        sourceUrls: ['https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-gothenburg'],
    relatedGuideSlugs: ['university-of-gothenburg-admission-guide', 'swedish-institute-and-nordic-scholarships-guide'],
    sources: [
      {
        label: 'University of Gothenburg — Axel Adler Scholarship (2027 Requirements & FAQs)',
        url: 'https://www.gu.se/en/study-in-gothenburg/apply/scholarships-for-fee-paying-students/axel-adler-scholarship',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Axel Adler Scholarship', 'University of Gothenburg scholarship', 'Sweden tuition waiver', 'Adlerbertska Foundation'],
  },
  {
    slug: 'newcastle-college-international-student-scholarship-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'international',
    titleEn: 'Newcastle College £1,500 International Scholarship Guide',
    descriptionEn: 'Automatic consideration, RQF Level 6–7 degree scope, and CAS deposit rules for Newcastle College University Centre’s £1,500 International Student Scholarship.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'Newcastle College University Centre (NCUC — NCG, Newcastle upon Tyne)' },
      { label: 'Published value', value: '£1,500 discount applied directly against overall degree tuition fees' },
      { label: 'Eligible levels', value: 'International Bachelor’s (Level 6) and Master’s (Level 7) degree applicants' },
      { label: 'Application step', value: 'Automatic consideration alongside direct international admission (no separate form)' },
    ],
    sections: [
      {
        headingEn: 'How NCUC’s £1,500 International Student Scholarship works',
        bodyEn: 'Newcastle College University Centre (NCUC) offers an International Student Scholarship worth £1,500 to international students applying for degree-level programmes—specifically Bachelor’s (RQF Level 6 Honours and Top-Up) and Master’s (RQF Level 7) degrees in Newcastle upon Tyne.\n\nRather than issuing a cash stipend, NCUC applies the £1,500 award as a fee discount against your overall tuition fee. Consideration is automatic when the International Admissions Team assesses your direct International Application Pack (submitted free of charge to international@ncl-coll.ac.uk rather than through UCAS).',
        bullets: [
          'Automatic £1,500 tuition-fee discount—no separate scholarship essay required',
          'Applies to degree-level (Bachelor’s and Master’s) international applicants at NCUC',
          'Confirmed within your Conditional Offer letter alongside your course tuition schedule',
        ],
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
          'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        ],
      },
      {
        headingEn: 'Interaction with 50% first-year deposits and UKVI CAS issuance',
        bodyEn: 'Understanding when the £1,500 discount applies is important for cash-flow planning. According to NCUC’s published Fees and Scholarships FAQs, students on RQF Level 3 to 7 courses must pay a minimum pre-enrolment deposit of 50% of First Year Tuition Fees plus the Registration Fee (most RQF Level 3 courses require 100% of first-year tuition plus Registration Fee, while select NCG partnerships set contractually agreed deposits).\n\nFor UK Student Route applicants, NCUC issues a Confirmation of Acceptance for Studies (CAS) only after you satisfy all academic and English conditions, pass the online admissions interview, and clear the required tuition deposit by card or bank transfer (cash is discouraged). This summary is informational—always verify the exact deposit figure on your Conditional Offer letter and check UKVI Student Route financial rules on gov.uk.',
        sourceUrls: [
          'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
          'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I submit a separate form for Newcastle College’s £1,500 International Student Scholarship?',
        answerEn: 'No. NCUC states that international applicants to Bachelor’s or Master’s degree programmes are automatically considered for the £1,500 International Student Scholarship as a discount on overall tuition fees.',
        sourceUrls: ['https://www.ncuc.ac.uk/international/fees-and-scholarships/'],
      },
      {
        questionEn: 'Should international degree applicants apply to NCUC through UCAS?',
        answerEn: 'No. NCUC instructs international applicants not to apply via UCAS or the domestic web form, and instead email the completed International Application Pack directly to international@ncl-coll.ac.uk free of charge.',
        sourceUrls: ['https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'pte-academic', 'toefl'],
    relatedCollegeSlugs: ['newcastle-college'],
    relatedGuideSlugs: ['newcastle-college-admission-guide', 'scholarships-to-study-in-the-uk-for-international-students'],
    sources: [
      {
        label: 'Newcastle College University Centre — International Fees and Scholarships',
        url: 'https://www.ncuc.ac.uk/international/fees-and-scholarships/',
      },
      {
        label: 'Newcastle College University Centre — How to Apply as an International Student',
        url: 'https://www.ncuc.ac.uk/international/how-to-apply-as-an-international-student/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Newcastle College scholarship', 'NCUC International Student Scholarship', 'Newcastle upon Tyne tuition discount'],
  },
  {
    slug: 'al-ain-university-high-school-excellence-grants-guide',
    category: 'scholarships',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'Al Ain University High School Excellence Grants Explained',
    descriptionEn: 'First-semester tuition discounts (20%–100% general Bachelor’s; 20%–30% BDS) and 15-credit / 3.6–3.8 GPA continuation rules at Al Ain University in the UAE.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Awarding institution', value: 'Al Ain University (Al Ain & Abu Dhabi campuses, UAE)' },
      { label: 'Non-BDS Bachelor tiers', value: '100% (Top 5 UAE) · 50% (>=99%) · 40% (>=98%) · 30% (94–97.99%) · 20% (90–93.99%)' },
      { label: 'Dental Surgery (BDS) tiers', value: '30% (>=98% high-school grade) · 20% (95%–97.99% high-school grade)' },
      { label: 'Continuation load', value: 'Minimum 15 registered credit hours per semester + 3.6 or 3.8 semester GPA' },
    ],
    sections: [
      {
        headingEn: 'Published high-school grade tiers for general Bachelor’s vs Dental Surgery',
        bodyEn: 'Al Ain University (AAU) operates two separate High School Excellence Grant tables across its Al Ain and Abu Dhabi campuses: one covering all Bachelor’s degree programmes except Dentistry, and a dedicated schedule for the Bachelor of Dental Surgery (BDS).\n\nFor non-BDS Bachelor’s programmes, incoming students receive a registered-credit-hour tuition discount of 100% (Top Five high-school students in the UAE), 50% (secondary score of 99% and above), 40% (98% and above), 30% (94% to 97.99%), or 20% (90% to 93.99%). For the Bachelor of Dental Surgery, AAU awards 30% for a secondary score of 98% and above and 20% for scores between 95% and 97.99%.',
        bullets: [
          '100%, 50% and 40% non-BDS tiers require a 3.8+ semester GPA on >=15 credit hours to continue',
          '30% non-BDS tier and 30% BDS tier require a 3.6+ semester GPA on >=15 credit hours to continue',
          '20% entry tiers (90–93.99% non-BDS; 95–97.99% BDS) step into the 30% continuation rule on >=15 credits and a 3.6+ semester GPA',
        ],
        sourceUrls: [
          'https://aau.ac.ae/en/admission/undergraduate/financial-aid-and-scholarship',
        ],
      },
      {
        headingEn: 'Continuing Dean’s List, Honor Roll and non-stacking rules',
        bodyEn: 'Enrolled AAU undergraduates who did not enter on a high-school grant (or whose entry tier changes) can still qualify from their second semester onward for Academic Excellence Grants based on registering at least 15 credit hours and earning a 3.6+ semester GPA: 30% for Dean’s List (40% University Honor Roll after three consecutive Dean’s Lists) in non-BDS majors, and 20% for College Honor Roll (30% University Honor Roll after three consecutive semesters) in Dental Surgery.\n\nAAU also publishes separate graduate-programme, alumni, sibling (20%) and People of Determination (50% non-BDS at 2.50+ cGPA) discounts; summer and repeated courses are excluded from credit-hour grant rules. Always verify current semester terms and UAE Ministry of Education certificate equivalency requirements directly on aau.ac.ae before enrolling.',
        sourceUrls: [
          'https://aau.ac.ae/en/admission/undergraduate/financial-aid-and-scholarship',
          'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Al Ain University’s 50% or 40% High School Excellence Grant apply to Dental Surgery?',
        answerEn: 'No. AAU excludes the Bachelor of Dental Surgery from the general 20%–100% Bachelor’s table and applies a separate BDS High School Excellence Grant table (30% for >=98% and 20% for 95%–97.99%).',
        sourceUrls: ['https://aau.ac.ae/en/admission/undergraduate/financial-aid-and-scholarship'],
      },
      {
        questionEn: 'How many credit hours must an AAU scholar register each semester to keep an academic grant?',
        answerEn: 'AAU’s undergraduate academic grant tables specify registering for a minimum of 15 credit hours in the regular semester alongside achieving the required 3.8 or 3.6 semester GPA.',
        sourceUrls: ['https://aau.ac.ae/en/admission/undergraduate/financial-aid-and-scholarship'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['al-ain-university'],
    relatedGuideSlugs: ['al-ain-university-uae-admission-guide', 'scholarships-for-international-students-in-the-uae'],
    sources: [
      {
        label: 'Al Ain University — Undergraduate Financial Aid and Scholarships',
        url: 'https://aau.ac.ae/en/admission/undergraduate/financial-aid-and-scholarship',
      },
      {
        label: 'Al Ain University — Undergraduate Admission Requirements',
        url: 'https://aau.ac.ae/en/admission/undergraduate/general-admission-requirements',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Al Ain University scholarship', 'AAU High School Excellence Grant', 'UAE undergraduate tuition discount'],
  },
  {
    slug: 'tmu-privately-financed-international-student-scholarship-guide',
    category: 'scholarships',
    region: 'east-southeast-asia',
    audience: 'international',
    titleEn: 'TMU Privately Financed International Scholarship Guide',
    descriptionEn: 'How regular privately financed undergraduates apply for Tokyo Metropolitan University’s monthly stipend scholarship alongside TMU’s Pre-Registration and tuition-exemption schemes.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding university', value: 'Tokyo Metropolitan University (International Affairs Office, Minami-Osawa)' },
      { label: 'Target cohort', value: 'Academically outstanding privately financed regular undergraduate international students' },
      { label: 'Award format', value: 'Monthly stipend recruited once per academic year' },
      { label: 'Pre-registration rule', value: 'Scholarship Pre-Registration NOT required (unlike JASSO & foundation nominations)' },
    ],
    sections: [
      {
        headingEn: 'Monthly stipend for regular privately financed TMU undergraduates',
        bodyEn: 'The Tokyo Metropolitan University Scholarship for Privately Financed International Students is an institutional monthly-stipend award administered by TMU’s International Affairs Office (International House, 1F) in Tokyo. It supports academically outstanding privately financed international students who are enrolled as regular undergraduate degree students at Tokyo Metropolitan University.\n\nApplications open once per academic year after matriculation. Distinctively within TMU’s five-category financial-support framework, this institutional undergraduate stipend does not require TMU’s annual "Pre-registration for Scholarship Application"—whereas JASSO’s Monbukagakusho Honors Scholarship and the 27 private-foundation recommendation/collective schemes do require advance pre-registration.',
        bullets: [
          'Open to regular privately financed international undergraduates enrolled at TMU',
          'Recruited once annually through the International Affairs Office (International House, 1F)',
          'Exempt from TMU’s Pre-Registration requirement (still recommended if also seeking JASSO or foundation nominations)',
        ],
        sourceUrls: [
          'https://www.ic.tmu.ac.jp/english/study_abroad/scholarship.html',
          'https://www.tmu.ac.jp/english/study_at_tmu.html',
        ],
      },
      {
        headingEn: 'Combining with TMU tuition reduction/exemption and document checks',
        bodyEn: 'Alongside monthly stipends, privately financed international students at TMU (where regular annual undergraduate and graduate tuition is JPY 520,800 plus a one-time JPY 282,000 registration fee) can apply through the Student Affairs Section (Student Support Center Bldg. 1, 1F) for tuition reduction or exemption based on outstanding scholastic performance or natural-disaster hardship.\n\nTMU cautions applicants that home-country transcripts (sometimes originals) and university health-center medical certificates may be requested for scholarship screening, and any false statement voids nomination or payment. Verify current monthly stipend amounts and recruitment windows in the latest TMU Scholarship Booklet on ic.tmu.ac.jp, and confirm Japanese Student residence-status rules on official government channels.',
        sourceUrls: [
          'https://www.ic.tmu.ac.jp/english/study_abroad/scholarship.html',
          'https://www.tmu.ac.jp/english/study_at_tmu.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Pre-Registration required for the Tokyo Metropolitan University Scholarship for Privately Financed International Students?',
        answerEn: 'No. TMU’s International Center table specifies "Not Required" for the institutional undergraduate scholarship, whereas JASSO Honors and university-recommended/collective private-foundation scholarships require Pre-Registration.',
        sourceUrls: ['https://www.ic.tmu.ac.jp/english/study_abroad/scholarship.html'],
      },
      {
        questionEn: 'Does this TMU scholarship cover graduate students?',
        answerEn: 'This specific stipend is for regular privately financed undergraduate students; graduate applicants instead review TMU’s Tokyo Global Partner Scholarship Program, MEXT, JASSO Honors and tuition-exemption routes.',
        sourceUrls: ['https://www.tmu.ac.jp/english/study_at_tmu.html'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt'],
    relatedCollegeSlugs: ['tokyo-metropolitan-university'],
    relatedGuideSlugs: ['tokyo-metropolitan-university-admission-guide', 'jasso-honors-scholarship-for-students-in-japan'],
    sources: [
      {
        label: 'Tokyo Metropolitan University International Center — Scholarships for Privately Financed International Students',
        url: 'https://www.ic.tmu.ac.jp/english/study_abroad/scholarship.html',
      },
      {
        label: 'Tokyo Metropolitan University — Study at TMU (Tuition Fees and Scholarships)',
        url: 'https://www.tmu.ac.jp/english/study_at_tmu.html',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['Tokyo Metropolitan University scholarship', 'TMU privately financed international students', 'study in Tokyo stipend'],
  },
  {
    slug: 'university-of-delaware-first-state-promise-guide',
    category: 'scholarships',
    region: 'usa',
    audience: 'domestic',
    titleEn: 'University of Delaware First State Promise Aid Guide',
    descriptionEn: 'Income bands (<$35,000 full billable package; $35,000–$75,000 full tuition & fees), Newark freshman rules, and annual FAFSA filing for UD’s First State Promise.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Awarding institution', value: 'University of Delaware (Newark campus, Delaware)' },
      { label: 'Family income < $35,000', value: 'Aid package covering tuition, mandatory fees, standard housing & standard food' },
      { label: 'Family income $35,000–$75,000', value: 'Financial aid package covering full in-state tuition & mandatory fees' },
      { label: 'Application requirement', value: 'UD freshman admission + annual FAFSA filing (school code 001431; no separate form)' },
    ],
    sections: [
      {
        headingEn: 'How First State Promise tiers work for Delaware freshmen',
        bodyEn: 'First State Promise is the University of Delaware’s flagship need-based financial commitment for Delaware residents entering four-year undergraduate study as freshmen on UD’s Newark campus (where 2026–2027 in-state full-time tuition is $15,740 plus $2,550 mandatory fees, $9,286 standard housing and $7,328 standard food).\n\nUnder UD’s published tiers, Delaware freshmen from families earning less than $35,000 receive a financial package covering tuition, mandatory fees, standard housing and food expenses with little or no up-front billable cost. Students with family incomes between $35,000 and $75,000 receive a package covering full tuition and mandatory fees, while households above $75,000 may still qualify for partial institutional aid alongside UD merit scholarships ($2,000–$7,000/year in-state).',
        bullets: [
          'Newark campus incoming Delaware freshmen only—does not apply to transfer students or course-related fees',
          'Household size and non-primary-residence family assets above $50,000 affect need-based grant calculations',
          'Commuter students living at home may receive lower need-based grant amounts reflecting reduced cost of attendance',
        ],
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/in-state-freshmen/',
        ],
      },
      {
        headingEn: 'FAFSA school code 001431 and annual renewal rules',
        bodyEn: 'No separate First State Promise application exists: admitted Delaware residents qualify automatically by filing the Free Application for Federal Student Aid (FAFSA) using University of Delaware school code 001431 (submit your UD admission application by 15 January for priority merit review and file the FAFSA promptly).\n\nContinuation across your four-year Newark undergraduate degree requires re-filing the FAFSA every academic year and continuing to meet UD’s income, asset and satisfactory-progress conditions. This overview is informational rather than financial advice—verify your estimated net cost via UD’s Net Price Calculator and Student Financial Services on udel.edu.',
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/in-state-freshmen/',
          'https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Delaware transfer students qualify for First State Promise at the University of Delaware?',
        answerEn: 'No. UD’s In-State Freshmen financing page specifies that First State Promise applies to Delaware residents entering their four-year education as freshmen on the Newark campus and does not apply to transfer students or course-related fees.',
        sourceUrls: ['https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/in-state-freshmen/'],
      },
      {
        questionEn: 'How are family assets treated when UD evaluates First State Promise eligibility?',
        answerEn: 'UD notes that household size and family assets exceeding $50,000 may affect eligibility for need-based grants, though a family’s primary residence is excluded from asset evaluation.',
        sourceUrls: ['https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/in-state-freshmen/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-delaware'],
    relatedGuideSlugs: ['university-of-delaware-admission-guide', 'federal-pell-grant-fseog-and-work-study-explained'],
    sources: [
      {
        label: 'University of Delaware — In-State Freshmen Tuition, First State Promise & Merit Aid (2026–2027)',
        url: 'https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/in-state-freshmen/',
      },
      {
        label: 'University of Delaware — Financing Your Degree (FAFSA Code 001431)',
        url: 'https://www.udel.edu/apply/undergraduate-admissions/financing-your-degree/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['University of Delaware First State Promise', 'Delaware in-state tuition grant', 'UD Newark FAFSA 001431'],
  },
  {
    slug: 'suntep-metis-teacher-education-sponsorship-guide',
    category: 'scholarships',
    region: 'canada',
    audience: 'domestic',
    titleEn: 'SUNTEP Métis Teacher Education Sponsorship (Saskatchewan)',
    descriptionEn: 'Four-year Bachelor of Education tuition and required-fee sponsorship for qualified Métis teacher candidates at Gabriel Dumont Institute’s Saskatoon, Regina and Prince Albert centres.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Administering institute', value: 'Gabriel Dumont Institute (with USask, URegina & Saskatchewan Advanced Education)' },
      { label: 'Coverage', value: '100% of tuition and required university fees across all 4 years of the B.Ed.' },
      { label: 'Study centres', value: 'Saskatoon (USask), Regina (URegina) and Prince Albert' },
      { label: 'Early deadlines', value: '1 February (Saskatoon) · 15 February (Regina & Prince Albert)' },
    ],
    sections: [
      {
        headingEn: 'Four-year B.Ed. tuition and required-fee sponsorship for Métis candidates',
        bodyEn: 'Through the Saskatchewan Urban Native Teacher Education Program (SUNTEP), the Gabriel Dumont Institute (GDI)—in partnership with Saskatchewan’s Ministry of Advanced Education, the University of Saskatchewan and the University of Regina—sponsors qualified Métis applicants for all tuition and required fees throughout the four-year pre-service Bachelor of Education degree.\n\nBecause SUNTEP covers tuition and mandatory university fees rather than day-to-day living expenses, GDI’s SUNTEP page notes that most SUNTEP students subsidize living expenses through Saskatchewan Student Loans and/or Canada Student Loans while attending university. In addition, GDI Student Services separately administers Gabriel Dumont Scholarship Foundation awards (including SUNTEP-eligible scholarships such as the Affinity Credit Union Scholarship, with annual May 1 and October 1 online deadlines).',
        bullets: [
          'Full sponsorship of four-year B.Ed. tuition and required university fees for qualified Métis students',
          'Delivered in small-cohort centres in Saskatoon, Regina and Prince Albert with Michif and land-based pedagogy',
          'Living expenses typically subsidized via Saskatchewan/Canada student loans, with separate GDI Scholarship Foundation awards available online (May 1 & Oct 1 deadlines)',
        ],
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
          'https://gdins.org/student-services/scholarships-bursaries/',
        ],
      },
      {
        headingEn: 'Academic entry averages, screening interviews and early deadlines',
        bodyEn: 'Applicants qualify academically with Grade 12 and at least a 70% average in approved courses for the University of Saskatchewan centre or a 65% average for the University of Regina route, or through Adult/Special admission at age 21 or older (Adult 12 preferred).\n\nEvery candidate completes a screening-committee interview and must submit a criminal record check with a vulnerable sector search for school field placements (regulatory certification inquiries are handled by the Saskatchewan Professional Teachers Regulatory Board, SPTRB). Submit applications ahead of the annual early deadlines—1 February for Saskatoon and 15 February for Regina and Prince Albert—and verify current Métis citizenship/ancestry documentation requirements directly with GDI on gdins.org.',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does SUNTEP sponsorship cover living expenses as well as tuition?',
        answerEn: 'SUNTEP sponsors qualified Métis students for all tuition and required university fees over the four years of pre-service teacher training; most SUNTEP students borrow from Saskatchewan and/or Canada student loans to subsidize living costs, and full-time Métis students can also apply separately for Gabriel Dumont Scholarship Foundation awards.',
        sourceUrls: [
          'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
          'https://gdins.org/student-services/scholarships-bursaries/',
        ],
      },
      {
        questionEn: 'What are SUNTEP’s early admission deadlines across Saskatchewan?',
        answerEn: 'SUNTEP’s published early admission deadlines are 1 February annually for Saskatoon and 15 February annually for Regina and Prince Albert, with ongoing consideration until seats are filled.',
        sourceUrls: ['https://gdins.org/programs-and-courses/what-we-offer/suntep/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['gabriel-dumont-institute'],
    relatedGuideSlugs: ['gabriel-dumont-institute-admission-guide', 'osap-and-provincial-student-aid'],
    sources: [
      {
        label: 'Gabriel Dumont Institute — SUNTEP (Saskatchewan Urban Native Teacher Education Program)',
        url: 'https://gdins.org/programs-and-courses/what-we-offer/suntep/',
      },
      {
        label: 'Gabriel Dumont Institute — Scholarships and Bursaries (Gabriel Dumont Scholarship Foundation)',
        url: 'https://gdins.org/student-services/scholarships-bursaries/',
      },
    ],
    lastVerified: '2026-12-06',
    keywords: ['SUNTEP tuition sponsorship', 'Gabriel Dumont Institute Métis scholarship', 'Saskatchewan Bachelor of Education funding'],
  },
];
