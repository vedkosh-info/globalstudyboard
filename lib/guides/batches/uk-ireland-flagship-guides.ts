import type { Guide } from '@/lib/guides';

const GOVUK_STUDENT_VISA = 'https://www.gov.uk/student-visa';
const GOVUK_GRADUATE_VISA = 'https://www.gov.uk/graduate-visa';
const GOVUK_STUDENT_FINANCE = 'https://www.gov.uk/student-finance';
const SAAS_UG = 'https://www.saas.gov.uk/full-time/undergraduates';
const SF_WALES = 'https://www.studentfinancewales.co.uk/undergraduate-finance/';
const IRISH_STUDY_VISA = 'https://www.irishimmigration.ie/coming-to-study-in-ireland/';
const IRISH_STAMP_1G =
  'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/';
const CAO_ABOUT = 'https://www.cao.ie/index.php?page=aboutCAO';
const SUSI_ELIGIBILITY = 'https://www.susi.ie/eligibility-criteria/';
const LAW_SOCIETY_FE1 = 'https://www.lawsociety.ie/becoming-a-solicitor/final-examination---first-part-fe-1/';

export const UK_IRELAND_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'how-to-get-admission-in-university-of-manchester',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Manchester: UCAS & PG Guide',
    descriptionEn:
      'Step-by-step admissions guide to The University of Manchester across its three faculties, UCAS undergraduate entry, UCAT clinical routes, master’s portals and visa rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Three super-faculties along Manchester’s Oxford Road Corridor',
        bodyEn:
          'Stretching south from Manchester Piccadilly along the Oxford Road innovation corridor, The University of Manchester groups all schools under three large faculties: Science and Engineering (spanning Aerospace, Chemical, Civil, Electrical & Mechanical Engineering alongside Chemistry, Computer Science, Earth Sciences, Mathematics and Physics), Humanities (housing Alliance Manchester Business School, Law, Social Sciences, Environment, Education & Development, and Arts, Languages & Cultures), and Biology, Medicine and Health.\n\nBecause selection is departmental rather than general-education based, admissions tutors scrutinise subject choices — such as Higher/Further Mathematics for Computer Science or Chemistry and Biology for healthcare degrees — against your chosen UCAS course code.',
        sourceUrls: [
          'https://www.manchester.ac.uk/about/structure/faculties-schools/',
          'https://www.manchester.ac.uk/study/undergraduate/applying/',
        ],
      },
      {
        headingEn: 'Domestic UCAS timelines, Manchester Access Programme & loans',
        audience: 'domestic',
        bodyEn:
          'Prospective UK undergraduates submit a single UCAS application. MBChB Medicine and BDS Dentistry require sitting the UCAT in the summer/autumn testing window and filing on UCAS by mid-October, while three-year honours, four-year MEng/MSci/MLang and industrial-experience degrees observe the late-January equal-consideration date.\n\nEligible state-school learners in Greater Manchester and nationwide can earn reduced grade offers through the Manchester Access Programme (MAP) or contextual flags, while tuition-fee and living-cost support is arranged through Student Finance England or the relevant devolved UK agency.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/undergraduate/applying/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Alliance MBS, STEM master’s rounds and doctoral research',
        bodyEn:
          'Master’s (MSc, MA, LLM, MBA) and postgraduate research (PhD, MPhil, EntD) candidates apply straight to Manchester’s online postgraduate portal rather than UCAS. Oversubscribed Alliance Manchester Business School finance/management tracks and Department of Computer Science MSc programmes assess files in dated selection stages, making autumn submission important.',
        sourceUrls: ['https://www.manchester.ac.uk/study/masters/admissions/'],
      },
      {
        headingEn: 'Overseas qualifications, CAS sponsorship & post-study stay',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers apply via UCAS (or enter an approved INTO Manchester / foundation route when bridging from a 12-year secondary diploma), whereas international graduate applicants upload degree transcripts and IELTS, TOEFL or PTE evidence directly in Manchester’s portal.\n\nAfter an unconditional place is confirmed, Manchester issues a Confirmation of Acceptance for Studies (CAS) for a UK Student visa (outside-London maintenance rates apply). Published GOV.UK Graduate visa rules grant 2 years for applications lodged on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — always re-check GOV.UK before applying.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international undergraduates apply directly to Manchester or via UCAS?',
        answerEn:
          'All full-time undergraduate degree applications to The University of Manchester — both UK Home and international — are submitted through UCAS, whereas master’s and PhD applications go directly through Manchester’s online portal.',
        sourceUrls: [
          'https://www.manchester.ac.uk/study/undergraduate/applying/',
          'https://www.manchester.ac.uk/study/international/',
        ],
      },
      {
        questionEn: 'Which Manchester courses require the UCAT admissions test?',
        answerEn:
          'Applicants for undergraduate Medicine and Dentistry sit the UCAT in the same admissions cycle and submit their UCAS form by the October deadline; check your specific course page on manchester.ac.uk for current interview and UCAT thresholds.',
        sourceUrls: ['https://www.manchester.ac.uk/study/undergraduate/applying/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic', 'gmat', 'gre'],
    relatedCollegeSlugs: ['university-of-manchester', 'manchester-metropolitan-university', 'university-of-leeds'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'uk-graduate-route-visa-explained'],
    sources: [
      { label: 'Faculties and Schools — The University of Manchester', url: 'https://www.manchester.ac.uk/about/structure/faculties-schools/' },
      { label: 'Applying for Undergraduate Study — The University of Manchester', url: 'https://www.manchester.ac.uk/study/undergraduate/applying/' },
      { label: 'Master’s Admissions — The University of Manchester', url: 'https://www.manchester.ac.uk/study/masters/admissions/' },
      { label: 'International Study — The University of Manchester', url: 'https://www.manchester.ac.uk/study/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview (2026/2027 Duration Rules) — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Manchester admission', 'how to get into Manchester University', 'Manchester UCAS requirements', 'Alliance Manchester Business School admission'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-warwick',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Warwick: TMUA, UCAS & WBS',
    descriptionEn:
      'Complete University of Warwick admissions guide covering TMUA requirements for Mathematics, Economics and Computer Science, Warwick Business School, WMG and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Campus faculties, Warwick Business School, WMG & Medical School',
        bodyEn:
          'Located on the Coventry–Warwickshire border, the University of Warwick groups its departments under the Faculty of Arts, the Faculty of Social Sciences (home to Economics, Politics, Law and Warwick Business School), and the Faculty of Science, Engineering and Medicine (including the Mathematics Institute, Computer Science, School of Engineering, WMG and Warwick Medical School).\n\nQuantitative degrees at Warwick place particular weight on Higher/Further Mathematics preparation, so checking module prerequisites before choosing your five UCAS slots is essential.',
        sourceUrls: [
          'https://warwick.ac.uk/fac/',
          'https://warwick.ac.uk/study/undergraduate/applying/',
        ],
      },
      {
        headingEn: 'UK undergraduate UCAS timeline, TMUA/UCAT tests & contextual offers',
        audience: 'domestic',
        bodyEn:
          'UK Home applicants apply through UCAS for three-year bachelor’s and four-year integrated master’s degrees. Candidates targeting Economics, Mathematics, Computer Science or related joint degrees should check whether the Test of Mathematics for University Admission (TMUA) is required or reduces offer grades for their entry cycle, while Warwick Medical School’s MBChB is a four-year graduate-entry programme requiring UCAT.\n\nEligible domestic students access tuition and maintenance loans via Student Finance, alongside Warwick’s contextual offer and Warwick Scholars widening-participation schemes.',
        sourceUrls: [
          'https://warwick.ac.uk/study/undergraduate/applying/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate applications across WBS, WMG, PGCE & doctoral tracks',
        bodyEn:
          'Applicants for taught master’s (MSc, MA, LLM, MBA), WMG applied engineering/management programmes, PGCE teacher education and MPhil/PhD research degrees apply online via Warwick’s postgraduate application portal. Reference letters, official transcripts and any course-specific GMAT/GRE or ATAS clearance steps are tracked inside the applicant portal.',
        sourceUrls: ['https://warwick.ac.uk/study/postgraduate/apply/'],
      },
      {
        headingEn: 'International entry, Warwick IFP, Student visa & post-study stay',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply via UCAS (or apply to the long-running Warwick International Foundation Programme if their secondary diploma is not accepted for direct Year 1 entry), while postgraduate applicants apply directly to Warwick with English language test scores.\n\nAdmitted students receive CAS sponsorship for a UK Student visa. Under GOV.UK’s Graduate visa rules, post-study permission is 2 years for applications made on or before 31 December 2026, 18 months from 1 January 2027 onwards, and 3 years for doctoral graduates — confirm current fees and eligibility on GOV.UK.',
        sourceUrls: [
          'https://warwick.ac.uk/study/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Warwick require the TMUA for Economics, Maths or Computer Science?',
        answerEn:
          'Warwick uses the Test of Mathematics for University Admission (TMUA) across quantitative courses such as Economics, Mathematics, Statistics and Computer Science; check your exact course page on warwick.ac.uk for whether TMUA is mandatory or optional for your intake and register with UAT-UK on time.',
        sourceUrls: ['https://warwick.ac.uk/study/undergraduate/applying/'],
      },
      {
        questionEn: 'Can school-leavers apply directly to Medicine at Warwick?',
        answerEn:
          'Warwick Medical School’s MBChB is a graduate-entry medical degree for applicants who hold (or are completing) an eligible undergraduate honours degree and sit the UCAT.',
        sourceUrls: ['https://warwick.ac.uk/fac/', 'https://warwick.ac.uk/study/postgraduate/apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'tmua', 'step', 'ucat', 'ielts', 'toefl', 'gmat', 'gre'],
    relatedCollegeSlugs: ['university-of-warwick', 'coventry-university', 'university-of-birmingham'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'oxbridge-and-university-admissions-tests-explained'],
    sources: [
      { label: 'Faculties and Departments — University of Warwick', url: 'https://warwick.ac.uk/fac/' },
      { label: 'Applying for Undergraduate Study — University of Warwick', url: 'https://warwick.ac.uk/study/undergraduate/applying/' },
      { label: 'Applying for Postgraduate Study — University of Warwick', url: 'https://warwick.ac.uk/study/postgraduate/apply/' },
      { label: 'International Students — University of Warwick', url: 'https://warwick.ac.uk/study/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Warwick', 'University of Warwick TMUA', 'Warwick Business School undergraduate admission', 'Warwick IFP'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-st-andrews',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of St Andrews: UCAS & Common App',
    descriptionEn:
      'Guide to University of St Andrews admissions: Scottish four-year MA/BSc flexibility, UCAS vs Common App vs direct international applications, SAAS funding and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Scotland’s oldest university and its flexible four-year degree structure',
        bodyEn:
          'Founded in the fifteenth century on the Fife coast, the University of St Andrews teaches across interdisciplinary academic schools spanning International Relations, History, Economics, Business, Computer Science, Physics & Astronomy, Chemistry, Biology, Earth Sciences, Art History and Medicine.\n\nUnder the Scottish four-year honours model (awarding the undergraduate Master of Arts in arts/humanities/social sciences and BSc in sciences), first- and second-year sub-honours students typically study three subjects before specialising in single or joint honours in years three and four.',
        sourceUrls: [
          'https://www.st-andrews.ac.uk/about/schools/',
          'https://www.st-andrews.ac.uk/subjects/entry/',
        ],
      },
      {
        headingEn: 'Scottish, RUK & Home UCAS applications, Medicine UCAT & SAAS',
        audience: 'domestic',
        bodyEn:
          'All UK applicants — whether domiciled in Scotland or the rest of the UK (England, Wales and Northern Ireland) — must apply through UCAS, observing the October UCAS deadline and UCAT requirement for BSc Medicine and the January equal-consideration deadline for other subjects.\n\nFee status and statutory funding follow UK residence rules: eligible Scottish-domiciled undergraduates apply to the Student Awards Agency Scotland (SAAS) for tuition funding, whereas students from England, Wales and Northern Ireland apply through their respective Student Finance bodies.',
        sourceUrls: [
          'https://www.st-andrews.ac.uk/study/apply/',
          'https://www.st-andrews.ac.uk/subjects/entry/',
          SAAS_UG,
        ],
      },
      {
        headingEn: 'Postgraduate taught MLitt, MSc, MRes and doctoral applications',
        bodyEn:
          'Postgraduate applicants apply directly online to St Andrews for one-year taught master’s degrees (commonly titled MLitt in arts/humanities and MSc in sciences/social sciences), MRes research-preparation tracks, and three-to-four-year PhD programmes.',
        sourceUrls: ['https://www.st-andrews.ac.uk/study/apply/'],
      },
      {
        headingEn: 'International applicants: UCAS, Common App or St Andrews Direct',
        audience: 'international',
        bodyEn:
          'Uniquely among major UK universities, international undergraduate candidates who are not applying to any other UK university may apply to St Andrews through the Common Application or St Andrews’ own direct application form; anyone applying to multiple UK universities (or to Medicine) must use UCAS instead.\n\nAdmitted international students receive a CAS for the UK Student visa. Check GOV.UK for current Graduate Route post-study work durations (2 years on or before 31 December 2026, 18 months from 1 January 2027, 3 years for PhDs) before planning post-graduation work.',
        sourceUrls: [
          'https://www.st-andrews.ac.uk/study/apply/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When should an international student use UCAS instead of Common App for St Andrews?',
        answerEn:
          'Use UCAS if you are applying to more than one UK university or applying for Medicine; the Common App and St Andrews Direct routes are reserved for international undergraduate applicants whose sole UK choice is St Andrews.',
        sourceUrls: ['https://www.st-andrews.ac.uk/study/apply/'],
      },
      {
        questionEn: 'Why is an undergraduate arts degree at St Andrews called an MA (Hons)?',
        answerEn:
          'Like Scotland’s other ancient universities, St Andrews awards a four-year undergraduate Master of Arts with Honours (MA Hons) across arts, humanities and social sciences, while postgraduate taught humanities degrees are typically titled MLitt.',
        sourceUrls: ['https://www.st-andrews.ac.uk/subjects/entry/'],
      },
    ],
    relatedExamSlugs: ['scottish-highers', 'a-levels', 'international-baccalaureate', 'sat', 'act', 'ap-exams', 'ucat', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['university-of-st-andrews', 'university-of-edinburgh', 'university-of-glasgow'],
    relatedGuideSlugs: ['studying-in-scotland-universities-and-four-year-degrees', 'saas-student-funding-in-scotland-explained', 'ucas-application-process-explained'],
    sources: [
      { label: 'Academic Schools — University of St Andrews', url: 'https://www.st-andrews.ac.uk/about/schools/' },
      { label: 'Entry Requirements — University of St Andrews', url: 'https://www.st-andrews.ac.uk/subjects/entry/' },
      { label: 'How to Apply (UCAS, Common App, Direct & Postgraduate) — University of St Andrews', url: 'https://www.st-andrews.ac.uk/study/apply/' },
      { label: 'SAAS Full-Time Undergraduate Funding — Student Awards Agency Scotland', url: SAAS_UG },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of St Andrews admissions', 'St Andrews Common App vs UCAS', 'St Andrews Scottish MA degree', 'St Andrews international students'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-bristol',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Bristol: LNAT, UCAT & UCAS',
    descriptionEn:
      'University of Bristol admissions guide: Clifton and Temple Quarter faculties, LNAT Law and UCAT Medicine/Dentistry rules, contextual offers, master’s portals and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Clifton precinct & Temple Quarter Enterprise Campus faculties',
        bodyEn:
          'Centered in Clifton with a growing Temple Quarter Enterprise Campus beside Bristol Temple Meads station, the University of Bristol groups its schools into Arts, Law and Social Sciences (including the University of Bristol Law School and Business School), Health and Life Sciences (Bristol Medical School, Bristol Dental School and Langford-based Bristol Veterinary School), and Science and Engineering (including Aerospace, Civil, Engineering Mathematics and Computer Science).\n\nAdmissions teams check published subject profiles closely — many quantitative and bioscience degrees stipulate specific A-level or IB Higher Level science/maths grades rather than general UCAS tariff totals.',
        sourceUrls: [
          'https://www.bristol.ac.uk/faculties/',
          'https://www.bristol.ac.uk/study/undergraduate/apply/',
        ],
      },
      {
        headingEn: 'UCAS October vs January cut-offs, LNAT/UCAT & Access to Bristol',
        audience: 'domestic',
        bodyEn:
          'Domestic school-leavers apply via UCAS: MBChB Medicine, BDS Dentistry and BVSc Veterinary Science close in mid-October (with UCAT required for Medicine and Dentistry), LLB Law candidates register early for the LNAT, and remaining bachelor’s and MSci/MEng degrees close at the January deadline.\n\nEvery undergraduate course page displays both a standard and a contextual grade offer (typically two grades lower for qualifying schools, postcodes, care-experienced applicants or Access to Bristol completers), paired with UK Student Finance tuition and maintenance loans.',
        sourceUrls: [
          'https://www.bristol.ac.uk/study/undergraduate/apply/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Graduate taught and research portals & early overseas closures',
        bodyEn:
          'Taught master’s and MScR/PhD research candidates submit directly through Bristol’s postgraduate portal. Because high-demand MSc courses in data science, robotics, accounting, finance and public policy frequently hit capacity well before summer, early application with complete transcripts is strongly advised.',
        sourceUrls: ['https://www.bristol.ac.uk/study/postgraduate/apply/'],
      },
      {
        headingEn: 'Think Big scholarships, on-campus IFP & UK visa sponsorship',
        audience: 'international',
        bodyEn:
          'Overseas sixth-formers presenting A-levels, IB, AP exams or approved national boards apply on UCAS, whereas students needing pre-university preparation apply directly to Bristol’s on-campus International Foundation Programme; admitted overseas applicants can also compete for Think Big tuition awards.\n\nBristol issues Student visa CAS sponsorship once offer and deposit steps clear. GOV.UK’s Graduate visa currently awards 2 years for applications submitted on or before 31 December 2026, 18 months from 1 January 2027 onwards, and 3 years for doctorates — confirm live rules on GOV.UK.',
        sourceUrls: [
          'https://www.bristol.ac.uk/study/undergraduate/apply/',
          'https://www.bristol.ac.uk/study/postgraduate/apply/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which admissions tests are used by the University of Bristol?',
        answerEn:
          'Bristol requires the UCAT for undergraduate Medicine and Dentistry and the LNAT for undergraduate Law courses; always confirm test registration cut-offs on bristol.ac.uk for your entry year.',
        sourceUrls: ['https://www.bristol.ac.uk/study/undergraduate/apply/'],
      },
      {
        questionEn: 'What is a University of Bristol contextual offer?',
        answerEn:
          'Eligible UK applicants from qualifying schools, postcodes, care backgrounds or outreach programmes such as Access to Bristol are automatically considered for a contextual offer typically up to two grades below the standard offer.',
        sourceUrls: ['https://www.bristol.ac.uk/study/undergraduate/apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'lnat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-bristol', 'uwe-bristol', 'university-of-bath'],
    relatedGuideSlugs: ['lnat-and-uk-law-admissions-tests-explained', 'ucat-exam-guide-for-uk-medicine', 'russell-group-universities-explained'],
    sources: [
      { label: 'Academic Faculties and Schools — University of Bristol', url: 'https://www.bristol.ac.uk/faculties/' },
      { label: 'Apply for Undergraduate Study — University of Bristol', url: 'https://www.bristol.ac.uk/study/undergraduate/apply/' },
      { label: 'Apply for Postgraduate Study — University of Bristol', url: 'https://www.bristol.ac.uk/study/postgraduate/apply/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    contentUpdated: '2026-12-01',
    keywords: ['how to get into University of Bristol', 'Bristol LNAT Law', 'Bristol UCAT Medicine', 'Bristol contextual offer'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-glasgow',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Glasgow: 4-Year Degrees & UCAS',
    descriptionEn:
      'Admissions guide to the University of Glasgow across its four colleges, Scottish four-year honours degrees, UCAT/LNAT requirements, SAAS funding, Common App and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four colleges at Glasgow’s Gilmorehill campus (founded 1451)',
        bodyEn:
          'Founded in 1451 and a member of the Russell Group, the University of Glasgow organises its academic schools into four colleges: Arts & Humanities, Medical, Veterinary & Life Sciences, Science & Engineering, and Social Sciences (including the triple-accredited Adam Smith Business School and School of Law).\n\nMost non-clinical undergraduate degrees follow the four-year Scottish honours structure, allowing students in flexible MA, MA (Social Sciences) and BSc tracks to take breadth subjects in years one and two before committing to their honours specialism.',
        sourceUrls: [
          'https://www.gla.ac.uk/explore/history/',
          'https://www.gla.ac.uk/colleges/',
        ],
      },
      {
        headingEn: 'Scottish & RUK UCAS applications, UCAT/LNAT & SAAS fee rules',
        audience: 'domestic',
        bodyEn:
          'UK applicants apply online through UCAS. Medicine, Dentistry and Veterinary Medicine & Surgery close in mid-October (with UCAT required for Medicine and Dentistry), and LLB Law requires the LNAT.\n\nBecause Scottish universities have separate funding caps for Scotland-domiciled students (funded via SAAS) and fee-paying Rest-of-UK (England, Wales and Northern Ireland) students, Glasgow publishes distinct Scottish Higher and A-level entry requirements on each course page.',
        sourceUrls: [
          'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/',
          SAAS_UG,
        ],
      },
      {
        headingEn: 'Postgraduate taught master’s and research degree applications',
        bodyEn:
          'Candidates for one-year taught master’s (MSc, MLitt, LLM, MEd, MBA) and doctoral research programmes apply directly through the University of Glasgow’s online application system. High-demand business, computing and engineering master’s courses often run staged admissions rounds across autumn and spring.',
        sourceUrls: ['https://www.gla.ac.uk/postgraduate/how-to-apply-for-a-postgraduate-taught-degree/'],
      },
      {
        headingEn: 'International students: UCAS vs Common App, CAS & Graduate visa',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants apply through UCAS (mandatory if applying to clinical degrees or more than one UK university) or via the Common Application for eligible non-clinical courses when Glasgow is their sole UK application, while postgraduate candidates apply directly online.\n\nGlasgow sponsors Student visa CAS letters once offer conditions and deposits (where required) are satisfied. Under GOV.UK rules, the Graduate visa provides 2 years if applied for on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — confirm current rules on GOV.UK.',
        sourceUrls: [
          'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/',
          'https://www.gla.ac.uk/postgraduate/how-to-apply-for-a-postgraduate-taught-degree/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does Glasgow list separate entry grades for Scottish Highers and A-levels?',
        answerEn:
          'Under devolved Scottish higher-education funding, SAAS-funded Scottish-domiciled places are subject to Scottish Funding Council number controls and assessed primarily on S5/S6 Scottish Highers, whereas Rest-of-UK and international places sit in separate fee pools.',
        sourceUrls: ['https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/', SAAS_UG],
      },
      {
        questionEn: 'Which Glasgow undergraduate courses require LNAT or UCAT?',
        answerEn:
          'Common Law and Scots Law LLB applicants sit the LNAT, while Medicine (MBChB) and Dentistry (BDS) applicants sit the UCAT prior to the October UCAS deadline.',
        sourceUrls: ['https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/'],
      },
    ],
    relatedExamSlugs: ['scottish-highers', 'a-levels', 'international-baccalaureate', 'ucat', 'lnat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-glasgow', 'university-of-strathclyde', 'university-of-edinburgh'],
    relatedGuideSlugs: ['studying-in-scotland-universities-and-four-year-degrees', 'saas-student-funding-in-scotland-explained', 'russell-group-universities-explained'],
    sources: [
      { label: 'History of the University of Glasgow (Founded 1451)', url: 'https://www.gla.ac.uk/explore/history/' },
      { label: 'Colleges & Academic Schools — University of Glasgow', url: 'https://www.gla.ac.uk/colleges/' },
      { label: 'How to Apply for an Undergraduate Degree — University of Glasgow', url: 'https://www.gla.ac.uk/undergraduate/how-to-apply-for-an-undergraduate-degree/' },
      { label: 'How to Apply for a Postgraduate Taught Degree — University of Glasgow', url: 'https://www.gla.ac.uk/postgraduate/how-to-apply-for-a-postgraduate-taught-degree/' },
      { label: 'SAAS Full-Time Undergraduate Funding — Student Awards Agency Scotland', url: SAAS_UG },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Glasgow', 'Glasgow SAAS Highers A-levels', 'Adam Smith Business School admission', 'University of Glasgow UCAS'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-leeds',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Leeds: UCAS, Access & Masters',
    descriptionEn:
      'Step-by-step guide to University of Leeds admissions across Engineering, Leeds University Business School, Medicine & Dentistry (UCAT), Access to Leeds and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Woodhouse Lane single-site campus & Discovery curriculum in Yorkshire',
        bodyEn:
          'Walking distance from Leeds city centre, the University of Leeds concentrates its faculties on one West Yorkshire campus covering Engineering and Physical Sciences (Computing, Electronic, Mechanical, Civil and Chemical Engineering), Leeds University Business School (LUBS), Arts, Humanities and Cultures, Environment, Social Sciences (Law, Politics and Education), Biological Sciences, and Medicine and Health.\n\nUnder the Leeds Curriculum, undergraduates can broaden their honours programme with cross-faculty Discovery modules alongside optional industrial placement or study-abroad years.',
        sourceUrls: [
          'https://www.leeds.ac.uk/our-faculties',
          'https://www.leeds.ac.uk/undergraduate',
        ],
      },
      {
        headingEn: 'Access to Leeds widening participation, UCAT & UK student loans',
        audience: 'domestic',
        bodyEn:
          'Domestic sixth-formers apply through UCAS, with MBChB Medicine and MChD/BChD Dental Surgery requiring the UCAT and mid-October submission while non-clinical courses run to the January UCAS cut-off.\n\nQualifying UK applicants can submit an Access to Leeds application alongside UCAS — combining an academic study module with a two-grade offer reduction — and finance tuition and maintenance via UK Student Finance.',
        sourceUrls: [
          'https://www.leeds.ac.uk/undergraduate',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'LUBS and Computing staged MSc deadlines & doctoral research',
        bodyEn:
          'Graduate applicants for MA, MSc, MBA, LLM and PhD study apply directly in the Leeds postgraduate portal. Oversubscribed LUBS, Computing and Media master’s courses evaluate candidates in fixed deadline rounds rather than open rolling entry, so check each programme’s round calendar in autumn.',
        sourceUrls: ['https://www.leeds.ac.uk/masters'],
      },
      {
        headingEn: 'Leeds International Foundation Year, CAS & post-study visa rules',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers apply on UCAS for Year 1 entry or apply directly to Leeds’s long-established on-campus International Foundation Year when bridging from a 12-year high-school certificate; graduate candidates upload transcripts and IELTS, TOEFL or PTE scores online.\n\nLeeds issues UK Student visa CAS confirmation once conditions clear. Under GOV.UK Graduate Route policy, post-study work permission runs 2 years for applications made on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK for current UKVI terms.',
        sourceUrls: [
          'https://www.leeds.ac.uk/international-students',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Leeds University Business School use staged master’s deadlines?',
        answerEn:
          'Yes. Many taught master’s courses in Leeds University Business School and Computing assess applications in published rounds across the cycle; check the exact round closing dates on leeds.ac.uk/masters.',
        sourceUrls: ['https://www.leeds.ac.uk/masters'],
      },
      {
        questionEn: 'How do international students without A-levels or IB enter Leeds?',
        answerEn:
          'Leeds accepts many international high-school qualifications directly via UCAS, and runs its own International Foundation Year for applicants whose school-leaving certificate requires an extra preparatory year.',
        sourceUrls: ['https://www.leeds.ac.uk/international-students'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-leeds', 'leeds-beckett-university', 'university-of-sheffield'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'uk-student-visa-requirements-and-process'],
    sources: [
      { label: 'Our Faculties — University of Leeds', url: 'https://www.leeds.ac.uk/our-faculties' },
      { label: 'Undergraduate Study — University of Leeds', url: 'https://www.leeds.ac.uk/undergraduate' },
      { label: 'Masters Study — University of Leeds', url: 'https://www.leeds.ac.uk/masters' },
      { label: 'International Students — University of Leeds', url: 'https://www.leeds.ac.uk/international-students' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Leeds', 'Access to Leeds contextual offer', 'Leeds University Business School masters', 'Leeds UCAS requirements'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-birmingham-uk',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Birmingham (UK): UCAS & PG',
    descriptionEn:
      'Admissions guide to the University of Birmingham’s Edgbaston UK campus (UCAS code B32): five colleges, UCAT Medicine/Dentistry, Pathways to Birmingham and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Edgbaston red-brick parkland campus & UCAS institution code B32',
        bodyEn:
          'Chartered in 1900 in Edgbaston — the only UK mainland university served by its own on-campus mainline railway station (“University”) — the University of Birmingham groups its schools into five colleges: Arts and Law (Birmingham Law School, History, English and Languages), Social Sciences (Birmingham Business School, Government and Education), Engineering and Physical Sciences (Computer Science, Metallurgy & Materials, Chemical, Civil and Mechanical Engineering), Life and Environmental Sciences, and Medicine and Health ( adjacent to Queen Elizabeth Hospital Birmingham).\n\nSelect UCAS institution code B32 for Edgbaston so your choices are routed to the UK campus rather than Birmingham Dubai.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/about/colleges-schools-and-departments',
          'https://www.birmingham.ac.uk/study/undergraduate/apply',
        ],
      },
      {
        headingEn: 'Pathways to Birmingham (P2B), clinical UCAT & domestic finance',
        audience: 'domestic',
        bodyEn:
          'UK applicants file via UCAS (B32): five-year MBChB Medicine and BDS Dental Surgery require UCAT scores and close in mid-October, whereas non-clinical bachelor’s, MSci and MEng degrees close at the January UCAS deadline.\n\nState-school students completing Pathways to Birmingham (P2B) outreach strands or meeting postcode/school contextual indicators qualify for reduced A-level/IB offers alongside UK Student Finance fee and maintenance support.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/study/undergraduate/apply',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Direct master’s applications, ATAS clearance & doctoral tracks',
        bodyEn:
          'Candidates for taught MSc, MA, LLM and MBA programmes or PhD research apply straight from the relevant Edgbaston course page on birmingham.ac.uk; overseas researchers in sensitive materials, physics and engineering fields must also secure FCDO ATAS clearance prior to registration.',
        sourceUrls: ['https://www.birmingham.ac.uk/study/postgraduate/taught/apply'],
      },
      {
        headingEn: 'Birmingham International Academy (BIA), CAS & Graduate visa',
        audience: 'international',
        bodyEn:
          'Overseas undergraduates apply on UCAS or enter Birmingham International Academy (BIA) foundation pathways on the Edgbaston campus when transitioning from a 12-year secondary curriculum; graduate applicants submit transcripts and English test scores online.\n\nOnce unconditional conditions and any tuition deposit are met, Birmingham issues CAS sponsorship for a UK Student visa. Per GOV.UK, Graduate Route work permission is 2 years if applied for on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — confirm current UKVI rules on GOV.UK.',
        sourceUrls: [
          'https://www.birmingham.ac.uk/study/international',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the University of Birmingham UK application differ from Birmingham Dubai?',
        answerEn:
          'Applications for undergraduate degrees at the Edgbaston campus in Birmingham, England go through UCAS under code B32 and follow UK Home/International fee and UKVI Student visa rules, whereas the Dubai campus uses separate UAE direct/UCAS admissions and UAE student visas.',
        sourceUrls: ['https://www.birmingham.ac.uk/study/undergraduate/apply', 'https://www.birmingham.ac.uk/study/international'],
      },
      {
        questionEn: 'Does Birmingham require UCAT for Medicine and Dentistry?',
        answerEn:
          'Yes. Both MBChB Medicine and BDS Dentistry at Edgbaston require candidates to sit the UCAT in the year of application and apply via UCAS by mid-October.',
        sourceUrls: ['https://www.birmingham.ac.uk/study/undergraduate/apply'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-birmingham', 'aston-university', 'university-of-warwick'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'how-to-get-admission-in-university-of-birmingham-dubai'],
    sources: [
      { label: 'Colleges, Schools and Departments — University of Birmingham', url: 'https://www.birmingham.ac.uk/about/colleges-schools-and-departments' },
      { label: 'Apply for Undergraduate Study (UCAS B32) — University of Birmingham', url: 'https://www.birmingham.ac.uk/study/undergraduate/apply' },
      { label: 'Apply for Postgraduate Taught Study — University of Birmingham', url: 'https://www.birmingham.ac.uk/study/postgraduate/taught/apply' },
      { label: 'International Students — University of Birmingham', url: 'https://www.birmingham.ac.uk/study/international' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Birmingham UK admission', 'UCAS B32 Birmingham', 'Pathways to Birmingham contextual offer', 'Edgbaston University of Birmingham'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-sheffield',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Sheffield: Engineering & UCAS',
    descriptionEn:
      'University of Sheffield admissions guide: five faculties, Diamond/AMRC engineering strengths, UCAT Medicine & Dentistry, Access+ contextual offers, PG portals and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Five faculties anchored by Engineering, Health & Social Sciences',
        bodyEn:
          'A Russell Group university in South Yorkshire, The University of Sheffield structures its teaching across five faculties: Engineering (known for the Diamond teaching labs and the Advanced Manufacturing Research Centre), Science, Health (including the Medical School and School of Clinical Dentistry), Social Sciences (Management School, Law, Architecture, Journalism and Information School), and Arts and Humanities.\n\nUndergraduate applicants choose between three-year bachelor’s degrees, four-year MEng/MSci integrated master’s tracks, and degrees with an Employment Experience placement year.',
        sourceUrls: [
          'https://sheffield.ac.uk/departments/faculties',
          'https://sheffield.ac.uk/undergraduate/apply',
        ],
      },
      {
        headingEn: 'UK Home UCAS timeline, Access+ offers & UCAT clinical entry',
        audience: 'domestic',
        bodyEn:
          'UK Home applicants apply online through UCAS. Medicine (MBChB) and Dental Surgery (BDS) require the UCAT and close on the October UCAS deadline, while other courses observe the January equal-consideration deadline.\n\nSheffield’s Access+ contextual admissions policy reduces standard A-level/BTEC offers for eligible UK widening-participation students, and eligible domestic undergraduates fund tuition and living costs through UK Student Finance.',
        sourceUrls: [
          'https://sheffield.ac.uk/undergraduate/apply',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate online application system and staged courses',
        bodyEn:
          'Applicants for taught master’s (MSc, MA, LLM, MBA, MArch) and PhD research degrees apply directly through Sheffield’s Postgraduate Online Application Form. Certain computer science, data analytics and management programmes operate staged selection rounds.',
        sourceUrls: ['https://sheffield.ac.uk/postgraduate/taught/apply'],
      },
      {
        headingEn: 'International students: USIC foundation, ATAS & UKVI visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply through UCAS (or via The University of Sheffield International College for foundation/International Year One preparation), while postgraduate candidates apply directly online with transcripts and English proficiency scores.\n\nAdvanced engineering and materials postgraduate applicants from non-exempt nationalities must also obtain free FCDO ATAS clearance before CAS issuance. Under GOV.UK rules, Graduate Route post-study work lasts 2 years for applications on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — verify current details on GOV.UK.',
        sourceUrls: [
          'https://sheffield.ac.uk/international',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I apply for Engineering or Architecture at the University of Sheffield?',
        answerEn:
          'Apply via UCAS by the January equal-consideration deadline; Engineering tracks specify Mathematics (and often Physics or Chemistry) at A-level/IB HL, while Architecture applicants may also be asked for a creative portfolio.',
        sourceUrls: ['https://sheffield.ac.uk/undergraduate/apply'],
      },
      {
        questionEn: 'Are international scholarships available at Sheffield?',
        answerEn:
          'Sheffield publishes International Merit Undergraduate and Postgraduate Scholarships alongside automatic progression awards on its international fees and funding pages each cycle.',
        sourceUrls: ['https://sheffield.ac.uk/international'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-sheffield', 'sheffield-hallam-university', 'university-of-leeds'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'studying-engineering-and-computer-science-in-the-uk'],
    sources: [
      { label: 'Faculties and Schools — The University of Sheffield', url: 'https://sheffield.ac.uk/departments/faculties' },
      { label: 'Apply for Undergraduate Study — The University of Sheffield', url: 'https://sheffield.ac.uk/undergraduate/apply' },
      { label: 'Apply for Postgraduate Taught Study — The University of Sheffield', url: 'https://sheffield.ac.uk/postgraduate/taught/apply' },
      { label: 'International Students — The University of Sheffield', url: 'https://sheffield.ac.uk/international' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Sheffield', 'Sheffield Engineering UCAS', 'Sheffield Access+ contextual offer', 'Sheffield international students'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-newcastle-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Newcastle University: PARTNERS, UCAT & PG Portal',
    descriptionEn:
      'Guide to Newcastle University admissions: city-centre Russell Group faculties, PARTNERS supported entry, UCAT Medicine & Dentistry, Apply to Newcastle Portal and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Haymarket & Helix city-centre faculties in North East England',
        bodyEn:
          'Stepping directly off Haymarket metro in central Newcastle upon Tyne (and expanding onto the Newcastle Helix innovation quarter for computing and data science), Newcastle University comprises Humanities and Social Sciences (Newcastle University Business School, Newcastle Law School, Architecture, Planning & Landscape, and Arts & Cultures), Medical Sciences (adjacent to the Royal Victoria Infirmary for Medicine, Dental Sciences, Pharmacy and Biomedical Sciences), and Science, Agriculture and Engineering.\n\nVerify subject-specific A-level, BTEC or IB prerequisites on ncl.ac.uk before locking in your UCAS choices.',
        sourceUrls: [
          'https://www.ncl.ac.uk/who-we-are/our-campuses/faculties-schools-research/',
          'https://www.ncl.ac.uk/undergraduate/applications-offers/',
        ],
      },
      {
        headingEn: 'PARTNERS Academic Summer School route, UCAT & Home loans',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants submit via UCAS: MBBS Medicine (including five-year and four-year accelerated A101 tracks) and BDS Dentistry require UCAT scores and mid-October filing, whereas non-clinical honours courses close in late January.\n\nThrough Newcastle’s pioneering PARTNERS Supported Entry Route, eligible UK widening-participation students receive an offer up to three A-level grades lower conditional on completing the assessed PARTNERS Academic Summer School, alongside UK Student Finance.',
        sourceUrls: [
          'https://www.ncl.ac.uk/undergraduate/applications-offers/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Submitting MSc, LLM, MBA & PhD files in the Apply to Newcastle Portal',
        bodyEn:
          'Graduate applicants create an account in the online Apply to Newcastle Portal rather than UCAS to submit transcripts, personal statements, references and research proposals for taught master’s and MPhil/PhD/MD degrees.',
        sourceUrls: ['https://www.ncl.ac.uk/postgraduate/applications-offers/'],
      },
      {
        headingEn: 'INTO Newcastle pathways, Vice-Chancellor’s awards & UKVI visas',
        audience: 'international',
        bodyEn:
          'Overseas sixth-formers apply through UCAS or enter INTO Newcastle University on campus for International Foundation or International Year One preparation, while master’s and PhD applicants use the Apply to Newcastle Portal (where Vice-Chancellor’s International Scholarships are also assessed).\n\nNewcastle issues Student visa CAS details once offer conditions and deposits clear. Under GOV.UK’s Graduate visa rules, eligible graduates receive 2 years when applying on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK before applying.',
        sourceUrls: [
          'https://www.ncl.ac.uk/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Newcastle University’s PARTNERS Supported Entry Route?',
        answerEn:
          'PARTNERS is Newcastle’s contextual admissions route for eligible UK students, offering up to a three-grade reduction on standard A-level offers alongside completion of the assessed PARTNERS Academic Summer School.',
        sourceUrls: ['https://www.ncl.ac.uk/undergraduate/applications-offers/'],
      },
      {
        questionEn: 'How do I apply for a master’s degree at Newcastle University?',
        answerEn:
          'Create an account and submit your application directly on the Apply to Newcastle Portal rather than UCAS.',
        sourceUrls: ['https://www.ncl.ac.uk/postgraduate/applications-offers/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['newcastle-university', 'northumbria-university', 'university-of-york'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'uk-student-visa-requirements-and-process'],
    sources: [
      { label: 'Faculties, Schools and Research — Newcastle University', url: 'https://www.ncl.ac.uk/who-we-are/our-campuses/faculties-schools-research/' },
      { label: 'Undergraduate Applications and Offers — Newcastle University', url: 'https://www.ncl.ac.uk/undergraduate/applications-offers/' },
      { label: 'Postgraduate Applications and Offers (Apply to Newcastle Portal) — Newcastle University', url: 'https://www.ncl.ac.uk/postgraduate/applications-offers/' },
      { label: 'International Students — Newcastle University', url: 'https://www.ncl.ac.uk/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Newcastle University', 'Newcastle PARTNERS entry', 'Apply to Newcastle Portal', 'Newcastle UCAT Medicine Dentistry'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-york',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of York: Collegiate Campus & UCAS',
    descriptionEn:
      'University of York admissions guide covering its collegiate Heslington campus, Hull York Medical School (UCAT), York Access contextual offers, master’s portals and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Heslington West & East lakeside colleges & Hull York Medical School',
        bodyEn:
          'Set across Campus West and Campus East at Heslington outside historic York, the University of York pairs residential colleges (such as Alcuin, Derwent, Constantine, Goodricke, Halifax, James, Langwith, Vanbrugh and Wentworth) with three faculties: Arts and Humanities, Sciences (Computer Science, Mathematics, Physics, Chemistry, Biology, Psychology, School of Physics, Engineering & Technology, and Hull York Medical School), and Social Sciences (School for Business and Society, York Law School, PPE, Politics and Economics).\n\nUnlike Oxbridge, York’s colleges are non-selective residential communities — admissions tutors in your chosen academic department make all offer decisions.',
        sourceUrls: [
          'https://www.york.ac.uk/about/departments/academic/',
          'https://www.york.ac.uk/study/undergraduate/applying/',
        ],
      },
      {
        headingEn: 'HYMS October Medicine code, Next Step York & UK funding',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply via UCAS: MBBS Medicine runs jointly through Hull York Medical School (HYMS), requiring UCAT and an October UCAS choice under HYMS’s separate UCAS code H75, whereas York’s own Y50 honours and integrated master’s courses close at the January deadline.\n\nQualifying UK learners benefit from contextual tariff reductions and outreach programmes such as Next Step York and YorWay alongside UK Student Finance loans and York bursaries.',
        sourceUrls: [
          'https://www.york.ac.uk/study/undergraduate/applying/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'York postgraduate portal, Wentworth graduate college & PGCE',
        bodyEn:
          'Taught graduate (MA, MSc, MPA, LLM) and research (PhD, MPhil) candidates apply directly online to York (while PGCE teacher-education candidates apply via DfE Apply), with Wentworth College dedicated exclusively to postgraduate students.',
        sourceUrls: ['https://www.york.ac.uk/study/postgraduate-taught/apply/'],
      },
      {
        headingEn: 'York International Pathway College (IPC), CAS & post-study stay',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers apply on UCAS (Y50) or complete an on-campus foundation year taught by York’s own International Pathway College (IPC) when bridging from a national high-school diploma; graduate applicants submit transcripts and English scores directly online.\n\nYork sponsors Student visa CAS letters after unconditional acceptance. Under GOV.UK Graduate visa policy, post-study stay is 2 years for applications submitted on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — re-verify current UKVI rules on GOV.UK.',
        sourceUrls: [
          'https://www.york.ac.uk/study/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I pick a college on my UCAS form when applying to the University of York?',
        answerEn:
          'No. At York you apply to your academic degree course on UCAS; you apply for college accommodation later after accepting your offer.',
        sourceUrls: ['https://www.york.ac.uk/study/undergraduate/applying/'],
      },
      {
        questionEn: 'How does Medicine admission work at York?',
        answerEn:
          'Medicine is delivered jointly through Hull York Medical School (HYMS), requiring the UCAT and an October UCAS application under HYMS’s UCAS code.',
        sourceUrls: ['https://www.york.ac.uk/about/departments/academic/', 'https://www.york.ac.uk/study/undergraduate/applying/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-york', 'university-of-leeds', 'newcastle-university'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'student-accommodation-in-the-uk-explained'],
    sources: [
      { label: 'Academic Departments and Faculties — University of York', url: 'https://www.york.ac.uk/about/departments/academic/' },
      { label: 'Applying for Undergraduate Study — University of York', url: 'https://www.york.ac.uk/study/undergraduate/applying/' },
      { label: 'Applying for Postgraduate Taught Study — University of York', url: 'https://www.york.ac.uk/study/postgraduate-taught/apply/' },
      { label: 'International Students — University of York', url: 'https://www.york.ac.uk/study/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of York', 'Hull York Medical School UCAT', 'York colleges UCAS', 'University of York postgraduate apply'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-exeter',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Exeter: Devon & Cornwall Guide',
    descriptionEn:
      'University of Exeter admissions guide covering Streatham, St Luke’s (Devon) and Penryn (Cornwall) campuses, UCAT Medicine, contextual offers, master’s and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Streatham & St Luke’s in Devon vs Penryn Campus in Cornwall',
        bodyEn:
          'Operating across two South West counties, the University of Exeter organises academic departments into Environment, Science and Economy (home to the triple-accredited University of Exeter Business School, Computer Science, Engineering, Mathematics and the historic Camborne School of Mines), Health and Life Sciences (Exeter Medical School, Biosciences, Psychology and Public Health), and Humanities, Arts and Social Sciences (Law, History, Classics, Languages and Politics).\n\nStreatham and St Luke’s sit in the cathedral city of Exeter in Devon, whereas Penryn near Falmouth in Cornwall hosts ecology, evolutionary biology, renewable energy, mining geology, business and politics — each with distinct UCAS codes.',
        sourceUrls: [
          'https://www.exeter.ac.uk/departments/',
          'https://www.exeter.ac.uk/undergraduate-degrees/apply/',
        ],
      },
      {
        headingEn: 'Exeter Scholars, Flexible Combined Honours & BMBS UCAT entry',
        audience: 'domestic',
        bodyEn:
          'Home sixth-formers apply on UCAS (code E84): BMBS Medicine requires UCAT and mid-October filing, whereas single-honours, placement-year and Flexible Combined Honours degrees close in late January.\n\nExeter’s contextual offer framework and Exeter Scholars outreach pathways lower standard A-level/IB offers by up to three grades for eligible UK applicants, alongside Student Finance tuition and maintenance loans.',
        sourceUrls: [
          'https://www.exeter.ac.uk/undergraduate-degrees/apply/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Direct master’s, MBA, MPA & doctoral portal applications',
        bodyEn:
          'Prospective MSc, MA, The Exeter MBA, MPA, LLM and MPhil/PhD students apply online via Exeter’s postgraduate application system, checking campus location (Devon vs Cornwall) before submitting.',
        sourceUrls: ['https://www.exeter.ac.uk/masters-degrees/apply/'],
      },
      {
        headingEn: 'INTO Exeter foundation pathways, Global Excellence awards & visas',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate candidates apply via UCAS or enrol in INTO University of Exeter on Streatham Campus for International Foundation or International Year One preparation, while graduate applicants apply directly online and can compete for Exeter Global Excellence Scholarships.\n\nExeter issues CAS sponsorship for UK Student visas once offer conditions are fulfilled. Under GOV.UK’s Graduate visa rules, post-study work lasts 2 years for applications lodged on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK for live UKVI rules.',
        sourceUrls: [
          'https://www.exeter.ac.uk/international-students/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between Exeter’s Streatham and Penryn campuses?',
        answerEn:
          'Streatham (alongside St Luke’s for Medicine/Health) is in the city of Exeter in Devon, whereas Penryn in Cornwall houses specialist ecology, conservation, renewable energy, mining engineering (Camborne School of Mines), politics and humanities programmes.',
        sourceUrls: ['https://www.exeter.ac.uk/departments/', 'https://www.exeter.ac.uk/undergraduate-degrees/apply/'],
      },
      {
        questionEn: 'Does Exeter offer Flexible Combined Honours?',
        answerEn:
          'Yes. Exeter’s Flexible Combined Honours degree lets undergraduates combine two or three subjects across departments with tailored study pathways.',
        sourceUrls: ['https://www.exeter.ac.uk/undergraduate-degrees/apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-exeter', 'university-of-bristol', 'university-of-bath'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'russell-group-universities-explained', 'uk-graduate-route-visa-explained'],
    sources: [
      { label: 'Faculties and Academic Departments — University of Exeter', url: 'https://www.exeter.ac.uk/departments/' },
      { label: 'Apply for Undergraduate Degrees — University of Exeter', url: 'https://www.exeter.ac.uk/undergraduate-degrees/apply/' },
      { label: 'Apply for Master’s Degrees — University of Exeter', url: 'https://www.exeter.ac.uk/masters-degrees/apply/' },
      { label: 'International Students — University of Exeter', url: 'https://www.exeter.ac.uk/international-students/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Exeter', 'Exeter Streatham vs Penryn', 'University of Exeter Business School admission', 'Exeter contextual offer'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-liverpool',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Liverpool: Clinical & UCAS Guide',
    descriptionEn:
      'Step-by-step University of Liverpool admissions guide covering its three Russell Group faculties, UCAT Medicine/Dentistry/Vet routes, master’s portals and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Brownlow Hill civic campus, Leahurst veterinary estate & ULMS',
        bodyEn:
          'Originating in 1881 as England’s original “red-brick” civic university in central Liverpool (paired with the 360-hectare Leahurst veterinary teaching estate on the Wirral Peninsula), the University of Liverpool spans Health and Life Sciences (Medicine, Dentistry, Veterinary Science, Life Sciences, Psychology and Health Sciences), Humanities and Social Sciences (triple-accredited University of Liverpool Management School, Law & Social Justice, and the RIBA-accredited Liverpool School of Architecture), and Science and Engineering (Chemistry, Computer Science, Mathematical Sciences, Physics and Engineering).\n\nBecause clinical and accredited professional degrees form a high proportion of Liverpool’s places, confirm required Chemistry, Biology or Mathematics subjects early.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/departments/',
          'https://www.liverpool.ac.uk/undergraduate/applying/',
        ],
      },
      {
        headingEn: 'Clinical October UCAS cut-offs (Med/Dent/Vet) & Liverpool Scholars',
        audience: 'domestic',
        bodyEn:
          'Domestic sixth-formers apply via UCAS (institution code L41): MBChB Medicine, BDS Dental Surgery and BVSc Veterinary Science all close in mid-October (with UCAT required for Medicine and Dentistry and work-experience forms for Veterinary Science), while non-clinical courses run to late January.\n\nEligible UK learners receive reduced contextual offers through Liverpool Scholars, Realising Opportunities or postcode/school criteria, alongside UK Student Finance loans.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/undergraduate/applying/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'ULMS, Architecture & STEM master’s and PhD portal entry',
        bodyEn:
          'Candidates for MSc, MA, MBA, LLM, MArch, MRes and doctoral degrees submit applications directly through Liverpool’s online postgraduate portal rather than UCAS.',
        sourceUrls: ['https://www.liverpool.ac.uk/postgraduate-taught/applying/'],
      },
      {
        headingEn: 'Kaplan Liverpool International College, CAS & UK visa rules',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers apply on UCAS for Year 1 entry or enrol at the on-campus University of Liverpool International College (Kaplan) when a foundation certificate is needed, while graduate applicants apply directly online with transcripts and English scores.\n\nLiverpool issues CAS sponsorship for UK Student visas after unconditional offer acceptance. Published GOV.UK Graduate visa rules provide 2 years for applications submitted on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK before applying.',
        sourceUrls: [
          'https://www.liverpool.ac.uk/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Liverpool courses have an October UCAS deadline?',
        answerEn:
          'Undergraduate Medicine, Dentistry and Veterinary Science at the University of Liverpool all require UCAS submission by mid-October.',
        sourceUrls: ['https://www.liverpool.ac.uk/undergraduate/applying/'],
      },
      {
        questionEn: 'How do international postgraduate students apply to Liverpool?',
        answerEn:
          'International taught master’s and PhD applicants apply directly online through the University of Liverpool postgraduate portal (or via an authorised representative) with transcripts and English test results.',
        sourceUrls: ['https://www.liverpool.ac.uk/postgraduate-taught/applying/', 'https://www.liverpool.ac.uk/international/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-liverpool', 'liverpool-john-moores-university', 'university-of-manchester'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'how-to-study-veterinary-medicine-in-the-uk', 'russell-group-universities-explained'],
    sources: [
      { label: 'Academic Faculties, Schools and Institutes — University of Liverpool', url: 'https://www.liverpool.ac.uk/departments/' },
      { label: 'Applying for Undergraduate Study — University of Liverpool', url: 'https://www.liverpool.ac.uk/undergraduate/applying/' },
      { label: 'Applying for Postgraduate Taught Study — University of Liverpool', url: 'https://www.liverpool.ac.uk/postgraduate-taught/applying/' },
      { label: 'International Students — University of Liverpool', url: 'https://www.liverpool.ac.uk/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Liverpool', 'Liverpool UCAT Medicine Dentistry', 'Liverpool Veterinary Science UCAS', 'Liverpool Management School'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-bath',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Bath: Placements, UCAS & MSc',
    descriptionEn:
      'Complete University of Bath admissions guide: Claverton Down faculties, School of Management, sandwich placement years, TMUA/STEP reduced offers and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Claverton Down campus, School of Management & placement culture',
        bodyEn:
          'Perched on Claverton Down overlooking the UNESCO World Heritage city of Bath, the University of Bath comprises three faculties — Engineering & Design (including Architecture & Civil, Mechanical, Electronic & Electrical, and Chemical Engineering), Humanities & Social Sciences, and Science (Computer Science, Mathematical Sciences, Natural Sciences and Life Sciences) — plus the standalone University of Bath School of Management.\n\nProfessional sandwich placements are embedded across almost every undergraduate discipline at Bath, allowing students to compare three-year full-time and four-year placement/study-abroad UCAS codes.',
        sourceUrls: [
          'https://www.bath.ac.uk/departments/faculties-and-school/',
          'https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/',
        ],
      },
      {
        headingEn: 'UK Home UCAS entry, optional maths tests & contextual offers',
        audience: 'domestic',
        bodyEn:
          'UK Home undergraduates apply via UCAS by the January equal-consideration deadline. Quantitative degrees in Mathematical Sciences, Computer Science and Economics strongly value Further Mathematics and may make alternative (one-grade lower) A-level offers to candidates presenting strong TMUA or STEP results or an Extended Project Qualification (EPQ).\n\nBath operates contextual admissions and Pathway to Bath / Gold Scholarship support alongside UK Student Finance.',
        sourceUrls: [
          'https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Taught postgraduate MSc, MBA and doctoral applications',
        bodyEn:
          'Applicants for taught master’s (MSc, MA, MBA, MRes) and doctoral degrees apply directly online via Bath’s Application Tracker. School of Management and Computer Science MSc programmes frequently have round deadlines and application fees, so apply well ahead of spring.',
        sourceUrls: ['https://www.bath.ac.uk/guides/applying-for-a-taught-postgraduate-course/'],
      },
      {
        headingEn: 'International students: qualifications, CAS & UK Graduate Route',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply via UCAS (presenting A-levels, IB, APs or country-specific equivalents, or completing Bath’s International Foundation Year), while postgraduate applicants apply directly online.\n\nRemember that selecting a four-year undergraduate course with a professional placement year affects the duration of your CAS and Student visa. Under GOV.UK Graduate Route rules, post-study stay is 2 years for applications on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — verify current UKVI policy on GOV.UK.',
        sourceUrls: [
          'https://www.bath.ac.uk/topics/studying-at-bath-as-an-international-student/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Should I choose the placement-year UCAS code when applying to Bath?',
        answerEn:
          'Bath offers separate UCAS course codes with and without a professional placement or study-abroad year; international students requiring a Student visa often choose the four-year placement code upfront so their initial CAS covers the full duration.',
        sourceUrls: [
          'https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/',
          'https://www.bath.ac.uk/topics/studying-at-bath-as-an-international-student/',
        ],
      },
      {
        questionEn: 'Does Bath accept TMUA or STEP for lower A-level offers?',
        answerEn:
          'Several mathematical and computing courses at Bath publish an alternative reduced A-level offer for candidates achieving specified scores in TMUA or STEP; check your exact course entry page.',
        sourceUrls: ['https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'tmua', 'step', 'ielts', 'toefl', 'gmat', 'gre'],
    relatedCollegeSlugs: ['university-of-bath', 'university-of-bristol', 'loughborough-university'],
    relatedGuideSlugs: ['sandwich-courses-and-placement-years-explained', 'ucas-application-process-explained', 'studying-business-and-management-in-the-uk'],
    sources: [
      { label: 'Faculties and School of Management — University of Bath', url: 'https://www.bath.ac.uk/departments/faculties-and-school/' },
      { label: 'Applying for an Undergraduate Course — University of Bath', url: 'https://www.bath.ac.uk/guides/applying-for-an-undergraduate-course/' },
      { label: 'Applying for a Taught Postgraduate Course — University of Bath', url: 'https://www.bath.ac.uk/guides/applying-for-a-taught-postgraduate-course/' },
      { label: 'Studying at Bath as an International Student — University of Bath', url: 'https://www.bath.ac.uk/topics/studying-at-bath-as-an-international-student/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Bath', 'Bath placement year UCAS', 'Bath School of Management admission', 'Bath alternative offer TMUA'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-lancaster-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Lancaster University: LUMS, Colleges & UCAS',
    descriptionEn:
      'Lancaster University admissions guide: collegiate Bailrigg campus, Part I flexible minor system, Lancaster University Management School, UCAT Medicine and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Bailrigg collegiate parkland, LUMS & flexible Part I minor subjects',
        bodyEn:
          'Woodland-fringed at Bailrigg three miles south of Lancaster city centre, Lancaster University combines nine residential colleges (including Bowland, Cartmel, County, Furness, Fylde, Grizedale, Lonsdale, Pendle and Graduate College) with four academic faculties: quadruple-accredited Lancaster University Management School (LUMS), Science and Technology, Humanities, Arts and Social Sciences (including Lancaster Law School), and Health and Medicine.\n\nDistinctively among English universities, many non-clinical Lancaster degrees use a “Part I” first year in which students take modules across two or three subjects before confirming their Part II major/minor degree.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/about-us/faculties-and-departments/',
          'https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/',
        ],
      },
      {
        headingEn: 'UCAS Hub submission, Lancaster Medical School UCAT & Access offers',
        audience: 'domestic',
        bodyEn:
          'Domestic sixth-formers apply via the UCAS Hub (code L14): Lancaster Medical School’s MBChB Medicine and Surgery requires UCAT and mid-October filing followed by Multiple Mini Interviews, whereas LUMS, Law, Computing and Humanities courses close in late January.\n\nQualifying UK widening-participation students receive reduced grade offers under Lancaster’s contextual admissions policy and Lancaster Access Programme, alongside UK Student Finance.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Graduate College, LUMS MSc/MBA & doctoral portal applications',
        bodyEn:
          'Postgraduate taught and PhD applicants submit directly through Lancaster’s online myLancaster portal and become members of Graduate College.',
        sourceUrls: ['https://www.lancaster.ac.uk/study/postgraduate/applying-for-postgraduate-study/'],
      },
      {
        headingEn: 'Bailrigg ISC foundation, Global Scholarships & UK visa rules',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers apply on UCAS or complete foundation preparation at the on-campus Lancaster University International Study Centre, while graduate candidates upload transcripts and English proficiency scores online (with automatic consideration for Lancaster Global Scholarships where eligible).\n\nLancaster sponsors CAS letters for UK Student visas. Under GOV.UK Graduate Route rules, post-study work lasts 2 years for applications submitted on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK before applying.',
        sourceUrls: [
          'https://www.lancaster.ac.uk/study/international-students/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Lancaster’s Part I minor subject system work?',
        answerEn:
          'On many Lancaster bachelor’s courses, first-year (Part I) students take modules in up to three subjects, allowing eligible students to switch or combine subjects going into Part II (years two and three) if prerequisites are met.',
        sourceUrls: ['https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/'],
      },
      {
        questionEn: 'Does Lancaster Medical School use UCAT?',
        answerEn:
          'Yes. Lancaster Medical School uses UCAT alongside academic screening and Multiple Mini Interviews (MMIs) for October UCAS applicants.',
        sourceUrls: ['https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['lancaster-university', 'university-academy-92', 'university-of-york'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'studying-business-and-management-in-the-uk', 'uk-graduate-route-visa-explained'],
    sources: [
      { label: 'Faculties and Departments — Lancaster University', url: 'https://www.lancaster.ac.uk/about-us/faculties-and-departments/' },
      { label: 'How to Apply for Undergraduate Study — Lancaster University', url: 'https://www.lancaster.ac.uk/study/undergraduate/how-to-apply/' },
      { label: 'Applying for Postgraduate Study — Lancaster University', url: 'https://www.lancaster.ac.uk/study/postgraduate/applying-for-postgraduate-study/' },
      { label: 'International Students — Lancaster University', url: 'https://www.lancaster.ac.uk/study/international-students/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Lancaster University', 'LUMS Lancaster admission', 'Lancaster Part I minor system', 'Lancaster Global Scholarship'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-loughborough-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Loughborough University: Engineering, Sport & PG',
    descriptionEn:
      'Admissions guide to Loughborough University across its East Midlands undergraduate campus and Loughborough London postgraduate campus, placements, UCAS and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'East Midlands campus & Queen Elizabeth Olympic Park London campus',
        bodyEn:
          'Loughborough University operates a large single-site campus in Leicestershire spanning Engineering (Aeronautical, Automotive, Chemical, Materials, Civil, Mechanical and Electronic), Design and Creative Arts, Sport, Exercise and Health Sciences, Science (Computer Science, Mathematics, Chemistry, Physics), Social Sciences and Humanities, and Loughborough Business School — plus Loughborough University London on Queen Elizabeth Olympic Park dedicated exclusively to postgraduate taught and research study.',
        sourceUrls: [
          'https://www.lboro.ac.uk/departments/',
          'https://www.lboro.ac.uk/study/apply/',
        ],
      },
      {
        headingEn: 'UK Home UCAS entry, portfolios, placement years & Path to Success',
        audience: 'domestic',
        bodyEn:
          'UK undergraduate candidates apply via UCAS by the January equal-consideration deadline. Fine Art, Graphic Design, Industrial Design and Product Design courses may request digital portfolios or interviews after UCAS submission, and most degrees offer a four-year sandwich option awarding a Diploma in Professional Studies (DPS) or International Studies.\n\nEligible UK students can access contextual offers (including Lboro Access / Path to Success) alongside statutory UK Student Finance.',
        sourceUrls: [
          'https://www.lboro.ac.uk/study/undergraduate/apply/',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate applications for Loughborough & London campuses',
        bodyEn:
          'Taught master’s (MA, MSc, MBA) and PhD/MPhil candidates apply directly online via Loughborough’s Applicant Portal, selecting either the Leicestershire campus or Loughborough University London.',
        sourceUrls: ['https://www.lboro.ac.uk/study/apply/'],
      },
      {
        headingEn: 'International students: ONCAMPUS pathways, CAS & Graduate visa',
        audience: 'international',
        bodyEn:
          'International undergraduates apply via UCAS (or through ONCAMPUS Loughborough for foundation preparation), while international postgraduates apply directly online with transcripts and IELTS, TOEFL or PTE scores.\n\nNote that London living-cost financial evidence for a UK Student visa differs from outside-London rates if you enrol at Loughborough University London. Under GOV.UK Graduate Route rules, post-study work lasts 2 years for applications on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check GOV.UK before applying.',
        sourceUrls: [
          'https://www.lboro.ac.uk/study/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can undergraduates study at Loughborough University London?',
        answerEn:
          'No. All undergraduate degrees are taught on the main Leicestershire campus; Loughborough University London on Queen Elizabeth Olympic Park offers postgraduate master’s, executive and research programmes only.',
        sourceUrls: ['https://www.lboro.ac.uk/departments/', 'https://www.lboro.ac.uk/study/apply/'],
      },
      {
        questionEn: 'Do Loughborough Design degrees require a portfolio?',
        answerEn:
          'Many School of Design and Creative Arts courses invite shortlisted UCAS applicants to upload a digital portfolio or attend an interview/portfolio review; check your specific course page.',
        sourceUrls: ['https://www.lboro.ac.uk/study/undergraduate/apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['loughborough-university', 'university-of-nottingham', 'university-of-bath'],
    relatedGuideSlugs: ['sandwich-courses-and-placement-years-explained', 'ucas-application-process-explained', 'uk-student-visa-financial-requirements'],
    sources: [
      { label: 'Schools and Academic Departments — Loughborough University', url: 'https://www.lboro.ac.uk/departments/' },
      { label: 'Apply to Study (Undergraduate & Postgraduate) — Loughborough University', url: 'https://www.lboro.ac.uk/study/apply/' },
      { label: 'Applying for Undergraduate Study — Loughborough University', url: 'https://www.lboro.ac.uk/study/undergraduate/apply/' },
      { label: 'International Students — Loughborough University', url: 'https://www.lboro.ac.uk/study/international/' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Loughborough University', 'Loughborough Sport Design Engineering UCAS', 'Loughborough University London masters', 'Loughborough placement year'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-soas-university-of-london',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into SOAS University of London: Law, Languages & Dev',
    descriptionEn:
      'SOAS University of London admissions guide: Bloomsbury specialist colleges for Asia, Africa & Middle East studies, LNAT Law, UCAS entry, master’s portals and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Bloomsbury’s specialist University of London institution',
        bodyEn:
          'Located on Russell Square in central London’s Bloomsbury academic quarter, SOAS University of London specialises in the languages, cultures, law, economics, politics, development studies, anthropology, finance and arts of Asia, Africa and the Middle East across its College of Humanities, College of Law and College of Social Sciences.\n\nSingle-honours and two-subject joint degrees allow undergraduates to pair a disciplinary degree (such as Law, Economics, Politics or Development Studies) with intensive regional or language study.',
        sourceUrls: [
          'https://www.soas.ac.uk/about/governance/colleges',
          'https://www.soas.ac.uk/how-apply-undergraduate-study',
        ],
      },
      {
        headingEn: 'UK Home UCAS applications, LNAT Law & contextual admissions',
        audience: 'domestic',
        bodyEn:
          'UK Home applicants apply online through UCAS by the January equal-consideration deadline. Candidates applying to SOAS LLB Law programmes must check LNAT registration deadlines for their entry cycle.\n\nEligible UK students access London maintenance-loan rates via Student Finance alongside SOAS contextual offers and widening-participation bursaries.',
        sourceUrls: [
          'https://www.soas.ac.uk/how-apply-undergraduate-study',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate taught master’s, LLM and doctoral research entry',
        bodyEn:
          'Applicants for MA, MSc, LLM and MPhil/PhD programmes apply directly through the SOAS online postgraduate portal, submitting transcripts, a supporting statement and academic references (plus a research proposal for doctoral entry).',
        sourceUrls: ['https://www.soas.ac.uk/how-apply-postgraduate-study'],
      },
      {
        headingEn: 'International students: IFCELS foundation, London funds & visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates apply via UCAS (or apply for SOAS’s on-campus International Foundation Programme — ICC — if bridging from a 12-year secondary diploma), while postgraduate candidates apply directly online.\n\nBecause SOAS sits in central London, international Student visa applicants must budget for UKVI’s inner-London monthly living-cost maintenance threshold. Under GOV.UK Graduate Route rules, post-study permission is 2 years on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — verify current details on GOV.UK.',
        sourceUrls: [
          'https://www.soas.ac.uk/international',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need prior knowledge of an Asian, African or Middle Eastern language for SOAS?',
        answerEn:
          'Most SOAS ab initio language and joint-honours degrees teach languages from beginner level with no prior knowledge required, alongside advanced tracks for heritage or experienced speakers.',
        sourceUrls: ['https://www.soas.ac.uk/how-apply-undergraduate-study'],
      },
      {
        questionEn: 'Does SOAS require the LNAT for LLB Law?',
        answerEn:
          'SOAS participates in the LNAT for undergraduate Law admissions; verify the exact LNAT sitting deadline on soas.ac.uk and lnat.ac.uk before submitting your UCAS application.',
        sourceUrls: ['https://www.soas.ac.uk/how-apply-undergraduate-study'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'lnat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['soas-university-of-london', 'university-college-london', 'london-school-of-economics'],
    relatedGuideSlugs: ['studying-in-london-as-an-international-student', 'lnat-and-uk-law-admissions-tests-explained', 'chevening-scholarship-guide'],
    sources: [
      { label: 'Colleges and Schools — SOAS University of London', url: 'https://www.soas.ac.uk/about/governance/colleges' },
      { label: 'How to Apply for Undergraduate Study — SOAS University of London', url: 'https://www.soas.ac.uk/how-apply-undergraduate-study' },
      { label: 'How to Apply for Postgraduate Study — SOAS University of London', url: 'https://www.soas.ac.uk/how-apply-postgraduate-study' },
      { label: 'International Students — SOAS University of London', url: 'https://www.soas.ac.uk/international' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into SOAS', 'SOAS University of London admission', 'SOAS LLB Law LNAT', 'SOAS Development Studies masters'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-swansea-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Swansea University: Singleton, Bay, GEM & UCAS',
    descriptionEn:
      'Swansea University admissions guide: Singleton Park and Bay beachfront campuses, Graduate Entry Medicine (GAMSAT/UCAT), Student Finance Wales and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Singleton Park and Bay beachfront campuses across three faculties',
        bodyEn:
          'Situated along Swansea Bay in South Wales, Swansea University teaches across three faculties: Science and Engineering (primarily on the beachfront Bay Campus alongside the School of Management), Medicine, Health and Life Science (on Singleton Park Campus adjacent to Singleton Hospital), and Humanities and Social Sciences (including the Hillary Rodham Clinton School of Law).',
        sourceUrls: [
          'https://www.swansea.ac.uk/the-university/faculties/',
          'https://www.swansea.ac.uk/undergraduate/how-to-apply/',
        ],
      },
      {
        headingEn: 'Welsh & UK UCAS applications, Graduate Entry Medicine & SFW',
        audience: 'domestic',
        bodyEn:
          'UK Home undergraduate applicants apply through UCAS, presenting A-levels, BTECs, the Welsh Baccalaureate Skills Challenge Certificate or IB. Swansea Medical School’s four-year MB BCh is a Graduate Entry Medicine (GEM) programme requiring an undergraduate degree, either GAMSAT or UCAT, and an October UCAS submission.\n\nOrdinarily resident Welsh students apply through Student Finance Wales (which combines maintenance grant and loan support regardless of whether they study in Wales or elsewhere in the UK), while students from England, Scotland and Northern Ireland use their own home funding agencies.',
        sourceUrls: [
          'https://www.swansea.ac.uk/undergraduate/how-to-apply/',
          SF_WALES,
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate Learner Gateway applications',
        bodyEn:
          'Taught master’s (MSc, MA, LLM) and doctoral candidates apply directly online through Swansea University’s Learner Gateway portal.',
        sourceUrls: ['https://www.swansea.ac.uk/postgraduate/apply/'],
      },
      {
        headingEn: 'International students: UCAS or direct apply, The College & visas',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates can apply either via UCAS or directly to Swansea University (when not applying to multiple UK universities via UCAS), or join foundation/International Year One pathways at The College, Swansea University.\n\nSwansea sponsors Student visa CAS letters once academic, English and deposit steps are complete. Per GOV.UK, Graduate Route post-study work lasts 2 years for applications on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — verify current UKVI guidance on GOV.UK.',
        sourceUrls: [
          'https://www.swansea.ac.uk/international/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Swansea Medical School accept GAMSAT or UCAT for Graduate Entry Medicine?',
        answerEn:
          'Swansea’s four-year Graduate Entry Medicine (MB BCh) programme accepts either GAMSAT or UCAT alongside an eligible undergraduate degree; check Swansea Medical School’s current entry page for minimum test cut-offs.',
        sourceUrls: ['https://www.swansea.ac.uk/undergraduate/how-to-apply/'],
      },
      {
        questionEn: 'How does Student Finance Wales support Welsh undergraduates?',
        answerEn:
          'Eligible Welsh-domiciled undergraduates apply via Student Finance Wales for tuition fee loans and a statutory living-cost package blending a non-repayable Welsh Government Learning Grant with a maintenance loan.',
        sourceUrls: [SF_WALES],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'gamsat', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['swansea-university', 'aberystwyth-university', 'bangor-university'],
    relatedGuideSlugs: ['graduate-entry-medicine-in-the-uk-and-ireland', 'ucas-application-process-explained', 'uk-student-visa-requirements-and-process'],
    sources: [
      { label: 'Academic Faculties — Swansea University', url: 'https://www.swansea.ac.uk/the-university/faculties/' },
      { label: 'How to Apply for Undergraduate Study — Swansea University', url: 'https://www.swansea.ac.uk/undergraduate/how-to-apply/' },
      { label: 'Apply for Postgraduate Study — Swansea University', url: 'https://www.swansea.ac.uk/postgraduate/apply/' },
      { label: 'International Students — Swansea University', url: 'https://www.swansea.ac.uk/international/' },
      { label: 'Undergraduate Finance — Student Finance Wales', url: SF_WALES },
      { label: 'Student Finance Overview — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Swansea University', 'Swansea Graduate Entry Medicine GAMSAT UCAT', 'Swansea Bay Campus Engineering', 'Student Finance Wales'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-aberystwyth-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Aberystwyth University: Entrance Exams & UCAS',
    descriptionEn:
      'Aberystwyth University admissions guide: Penglais coastal campus, IBERS & International Politics, Aberystwyth Entrance Scholarships, Student Finance Wales and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Wales’s historic coastal university, International Politics & IBERS',
        bodyEn:
          'Founded in 1872 on the Cardigan Bay coast in Ceredigion, Aberystwyth University houses specialist departments including the Department of International Politics, the Institute of Biological, Environmental and Rural Sciences (IBERS, including veterinary science in partnership with the Royal Veterinary College), Computer Science, Geography & Earth Sciences, Aberystwyth Business School, Law & Criminology, and Creative Arts.\n\nCourses are delivered in English with optional Welsh-medium modules and scholarships supported through Coleg Cymraeg Cenedlaethol.',
        sourceUrls: [
          'https://www.aber.ac.uk/en/about-us/history/',
          'https://www.aber.ac.uk/en/about-us/departments-faculties/',
        ],
      },
      {
        headingEn: 'UK UCAS entry, Entrance Scholarship exams & Student Finance Wales',
        audience: 'domestic',
        bodyEn:
          'UK Home applicants apply through UCAS (observing the mid-October deadline for BVetSci Veterinary Science and the January deadline for other honours degrees). Distinctively in the UK, Aberystwyth still holds optional competitive Entrance Scholarship Examinations each spring that award annual merit scholarships and unconditional/reduced offers to strong performers.\n\nWelsh-resident students apply via Student Finance Wales, while students from England, Scotland and Northern Ireland apply through their respective national student finance bodies.',
        sourceUrls: [
          'https://www.aber.ac.uk/en/study-with-us/ug-studies/',
          SF_WALES,
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate taught, distance-learning and research portals',
        bodyEn:
          'Applicants for full-time, part-time and distance-learning MA, MSc, LLM, MBA and PhD programmes apply directly online through Aberystwyth’s postgraduate admissions portal.',
        sourceUrls: ['https://www.aber.ac.uk/en/study-with-us/pg-studies/apply/'],
      },
      {
        headingEn: 'International students: UCAS, Direct or US Common App & UK visas',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants can apply via UCAS, apply directly online to Aberystwyth (for international applicants not registered with UCAS), or — as an option specifically for students applying from the USA — apply online via CommonApp for non-veterinary courses, while international postgraduates apply directly online.\n\nAberystwyth sponsors CAS letters for the UK Student visa and offers International Accommodation Awards on selected intakes (verify current terms on aber.ac.uk). Under GOV.UK rules, Graduate Route post-study permission is 2 years on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — confirm current UKVI rules on GOV.UK.',
        sourceUrls: [
          'https://www.aber.ac.uk/en/study-with-us/international/how-to-apply/',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the Aberystwyth University Entrance Scholarship Exams?',
        answerEn:
          'Aberystwyth runs optional subject-based Entrance Scholarship exams for undergraduate applicants each year, awarding merit scholarships (and potential offer adjustments) without penalising candidates who do not win an award.',
        sourceUrls: ['https://www.aber.ac.uk/en/study-with-us/ug-studies/'],
      },
      {
        questionEn: 'Who can apply to Aberystwyth University via Common App?',
        answerEn:
          'Aberystwyth offers CommonApp as an undergraduate application option specifically for students from the USA; international undergraduate applicants from any country who are not registered with UCAS can apply via Aberystwyth’s direct online portal (or apply via UCAS).',
        sourceUrls: ['https://www.aber.ac.uk/en/study-with-us/international/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'sat', 'act', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['aberystwyth-university', 'swansea-university', 'bangor-university'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'how-to-study-veterinary-medicine-in-the-uk', 'uk-student-visa-requirements-and-process'],
    sources: [
      { label: 'History of Aberystwyth University (Founded 1872)', url: 'https://www.aber.ac.uk/en/about-us/history/' },
      { label: 'Academic Departments and Faculties — Aberystwyth University', url: 'https://www.aber.ac.uk/en/about-us/departments-faculties/' },
      { label: 'Undergraduate Study & Entrance Scholarships — Aberystwyth University', url: 'https://www.aber.ac.uk/en/study-with-us/ug-studies/' },
      { label: 'Apply for Postgraduate Study — Aberystwyth University', url: 'https://www.aber.ac.uk/en/study-with-us/pg-studies/apply/' },
      { label: 'International Applicants: How to Apply — Aberystwyth University', url: 'https://www.aber.ac.uk/en/study-with-us/international/how-to-apply/' },
      { label: 'Undergraduate Finance — Student Finance Wales', url: SF_WALES },
      { label: 'Student Finance Overview — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Aberystwyth University', 'Aberystwyth Entrance Scholarships', 'IBERS Veterinary Science Aberystwyth', 'Aberystwyth International Politics'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-bangor-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Bangor University: Ocean Sciences, Medicine & PG',
    descriptionEn:
      'Bangor University admissions guide covering North Wales Medical School, Ocean & Environmental Sciences, UCAS code B06, Direct Application Portal and UK visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Menai Strait campus, Ocean Sciences & North Wales Medical School',
        bodyEn:
          'Set between Eryri (Snowdonia) and the Menai Strait in Gwynedd, North Wales, Bangor University organises its schools into three colleges: Arts, Humanities and Social Sciences (including the Albert Gubay Business School, North Wales Law School and School of Education), Science and Engineering (Ocean Sciences, Environmental & Natural Sciences, and Computer Science & Electronic Engineering), and Medicine and Health (home to Psychology, Health Sciences and the North Wales Medical School).',
        sourceUrls: [
          'https://www.bangor.ac.uk/about/academic-schools-and-colleges',
          'https://www.bangor.ac.uk/study/undergraduate/apply',
        ],
      },
      {
        headingEn: 'UK Home UCAS code B06, Medicine UCAT/GAMSAT & Welsh funding',
        audience: 'domestic',
        bodyEn:
          'UK Home undergraduate candidates apply online through UCAS using institution code B06. Applicants to North Wales Medical School’s BMBS Medicine tracks (school-leaver and graduate entry) apply by the mid-October UCAS deadline with UCAT (or GAMSAT where specified for graduate entry), while all other honours degrees follow the January UCAS deadline.\n\nWelsh-domiciled undergraduates fund their studies via Student Finance Wales, and Bangor also runs optional Entrance Scholarship exams and bilingual Welsh-medium bursaries.',
        sourceUrls: [
          'https://www.bangor.ac.uk/study/undergraduate/apply',
          SF_WALES,
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate applications via Bangor’s Direct Online Portal',
        bodyEn:
          'Taught master’s (MSc, MA, MBA, LLM) and doctoral research applicants submit applications directly through Bangor University’s Direct Online Application Portal.',
        sourceUrls: ['https://www.bangor.ac.uk/study/postgraduate/apply'],
      },
      {
        headingEn: 'International students: direct portal, BUIC pathways & visas',
        audience: 'international',
        bodyEn:
          'International applicants can apply directly via Bangor’s online portal for both non-medical undergraduate and postgraduate degrees (or via UCAS for undergraduate study, and Bangor University International College for pathway years), providing academic transcripts and English proficiency scores.\n\nBangor sponsors UK Student visa CAS letters once offer conditions are satisfied. Check GOV.UK for current Graduate Route post-study work durations (2 years on or before 31 December 2026, 18 months from 1 January 2027, 3 years for PhDs).',
        sourceUrls: [
          'https://www.bangor.ac.uk/international',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Bangor University’s UCAS institution code?',
        answerEn:
          'Bangor University’s UCAS institution code is B06.',
        sourceUrls: ['https://www.bangor.ac.uk/study/undergraduate/apply'],
      },
      {
        questionEn: 'Can international undergraduates apply directly to Bangor without UCAS?',
        answerEn:
          'International applicants applying only to Bangor for non-medical undergraduate degrees can submit through Bangor’s Direct Online Application Portal, while applicants targeting multiple UK universities or Medicine use UCAS.',
        sourceUrls: ['https://www.bangor.ac.uk/international', 'https://www.bangor.ac.uk/study/undergraduate/apply'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'gamsat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['bangor-university', 'aberystwyth-university', 'swansea-university'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'how-to-study-medicine-in-the-uk', 'uk-student-visa-requirements-and-process'],
    sources: [
      { label: 'Academic Schools and Colleges — Bangor University', url: 'https://www.bangor.ac.uk/about/academic-schools-and-colleges' },
      { label: 'Apply for Undergraduate Study (UCAS B06) — Bangor University', url: 'https://www.bangor.ac.uk/study/undergraduate/apply' },
      { label: 'Apply for Postgraduate Study — Bangor University', url: 'https://www.bangor.ac.uk/study/postgraduate/apply' },
      { label: 'International Students — Bangor University', url: 'https://www.bangor.ac.uk/international' },
      { label: 'Undergraduate Finance — Student Finance Wales', url: SF_WALES },
      { label: 'Student Finance Overview — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Bangor University', 'North Wales Medical School Bangor', 'Bangor Ocean Sciences Psychology', 'Bangor UCAS B06'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-college-cork',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into University College Cork (UCC): CAO & Non-EU Guide',
    descriptionEn:
      'Complete University College Cork (UCC) admissions guide: four colleges, CAO Leaving Certificate/A-level entry, HPAT/GAMSAT Medicine, non-EU portal and Stamp 1G.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Four constituent colleges of the National University of Ireland in Cork',
        bodyEn:
          'Founded in 1845 in Cork, Ireland’s second-largest city, University College Cork (UCC) teaches across four colleges: Arts, Celtic Studies and Social Sciences, Business and Law (Cork University Business School and School of Law), Medicine and Health (Medicine, Dentistry, Pharmacy, Nursing and Clinical Therapies), and Science, Engineering and Food Science (including Computer Science & IT).\n\nUnder Ireland’s National Framework of Qualifications (NFQ), UCC honours bachelor’s degrees sit at NFQ Level 8 (typically three or four years, longer for clinical tracks); note that qualifying as an Irish solicitor after a BCL/LLB or non-law degree proceeds separately through the Law Society of Ireland’s FE-1 exams.',
        sourceUrls: [
          'https://www.ucc.ie/en/schoolsdepartments/',
          'https://www.ucc.ie/en/study/undergrad/',
          LAW_SOCIETY_FE1,
        ],
      },
      {
        headingEn: 'Irish, UK & EU CAO entry, HPAT/GAMSAT Medicine & SUSI/Free Fees',
        audience: 'domestic',
        bodyEn:
          'Irish, UK and EU/EEA/Swiss undergraduate applicants apply centrally through the Central Applications Office (CAO), ranked on Leaving Certificate points (or converted A-level, IB or EU national school points) plus subject matriculation requirements such as Irish/third-language rules where applicable. EU undergraduate Medicine (CK701) requires sitting HPAT-Ireland in the same year, while Graduate Entry Medicine (CK791) uses GAMSAT.\n\nEligible resident Irish/EU/EEA/UK first-time undergraduates qualify for the state Free Fees Initiative (paying the statutory student contribution) and means-tested SUSI grants.',
        sourceUrls: [
          'https://www.ucc.ie/en/study/undergrad/',
          CAO_ABOUT,
          SUSI_ELIGIBILITY,
        ],
      },
      {
        headingEn: 'Postgraduate taught master’s and doctoral applications',
        bodyEn:
          'EU and non-EU applicants for taught master’s (MSc, MA, MBS, LLM, MEngSc) and structured PhD programmes apply directly online through UCC’s postgraduate application portal.',
        sourceUrls: ['https://www.ucc.ie/en/study/postgrad/'],
      },
      {
        headingEn: 'Non-EU international entry, Stamp 2 visa & Stamp 1G stay-back',
        audience: 'international',
        bodyEn:
          'Non-EU undergraduate and postgraduate applicants apply directly to UCC’s International Office online portal (or via Atlantic Bridge for North American clinical applicants), presenting high-school or bachelor’s transcripts and IELTS, TOEFL, PTE or Duolingo English Test scores.\n\nVisa-required non-EU students apply for an Irish Study Visa prior to travel and register for Stamp 2 immigration permission after arrival. Under Ireland’s Third Level Graduate Programme (Stamp 1G), NFQ Level 8 honours graduates can apply for 12 months of post-study work permission and NFQ Level 9/10 master’s/PhD graduates up to 24 months (subject to renewal) — always verify current rules on irishimmigration.ie.',
        sourceUrls: [
          'https://www.ucc.ie/en/international/',
          IRISH_STUDY_VISA,
          IRISH_STAMP_1G,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do non-EU students apply to UCC through the CAO?',
        answerEn:
          'No. The CAO handles Irish, UK and EU/EEA/Swiss undergraduate applicants; non-EU applicants apply directly to UCC’s International Office online portal.',
        sourceUrls: ['https://www.ucc.ie/en/study/undergrad/', 'https://www.ucc.ie/en/international/'],
      },
      {
        questionEn: 'What admission tests apply to Medicine at UCC?',
        answerEn:
          'EU school-leaver Medicine (CK701) requires HPAT-Ireland via CAO, EU Graduate Entry Medicine (CK791) requires GAMSAT, and non-EU Graduate Entry Medicine accepts GAMSAT or MCAT.',
        sourceUrls: ['https://www.ucc.ie/en/study/undergrad/', 'https://www.ucc.ie/en/international/'],
      },
    ],
    relatedExamSlugs: ['hpat', 'gamsat', 'mcat', 'fe-1', 'a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-college-cork', 'munster-technological-university', 'university-of-galway'],
    relatedGuideSlugs: ['cao-application-process-for-ireland-explained', 'ireland-free-fees-initiative-and-susi-grants-explained', 'ireland-third-level-graduate-programme-stamp-1g'],
    sources: [
      { label: 'Colleges, Schools and Departments — University College Cork', url: 'https://www.ucc.ie/en/schoolsdepartments/' },
      { label: 'Undergraduate Study — University College Cork', url: 'https://www.ucc.ie/en/study/undergrad/' },
      { label: 'Postgraduate Study — University College Cork', url: 'https://www.ucc.ie/en/study/postgrad/' },
      { label: 'International Office — University College Cork', url: 'https://www.ucc.ie/en/international/' },
      { label: 'About the CAO — Central Applications Office', url: CAO_ABOUT },
      { label: 'Grant Eligibility Criteria — SUSI', url: SUSI_ELIGIBILITY },
      { label: 'Final Examination – First Part (FE-1) — Law Society of Ireland', url: LAW_SOCIETY_FE1 },
      { label: 'Coming to Study in Ireland — Irish Immigration Service', url: IRISH_STUDY_VISA },
      { label: 'Third Level Graduate Programme (Stamp 1G) — Irish Immigration Service', url: IRISH_STAMP_1G },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into UCC', 'University College Cork CAO points', 'UCC non-EU international admission', 'Cork University Business School'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-galway',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Galway: CAO, MedTech & Non-EU',
    descriptionEn:
      'University of Galway admissions guide: four colleges along the River Corrib, CAO & HPAT Medicine, SUSI funding, direct non-EU applications and Ireland Stamp 1G.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'River Corrib campus, Galway MedTech cluster & four colleges',
        bodyEn:
          'Tracing its origins to 1845 along the River Corrib on Ireland’s west coast (and bilingual in English and Gaeilge), the University of Galway groups its schools into Arts, Social Sciences & Celtic Studies, Business, Public Policy & Law (J.E. Cairnes School of Business & Economics and School of Law), Medicine, Nursing & Health Sciences, and Science & Engineering — closely connected to Galway’s global medical-device, marine science and data-analytics employers.\n\nGraduates of Galway’s BCL/LLB or BA Law streams who later train as solicitors in Ireland sit the Law Society of Ireland’s separate FE-1 professional entrance exams after or during university.',
        sourceUrls: [
          'https://www.universityofgalway.ie/about-us/',
          'https://www.universityofgalway.ie/colleges-and-schools/',
          LAW_SOCIETY_FE1,
        ],
      },
      {
        headingEn: 'CAO February/July dates, GY501 Medicine HPAT & SUSI grants',
        audience: 'domestic',
        bodyEn:
          'Domestic Irish, UK and EU/EEA school-leavers list Galway courses (GY codes) through the CAO by 1 February, with Change of Mind open until 1 July for unrestricted programmes, satisfying NUI matriculation subjects and competitive points. School-leaver Medicine (GY501) requires sitting HPAT-Ireland in the spring of entry.\n\nQualifying resident undergraduates pay no state-funded tuition under the Free Fees Initiative (covering the student contribution themselves or via means-tested SUSI grants) and can apply through HEAR or DARE.',
        sourceUrls: [
          'https://www.universityofgalway.ie/courses/how-to-apply/',
          CAO_ABOUT,
          SUSI_ELIGIBILITY,
        ],
      },
      {
        headingEn: 'Rolling autumn applications in Galway’s Postgraduate Portal',
        bodyEn:
          'Candidates for taught master’s (MSc, MA, MBS, LLM, ME) and structured PhDs submit applications directly in the University of Galway online portal from October onwards; popular biomedical engineering, computer science and business conversion courses fill early.',
        sourceUrls: ['https://www.universityofgalway.ie/courses/how-to-apply/'],
      },
      {
        headingEn: 'Direct non-EU applications, Global Merit awards & Irish stay-back',
        audience: 'international',
        bodyEn:
          'Applicants residing outside the EU/EEA/UK/Switzerland bypass CAO and apply directly online to Galway with transcripts, personal statements and IELTS, TOEFL, PTE or Duolingo English Test scores, with automatic or application-based consideration for Global Achievement and Postgraduate Merit Scholarships.\n\nVisa-required students obtain an Irish Study Visa and register for Stamp 2 permission in Galway; upon graduating, Ireland’s Third Level Graduate Programme (Stamp 1G) offers 12 months for NFQ Level 8 honours degrees and up to 24 months for NFQ Level 9/10 degrees — check live rules on irishimmigration.ie.',
        sourceUrls: [
          'https://www.universityofgalway.ie/international-students/',
          IRISH_STUDY_VISA,
          IRISH_STAMP_1G,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do UK A-level applicants apply to the University of Galway?',
        answerEn:
          'UK citizens and EU/EEA/Swiss nationals apply for undergraduate courses at the University of Galway through the CAO, which converts A-level grades into CAO points under published Irish universities guidelines.',
        sourceUrls: ['https://www.universityofgalway.ie/courses/how-to-apply/', CAO_ABOUT],
      },
      {
        questionEn: 'When do postgraduate applications open at the University of Galway?',
        answerEn:
          'Online applications for September-intake taught master’s courses typically open in October of the preceding year and assess candidates on a rolling basis until places fill.',
        sourceUrls: ['https://www.universityofgalway.ie/courses/how-to-apply/'],
      },
    ],
    relatedExamSlugs: ['hpat', 'fe-1', 'a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: ['university-of-galway', 'atlantic-technological-university', 'university-college-cork'],
    relatedGuideSlugs: ['cao-application-process-for-ireland-explained', 'how-to-study-in-ireland-complete-guide', 'ireland-student-visa-and-stamp-2-explained'],
    sources: [
      { label: 'About the University of Galway', url: 'https://www.universityofgalway.ie/about-us/' },
      { label: 'Colleges and Schools — University of Galway', url: 'https://www.universityofgalway.ie/colleges-and-schools/' },
      { label: 'How to Apply (Undergraduate & Postgraduate) — University of Galway', url: 'https://www.universityofgalway.ie/courses/how-to-apply/' },
      { label: 'International Students — University of Galway', url: 'https://www.universityofgalway.ie/international-students/' },
      { label: 'About the CAO — Central Applications Office', url: CAO_ABOUT },
      { label: 'Grant Eligibility Criteria — SUSI', url: SUSI_ELIGIBILITY },
      { label: 'Final Examination – First Part (FE-1) — Law Society of Ireland', url: LAW_SOCIETY_FE1 },
      { label: 'Coming to Study in Ireland — Irish Immigration Service', url: IRISH_STUDY_VISA },
      { label: 'Third Level Graduate Programme (Stamp 1G) — Irish Immigration Service', url: IRISH_STAMP_1G },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Galway', 'University of Galway CAO', 'Galway biomedical engineering medtech masters', 'University of Galway non-EU'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-rcsi-dublin',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into RCSI Dublin: Medicine, Pharmacy, HPAT & Non-EU',
    descriptionEn:
      'Admissions guide to RCSI University of Medicine and Health Sciences in Dublin: CAO/HPAT vs non-EU direct & Atlantic Bridge routes, Graduate Entry Medicine and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ireland’s specialist health-sciences university on St Stephen’s Green',
        bodyEn:
          'Founded in 1784 on St Stephen’s Green in central Dublin, RCSI University of Medicine and Health Sciences is an independent, health-focused university awarding National University of Ireland and RCSI degrees across its Schools of Medicine, Pharmacy and Biomolecular Sciences, Physiotherapy, Dentistry, Nursing and Midwifery, Population Health, Postgraduate Studies and Healthcare Management.',
        sourceUrls: [
          'https://www.rcsi.com/dublin/about',
          'https://www.rcsi.com/dublin/undergraduate/application-information',
        ],
      },
      {
        headingEn: 'Irish & EU CAO entry: HPAT Undergraduate Medicine & GEM GAMSAT',
        audience: 'domestic',
        bodyEn:
          'Irish, UK and EU/EEA applicants apply to RCSI’s undergraduate Medicine (RC001), Pharmacy (RC005), Physiotherapy (RC004), Advanced Therapeutic Technologies (RC006) and Dentistry programmes through the CAO. School-leaver EU Medicine requires HPAT-Ireland in the year of application, whereas four-year EU Graduate Entry Medicine (RC101) requires a minimum 2:1 honours degree and GAMSAT.\n\nConfirm Free Fees Initiative / SUSI coverage per course on RCSI’s fee pages, as Graduate Entry Medicine carries separate tuition and bank-loan arrangements from standard undergraduate Free Fees courses.',
        sourceUrls: [
          'https://www.rcsi.com/dublin/undergraduate/application-information',
          CAO_ABOUT,
          SUSI_ELIGIBILITY,
        ],
      },
      {
        headingEn: 'Postgraduate taught, surgical and doctoral research programmes',
        bodyEn:
          'Clinicians, pharmacists, nurses and biomedical scientists applying for MSc, Masters in Healthcare Management, MD, MCh or PhD degrees apply directly online through RCSI’s postgraduate portal.',
        sourceUrls: ['https://www.rcsi.com/dublin/postgraduate'],
      },
      {
        headingEn: 'Non-EU international Medicine, Pharmacy & Irish visa rules',
        audience: 'international',
        bodyEn:
          'Non-EU school-leaver and graduate-entry applicants apply directly online to RCSI (or through the Atlantic Bridge Program if residing in the USA or Canada), undergoing holistic academic review, MCAT/GAMSAT evaluation for 4-year Graduate Entry Medicine, and structured interviews.\n\nAdmitted non-EU students obtain an Irish Study Visa (where visa-required) and register for Stamp 2 permission in Dublin. Clinical medical internships in Ireland follow HSE Intern Network allocation rules rather than standard Stamp 1G rules, whereas non-intern NFQ Level 8/9/10 graduates check Stamp 1G eligibility — always verify current rules on irishimmigration.ie and rcsi.com.',
        sourceUrls: [
          'https://www.rcsi.com/dublin/undergraduate/application-information',
          IRISH_STUDY_VISA,
          IRISH_STAMP_1G,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do US and Canadian applicants apply to RCSI Medicine?',
        answerEn:
          'Applicants residing in the United States or Canada apply to RCSI’s 5/6-year Undergraduate Medicine and 4-year Graduate Entry Medicine programmes through the Atlantic Bridge portal, while non-EU applicants from other countries apply directly on rcsi.com.',
        sourceUrls: ['https://www.rcsi.com/dublin/undergraduate/application-information'],
      },
      {
        questionEn: 'Does RCSI offer undergraduate degrees outside Medicine?',
        answerEn:
          'Yes. Alongside Undergraduate and Graduate Entry Medicine, RCSI Dublin offers undergraduate Pharmacy, Physiotherapy, Dentistry and BSc Advanced Therapeutic Technologies.',
        sourceUrls: ['https://www.rcsi.com/dublin/about', 'https://www.rcsi.com/dublin/undergraduate/application-information'],
      },
    ],
    relatedExamSlugs: ['hpat', 'gamsat', 'mcat', 'a-levels', 'international-baccalaureate', 'ielts', 'toefl'],
    relatedCollegeSlugs: ['rcsi-university', 'trinity-college-dublin', 'university-college-cork'],
    relatedGuideSlugs: ['how-to-study-medicine-in-ireland', 'graduate-entry-medicine-in-the-uk-and-ireland', 'cao-application-process-for-ireland-explained'],
    sources: [
      { label: 'About RCSI Dublin — RCSI University of Medicine and Health Sciences', url: 'https://www.rcsi.com/dublin/about' },
      { label: 'Undergraduate Application Information (EU CAO & Non-EU) — RCSI Dublin', url: 'https://www.rcsi.com/dublin/undergraduate/application-information' },
      { label: 'Postgraduate Study — RCSI Dublin', url: 'https://www.rcsi.com/dublin/postgraduate' },
      { label: 'About the CAO — Central Applications Office', url: CAO_ABOUT },
      { label: 'Grant Eligibility Criteria — SUSI', url: SUSI_ELIGIBILITY },
      { label: 'Coming to Study in Ireland — Irish Immigration Service', url: IRISH_STUDY_VISA },
      { label: 'Third Level Graduate Programme (Stamp 1G) — Irish Immigration Service', url: IRISH_STAMP_1G },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into RCSI Dublin', 'RCSI Medicine HPAT GAMSAT MCAT', 'RCSI Atlantic Bridge non-EU', 'RCSI Pharmacy Physiotherapy CAO'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities', 'uk-ireland-medicine-competitive'],
  },
  {
    slug: 'how-to-get-admission-in-tu-dublin',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into TU Dublin: CAO, QQI Ladder, Masters & Stamp 1G',
    descriptionEn:
      'Technological University Dublin (TU Dublin) admissions guide: Grangegorman, Tallaght & Blanchardstown campuses, CAO Level 6/7/8 ladder, non-EU hub and Stamp 1G.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Ireland’s technological university across Grangegorman, Tallaght & Blanchardstown',
        bodyEn:
          'Established in 2019 as Ireland’s first technological university, Technological University Dublin (TU Dublin) delivers practice-led education across its city-centre Grangegorman campus, Aungier Street/Bolton Street hubs, Tallaght and Blanchardstown.\n\nIts five faculties cover Computing, Digital and Data, Engineering & Built Environment, Business, Sciences and Health, and Arts and Humanities (including Art & Design, Culinary Arts, Media and Conservatoire music/drama).',
        sourceUrls: [
          'https://www.tudublin.ie/explore/faculties-and-schools/',
          'https://www.tudublin.ie/study/undergraduate/cao/',
        ],
      },
      {
        headingEn: 'Irish/EU CAO Level 6/7/8 ladder routes, portfolios & SUSI',
        audience: 'domestic',
        bodyEn:
          'Irish, UK and EU/EEA applicants apply through the CAO, which at TU Dublin spans both NFQ Level 8 honours degrees and NFQ Level 6/7 higher-certificate and ordinary bachelor’s ladders (allowing progression onto an NFQ Level 8 honours year), plus QQI FET, HEAR/DARE and Tertiary Degree pathways. Restricted-application design, architecture and music courses require earlier February CAO listing for portfolio or audition assessment.\n\nEligible domestic undergraduates qualify for Free Fees Initiative support (on Level 8 courses) and SUSI grants.',
        sourceUrls: [
          'https://www.tudublin.ie/study/undergraduate/cao/',
          CAO_ABOUT,
          SUSI_ELIGIBILITY,
        ],
      },
      {
        headingEn: 'Postgraduate taught master’s, conversion and PhD applications',
        bodyEn:
          'Applicants for full-time and part-time taught master’s (MSc, MA, MBS, ME) and PhD research programmes apply directly online from the relevant TU Dublin course page.',
        sourceUrls: ['https://www.tudublin.ie/study/postgraduate/'],
      },
      {
        headingEn: 'Non-EU international hub, English requirements & Stamp 1G',
        audience: 'international',
        bodyEn:
          'Non-EU applicants apply directly online through TU Dublin’s International Student Hub across International Foundation, undergraduate, master’s and PhD tracks, providing transcripts and IELTS, TOEFL, PTE or Duolingo English Test results.\n\nFull-time non-EU degree students study on Stamp 2 immigration permission; graduates completing an NFQ Level 8 honours degree can apply for 12 months on Stamp 1G, while NFQ Level 9/10 master’s and PhD graduates can apply for up to 24 months (note NFQ Level 7 ordinary degrees do not carry the same 24-month allowance) — verify current rules on irishimmigration.ie.',
        sourceUrls: [
          'https://www.tudublin.ie/study/international/',
          IRISH_STUDY_VISA,
          IRISH_STAMP_1G,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between CAO Level 7 and Level 8 lists at TU Dublin?',
        answerEn:
          'CAO lets applicants submit two separate 10-choice lists simultaneously: Level 8 (honours bachelor’s degrees) and Level 7/6 (ordinary degrees and higher certificates, many of which offer structured add-on progression to Level 8 at TU Dublin).',
        sourceUrls: ['https://www.tudublin.ie/study/undergraduate/cao/', CAO_ABOUT],
      },
      {
        questionEn: 'How do non-EU students apply to TU Dublin?',
        answerEn:
          'Non-EU international students apply directly online via the TU Dublin International Student Hub rather than through the CAO.',
        sourceUrls: ['https://www.tudublin.ie/study/international/'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: ['technological-university-dublin', 'dublin-city-university', 'trinity-college-dublin'],
    relatedGuideSlugs: ['cao-application-process-for-ireland-explained', 'ireland-free-fees-initiative-and-susi-grants-explained', 'ireland-third-level-graduate-programme-stamp-1g'],
    sources: [
      { label: 'Faculties & Schools — Technological University Dublin', url: 'https://www.tudublin.ie/explore/faculties-and-schools/' },
      { label: 'CAO Undergraduate Admissions — Technological University Dublin', url: 'https://www.tudublin.ie/study/undergraduate/cao/' },
      { label: 'Postgraduate Study — Technological University Dublin', url: 'https://www.tudublin.ie/study/postgraduate/' },
      { label: 'International Student Hub — Technological University Dublin', url: 'https://www.tudublin.ie/study/international/' },
      { label: 'About the CAO — Central Applications Office', url: CAO_ABOUT },
      { label: 'Grant Eligibility Criteria — SUSI', url: SUSI_ELIGIBILITY },
      { label: 'Coming to Study in Ireland — Irish Immigration Service', url: IRISH_STUDY_VISA },
      { label: 'Third Level Graduate Programme (Stamp 1G) — Irish Immigration Service', url: IRISH_STAMP_1G },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into TU Dublin', 'Technological University Dublin CAO', 'TU Dublin Grangegorman computing engineering', 'TU Dublin non-EU'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-heriot-watt-university',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into Heriot-Watt University (UK): Edinburgh & UCAS',
    descriptionEn:
      'Heriot-Watt University UK admissions guide: Edinburgh, Scottish Borders & Orkney campuses, Actuarial/STEM & Edinburgh Business School, SAAS, Go Global and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Edinburgh parkland campus, Textiles Borders campus & Go Global',
        bodyEn:
          'Tracing its roots to Edinburgh’s 1821 School of Arts (the world’s first mechanics’ institute), Heriot-Watt University operates three Scottish campuses — Edinburgh (Riccarton), Scottish Borders (Galashiels, home to the School of Textiles and Design) and Orkney — alongside international campuses in Dubai and Malaysia.\n\nIts five global schools focus on Engineering and Physical Sciences, Mathematical and Computer Sciences (including Actuarial Science), Energy, Geoscience, Infrastructure and Society, Textiles and Design, and Social Sciences (including Edinburgh Business School), with Go Global inter-campus transfer options across Scotland, Dubai and Malaysia.',
        sourceUrls: [
          'https://www.hw.ac.uk/about',
          'https://www.hw.ac.uk/campuses/edinburgh',
        ],
      },
      {
        headingEn: 'Scottish 4-year vs accelerated 3-year RUK entry, UCAS & SAAS',
        audience: 'domestic',
        bodyEn:
          'UK undergraduate applicants apply to Heriot-Watt’s Scottish campuses via UCAS. Alongside four-year Scottish honours entry (with Scottish Highers), Heriot-Watt offers direct Year 2 / accelerated three-year honours entry on many STEM and business courses for applicants holding strong A-levels or Advanced Highers.\n\nEligible Scotland-domiciled undergraduates apply to SAAS for free tuition, while students from England, Wales and Northern Ireland use their respective Student Finance bodies.',
        sourceUrls: [
          'https://www.hw.ac.uk/study/how-to-apply',
          SAAS_UG,
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Direct online postgraduate master’s and PhD applications',
        bodyEn:
          'Applicants for MSc, MA, MBA and PhD research programmes at the Edinburgh, Galashiels or Orkney campuses apply directly through Heriot-Watt’s online application portal.',
        sourceUrls: ['https://www.hw.ac.uk/study/how-to-apply'],
      },
      {
        headingEn: 'International students: UCAS or direct form, CAS & Graduate visa',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate applicants to Heriot-Watt’s UK campuses can apply either through UCAS or directly via Heriot-Watt’s online application form (when not applying to multiple UK institutions via UCAS), while postgraduate and foundation applicants apply directly online.\n\nHeriot-Watt issues UK Student visa CAS letters for UK-campus enrolment (separate from UAE/Malaysian visas for Dubai/Malaysia). Under GOV.UK Graduate Route rules, post-study work lasts 2 years on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — confirm current UKVI rules on GOV.UK.',
        sourceUrls: [
          'https://www.hw.ac.uk/study/how-to-apply',
          'https://www.hw.ac.uk/study/international-students',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can A-level students complete a Heriot-Watt Edinburgh honours degree in three years?',
        answerEn:
          'Yes. Many Heriot-Watt degrees offer direct second-year (Level 2) entry or a three-year honours route for students meeting specified A-level, Advanced Higher or IB Higher Level grades.',
        sourceUrls: ['https://www.hw.ac.uk/study/international-students', 'https://www.hw.ac.uk/study/how-to-apply'],
      },
      {
        questionEn: 'How does Heriot-Watt Edinburgh differ from Heriot-Watt Dubai?',
        answerEn:
          'Both teach aligned Heriot-Watt degrees and participate in Go Global inter-campus transfers, but Edinburgh follows UCAS/UK direct admissions, SAAS/UK fee rules and UKVI Student visas.',
        sourceUrls: ['https://www.hw.ac.uk/study/how-to-apply', 'https://www.hw.ac.uk/study/international-students'],
      },
    ],
    relatedExamSlugs: ['scottish-highers', 'a-levels', 'international-baccalaureate', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['heriot-watt-university', 'university-of-edinburgh', 'university-of-strathclyde'],
    relatedGuideSlugs: ['studying-in-scotland-universities-and-four-year-degrees', 'saas-student-funding-in-scotland-explained', 'how-to-get-admission-in-heriot-watt-dubai'],
    sources: [
      { label: 'About Heriot-Watt & Global Schools — Heriot-Watt University', url: 'https://www.hw.ac.uk/about' },
      { label: 'Edinburgh Campus — Heriot-Watt University', url: 'https://www.hw.ac.uk/campuses/edinburgh' },
      { label: 'How to Apply (Undergraduate & Postgraduate) — Heriot-Watt University', url: 'https://www.hw.ac.uk/study/how-to-apply' },
      { label: 'International Students — Heriot-Watt University', url: 'https://www.hw.ac.uk/study/international-students' },
      { label: 'SAAS Full-Time Undergraduate Funding — Student Awards Agency Scotland', url: SAAS_UG },
      { label: 'Student Finance Overview — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into Heriot-Watt University Edinburgh', 'Heriot-Watt Actuarial Science UCAS', 'Heriot-Watt Go Global', 'Edinburgh Business School Heriot-Watt'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-surrey',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Surrey: Vet, Placements & UCAS',
    descriptionEn:
      'University of Surrey admissions guide: Guildford Stag Hill & Manor Park campuses, Professional Training Year, Vet Medicine, Graduate-Entry Medicine, GSA and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Guildford campuses, Professional Training Year, Vet & GSA',
        bodyEn:
          'Located in Guildford (around 35 minutes by train from London Waterloo), the University of Surrey teaches across Stag Hill and Manor Park within three faculties: Engineering and Physical Sciences (including Space/Electronic Engineering, Computer Science and Chemical Engineering), Arts, Business and Social Sciences (Surrey Business School, Hospitality & Tourism, Law, and the conservatoire-style Guildford School of Acting), and Health and Medical Sciences (School of Veterinary Medicine, Surrey Medical School, Biosciences and Health Sciences).\n\nSurrey pioneered the paid undergraduate Professional Training placement year across engineering, computing, business and science courses.',
        sourceUrls: [
          'https://www.surrey.ac.uk/faculties-and-schools',
          'https://www.surrey.ac.uk/apply/undergraduate',
        ],
      },
      {
        headingEn: 'UK Home UCAS deadlines: Vet Oct cut-off, GSA auditions & GEM',
        audience: 'domestic',
        bodyEn:
          'UK undergraduate candidates apply via UCAS. Veterinary Medicine and Science (BVMSci) and Surrey’s four-year Graduate-Entry Medicine (BMBS, requiring UCAT) observe the mid-October UCAS deadline, Guildford School of Acting (GSA) performance degrees include audition stages, and standard honours/placement courses follow the January UCAS deadline.\n\nEligible UK students access statutory Student Finance loans alongside Surrey contextual offers and In2Surrey widening-participation reductions.',
        sourceUrls: [
          'https://www.surrey.ac.uk/apply/undergraduate',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Postgraduate taught master’s and Doctoral College applications',
        bodyEn:
          'Candidates for MSc, MA, MBA and PhD programmes apply directly online from the relevant University of Surrey course page.',
        sourceUrls: ['https://www.surrey.ac.uk/apply/postgraduate'],
      },
      {
        headingEn: 'International students: Surrey ISC, CAS & UK Graduate Route',
        audience: 'international',
        bodyEn:
          'International undergraduate students apply via UCAS (or through the University of Surrey International Study Centre for foundation/International Year One routes), while postgraduate candidates apply directly online with transcripts and English proficiency evidence.\n\nSurrey sponsors UK Student visa CAS letters (outside-London UKVI maintenance rate applies in Guildford). Under GOV.UK rules, the Graduate Route visa grants 2 years on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — check current UKVI rules on GOV.UK.',
        sourceUrls: [
          'https://www.surrey.ac.uk/international',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is the UCAS deadline for Veterinary Medicine and Medicine at Surrey?',
        answerEn:
          'Both BVMSci Veterinary Medicine and Science and Surrey’s graduate-entry BMBS Medicine close on the mid-October UCAS deadline rather than January.',
        sourceUrls: ['https://www.surrey.ac.uk/apply/undergraduate'],
      },
      {
        questionEn: 'Does Guildford count as inside or outside London for UK Student visa funds?',
        answerEn:
          'Guildford sits in Surrey outside Greater London, so UKVI’s outside-London monthly living-cost rate applies on your Student visa financial check — always confirm exact current figures on GOV.UK.',
        sourceUrls: ['https://www.surrey.ac.uk/international', GOVUK_STUDENT_VISA],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-surrey', 'university-of-southampton', 'university-of-sussex'],
    relatedGuideSlugs: ['sandwich-courses-and-placement-years-explained', 'how-to-study-veterinary-medicine-in-the-uk', 'graduate-entry-medicine-in-the-uk-and-ireland'],
    sources: [
      { label: 'Faculties and Schools — University of Surrey', url: 'https://www.surrey.ac.uk/faculties-and-schools' },
      { label: 'Undergraduate Applicants — University of Surrey', url: 'https://www.surrey.ac.uk/apply/undergraduate' },
      { label: 'Postgraduate Applicants — University of Surrey', url: 'https://www.surrey.ac.uk/apply/postgraduate' },
      { label: 'International Students — University of Surrey', url: 'https://www.surrey.ac.uk/international' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Surrey', 'Surrey Professional Training Year', 'Surrey Veterinary Medicine UCAS', 'Guildford School of Acting'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
  {
    slug: 'how-to-get-admission-in-university-of-sussex',
    category: 'admissions',
    region: 'uk-ireland',
    titleEn: 'How to Get into the University of Sussex: BSMS, Dev Studies & PG',
    descriptionEn:
      'University of Sussex admissions guide: South Downs Falmer campus near Brighton, Development Studies, Brighton and Sussex Medical School (UCAT), UCAS and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'South Downs campus near Brighton, Development Studies & BSMS',
        bodyEn:
          'Chartered in 1961 on its parkland campus at Falmer inside the South Downs National Park next to Brighton, the University of Sussex organises teaching across four faculties — the University of Sussex Business School, Media, Arts and Humanities, Science, Engineering and Medicine (Engineering & Informatics, Life Sciences, Mathematical & Physical Sciences, and Psychology), and Social Sciences (Law, Politics & Sociology, Global Studies and Education) — alongside Brighton and Sussex Medical School (BSMS, run jointly with the University of Brighton) and collaborative master’s programmes with the Institute of Development Studies (IDS).',
        sourceUrls: [
          'https://www.sussex.ac.uk/about/who',
          'https://www.sussex.ac.uk/about/who/schools-and-departments',
        ],
      },
      {
        headingEn: 'UK Home UCAS entry, BSMS Medicine UCAT & contextual offers',
        audience: 'domestic',
        bodyEn:
          'UK Home undergraduate candidates apply through UCAS across single-honours, joint-honours and major/minor courses. Applicants to Brighton and Sussex Medical School (BMBS) must sit the UCAT and apply by the mid-October UCAS deadline using BSMS’s dedicated UCAS code B74, while Sussex’s other undergraduate degrees follow the January UCAS deadline.\n\nEligible UK widening-participation students are considered for Sussex contextual offers alongside statutory UK Student Finance.',
        sourceUrls: [
          'https://www.sussex.ac.uk/study/undergraduate/apply',
          GOVUK_STUDENT_FINANCE,
        ],
      },
      {
        headingEn: 'Master’s, IDS development tracks and PhD applications',
        bodyEn:
          'Applicants for over 200 MA, MSc, LLM and MBA programmes (including Sussex Business School and IDS development degrees) as well as PhDs apply directly through Sussex’s online postgraduate application system.',
        sourceUrls: ['https://www.sussex.ac.uk/study/masters/apply'],
      },
      {
        headingEn: 'International students: Sussex ISC, scholarships & UKVI visas',
        audience: 'international',
        bodyEn:
          'International undergraduate students apply via UCAS (or through the on-campus University of Sussex International Study Centre for International Foundation Year and International Year One pathways), while master’s and PhD applicants apply directly online.\n\nSussex sponsors CAS letters for the UK Student visa (note that UKVI requires full-time study for Student visa master’s holders). Under GOV.UK Graduate Route rules, post-study stay is 2 years for applications on or before 31 December 2026, 18 months from 1 January 2027, and 3 years for PhDs — verify current details on GOV.UK.',
        sourceUrls: [
          'https://www.sussex.ac.uk/study/international-students',
          'https://www.sussex.ac.uk/study/masters/apply',
          GOVUK_STUDENT_VISA,
          GOVUK_GRADUATE_VISA,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I apply to Brighton and Sussex Medical School (BSMS)?',
        answerEn:
          'Apply via UCAS by the October medical deadline using BSMS’s separate UCAS institution code (B74) and sit the UCAT in the same admissions cycle; successful graduates receive a joint degree of the Universities of Brighton and Sussex.',
        sourceUrls: ['https://www.sussex.ac.uk/about/who', 'https://www.sussex.ac.uk/study/undergraduate/apply'],
      },
      {
        questionEn: 'Can international students on a UK Student visa study a Sussex Master’s part-time?',
        answerEn:
          'Sussex notes on its Master’s application pages that international students requiring a UK Student visa must enrol on full-time Master’s courses.',
        sourceUrls: ['https://www.sussex.ac.uk/study/masters/apply'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'international-baccalaureate', 'ucat', 'ielts', 'toefl', 'pte-academic'],
    relatedCollegeSlugs: ['university-of-sussex', 'university-of-surrey', 'university-of-southampton'],
    relatedGuideSlugs: ['ucas-application-process-explained', 'how-to-study-medicine-in-the-uk', 'one-year-masters-in-the-uk-explained'],
    sources: [
      { label: 'Our Structure & BSMS Joint Board — University of Sussex', url: 'https://www.sussex.ac.uk/about/who' },
      { label: 'Our Four Faculties & Schools — University of Sussex', url: 'https://www.sussex.ac.uk/about/who/schools-and-departments' },
      { label: 'How to Apply for Undergraduate Courses — University of Sussex', url: 'https://www.sussex.ac.uk/study/undergraduate/apply' },
      { label: 'How to Apply for a Masters Course — University of Sussex', url: 'https://www.sussex.ac.uk/study/masters/apply' },
      { label: 'International Students — University of Sussex', url: 'https://www.sussex.ac.uk/study/international-students' },
      { label: 'Student Finance for Undergraduates — GOV.UK', url: GOVUK_STUDENT_FINANCE },
      { label: 'Student Visa Overview — GOV.UK', url: GOVUK_STUDENT_VISA },
      { label: 'Graduate Visa Overview — GOV.UK', url: GOVUK_GRADUATE_VISA },
    ],
    lastVerified: '2026-11-30',
    keywords: ['how to get into University of Sussex', 'Brighton and Sussex Medical School BSMS UCAT', 'Sussex Development Studies IDS', 'Sussex Business School'],
    tags: ['uk-ireland-admissions', 'uk-ireland-universities'],
  },
];
