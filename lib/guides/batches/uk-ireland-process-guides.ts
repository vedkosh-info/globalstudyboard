import type { Guide } from '@/lib/guides';

export const UK_IRELAND_PROCESS_GUIDES: Guide[] = [
  {
    slug: 'nhs-learning-support-fund-lsf-for-uk-healthcare-degrees',
    category: 'scholarships',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'NHS Learning Support Fund (LSF): £5,000 Grant & Allowances',
    descriptionEn:
      'Guide to the NHS Learning Support Fund (LSF) in England: the £5,000 Training Grant, £1,000 Specialist Subject Payment, Parental Support, TDAE placement claims and eligibility.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Administered by', value: 'NHS Business Services Authority (NHSBSA) Student Services' },
      { label: 'Training Grant', value: '£5,000 per academic year (non-means-tested; pro rata part-time)' },
      { label: 'Specialist Subject Payment', value: 'Extra £1,000/year for listed shortage nursing & AHP courses' },
      { label: 'Repayment required?', value: 'No — LSF grants are non-repayable alongside Student Finance loans' },
    ],
    sections: [
      {
        headingEn: 'What the NHS Learning Support Fund covers in England',
        bodyEn:
          'Administered by the NHS Business Services Authority (NHSBSA), the NHS Learning Support Fund (LSF) provides non-repayable grant support on top of standard Student Loans Company tuition and maintenance loans for eligible students studying pre-registration undergraduate or postgraduate healthcare degrees at universities in England.\n\nUnlike Student Finance maintenance loans, LSF grants do not have to be paid back after graduation, though you must re-apply through your online NHS LSF account at the start of each academic year.',
        sourceUrls: [
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf',
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/training-grant',
        ],
      },
      {
        headingEn: 'Eligible courses (and the Pharmacy / Healthcare Science TDAE rule)',
        bodyEn:
          'Full LSF eligibility covers pre-registration nursing (adult, child, mental health, learning disability and joint nursing/social work), midwifery, dietetics, dental therapy/dental hygiene (Levels 5 and 6), occupational therapy, operating department practice, orthoptics, prosthetics and orthotics, paramedics (excluding DipHE/FD), physiotherapy, podiatry/chiropody, diagnostic and therapeutic radiography, and speech and language therapy. Foundation years are excluded.\n\nUnder rules introduced from 1 September 2025, eligible undergraduate Pharmacy and pre-registration Healthcare Science students can claim practice-placement reimbursement under Travel and Dual Accommodation Expenses (TDAE) only, without receiving the £5,000 Training Grant.',
        sourceUrls: [
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf',
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/travel-and-dual-accommodation-expenses-tdae',
        ],
      },
      {
        headingEn: 'Training Grant (£5,000), Specialist Subject Payment (£1,000) & Parental Support',
        bodyEn:
          'Eligible full-time healthcare students receive a non-means-tested Training Grant of £5,000 per academic year (pro rata for part-time learners), plus an automatic £1,000 per year Specialist Subject Payment (SSP) if enrolled in mental health nursing, learning disability nursing, diagnostic or therapeutic radiography, prosthetics and orthotics, orthoptics, or podiatry.\n\nStudents with parental responsibility for a child under 15 (or under 17 if registered with special educational needs) can claim an additional £2,000 per academic year in Parental Support, alongside TDAE reimbursement for excess placement travel/temporary accommodation and the Exceptional Support Fund for unforeseen financial hardship.',
        bullets: [
          'Training Grant: £5,000 per academic year (non-means-tested)',
          'Specialist Subject Payment (SSP): £1,000 extra per year on six shortage disciplines',
          'Parental Support: £2,000 per academic year (pro rata part-time) paid across three instalments',
          'TDAE: reimburses excess clinical placement travel and temporary dual accommodation costs',
        ],
        sourceUrls: [
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/training-grant',
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/parental-support',
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/travel-and-dual-accommodation-expenses-tdae',
        ],
      },
      {
        headingEn: 'UK residence rules & devolved healthcare funding in Scotland and Wales',
        bodyEn:
          'To qualify for NHS LSF, you must be studying at a university in England and be eligible for both tuition fee and maintenance support from the Student Loans Company (via Student Finance England, Student Finance Wales, Student Finance Northern Ireland or SAAS).\n\nIf you study nursing, midwifery or allied health at a university in Scotland, Wales or Northern Ireland instead of England, NHS LSF does not apply — check the separate devolved healthcare bursary arrangements run by SAAS in Scotland, NHS Wales Student Awards Services, or the Department of Health in Northern Ireland before choosing your UCAS universities.',
        sourceUrls: [
          'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf',
          'https://www.saas.gov.uk/full-time/undergraduates',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can second-degree or postgraduate pre-registration nursing students claim NHS LSF?',
        answerEn:
          'Yes. Eligible UK students on approved pre-registration postgraduate (MSc/PGDip) nursing, midwifery and allied health courses at universities in England qualify for Student Finance loans and the NHS Learning Support Fund on the same basis as undergraduates.',
        sourceUrls: ['https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf'],
      },
      {
        questionEn: 'Do undergraduate Pharmacy students get the £5,000 NHS Training Grant?',
        answerEn:
          'No. Eligible undergraduate Pharmacy and pre-registration Healthcare Science students in England can claim Travel and Dual Accommodation Expenses (TDAE) for placements (since 1 September 2025), but not the £5,000 Training Grant or other LSF allowances.',
        sourceUrls: ['https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf'],
      },
    ],
    relatedExamSlugs: ['a-levels', 'scottish-highers', 'international-baccalaureate'],
    relatedCollegeSlugs: ['kings-college-london', 'university-of-manchester', 'university-of-leeds'],
    relatedGuideSlugs: ['tuition-fees-at-uk-universities-explained', 'saas-student-funding-in-scotland-explained', 'ucas-application-process-explained'],
    sources: [
      { label: 'NHSBSA — NHS Learning Support Fund (LSF) Overview & Eligible Courses', url: 'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf' },
      { label: 'NHSBSA — Training Grant (£5,000) & Specialist Subject Payment (£1,000)', url: 'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/training-grant' },
      { label: 'NHSBSA — Parental Support (£2,000)', url: 'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/parental-support' },
      { label: 'NHSBSA — Travel and Dual Accommodation Expenses (TDAE)', url: 'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf/travel-and-dual-accommodation-expenses-tdae' },
      { label: 'SAAS — Full-Time Undergraduate Funding', url: 'https://www.saas.gov.uk/full-time/undergraduates' },
    ],
    lastVerified: '2026-11-30',
    keywords: ['NHS Learning Support Fund', 'NHS LSF 5000 training grant', 'Specialist Subject Payment nursing radiography', 'TDAE pharmacy placement reimbursement'],
    tags: ['uk-ireland-tuition-scholarships', 'uk-ireland-medicine-competitive'],
  },
  {
    slug: 'hear-and-dare-cao-access-routes-in-ireland-explained',
    category: 'admissions',
    region: 'uk-ireland',
    audience: 'domestic',
    titleEn: 'HEAR and DARE in Ireland: CAO Reduced-Points Access Routes',
    descriptionEn:
      'Step-by-step guide to Ireland’s HEAR (socio-economic) and DARE (disability) CAO access schemes for school leavers under 23: criteria, documents and reduced-points offers.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Schemes', value: 'Higher Education Access Route (HEAR) & Disability Access Route to Education (DARE)' },
      { label: 'Target group', value: 'School leavers under 23 on 1 January of the entry year applying via CAO' },
      { label: 'Application portal', value: 'Integrated inside the online CAO application (cao.ie)' },
      { label: 'Outcome notifications', value: 'Sent by email via CAO in late June ahead of August Round 1 offers' },
    ],
    sections: [
      {
        headingEn: 'How HEAR and DARE fit into your CAO application',
        bodyEn:
          'Participating Irish universities, technological universities and colleges reserve a quota of reduced-Leaving-Certificate-points places on undergraduate courses through two national widening-participation schemes coordinated on accesscollege.ie and applied for inside your CAO application: the Higher Education Access Route (HEAR) and the Disability Access Route to Education (DARE).\n\nQualified applicants still have to meet a college’s minimum matriculation and specific subject grade requirements (for example, Higher Level Mathematics for engineering or Chemistry for clinical degrees), but can secure an offer below the standard Round 1 CAO points cut-off alongside post-entry orientation, academic or assistive-technology supports.',
        sourceUrls: [
          'https://accesscollege.ie/hear/',
          'https://accesscollege.ie/dare/',
          'https://www.cao.ie/index.php?page=aboutCAO',
        ],
      },
      {
        headingEn: 'HEAR eligibility: income limit, point indicators & priority groups',
        bodyEn:
          'HEAR is open to school leavers under 23 who live in the Republic of Ireland and have experienced social, economic or educational disadvantage during second-level schooling. Under HEAR’s scoring model, applicants must satisfy the family income limit (scaled by family size and number in full-time education) and reach a minimum indicator score of 2.5 across socio-economic, medical card/means-tested welfare, DEIS school attendance, and area-profile indicators — noting specific income-criterion exemptions for eligible Traveller, Roma and care-experienced applicants.',
        sourceUrls: [
          'https://accesscollege.ie/hear/',
          'https://accesscollege.ie/hear/how-do-i-apply/eligibility-criteria/',
        ],
      },
      {
        headingEn: 'DARE eligibility: Educational Impact Statement & Evidence of Disability',
        bodyEn:
          'DARE supports school leavers under 23 whose disability, neurodivergent condition, sensory/physical impairment, mental health condition or significant ongoing illness has negatively affected their second-level education.\n\nTo qualify for DARE, an applicant must establish both educational impact (documented with their secondary school through the Educational Impact Statement) and clinical verification (Evidence of Disability from the appropriate consultant, psychologist or specialist within published recency rules).',
        sourceUrls: ['https://accesscollege.ie/dare/'],
      },
      {
        headingEn: 'Strict CAO calendar deadlines, dual HEAR+DARE priority & SUSI',
        bodyEn:
          'HEAR and DARE follow strict spring deadlines earlier than CAO’s July Change of Mind window: you must apply to CAO by 1 February, complete the online HEAR and/or DARE sections by 1 March, and ensure supporting financial, school and medical documents reach CAO in Cork by mid-March. Applicants who qualify for both HEAR and DARE simultaneously receive priority consideration when colleges allocate reduced-points places.\n\nRemember that HEAR and DARE are admissions and campus-support schemes rather than state maintenance grants — apply separately to SUSI (susi.ie) for student contribution and maintenance grant funding.',
        sourceUrls: [
          'https://accesscollege.ie/hear/',
          'https://accesscollege.ie/dare/',
          'https://www.susi.ie/eligibility-criteria/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply to both HEAR and DARE on the same CAO application?',
        answerEn:
          'Yes. Eligible students who experience both socio-economic disadvantage and a qualifying disability should complete both the HEAR and DARE sections on CAO, as participating Irish colleges prioritise dual-eligible HEAR+DARE candidates when allocating reduced-points places.',
        sourceUrls: ['https://accesscollege.ie/hear/', 'https://accesscollege.ie/dare/'],
      },
      {
        questionEn: 'Does qualifying for HEAR or DARE guarantee a reduced-points college offer?',
        answerEn:
          'No. Eligibility admits you to compete for each course’s limited quota of HEAR or DARE reduced-points places, and you must still satisfy all minimum matriculation and subject requirements.',
        sourceUrls: ['https://accesscollege.ie/hear/', 'https://accesscollege.ie/dare/'],
      },
    ],
    relatedExamSlugs: ['hpat', 'a-levels', 'international-baccalaureate'],
    relatedCollegeSlugs: ['trinity-college-dublin', 'university-college-cork', 'university-of-galway', 'technological-university-dublin'],
    relatedGuideSlugs: ['cao-application-process-for-ireland-explained', 'ireland-free-fees-initiative-and-susi-grants-explained', 'how-to-study-in-ireland-complete-guide'],
    sources: [
      { label: 'Access College — Higher Education Access Route (HEAR)', url: 'https://accesscollege.ie/hear/' },
      { label: 'Access College — HEAR Eligibility Criteria & Scoring Model', url: 'https://accesscollege.ie/hear/how-do-i-apply/eligibility-criteria/' },
      { label: 'Access College — Disability Access Route to Education (DARE)', url: 'https://accesscollege.ie/dare/' },
      { label: 'Central Applications Office — About CAO', url: 'https://www.cao.ie/index.php?page=aboutCAO' },
      { label: 'SUSI — Student Grant Eligibility Criteria', url: 'https://www.susi.ie/eligibility-criteria/' },
    ],
    lastVerified: '2026-11-30',
    keywords: ['HEAR and DARE Ireland', 'CAO reduced points HEAR DARE', 'HEAR eligibility criteria income limit', 'DARE Educational Impact Statement'],
    tags: ['uk-ireland-admissions'],
  },
  {
    slug: 'marshall-scholarships-uk-postgraduate-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    regions: ['uk-ireland', 'usa'],
    audience: 'international',
    titleEn: 'Marshall Scholarships Guide: Fully Funded UK Study for US Grads',
    descriptionEn:
      'Complete guide to UK Marshall Scholarships for U.S. citizens: One-Year and Two-Year pathways, unrounded 3.7 GPA rule, U.S. university endorsement and benefits.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Funded by', value: 'UK Government (Foreign, Commonwealth & Development Office)' },
      { label: 'Annual cohort', value: 'Up to 50 U.S. Scholars across any academic field at any UK university' },
      { label: 'Minimum GPA', value: '3.70 unrounded undergraduate GPA on a 4.0 scale' },
      { label: 'Study pathways', value: '1-year Master’s, 2-year Master’s, or up to 3-year PhD/DPhil' },
    ],
    sections: [
      {
        headingEn: 'What the Marshall Scholarship covers across any UK university',
        bodyEn:
          'Created by an Act of the UK Parliament as a living gift to the United States in recognition of the Marshall Plan, Marshall Scholarships finance up to fifty intellectually distinguished U.S. citizens each year to pursue graduate study in any discipline at any UK university.\n\nUnlike institution-specific awards restricted to Oxford or Cambridge, Marshall Scholars can propose one or two UK host universities anywhere in England, Scotland, Wales or Northern Ireland whose research or master’s curriculum best matches their academic plan.',
        sourceUrls: [
          'https://www.marshallscholarship.org/about/',
          'https://www.marshallscholarship.org/apply/eligibility/',
        ],
      },
      {
        headingEn: 'Strict eligibility rules: U.S. citizenship, 3.7 GPA & no prior UK degree',
        bodyEn:
          'Candidates must be U.S. citizens at the time of application, hold (by September of entry) their first undergraduate degree from an accredited four-year U.S. college or university awarded within the recent graduation window published in that year’s Rules for Candidates, and hold an unrounded cumulative undergraduate GPA of at least 3.7 on a 4.0 scale at application time.\n\nApplicants who have already studied for or hold a degree (or degree-equivalent qualification) from a British university, or GCSEs/A-levels taken at school in the UK, are not eligible.',
        sourceUrls: ['https://www.marshallscholarship.org/apply/eligibility/'],
      },
      {
        headingEn: 'Five study pathways across Master’s and Doctoral degrees',
        bodyEn:
          'Marshall offers five structured degree pathways: (1) a One-Year Marshall Scholarship for a single 10-to-12-month master’s degree; (2) two consecutive one-year master’s degrees at the same or different UK universities; (3) one two-year master’s degree; (4) direct entry to a PhD/DPhil with three years of funding subject to academic progress; or (5) a one-year master’s followed by Year 1 of a PhD/DPhil.\n\nSelection committees weigh three equal criteria: Academic Merit, Leadership Potential, and Ambassadorial Potential.',
        sourceUrls: ['https://www.marshallscholarship.org/apply/eligibility/'],
      },
      {
        headingEn: 'Campus endorsement, regional interviews & UK visa notes',
        bodyEn:
          'You cannot submit a Marshall application independently without institutional endorsement from your undergraduate U.S. college or university’s fellowships office (which sets an internal campus deadline weeks ahead of the national autumn Marshall deadline), choosing one of the eight U.S. Marshall regions tied to your permanent address or undergraduate campus.\n\nSelected Scholars receive tuition fees, a living stipend, book/research/thesis allowances and return transatlantic airfares, and follow official UKVI visa guidance for government-sponsored scholars — always verify current rules on marshallscholarship.org and GOV.UK.',
        sourceUrls: [
          'https://www.marshallscholarship.org/apply/information/',
          'https://www.gov.uk/student-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the Marshall Scholarship round a 3.68 GPA up to 3.7?',
        answerEn:
          'No. The Marshall Aid Commemoration Commission explicitly states that rounded GPAs are not accepted — your undergraduate GPA at application time must be at least 3.70 unrounded.',
        sourceUrls: ['https://www.marshallscholarship.org/apply/eligibility/'],
      },
      {
        questionEn: 'How does Marshall differ from Rhodes and Gates Cambridge?',
        answerEn:
          'Rhodes funds study at the University of Oxford and Gates Cambridge funds study at the University of Cambridge, whereas Marshall Scholarships allow U.S. citizens to study at any UK university (and even split two one-year master’s degrees across two different UK institutions).',
        sourceUrls: ['https://www.marshallscholarship.org/about/', 'https://www.marshallscholarship.org/apply/eligibility/'],
      },
    ],
    relatedExamSlugs: ['gre', 'gmat'],
    relatedCollegeSlugs: ['university-of-oxford', 'imperial-college-london', 'london-school-of-economics', 'university-of-edinburgh'],
    relatedGuideSlugs: ['rhodes-scholarship-guide', 'gates-cambridge-scholarship-guide', 'chevening-scholarship-guide'],
    sources: [
      { label: 'Marshall Scholarships — About the Programme', url: 'https://www.marshallscholarship.org/about/' },
      { label: 'Marshall Scholarships — Candidate Evaluation Criteria, Eligibility & Five Pathways', url: 'https://www.marshallscholarship.org/apply/eligibility/' },
      { label: 'Marshall Scholarships — Information for Applicants & Institutional Advisors', url: 'https://www.marshallscholarship.org/apply/information/' },
      { label: 'GOV.UK — UK Student Visa Overview', url: 'https://www.gov.uk/student-visa' },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Marshall Scholarship UK', 'Marshall Scholarship eligibility 3.7 GPA', 'Marshall vs Rhodes scholarship', 'UK scholarships for US citizens'],
    tags: ['uk-ireland-tuition-scholarships'],
  },
  {
    slug: 'research-ireland-empower-postgraduate-funding-guide',
    category: 'scholarships',
    region: 'uk-ireland',
    titleEn: 'Research Ireland Empower & PhD Scholarships Guide (Post-GOIPG)',
    descriptionEn:
      'How Ireland’s national PhD funding works after Research Ireland integrated the Government of Ireland Postgraduate Scholarship into the 18-HEI Empower Programme.',
    readMinutes: 6,
    keyFacts: [
      { label: 'National agency', value: 'Taighde Éireann – Research Ireland' },
      { label: 'Major 2026/2027 shift', value: 'Government of Ireland Postgraduate Scholarship closed & integrated into Empower' },
      { label: 'Application route', value: 'Apply directly to PhD studentships advertised by the 18 Empower Irish HEIs' },
      { label: 'Disciplines covered', value: 'All fields — STEM, health, arts, humanities & social sciences' },
    ],
    sections: [
      {
        headingEn: 'Important 2026/2027 change: from individual GOIPG calls to Empower',
        bodyEn:
          'Taighde Éireann – Research Ireland (formed from the amalgamation of Science Foundation Ireland and the Irish Research Council) announced in autumn 2026 that the long-running Government of Ireland Postgraduate Scholarship Programme (GOIPG) is now closed and integrated into the newly established Research Ireland Empower Programme.\n\nUnder Empower (awarded as 72-month institutional grants beginning March 2027 across 18 eligible Irish Higher Education Institutions), Research Ireland funds universities and technological universities at an institutional level rather than running a single national portal for individual student applications.',
        sourceUrls: [
          'https://www.researchireland.ie/funding/government-ireland-postgraduate/',
          'https://www.researchireland.ie/funding/empower/',
        ],
      },
      {
        headingEn: 'Which 18 Irish institutions allocate Empower PhD studentships?',
        bodyEn:
          'Empower grants are held by 18 eligible Irish Higher Education Institutions — spanning Ireland’s research universities (including Trinity College Dublin, UCD, University College Cork, University of Galway, Dublin City University, University of Limerick and Maynooth University), RCSI, the technological universities (TU Dublin, MTU, ATU, SETU and TUS), and specialist colleges/institutes.\n\nEach institution uses its Empower allocation (alongside Research Ireland Research Centres and Centres for Research Training) to advertise funded four-year structured PhD studentships and postdoctoral fellowships across all disciplines, from discovery STEM to arts, humanities and social sciences.',
        sourceUrls: ['https://www.researchireland.ie/funding/empower/'],
      },
      {
        headingEn: 'Irish & EU doctoral candidates: finding calls and supervisor fit',
        audience: 'domestic',
        bodyEn:
          'Irish, UK and EU/EEA doctoral applicants now apply directly to funded PhD studentship calls posted on each Irish university’s graduate studies or vacancies portal (and departmental project listings) rather than waiting for a single autumn GOIPG deadline.\n\nPrepare a concise research CV, degree transcripts (typically a First or upper Second-Class 2:1 honours bachelor’s or master’s degree) and approach prospective supervisors early so you know when school-level Empower studentship competitions open.',
        sourceUrls: [
          'https://www.researchireland.ie/funding/government-ireland-postgraduate/',
          'https://www.researchireland.ie/funding/empower/',
        ],
      },
      {
        headingEn: 'Non-EU doctoral researchers: fee waivers, visas & Stamp 1G',
        audience: 'international',
        bodyEn:
          'Non-EU international candidates are eligible to compete for funded PhD studentships advertised by Irish universities under Research Ireland programmes, checking each call’s terms carefully to confirm whether the package covers the full non-EU tuition differential alongside the annual tax-exempt doctoral stipend.\n\nAdmitted non-EU PhD scholars apply for an Irish Study Visa (or Hosting Agreement researcher route where applicable on salaried contracts) and register immigration permission after arrival; NFQ Level 10 PhD graduates also qualify for up to 24 months under Ireland’s Third Level Graduate Programme (Stamp 1G) — always verify current immigration rules on irishimmigration.ie and scholarship terms on researchireland.ie.',
        sourceUrls: [
          'https://www.researchireland.ie/funding/empower/',
          'https://www.irishimmigration.ie/coming-to-study-in-ireland/',
          'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I still submit an individual application to the Government of Ireland Postgraduate Scholarship?',
        answerEn:
          'No. Research Ireland confirmed that the Government of Ireland Postgraduate Scholarship Programme is closed and integrated into the institutional Empower Programme; prospective PhD students apply directly to studentships advertised by the 18 participating Irish HEIs.',
        sourceUrls: [
          'https://www.researchireland.ie/funding/government-ireland-postgraduate/',
          'https://www.researchireland.ie/funding/empower/',
        ],
      },
      {
        questionEn: 'Is the Government of Ireland International Education Scholarship (GOI-IES) the same scheme?',
        answerEn:
          'No. The Higher Education Authority (HEA) runs the separate one-year Government of Ireland International Education Scholarships (GOI-IES) for non-EU taught master’s/postgraduate students, whereas Research Ireland’s Empower programme funds multi-year doctoral and postdoctoral research.',
        sourceUrls: ['https://www.researchireland.ie/funding/government-ireland-postgraduate/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: ['trinity-college-dublin', 'university-college-cork', 'university-of-galway', 'dublin-city-university', 'atlantic-technological-university', 'munster-technological-university'],
    relatedGuideSlugs: ['government-of-ireland-international-education-scholarship-guide', 'how-to-fund-a-phd-in-the-uk-and-ireland', 'ireland-third-level-graduate-programme-stamp-1g'],
    sources: [
      { label: 'Research Ireland — Closure of Government of Ireland Postgraduate Scholarship & Integration into Empower', url: 'https://www.researchireland.ie/funding/government-ireland-postgraduate/' },
      { label: 'Research Ireland — Empower Programme (18 Eligible HEIs & PhD Studentships)', url: 'https://www.researchireland.ie/funding/empower/' },
      { label: 'Irish Immigration Service — Coming to Study in Ireland', url: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/' },
      { label: 'Irish Immigration Service — Third Level Graduate Programme (Stamp 1G)', url: 'https://www.irishimmigration.ie/my-situation-has-changed-since-i-arrived-in-ireland/third-level-graduate-programme/' },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Research Ireland Empower scholarship', 'Government of Ireland Postgraduate Scholarship closed', 'funded PhD in Ireland', 'Taighde Eireann PhD funding'],
    tags: ['uk-ireland-tuition-scholarships'],
  },
];
