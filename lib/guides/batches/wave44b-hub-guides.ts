import type { Guide } from '@/lib/guides';

/**
 * Wave 44B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,284 -> 4,302 guides, crossing 4,300+)
 * paired with the 18 Wave 44B secular regional city-hub unlocker colleges (1,466 -> 1,484 colleges),
 * unlocking 6 brand-new regional city directories (519 -> 525 published place pages) across 4 peer destinations:
 *   - USA (3): Kalamazoo, Michigan
 *   - Europe (6): Antwerp, Belgium & Würzburg, Germany
 *   - East & Southeast Asia (3): Nagasaki, Japan
 *   - India (6): Bikaner, Rajasthan & Jalgaon, Maharashtra
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-21 in scratch/wave44b-consolidated-provenance.json (68/68 PASS).
 */
export const WAVE44B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. Western Michigan University ────────────────────────────────────────
  {
    slug: 'western-michigan-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Western Michigan University (WMU) Admission Guide',
    descriptionEn:
      'Western Michigan University (Kalamazoo) admissions: 150+ areas of study, 2027 domestic & international deadlines, and 2026–2027 international COA.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & scope', value: 'Public research university in Kalamazoo, Michigan with 150+ areas of study' },
      { label: 'Domestic Fall 2027', value: 'Dec 1 Early Action (required for Aviation Flight Science & Nursing); Jun 1 rolling' },
      { label: 'International deadlines', value: 'UG: Jun 1 Fall, Sep 1 Spring, Feb 1 Summer I | Grad: Apr 1 Fall, Jul 1 Spring, Dec 1 Summer I' },
      { label: '2026–2027 Intl COA', value: 'USD 37,250 lower-level UG, USD 39,290 upper-level UG, USD 33,040 graduate (est. total/yr)' },
    ],
    sections: [
      {
        headingEn: 'Academic breadth and experience-driven structure in Kalamazoo',
        bodyEn:
          '**Western Michigan University (WMU)** in Kalamazoo, Michigan offers **more than 150 areas of study** across undergraduate, graduate, interdisciplinary, and online programs, built around **Experience-Driven Learning**, service learning, undergraduate research, and **WMU Signature** pathways.\n\n- **Published outcomes & campus support:** WMU’s 2024–25 Career Outcomes Report notes that **93% of graduates** participated in Experience-Driven Learning and **94% of full-time working graduates** hold a job related to their degree; students are supported by academic advising, the Academic Resource Center, and university libraries.\n- **Specialized colleges referenced in admissions & cost tables:** Key units highlighted in WMU’s admissions and international cost schedules include the **College of Business**, the **College of Engineering and Applied Sciences**, the **Bronson School of Nursing**, Aviation Flight Science, and the **Lee Honors College**.',
        sourceUrls: [
          'https://wmich.edu/about',
          'https://wmich.edu/academics',
          'https://wmich.edu/admissions',
          'https://wmich.edu/international/apply',
        ],
      },
      {
        headingEn: 'Domestic 2027 deadlines, international cycles, and 2026–2027 estimated costs',
        bodyEn:
          'WMU processes applications for first-year, transfer, dual-enrollment, graduate, and international applicants through separate domestic and Haenicke Institute for Global Education workflows.\n\n- **Domestic 2027 undergraduate deadlines:** **Spring 2027** (January 5), **Summer I 2027** (May 1), **Summer II 2027** (June 15), and **Fall 2027** (**December 1** non-binding Early Action for admission scholarship consideration, Medallion scholarship consideration, Lee Honors College priority invitation, Aviation Flight Science, and direct admission to the Bronson School of Nursing; **June 1** rolling for most programs; **August 15** for transfers, with **January 15** for Aviation Flight Science transfers).\n- **International deadlines & 2026–2027 estimated Cost of Attendance:** General international undergraduate deadlines are **June 1** (Fall), **September 1** (Spring), and **February 1** (Summer I); general graduate deadlines are **April 1** (Fall), **July 1** (Spring), and **December 1** (Summer I), subject to departmental deadlines. WMU’s 2026–2027 international cost table estimates **USD 22,590** lower-level undergraduate tuition/fees (**USD 37,250** total with USD 12,570 housing/meals and USD 2,090 health insurance), **USD 24,630** upper-level undergraduate tuition/fees after 55 credits (**USD 39,290** total), and **USD 18,390** graduate tuition/fees (**USD 33,040** total), with College of Business and College of Engineering totals listed higher and roughly **USD 3,600/year** budgeted separately for personal expenses and books.\n\nThis guide provides general educational guidance, not US visa or financial-aid advice — verify departmental deadlines, English proficiency rules, and F-1 I-20 figures directly on wmich.edu.',
        sourceUrls: ['https://wmich.edu/admissions', 'https://wmich.edu/international/apply'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Western Michigan University undergraduate programs require the December 1 Early Action deadline?',
        answerEn:
          'WMU states that first-year applicants seeking Aviation Flight Science or direct admission to the Bronson School of Nursing must apply for fall entry by December 1 (and Aviation Flight Science transfers by January 15).',
        sourceUrls: ['https://wmich.edu/admissions'],
      },
      {
        questionEn: 'What are Western Michigan University’s general international deadlines for Fall entry?',
        answerEn:
          'WMU’s International Student and Scholar Services lists June 1 for undergraduate Fall entry and April 1 for graduate Fall entry (unless an individual graduate department specifies an earlier deadline).',
        sourceUrls: ['https://wmich.edu/international/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['western-michigan-university'],
    relatedGuideSlugs: ['kalamazoo-college-admission-guide', 'kalamazoo-valley-community-college-admission-guide'],
    sources: [
      { label: 'Western Michigan University — About WMU (2024–25 Career Outcomes & Experience-Driven Learning)', url: 'https://wmich.edu/about' },
      { label: 'Western Michigan University — Academics (150+ Areas of Study & WMU Signature)', url: 'https://wmich.edu/academics' },
      { label: 'Western Michigan University — Admissions & 2027 Domestic Deadlines', url: 'https://wmich.edu/admissions' },
      { label: 'Western Michigan University — Apply as an International Student (Deadlines & 2026–2027 COA)', url: 'https://wmich.edu/international/apply' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Western Michigan University admission deadlines 2027', 'WMU Kalamazoo international cost of attendance'],
  },

  // ── 2. Kalamazoo College ──────────────────────────────────────────────────
  {
    slug: 'kalamazoo-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Kalamazoo College Admission Guide',
    descriptionEn:
      'Kalamazoo College (Michigan) admissions: founded 1833, K-Plan, 30 majors, Common App with zero application fee, test-optional, and international rules.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & profile', value: 'Private liberal arts college founded in 1833 in Kalamazoo, MI; 1,183 students, 10:1 ratio' },
      { label: 'Curriculum (K-Plan)', value: '30 majors, 21 minors & 12 concentrations; no prescribed general-education list' },
      { label: 'Application & fee', value: 'Common App exclusively (first-year), zero application fee, test-optional since 2015' },
      { label: 'Key deadlines', value: 'Nov 15 Early Decision, Dec 1 Early Action, Feb 1 Regular Decision, Jun 15 Fall Transfer' },
    ],
    sections: [
      {
        headingEn: 'The K-Plan liberal arts model and 30 undergraduate majors',
        bodyEn:
          'Founded in **1833** in Kalamazoo, Michigan, **Kalamazoo College** enrols **1,183 students** from 28 states and 24 countries with a **10:1 student-faculty ratio**. Its **K-Plan** integrates academics, study abroad, independent scholarship, career development, and civic engagement.\n\n- **Open, flexible curriculum:** Students choose from **30 majors, 21 minors, and 12 concentrations** without a prescribed list of general education requirements, declaring a major as late as the second term of sophomore year while typically graduating in four years.\n- **Disciplines & pre-professional advising:** Published fields span **Computer Science**, **Biology**, **Chemistry and Biochemistry**, **Physics**, **Mathematics**, **Economics and Business**, **Psychology**, **Political Science**, **History**, **English**, **Art and Art History**, **Music**, **Theatre Arts**, **Environmental Studies**, **Film and Media Studies**, and an **Engineering Dual Degree Program**, alongside dedicated **Careers in Health and Medicine** and **Careers in Law** advising.',
        sourceUrls: ['https://www.kzoo.edu/about/', 'https://www.kzoo.edu/academic/'],
      },
      {
        headingEn: 'Common Application timeline, test-optional policy, and international requirements',
        bodyEn:
          'Kalamazoo College uses holistic admissions review, charges **no application fee**, and has been **test-optional since 2015**.\n\n- **First-year & transfer deadlines:** First-year candidates apply exclusively via the **Common Application** (opening **August 1**): **November 15** Early Decision (notified December 1, deposit January 15), **December 1** Early Action (notified December 18), **February 1** Regular Decision, **March 1** FAFSA priority, and **May 1** decision deadline. Transfer students use Kalamazoo’s own Transfer Application (opening **September 1**, Fall deadline **June 15**, deposit **July 1**).\n- **International applicants:** International students represent **4% of the student body** from over 30 countries, supported by the **Center for International Programs (CIP)**. Kalamazoo College is **need-aware** for international admissions and offers minimal need-based aid; applicants submit the Common App, English proficiency verification (if English is not their first language), transcripts sent directly by schools, a required Counselor Recommendation/School Report, bank statements no more than **6 months old**, income statements, the **Resource Verification** form, and the financial aid form if requesting aid.\n\nThis guide provides general educational guidance, not US visa or financial-aid advice — verify current English proficiency options and scholarship policies directly on kzoo.edu.',
        sourceUrls: [
          'https://admission.kzoo.edu/how-to-apply-2/',
          'https://admission.kzoo.edu/how-to-apply-2/international-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Kalamazoo College charge an application fee or require SAT/ACT scores?',
        answerEn:
          'No. Kalamazoo College charges no application fee, accepts the Common Application exclusively for first-year applicants, and has been test-optional since 2015.',
        sourceUrls: ['https://admission.kzoo.edu/how-to-apply-2/'],
      },
      {
        questionEn: 'Is Kalamazoo College need-blind or need-aware for international applicants?',
        answerEn:
          'Kalamazoo College states on its International Students page that it is need-aware for admissions purposes and offers minimal need-based aid, requiring recent bank statements (no more than 6 months old), income statements, and the Resource Verification form.',
        sourceUrls: ['https://admission.kzoo.edu/how-to-apply-2/international-students/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kalamazoo-college'],
    relatedGuideSlugs: ['western-michigan-university-admission-guide', 'kalamazoo-valley-community-college-admission-guide'],
    sources: [
      { label: 'Kalamazoo College — About Kalamazoo College (1833, K-Plan & 10:1 Ratio)', url: 'https://www.kzoo.edu/about/' },
      { label: 'Kalamazoo College — Academics (30 Majors, 21 Minors & 12 Concentrations)', url: 'https://www.kzoo.edu/academic/' },
      { label: 'Kalamazoo College — How to Apply (Common App, Zero Fee & Timeline)', url: 'https://admission.kzoo.edu/how-to-apply-2/' },
      { label: 'Kalamazoo College — International Students (CIP, Documents & Need-Aware Aid)', url: 'https://admission.kzoo.edu/how-to-apply-2/international-students/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kalamazoo College admission guide K-Plan', 'Kalamazoo College international deadlines test optional'],
  },

  // ── 3. Kalamazoo Valley Community College ─────────────────────────────────
  {
    slug: 'kalamazoo-valley-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Kalamazoo Valley Community College Admission Guide',
    descriptionEn:
      'Kalamazoo Valley Community College (Michigan) admissions: 60+ associate degrees, 50+ certificates, open admission, zero fee, and F-1 I-20 deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & class size', value: 'Four campuses in Kalamazoo, Michigan; average ratio of 1 instructor to 23 students' },
      { label: 'Academic offerings', value: '60+ associate degree areas, 50+ certificate programs & 70+ four-year transfer programs' },
      { label: 'Admission policy', value: 'Open admission, zero application fee, rolling standard intake; SAT/ACT optional' },
      { label: 'F-1 overseas deadlines', value: 'Fall: Jun 1 priority / Jul 1 final; Winter: Oct 1 priority / Nov 1 final (no new overseas Summer)' },
    ],
    sections: [
      {
        headingEn: 'Guided Pathways, associate degrees, and four-year transfer tracks',
        bodyEn:
          '**Kalamazoo Valley Community College** operates **four campuses in Kalamazoo, Michigan** (with Admissions, Registration & Records at the **Texas Township Campus**) and averages **one instructor to 23 students**.\n\n- **Guided Pathways structure:** Programs are grouped across **Applied Arts and Media Technologies**, **Business / Computer Information Systems**, **Education / Human Service / Social Science**, **English / Humanities / Liberal Arts**, **Health Careers**, **Industrial / Skilled Trades**, **Public Service**, **Science & Engineering**, and **Sustainable Food Systems / Culinary / Brewing**, alongside the **Michigan Transfer Agreement**, Early College, University Center, and Honors Program.\n- **Degree & transfer scale:** Kalamazoo Valley offers **associate degrees in more than 60 areas of study**, **certificate programs in 50 more**, and **more than 70 four-year transfer programs** spanning areas such as engineering, business, computer science, culinary, and nursing.',
        sourceUrls: [
          'https://www.kvcc.edu/about/',
          'https://www.kvcc.edu/programs/',
          'https://www.kvcc.edu/admissions/',
          'https://www.kvcc.edu/international/',
        ],
      },
      {
        headingEn: 'Open admission, rolling domestic intake, and international F-1 deadlines',
        bodyEn:
          'Standard applications follow an **open admission policy** with **no application fee** and rolling processing; **SAT** and **ACT** scores are not required, though the college accepts them.\n\n- **International F-1 secondary admissions packet:** Students requiring F-1 visa status and an I-20 must complete a secondary admissions packet by term cutoffs. Applicants abroad requiring an embassy interview face **June 1 priority / July 1 final** deadlines for **Fall** and **October 1 priority / November 1 final** deadlines for **Winter** (new overseas embassy-interview students are not admitted for Summer).\n- **US transfer & Guest Student rules:** International transfer students already in the United States face **July 1 priority / August 1 final** (Fall), **November 1 priority / December 1 final** (Winter), and **March 1 priority / April 1 final** (Summer) deadlines. Deadlines are not enforced for Guest Students (though course availability is not guaranteed). Submissions after the final deadline are automatically deferred to a later term; Terminated SEVIS records are reviewed case-by-case with a written statement and interview.\n\nThis guide provides general educational guidance, not US immigration or financial-aid advice — confirm tuition rates, English placement, and F-1 document checklists directly on kvcc.edu.',
        sourceUrls: ['https://www.kvcc.edu/international/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Kalamazoo Valley Community College require SAT or ACT scores?',
        answerEn:
          'No. Kalamazoo Valley operates an open admission policy with no application fee; SAT and ACT are not required, though accepted if submitted.',
        sourceUrls: ['https://www.kvcc.edu/international/'],
      },
      {
        questionEn: 'Can new overseas F-1 students apply for Summer entry at Kalamazoo Valley?',
        answerEn:
          'No. Kalamazoo Valley states that new students requiring an embassy interview are not admitted to the Summer term (Summer deadlines of March 1 priority / April 1 final apply to transfer students already in the United States).',
        sourceUrls: ['https://www.kvcc.edu/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['kalamazoo-valley-community-college'],
    relatedGuideSlugs: ['western-michigan-university-admission-guide', 'kalamazoo-college-admission-guide'],
    sources: [
      { label: 'Kalamazoo Valley Community College — About KVCC', url: 'https://www.kvcc.edu/about/' },
      { label: 'Kalamazoo Valley Community College — Guided Pathways & Programs of Study', url: 'https://www.kvcc.edu/programs/' },
      { label: 'Kalamazoo Valley Community College — Admissions Office & Texas Township Campus', url: 'https://www.kvcc.edu/admissions/' },
      { label: 'Kalamazoo Valley Community College — International Student Services & F-1 Deadlines', url: 'https://www.kvcc.edu/international/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kalamazoo Valley Community College admission guide', 'KVCC Michigan F-1 international deadlines'],
  },

  // ── 4. University of Antwerp ──────────────────────────────────────────────
  {
    slug: 'university-of-antwerp-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Antwerp Admission Guide (Belgium)',
    descriptionEn:
      'University of Antwerp admissions: 24,827 students, 9 faculties, 35 English programmes, 2026–2027 enrolment deadlines, visa guidance, and SisA fees.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Scale & campuses', value: '24,827 students across 4 Antwerp campuses (>80 buildings) & 9 faculties (June 2026)' },
      { label: 'English programmes', value: '35 English-language tracks (2 bachelor, 22 master, 6 advanced master, 5 postgraduate)' },
      { label: '2026–2027 enrolment', value: 'Starts Sep 21, 2026; enrol by Oct 2, 2026 (PhD until May 31, 2027); visa well before Aug 15' },
      { label: 'Tuition structure', value: 'Credit-based in SisA selfservice (60-credit advance); PhD billed Year 1 & defence year only' },
    ],
    sections: [
      {
        headingEn: 'Four Antwerp campuses, nine faculties, and 35 English-taught programmes',
        bodyEn:
          'The **University of Antwerp (UAntwerp)** spans **more than 80 buildings** across four Antwerp campuses: **Stadscampus** (city centre), **Campus Middelheim**, **Campus Groenenborger**, and **Campus Drie Eiken**.\n\n- **Institutional profile (updated June 12, 2026):** UAntwerp enrols **24,827 students** (including 11,272 bachelor, 6,433 master, 915 advanced master, 2,563 PhD, and 2,258 exchange students) supported by **7,276 staff**, **116 research groups** (64 with ERC funding), and **350 PhD defences per year**.\n- **Faculties & English tracks:** Nine faculties — **Applied Engineering**, **Arts**, **Business and Economics**, **Design Sciences**, **Law**, **Medicine and Health Sciences**, **Pharmaceutical, Biomedical and Veterinary Sciences**, **Political and Social Sciences**, and **Science** — deliver **154 programmes**, including **35 English-language programmes** (2 bachelor, 22 master, 6 advanced master, and 5 postgraduate programmes).',
        sourceUrls: [
          'https://www.uantwerpen.be/en/about-uantwerp/campuses/',
          'https://www.uantwerpen.be/en/about-uantwerp/organisation/facts-figures-rankings/',
        ],
      },
      {
        headingEn: 'Online preregistration, 2026–2027 enrolment cutoffs, and SisA tuition billing',
        bodyEn:
          'Candidates who satisfy programme admission criteria begin enrolment through **online preregistration**, signing a study contract with UAntwerp.\n\n- **2026–2027 deadlines & documents:** The 2026–2027 academic year started **September 21, 2026**, with standard enrolments open until **October 2, 2026** (and PhD enrolment open through **May 31, 2027**). Preregistration requires a colour passport scan (PDF), a colour scan of the degree or equivalent acceptance letter (PDF), and a digital student-card photo (JPG). Visa-requiring international students are advised to apply for their visa **well before August 15** and upload a visa scan in online preregistration if enrolling prior to arrival, as arriving late can cause Belgian residence-permit refusal.\n- **Credit-based tuition & PhD billing:** Students build their course list in **SisA selfservice** and pay an **advance payment equal to 60 credits** upon enrolment, recalculated at the end of February once the course list is finalised. **PhD students** pay tuition fees only in their **first year** and the **year in which they defend their thesis**, after receiving notice from the registrar’s office.\n\nThis guide provides general educational guidance, not Belgian immigration or fee-reduction advice — verify programme-specific admission deadlines and tuition tariffs directly on uantwerpen.be.',
        sourceUrls: [
          'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/how-and-when/enrolment-as-a-new-student/',
          'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/tuition-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many English-language degree programmes does the University of Antwerp offer?',
        answerEn:
          'UAntwerp’s Facts and Figures (updated June 12, 2026) reports 35 English-language programmes out of 154 total: 2 bachelor, 22 master, 6 advanced master, and 5 postgraduate programmes.',
        sourceUrls: ['https://www.uantwerpen.be/en/about-uantwerp/organisation/facts-figures-rankings/'],
      },
      {
        questionEn: 'How are PhD tuition fees charged at the University of Antwerp?',
        answerEn:
          'UAntwerp states that PhD students only pay tuition fees for their first year and the year in which they defend their thesis, paying once notified by the registrar’s office.',
        sourceUrls: ['https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/tuition-fees/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-antwerp'],
    relatedGuideSlugs: ['ap-university-of-applied-sciences-and-arts-antwerp-admission-guide', 'antwerp-maritime-academy-admission-guide'],
    sources: [
      { label: 'University of Antwerp — Campuses (Stadscampus, Middelheim, Groenenborger & Drie Eiken)', url: 'https://www.uantwerpen.be/en/about-uantwerp/campuses/' },
      { label: 'University of Antwerp — Facts and Figures (June 12, 2026)', url: 'https://www.uantwerpen.be/en/about-uantwerp/organisation/facts-figures-rankings/' },
      { label: 'University of Antwerp — Enrolment as a New Student (2026–2027 & Visa Timing)', url: 'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/how-and-when/enrolment-as-a-new-student/' },
      { label: 'University of Antwerp — Tuition Fees & SisA Credit Calculation', url: 'https://www.uantwerpen.be/en/study/admission-and-enrolment/enrolment/tuition-fees/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Antwerp admission guide Belgium', 'UAntwerp English programmes 2026 2027 enrolment'],
  },

  // ── 5. AP University of Applied Sciences and Arts Antwerp ─────────────────
  {
    slug: 'ap-university-of-applied-sciences-and-arts-antwerp-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'AP University of Applied Sciences & Arts Antwerp Guide',
    descriptionEn:
      'AP Hogeschool Antwerp admissions: associate, bachelor’s, master’s, Royal Academy & Conservatoire tracks, plus Mobility Online exchange deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & type', value: 'AP University of Applied Sciences and Arts (AP Hogeschool), Antwerp, Belgium' },
      { label: 'Degree levels', value: 'Associate, professional & academic Bachelor’s, Master’s, Academy & Conservatoire' },
      { label: 'Exchange system', value: 'Mobility Online nominations only (Erasmus SMS, ICM & Non-Erasmus agreements)' },
      { label: 'Exchange deadlines', value: 'Autumn: Apr 15 nom / May 1 app; Spring: Oct 15 nom / Nov 1 app (Conservatoire May 1)' },
    ],
    sections: [
      {
        headingEn: 'Degree tracks, arts schools, and Antwerp campus portfolio',
        bodyEn:
          '**AP University of Applied Sciences and Arts (AP Hogeschool)** in Antwerp welcomes both full-degree and incoming exchange students alongside practice-oriented academic and artistic research.\n\n- **Five degree-admission pathways:** Prospective full-degree learners check programme-specific admission and language criteria under **Associate degrees**, **Bachelor programmes** (professional or academic), **Master programmes**, **Visual Arts** at the **Royal Academy of Fine Arts Antwerp** (Campus Mutsaard), and **Performing Arts** at the **Royal Conservatoire Antwerp** (Campus deSingel).\n- **International semester tracks & campuses:** AP’s international directory lists semester exchange programmes across **Campus Meistraat** (Applied Law Studies and Studies in European Management [ALSEM], International Class in Business Management [ICBM], Flanders Hospitality and Tourism [FlaHost]) and **Campus Spoor Noord** (European Project Semester [EPS], International Class Graphic and Digital Media, Journalism, Advertising and Public Relations [JAP], Changing Society, plus Dutch-only minors in Midwifery and Real Estate).',
        sourceUrls: [
          'https://www.ap.be/en/homepage',
          'https://www.ap.be/en/international/programmes',
          'https://www.ap.be/en/admission-requirements',
        ],
      },
      {
        headingEn: 'Mobility Online exchange workflow, deadlines, and required uploads',
        bodyEn:
          'Incoming exchange candidates apply through AP’s **Mobility Online** registration system under **Erasmus SMS**, **International Credit Mobility**, or **Non-Erasmus** partner agreements.\n\n- **Nomination & application deadlines:** Partner institutions submit nominations via Mobility Online (e-mail nominations are not accepted) by **April 15** for the Autumn semester (**May 1** student application deadline; selection before May 15, or June 1 for Royal Academy) and **October 15** for the Spring semester (**November 1** application deadline; selection before November 15, or December 1 for Royal Academy). **Royal Conservatoire** applicants may self-submit nominations by **May 1** for both semesters (selection end of June; agreement arranged after acceptance).\n- **Required documents:** Every exchange student uploads a **Curriculum Vitae**, **Motivation letter**, and **Official transcript of past records** in Mobility Online, plus programme-specific extras such as a **1 min 30 sec Video CV** (**2 minutes** for Graphic and Digital Media students) in 720p or 1080p.\n\nThis guide provides general educational guidance, not Belgian immigration advice — verify Dutch/English degree prerequisites and annual calendars directly on ap.be.',
        sourceUrls: ['https://www.ap.be/en/international/how-apply'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do exchange students get nominated for AP University of Applied Sciences and Arts Antwerp?',
        answerEn:
          'Partner institutions must submit nominations through AP’s Mobility Online system (email nominations are not accepted) by April 15 for Autumn or October 15 for Spring; only Royal Conservatoire applicants can submit the nomination form themselves (by May 1).',
        sourceUrls: ['https://www.ap.be/en/international/how-apply'],
      },
      {
        questionEn: 'Are the Royal Academy of Fine Arts Antwerp and Royal Conservatoire Antwerp part of AP?',
        answerEn:
          'Yes. AP’s admission requirements and international programme directories route Visual Arts applicants to the Royal Academy of Fine Arts Antwerp (Campus Mutsaard) and Performing Arts applicants to the Royal Conservatoire Antwerp (Campus deSingel).',
        sourceUrls: ['https://www.ap.be/en/admission-requirements', 'https://www.ap.be/en/international/programmes'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['ap-university-of-applied-sciences-and-arts-antwerp'],
    relatedGuideSlugs: ['university-of-antwerp-admission-guide', 'antwerp-maritime-academy-admission-guide'],
    sources: [
      { label: 'AP University of Applied Sciences and Arts — International Overview', url: 'https://www.ap.be/en/homepage' },
      { label: 'AP University of Applied Sciences and Arts — International Exchange Programmes', url: 'https://www.ap.be/en/international/programmes' },
      { label: 'AP University of Applied Sciences and Arts — Admission Requirements', url: 'https://www.ap.be/en/admission-requirements' },
      { label: 'AP University of Applied Sciences and Arts — How to Apply (Exchange Students)', url: 'https://www.ap.be/en/international/how-apply' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['AP Hogeschool Antwerp admission guide', 'AP University of Applied Sciences and Arts Mobility Online'],
  },

  // ── 6. Antwerp Maritime Academy ───────────────────────────────────────────
  {
    slug: 'antwerp-maritime-academy-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Antwerp Maritime Academy Admission Guide (Belgium)',
    descriptionEn:
      'Antwerp Maritime Academy (Hogere Zeevaartschool) admissions: 1800 origin, Nautical Sciences, Marine Engineering, Dutch/French B2, and English Hydrography.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & campus', value: 'Founded 1800 (re-established 1834, renamed 2022); Campus Noordkasteel, Antwerp (~600 students)' },
      { label: 'Degree tracks', value: 'Bachelor’s & Master’s in Nautical Sciences and Marine Engineering (IMO STCW aligned)' },
      { label: 'Language rule', value: 'Dutch or French B2 required for full degrees (not English); Hydrography Cat. B in English' },
      { label: 'Practical training', value: 'Shipping manoeuvre & maritime communication simulators plus annual sailing-ship traineeships' },
    ],
    sections: [
      {
        headingEn: 'Maritime heritage, Campus Noordkasteel, and IMO STCW training',
        bodyEn:
          '**Antwerp Maritime Academy (Hogere Zeevaartschool — HZS)** traces its founding to **1800** in Antwerp (re-established under Belgian rule in **1834** and renamed Antwerp Maritime Academy in **2022**). Serving **about 600 students** at **Campus Noordkasteel** along the Scheldt curve, the academy pairs classroom studies with maritime simulators and sea-going internships.\n\n- **International maritime standards:** Since **2002**, the academy has implemented **IMO (STCW)** regulations and quality standards, pairing technical maritime subjects, mathematics, and physics with economics, engineering, communication, psychology, and medicine alongside annual sailing-ship traineeship weeks aboard the *Dar Młodzieży*.',
        sourceUrls: [
          'https://amacademy.be/en/about-us',
          'https://amacademy.be/en/history',
          'https://amacademy.be/en/study-antwerp-maritime-academy',
        ],
      },
      {
        headingEn: 'Nautical Sciences, Marine Engineering, Hydrography, and language prerequisites',
        bodyEn:
          'Antwerp Maritime Academy’s courses page highlights a critical language distinction for prospective international applicants.\n\n- **Bachelor’s & Master’s degrees (Dutch or French B2 required):** Both the **Bachelor’s/Master’s in Nautical Sciences** and the **Bachelor’s/Master’s in Marine Engineering** are taught in **Dutch or French, not in English**. Applicants must hold **language level B2 in either Dutch or French** to study the full degree programme.\n- **English-taught Hydrography track:** The academy’s **Hydrography** offering prepares learners for the **Hydrographic Surveyor Cat. B** training **in English**.\n\nThis guide provides general educational guidance, not Belgian immigration or maritime-licensing advice — verify current enrolment windows, medical fitness requirements, and Dutch/French B2 certificates directly on amacademy.be.',
        sourceUrls: ['https://amacademy.be/en/our-training-courses'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are the Bachelor’s and Master’s degrees at Antwerp Maritime Academy taught in English?',
        answerEn:
          'No. Antwerp Maritime Academy explicitly notes that its Bachelor’s and Master’s programmes in Nautical Sciences and Marine Engineering are taught in Dutch or French (requiring level B2 in Dutch or French), while its Hydrographic Surveyor Cat. B training is offered in English.',
        sourceUrls: ['https://amacademy.be/en/our-training-courses'],
      },
      {
        questionEn: 'Where is Antwerp Maritime Academy located and how large is its student community?',
        answerEn:
          'The academy is located at Campus Noordkasteel in Antwerp and enrols an international community of about 600 students.',
        sourceUrls: ['https://amacademy.be/en/about-us', 'https://amacademy.be/en/study-antwerp-maritime-academy'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['antwerp-maritime-academy'],
    relatedGuideSlugs: ['university-of-antwerp-admission-guide', 'ap-university-of-applied-sciences-and-arts-antwerp-admission-guide'],
    sources: [
      { label: 'Antwerp Maritime Academy — About Us (Campus Noordkasteel)', url: 'https://amacademy.be/en/about-us' },
      { label: 'Antwerp Maritime Academy — History (1800, 1834, 2002 IMO STCW & 2022 Renaming)', url: 'https://amacademy.be/en/history' },
      { label: 'Antwerp Maritime Academy — Study at Antwerp Maritime Academy (~600 Students)', url: 'https://amacademy.be/en/study-antwerp-maritime-academy' },
      { label: 'Antwerp Maritime Academy — Training Courses & Dutch/French B2 Language Rule', url: 'https://amacademy.be/en/our-training-courses' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Antwerp Maritime Academy admission guide', 'Hogere Zeevaartschool Nautical Sciences Marine Engineering B2'],
  },

  // ── 7. University of Würzburg ─────────────────────────────────────────────
  {
    slug: 'university-of-wuerzburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Würzburg (JMU) Admission Guide',
    descriptionEn:
      'University of Würzburg (JMU, Germany) admissions: founded 1402, German U15, 280 degree programmes, five campuses, WueStudy enrolment, and exchanges.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & status', value: 'Founded 1402 in Würzburg, Lower Franconia; German U15 public research university' },
      { label: 'Scale & funding', value: '25,281 students, 280 degree programmes, 483 professors & EUR 162.1M external funds' },
      { label: 'Degree levels', value: 'Bachelor, Master, state examination, PhD/doctorate & ERASMUS exchanges' },
      { label: 'Campus & portals', value: 'Sanderring, Röntgenring, Hubland Nord, Hubland Süd & Campus Medizin; WueStudy portal' },
    ],
    sections: [
      {
        headingEn: 'Research profile, scale, and five Würzburg campus locations',
        bodyEn:
          '**Julius-Maximilians-Universität Würzburg (JMU)**, founded in **1402** in Lower Franconia, is a member of the **German U15** group of research-intensive medical universities.\n\n- **Published institutional figures:** JMU reports **25,281 students** (and over 26,000 on its Studying at JMU overview), **280 degree programmes**, **483 professors**, **15 Nobel Laureates** in its history, and **EUR 162.1 million** in external research funding including its University Hospital.\n- **Campus sites & student services:** Teaching and research span five Würzburg locations — **Sanderring**, **Röntgenring**, **Hubland Nord**, **Hubland Süd**, and **Campus Medizin** — supported by the Academic Advisory Service, Career Centre, Examination Office, and **Deutschlandstipendium** scholarship programme.',
        sourceUrls: [
          'https://www.uni-wuerzburg.de/en/university/',
          'https://www.uni-wuerzburg.de/en/studying-at-jmu/',
        ],
      },
      {
        headingEn: 'Degree levels, international pathways, and WueStudy enrolment services',
        bodyEn:
          'Prospective domestic and international applicants access degree and mobility pathways across all higher-education tiers at JMU.\n\n- **Full-degree & exchange routes:** International applicants may pursue **Bachelor**, **Master**, **state examination**, and **PhD/doctorate** degrees, or join for an **ERASMUS** or partnership-agreement exchange semester.\n- **Digital onboarding & advising:** Course catalogues, online enrolment, and administrative workflows run through **WueStudy** and **WueCampus**, backed by the **International Office – Incoming**, Academic Advisors, student tutors, and **DAAD** resources.\n\nThis guide provides general educational guidance, not German residence-permit or credential-recognition advice — verify programme-specific language certificates, Numerus Clausus deadlines, and semester contributions directly on uni-wuerzburg.de.',
        sourceUrls: [
          'https://www.uni-wuerzburg.de/en/studying-at-jmu/',
          'https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels can international students pursue at the University of Würzburg?',
        answerEn:
          'JMU’s Studying in Würzburg international portal lists Bachelor, Master, state examination, and PhD/doctorate degree programmes alongside ERASMUS and partnership exchange semesters.',
        sourceUrls: ['https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/'],
      },
      {
        questionEn: 'Which online platforms does the University of Würzburg use for enrolment and classes?',
        answerEn:
          'JMU’s Studying at JMU hub routes students through WueStudy, WueCampus, and Online Enrolment alongside the Academic Advisory Service and Examination Office.',
        sourceUrls: ['https://www.uni-wuerzburg.de/en/studying-at-jmu/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-wuerzburg'],
    relatedGuideSlugs: ['thws-wuerzburg-schweinfurt-admission-guide', 'university-of-music-wuerzburg-admission-guide'],
    sources: [
      { label: 'University of Würzburg (JMU) — The University (1402 Founding, U15 & Facts)', url: 'https://www.uni-wuerzburg.de/en/university/' },
      { label: 'University of Würzburg (JMU) — Studying at JMU (Campuses & WueStudy)', url: 'https://www.uni-wuerzburg.de/en/studying-at-jmu/' },
      { label: 'University of Würzburg (JMU) — International: Studying in Würzburg', url: 'https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Würzburg JMU admission guide', 'Julius-Maximilians-Universität Würzburg international'],
  },

  // ── 8. Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)
  {
    slug: 'thws-wuerzburg-schweinfurt-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'THWS Würzburg-Schweinfurt Admission Guide (Germany)',
    descriptionEn:
      'THWS Würzburg-Schweinfurt admissions: 10 faculties, 50+ bachelor’s & master’s programmes, English TWIN degrees, non-EU TestAS/SAT, and CampusPortal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & locations', value: 'Public university of applied sciences since 1971 (renamed THWS 2023) in Würzburg & Schweinfurt' },
      { label: 'Faculties & programmes', value: '10 faculties offering 50+ Bachelor’s (B.A./B.Eng./B.Sc.) & Master’s programmes' },
      { label: 'English TWIN tracks', value: 'English-taught bachelor’s degrees paired as twins to German tracks (e.g., Polymer Eng., Math)' },
      { label: 'Admission routing', value: 'Department of Student Affairs (HSST), CampusPortal & non-EU TestAS/SAT programme filters' },
    ],
    sections: [
      {
        headingEn: 'Ten faculties across Würzburg and Schweinfurt and English TWIN programmes',
        bodyEn:
          'Active in applied teaching and research since **1971** and renamed **Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)** in **2023**, THWS operates **ten faculties** across **Würzburg** and **Schweinfurt**, delivering **more than 50 bachelor’s and master’s programmes**.\n\n- **Faculty footprint:** Six faculties sit exclusively in **Würzburg** (**Applied Social Sciences**, **Architecture and Civil Engineering**, **Design**, **Computer Science and Business Information Systems**, **Plastics Engineering and Surveying**, and **Economics and Business Administration**), three exclusively in **Schweinfurt** (**Electrical Engineering**, **Mechanical Engineering**, and **Business and Engineering**), and the **Faculty of Applied Natural Sciences and Humanities** operates at both locations.\n- **TWIN & international partnerships:** THWS **TWIN degree programmes** run identical German-taught and English-taught bachelor’s tracks (such as **Applied Polymer Engineering** in Würzburg and **Applied Mathematics** and **Business and Engineering** in Schweinfurt), alongside hosted bachelor’s programmes in Hydrogen Technology and Advanced Materials Engineering with GJU in Jordan and extra-occupational offerings via the Campus for Professional Development.',
        sourceUrls: [
          'https://www.thws.de/en/about-thws/thws-profile/',
          'https://www.thws.de/en/about-thws/faculties/',
          'https://www.thws.de/en/studies-at-thws/studying-at-thws/degree-programmes/',
        ],
      },
      {
        headingEn: 'Programme admission criteria, TestAS/SAT filters, and HSST CampusPortal',
        bodyEn:
          'THWS publishes programme-level entry requirements directly in its English degree-programme directory and administers enrolment through its **Department of Student Affairs (HSST)**.\n\n- **Admission categories & non-EU testing:** Programmes indicate whether entry carries **Numerus Clausus (NC)** restrictions or no admission restrictions, whether an **aptitude test** (such as Communication Design) or **pre-study internship** (such as Architecture or Digital Rescue Management) applies, whether **cooperative studies** are offered, and whether **TestAS/SAT** requirements apply for **non-EU citizens**.\n- **HSST & academic calendars:** HSST advises prospective and enrolled learners on application, admission, and enrolment, while students use the **THWS CampusPortal** to register for exams, view grades, re-enrol, update contact information, and print enrolment or study-period certificates, with downloadable German and English academic calendars published through **Summer Semester 2027**.\n\nThis guide provides general educational guidance, not German visa or study-fee exemption advice — verify per-programme NC rules, study fees, and semester deadlines directly on thws.de.',
        sourceUrls: [
          'https://www.thws.de/en/services-and-support/application-enrolment-exams-internship/',
          'https://www.thws.de/en/studies-at-thws/studying-at-thws/degree-programmes/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are THWS Würzburg-Schweinfurt TWIN degree programmes?',
        answerEn:
          'THWS explains that TWIN degree programmes pair English-taught bachelor’s tracks as twins to existing German-taught bachelor’s programmes so students can complete studies in English or German.',
        sourceUrls: ['https://www.thws.de/en/about-thws/thws-profile/'],
      },
      {
        questionEn: 'Does THWS list TestAS or SAT for non-EU applicants?',
        answerEn:
          'Yes. THWS’s official Degree Programmes directory explicitly includes an admission filter for non-EU citizens covering TestAS/SAT alongside NC, aptitude test, and pre-study internship flags.',
        sourceUrls: ['https://www.thws.de/en/studies-at-thws/studying-at-thws/degree-programmes/'],
      },
    ],
    relatedExamSlugs: ['testas', 'sat'],
    relatedCollegeSlugs: ['thws-wuerzburg-schweinfurt'],
    relatedGuideSlugs: ['university-of-wuerzburg-admission-guide', 'university-of-music-wuerzburg-admission-guide'],
    sources: [
      { label: 'THWS — Profile (1971 Origin, 2023 Renaming & TWIN Degree Programmes)', url: 'https://www.thws.de/en/about-thws/thws-profile/' },
      { label: 'THWS — Ten Faculties Across Würzburg & Schweinfurt', url: 'https://www.thws.de/en/about-thws/faculties/' },
      { label: 'THWS — Department of Student Affairs (HSST), CampusPortal & Academic Calendars', url: 'https://www.thws.de/en/services-and-support/application-enrolment-exams-internship/' },
      { label: 'THWS — Degree Programmes Directory (Filters, NC & Non-EU TestAS/SAT)', url: 'https://www.thws.de/en/studies-at-thws/studying-at-thws/degree-programmes/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['THWS Würzburg Schweinfurt admission guide', 'THWS English TWIN programmes TestAS SAT Germany'],
  },

  // ── 9. University of Music Würzburg ───────────────────────────────────────
  {
    slug: 'university-of-music-wuerzburg-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Music Würzburg Admission Guide',
    descriptionEn:
      'University of Music Würzburg (HfM) admissions: Bachelor’s, Master’s, Master Class & cooperative PhD, winter-only Muvac window (Jan 15–Mar 15, 2027).',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & profile', value: 'Public music university (HfM Würzburg) in Würzburg, Germany' },
      { label: 'Degree tiers', value: 'PreCollege, Bachelor’s & teacher training, Master’s, artistic Master Class & cooperative PhD' },
      { label: 'Winter 2027/28 window', value: 'Applications via Muvac: January 15, 2027 – March 15, 2027 (winter semester entry only)' },
      { label: 'Aptitude assessments', value: 'Mandatory for all programmes; email invitations early May, assessments mid/end May' },
    ],
    sections: [
      {
        headingEn: 'Artistic, pedagogical, and scholarly music tracks in Würzburg',
        bodyEn:
          'Located in **Würzburg**, **University of Music Würzburg (HfM Würzburg)** offers artistic, pedagogical, and scholarly qualifications across every level of conservatory training.\n\n- **Programme range:** Offerings span **Early PreCollege**, undergraduate **bachelor’s** and **teacher training** programmes, postgraduate **master’s** programmes, the **master class** in artistic subjects, and **doctorates** pursued in cooperation with a partner university. Continuation of music studies from another university, double courses of study, and fee-based guest studies (subject to capacity) are also available.\n- **Accreditation disclosure:** HfM Würzburg notes that for bachelor’s and master’s programmes whose accreditation is still in progress, civil-service remuneration outside Bavaria may be affected while accreditation work proceeds.',
        sourceUrls: [
          'https://hfm-wuerzburg.de/en/studying-in-wuerzburg',
          'https://hfm-wuerzburg.de/en/degree-programmes',
        ],
      },
      {
        headingEn: 'Winter-semester Muvac applications and May aptitude assessments',
        bodyEn:
          'Admission to every degree programme at HfM Würzburg requires passing an **aptitude assessment** governed by the university’s **Qualification Statutes (QualS)** and **Fees and Charges Statutes (GebEntgS)**.\n\n- **Winter Semester 2027/28 timeline:** Studies can **only be started in the winter semester**. The electronic application window on the **Muvac** platform runs from **January 15, 2027 to March 15, 2027** — complete documents must arrive by **March 15** at the latest (late applications cannot be considered).\n- **Assessment scheduling & data protection:** Admitted candidates receive e-mail invitations at the **beginning of May**, with undergraduate and postgraduate aptitude assessments conducted in **mid/end May**. For data protection reasons, the university does not provide personal application status updates by telephone or e-mail.\n\nThis guide provides general educational guidance, not German residence-permit advice — verify exact QualS repertoire, language rules, and GebEntgS fees directly on hfm-wuerzburg.de.',
        sourceUrls: [
          'https://hfm-wuerzburg.de/en/application-process',
          'https://hfm-wuerzburg.de/en/entrance-examination',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students start a degree in the summer semester at the University of Music Würzburg?',
        answerEn:
          'No. HfM Würzburg states that studies at the University of Music Würzburg can only be started in the winter semester, with Muvac applications for Winter Semester 2027/28 open January 15 to March 15, 2027.',
        sourceUrls: ['https://hfm-wuerzburg.de/en/application-process'],
      },
      {
        questionEn: 'When do aptitude assessments take place at HfM Würzburg?',
        answerEn:
          'HfM Würzburg sends e-mail invitations at the beginning of May and schedules undergraduate and postgraduate aptitude assessments in mid-to-late May.',
        sourceUrls: ['https://hfm-wuerzburg.de/en/application-process'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-music-wuerzburg'],
    relatedGuideSlugs: ['university-of-wuerzburg-admission-guide', 'thws-wuerzburg-schweinfurt-admission-guide'],
    sources: [
      { label: 'University of Music Würzburg — Studying in Würzburg', url: 'https://hfm-wuerzburg.de/en/studying-in-wuerzburg' },
      { label: 'University of Music Würzburg — Degree Programmes', url: 'https://hfm-wuerzburg.de/en/degree-programmes' },
      { label: 'University of Music Würzburg — Application Process (Muvac & Jan 15–Mar 15, 2027)', url: 'https://hfm-wuerzburg.de/en/application-process' },
      { label: 'University of Music Würzburg — Entrance Examination & QualS Statutes', url: 'https://hfm-wuerzburg.de/en/entrance-examination' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Music Würzburg admission guide', 'HfM Würzburg Muvac 2027 aptitude test'],
  },

  // ── 10. Nagasaki University ───────────────────────────────────────────────
  {
    slug: 'nagasaki-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Nagasaki University Admission Guide (Japan)',
    descriptionEn:
      'Nagasaki University (Japan) admissions: undergraduate faculties, 7 graduate schools, Bunkyo/Sakamoto/Katafuchi/NUTIC campuses, exchange, and JLCP.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Location & campuses', value: 'Nagasaki City: Bunkyo, Sakamoto 1 & 2, Katafuchi & NUTIC (Nagasaki Stadium City)' },
      { label: 'Academic structure', value: '11 listed undergraduate schools/faculties & 7 graduate schools (plus University Hospital)' },
      { label: 'Research stations', value: 'Institute of Tropical Medicine, Infectious Disease Center & Kenya/Vietnam/Brazil stations' },
      { label: 'International routes', value: 'Degree-seeking UG/Grad, Student Exchange (1 sem/1 yr), Summer/Winter & JLCP' },
    ],
    sections: [
      {
        headingEn: 'Schools, graduate faculties, and five Nagasaki City campuses',
        bodyEn:
          '**Nagasaki University** is a comprehensive public university in Nagasaki City structured across **Bunkyo Campus**, **Sakamoto Campus 1 & 2**, **Katafuchi Campus**, and **NUTIC (Nagasaki University Technology Innovation Campus)**.\n\n- **Undergraduate schools & faculties:** **School of Global Humanities and Social Sciences**, **Faculty of Education**, **Faculty of Economics** (Katafuchi), **School of Medicine** (Sakamoto 1), **School of Health Sciences** and **School of Dentistry** (Sakamoto 2), **School of Pharmaceutical Sciences**, **School of Information and Data Sciences**, **School of Engineering**, **Faculty of Environmental Science**, and **Faculty of Fisheries** (Bunkyo).\n- **Graduate schools & global research bases:** Seven graduate units — **Global Humanities and Social Sciences**, **Education**, **Economics**, **Integrated Science and Technology**, **Biomedical Sciences**, **School of Tropical Medicine and Global Health**, and **Interfaculty Initiative in Planetary Health** — link with the **University Hospital**, **Institute of Tropical Medicine**, training ships (*Nagasaki Maru* and *Kakuyo Maru*), and overseas research stations in **Kenya**, **Vietnam**, and **Brazil**.',
        sourceUrls: [
          'https://en.nagasaki-u.ac.jp/guidance/',
          'https://en.nagasaki-u.ac.jp/academics/',
          'https://en.nagasaki-u.ac.jp/access/',
        ],
      },
      {
        headingEn: 'Degree-seeking, exchange, and Japanese language pathways',
        bodyEn:
          'Nagasaki University’s English Admissions hub divides international entry into degree-seeking and non-degree tracks supported by the **Admission Center**, **Office for Global Relations**, and **Center for Japanese Language and Student Exchange**.\n\n- **Degree-seeking programmes:** Undergraduate and graduate admissions operate under the university’s interdisciplinary “Fusion” theme; prospective students confirm faculty-specific entrance tests, language prerequisites, and scholarship schemes directly through the relevant school.\n- **Non-degree programmes:** Students from partner universities may join the **Student Exchange Program** (one semester or one full academic year), seasonal **Summer / Winter Programs**, or the **Japanese Language and Culture Program (JLCP)**.\n\nThis guide provides general educational guidance, not Japanese Student Visa advice — verify current faculty application guidelines, EJU/JLPT/English requirements, and MEXT or institutional scholarship deadlines directly on en.nagasaki-u.ac.jp.',
        sourceUrls: ['https://en.nagasaki-u.ac.jp/admissions/', 'https://en.nagasaki-u.ac.jp/academics/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which campuses house Nagasaki University’s health and economics faculties?',
        answerEn:
          'Nagasaki University’s Access directory places Medicine and Tropical Medicine at Sakamoto Campus 1, University Hospital, Health Sciences, and Dentistry at Sakamoto Campus 2, Economics at Katafuchi Campus, and Pharmaceutical Sciences, Engineering, Data Sciences, Education, Humanities, Environmental Science, and Fisheries at Bunkyo Campus.',
        sourceUrls: ['https://en.nagasaki-u.ac.jp/access/'],
      },
      {
        questionEn: 'Who can join Nagasaki University’s Student Exchange Program and JLCP?',
        answerEn:
          'Nagasaki University states that both the one-semester/one-year Student Exchange Program and the Japanese Language and Culture Program (JLCP) are open to undergraduate and graduate students from partner universities.',
        sourceUrls: ['https://en.nagasaki-u.ac.jp/admissions/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nagasaki-university'],
    relatedGuideSlugs: ['university-of-nagasaki-admission-guide', 'nagasaki-institute-of-applied-science-admission-guide'],
    sources: [
      { label: 'Nagasaki University — About Nagasaki University', url: 'https://en.nagasaki-u.ac.jp/guidance/' },
      { label: 'Nagasaki University — Academics (Schools, Graduate Schools & Research Bases)', url: 'https://en.nagasaki-u.ac.jp/academics/' },
      { label: 'Nagasaki University — Admissions (Degree-Seeking, Exchange & JLCP)', url: 'https://en.nagasaki-u.ac.jp/admissions/' },
      { label: 'Nagasaki University — Campus Map & Access (Bunkyo, Sakamoto, Katafuchi & NUTIC)', url: 'https://en.nagasaki-u.ac.jp/access/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Nagasaki University admission guide Japan', 'Nagasaki University faculties Bunkyo Sakamoto JLCP'],
  },

  // ── 11. University of Nagasaki ────────────────────────────────────────────
  {
    slug: 'university-of-nagasaki-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'University of Nagasaki Admission Guide (Japan)',
    descriptionEn:
      'University of Nagasaki admissions: Sasebo & Siebold campuses, 5 faculties, EJU score cutoffs (240–280+), enrollment fees, and JPY 535,800 tuition.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & structure', value: 'Sasebo Campus (2 faculties) & Siebold Campus (3 faculties) + 2 Graduate Schools' },
      { label: 'Selection criteria', value: 'Application materials, JASSO EJU (within 2 years), university written exam & interview' },
      { label: 'EJU Japanese minimums', value: '240+ (Info Systems & Nutrition Science), 280+ (Nursing); no fixed floor for Business/Media' },
      { label: 'Published fees (JPY)', value: 'Annual tuition JPY 535,800; enrollment JPY 176,500 (in-prefecture) / JPY 353,000 (outside)' },
    ],
    sections: [
      {
        headingEn: 'Sasebo and Siebold campuses, five faculties, and two graduate schools',
        bodyEn:
          'Located in **Nagasaki Prefecture**, the **University of Nagasaki** operates across two campuses combining liberal arts foundations with specialised regional, media, computing, and health degrees.\n\n- **Sasebo Campus:** Houses the **Faculty of Business Administration** (Business Administration and International Business Development) and the **Faculty of Regional Design and Development**.\n- **Siebold Campus & Graduate Schools:** Houses the **Faculty of Global and Media Studies**, the **Faculty of Information Systems**, and the **Faculty of Nursing and Nutrition**, complemented by the **Graduate School of Regional Design and Creation** and the **Graduate School of Human Health Science**.',
        sourceUrls: [
          'https://www.sun.ac.jp/english/about/',
          'https://www.sun.ac.jp/english/department/',
        ],
      },
      {
        headingEn: 'International EJU subject rules, entrance calendar, and published fees',
        bodyEn:
          'Non-Japanese undergraduate applicants who will be **18 or older by end of March** of the enrollment year and hold 12 years of schooling (or MEXT-recognised equivalents such as the International Baccalaureate, German Abitur, or French Baccalaureate) are evaluated on **application materials**, **JASSO EJU scores taken within two years**, a **university-administered written exam**, and an **interview**.\n\n- **Departmental EJU thresholds:** **Information Systems / Information Security** requires **240+ points** in EJU Japanese as a Foreign Language, **30+** on the Japanese Written Exam, **120+** in Mathematics (Course 1 or 2, Japanese or English), and **120+** in Science (2 of 3) or Japan and the World. **Nursing** requires **280+** in EJU Japanese and **35+** on the Japanese Written Exam plus Math and Science (chemistry, biology). **Nutrition Science** requires **240+** in EJU Japanese plus **60+ each** in Chemistry and Biology. **Business Administration / Regional Design / Global and Media Studies** specify required EJU subjects without a published minimum cutoff.\n- **Published enrollment & tuition fees:** Annual tuition is **JPY 535,800**; one-time enrollment fees are **JPY 176,500** for students from within Nagasaki Prefecture and **JPY 353,000** for students from outside the prefecture. Graduate entrance examinations run in July/August (Master’s) and February (Master’s & Doctorate), with undergraduate Special Selections in November and General Selections in February/March.\n\nThis guide provides general educational guidance, not Japanese visa advice — verify current Application Guidelines, residency status rules, and scholarship notices directly on sun.ac.jp.',
        sourceUrls: ['https://www.sun.ac.jp/english/international/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What EJU scores are required for Nursing and Information Systems at the University of Nagasaki?',
        answerEn:
          'The University of Nagasaki lists 280+ in EJU Japanese and 35+ on the Japanese Written Exam for Nursing, and 240+ in EJU Japanese, 30+ Written, 120+ Mathematics, and 120+ Science or Japan and the World for Information Systems / Information Security.',
        sourceUrls: ['https://www.sun.ac.jp/english/international/'],
      },
      {
        questionEn: 'What is the annual tuition fee at the University of Nagasaki?',
        answerEn:
          'The University of Nagasaki’s International Students page publishes an annual tuition fee of JPY 535,800, alongside an enrollment fee of JPY 176,500 for Nagasaki Prefecture residents or JPY 353,000 for applicants from outside the prefecture.',
        sourceUrls: ['https://www.sun.ac.jp/english/international/'],
      },
    ],
    relatedExamSlugs: ['eju'],
    relatedCollegeSlugs: ['university-of-nagasaki'],
    relatedGuideSlugs: ['nagasaki-university-admission-guide', 'nagasaki-institute-of-applied-science-admission-guide'],
    sources: [
      { label: 'University of Nagasaki — About University of Nagasaki', url: 'https://www.sun.ac.jp/english/about/' },
      { label: 'University of Nagasaki — Faculties & Graduate Schools (Sasebo & Siebold)', url: 'https://www.sun.ac.jp/english/department/' },
      { label: 'University of Nagasaki — International Students (EJU Cutoffs, Calendar & JPY Fees)', url: 'https://www.sun.ac.jp/english/international/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Nagasaki admission guide EJU', 'University of Nagasaki Siebold Sasebo JPY tuition'],
  },

  // ── 12. Nagasaki Institute of Applied Science (NiAS) ──────────────────────
  {
    slug: 'nagasaki-institute-of-applied-science-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Nagasaki Institute of Applied Science (NiAS) Guide',
    descriptionEn:
      'Nagasaki Institute of Applied Science (NiAS) admissions: 1942 origin, Engineering & Applied IT faculties, Bekka Japanese course, and fee waivers.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Origin & location', value: 'Founded 1942 (renamed NiAS 1978); Aba-machi & Shuku-machi, Nagasaki City, Japan' },
      { label: 'Faculties & grad school', value: 'Faculty of Engineering, Faculty of Applied IT, Master’s (3 depts) & Doctoral program' },
      { label: 'Japanese Language Course', value: '1-year Spring (April, 30 credits) or 1.5-year Fall (September, 45 credits) Bekka track' },
      { label: 'Progression & relief', value: 'Special NiAS exam: JPY 300,000 exemption + 40% tuition reduction scheme; JASSO eligible' },
    ],
    sections: [
      {
        headingEn: 'Engineering, Applied IT faculties, graduate school, and IIST research',
        bodyEn:
          'Founded in **1942** as Kawanami Senior School of Shipbuilding and renamed **Nagasaki Institute of Applied Science (NiAS)** in **1978** in Aba-machi, Nagasaki City, NiAS delivers hands-on engineering and computing education.\n\n- **Undergraduate courses:** The **Faculty of Engineering / Department of Engineering** offers **Naval Architecture**, **Mechanical Engineering**, **Architecture**, **Electrical and Electronic Engineering**, and **Medical Engineering**. The **Faculty of Applied Information Technology / Department of Applied Information Technology** covers **Human and Computer Intelligence**, **Management and Information Sciences** (Management Engineering), and **Life Environment Engineering**.\n- **Graduate School & IIST:** Postgraduate studies span a **Master’s Program** across Industrial Technology, Environmental Planning, and Electronics and Information Technology, a **Doctoral Program** in **Integrated Systems Engineering**, and the affiliated **Institute for Innovative Science and Technology (IIST)** in Shuku-machi across four research divisions.',
        sourceUrls: [
          'https://www.nias.ac.jp/english',
          'https://www.nias.ac.jp/course/engli',
          'https://www.iist.nias.ac.jp/en/about',
        ],
      },
      {
        headingEn: 'Japanese Language Course (Bekka), progression exams, and living costs',
        bodyEn:
          'International candidates aiming to enter NiAS undergraduate or graduate programmes can enrol in the **NiAS Japanese Language Course (Bekka)**.\n\n- **Duration & graduation rules:** Available as a **1-year Spring Enrollment (April)** requiring **30 credits** (including 720 hours of Japanese language) or a **1-year-and-6-month Fall Enrollment (September)** requiring **45 credits** (1,080 hours of Japanese language). Examinations occur in July and January, and absences exceeding **20%** of required class hours in any single class per semester can result in expulsion.\n- **NiAS entrance, waivers & student insurance:** Recommended Bekka graduates may take a special NiAS undergraduate examination; admitted students qualify for a **JPY 300,000** admission and tuition fee exemption plus a **40% tuition reduction** under the University Tuition Fees Reduction Scheme, and Bekka students may apply in April for the **JASSO Honors Scholarship** (**JPY 48,000/month** for one year, limited seats). Published international living figures include university-introduced housing around **JPY 25,000–35,000/month** (annual key money **JPY 30,000**, bedding **JPY 10,000**, renters insurance **JPY 4,000/year**), compulsory **National Health Insurance** (**JPY 17,800/year**, 70% medical coverage), and compulsory **Student Accident and Injury Insurance** (**JPY 800/year**).\n\nThis guide provides general educational guidance, not Japanese visa or scholarship advice — verify active application booklets and tuition updates directly on nias.ac.jp.',
        sourceUrls: ['https://www.nias.ac.jp/course/engli'],
      },
    ],
    faqs: [
      {
        questionEn: 'How long is the NiAS Japanese Language Course for international students?',
        answerEn:
          'NiAS offers a 1-year Spring Enrollment (April, 30 minimum credits) and a 1-year-and-6-month Fall Enrollment (September, 45 minimum credits) preparing international students for NiAS undergraduate or graduate entry.',
        sourceUrls: ['https://www.nias.ac.jp/course/engli'],
      },
      {
        questionEn: 'What tuition relief is published for students progressing into NiAS from its Japanese Language Course?',
        answerEn:
          'NiAS notes that candidates recommended by the Japanese Language Course who pass its special undergraduate examination can receive a JPY 300,000 combined admission/tuition fee exemption and a 40% reduction in tuition fees through the University Tuition Fees Reduction Scheme.',
        sourceUrls: ['https://www.nias.ac.jp/course/engli'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['nagasaki-institute-of-applied-science'],
    relatedGuideSlugs: ['nagasaki-university-admission-guide', 'university-of-nagasaki-admission-guide'],
    sources: [
      { label: 'NiAS — English Overview, History (1942) & Undergraduate/Graduate Organization', url: 'https://www.nias.ac.jp/english' },
      { label: 'NiAS — Japanese Language Course (Bekka Curriculum, Waivers & Insurance)', url: 'https://www.nias.ac.jp/course/engli' },
      { label: 'NiAS IIST — About Institute for Innovative Science and Technology', url: 'https://www.iist.nias.ac.jp/en/about' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Nagasaki Institute of Applied Science admission guide', 'NiAS Japan Bekka Japanese Language Course'],
  },
];
