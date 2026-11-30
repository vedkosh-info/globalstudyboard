import { getGuideBySlug } from '@/lib/guides';
import type { ScholarshipCatalogue, ScholarshipOption } from '@/lib/scholarship-options';

/**
 * Server-only projection, checked by scripts/check-tools.ts's transitive bundle
 * guard. These are reviewed programme identities linked to EXISTING guides,
 * not a second content catalogue and not every scholarship-category guide.
 * Source review covers identity, provider and study destination only. No
 * eligibility, money, deadline, application cycle or current availability is
 * inferred. The student's own record supplies those tracking details.
 * Includes both domestic statutory/merit schemes and international awards
 * across all nine destinations.
 */
const REVIEWED_AWARDS: ReadonlyArray<Omit<ScholarshipOption, 'guideTitle'>> = [
  // ── Australia & New Zealand ───────────────────────────────────────────────
  {
    slug: 'australia-awards-scholarships-guide',
    name: 'Australia Awards Scholarships',
    provider: 'Australian Government — Department of Foreign Affairs and Trade',
    region: 'australia-nz',
    officialUrl: 'https://www.dfat.gov.au/people-to-people/australia-awards/australia-awards-scholarships',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'destination-australia-scholarship-guide',
    name: 'Destination Australia Program',
    provider: 'Australian Government — Department of Education',
    region: 'australia-nz',
    officialUrl: 'https://www.education.gov.au/destination-australia',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'phd-stipends-and-research-scholarships-australia-new-zealand',
    name: 'Australian Government Research Training Program (RTP)',
    provider: 'Australian Government — Department of Education',
    region: 'australia-nz',
    officialUrl: 'https://www.education.gov.au/research-block-grants/research-training-program',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'new-zealand-government-scholarships-for-international-students',
    name: 'Manaaki New Zealand Scholarships',
    provider: 'New Zealand Ministry of Foreign Affairs and Trade',
    region: 'australia-nz',
    officialUrl: 'https://www.nzscholarships.govt.nz/',
    sourceReviewed: '2026-11-29',
  },

  // ── Canada ────────────────────────────────────────────────────────────────
  {
    slug: 'lester-b-pearson-international-scholarship-explained',
    name: 'Lester B. Pearson International Scholarship',
    provider: 'University of Toronto',
    region: 'canada',
    officialUrl: 'https://future.utoronto.ca/pearson-scholarships',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'osap-and-provincial-student-aid',
    name: 'Ontario Student Assistance Program (OSAP)',
    provider: 'Government of Ontario',
    region: 'canada',
    officialUrl: 'https://www.ontario.ca/page/osap-ontario-student-assistance-program',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'canada-government-scholarships',
    name: 'Canada Graduate Research Scholarship – Doctoral (CGRS D)',
    provider: 'NSERC, CIHR and SSHRC — Government of Canada',
    region: 'canada',
    officialUrl: 'https://nserc-crsng.canada.ca/en/funding-opportunity/canada-graduate-research-scholarship-doctoral-program',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'funding-a-graduate-degree-ta-ra-and-mitacs-canada',
    name: 'Mitacs Globalink Research Internship',
    provider: 'Mitacs',
    region: 'canada',
    officialUrl: 'https://www.mitacs.ca/our-programs/globalink-research-internship-students/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'schulich-leader-scholarships-stem-canada-guide',
    name: 'Schulich Leader Scholarships',
    provider: 'The Schulich Foundation',
    region: 'canada',
    officialUrl: 'https://schulichleaders.com/apply/',
    sourceReviewed: '2026-11-30',
  },
  {
    slug: 'loran-award-undergraduate-scholarship-canada-guide',
    name: 'Loran Award',
    provider: 'Loran Scholars Foundation',
    region: 'canada',
    officialUrl: 'https://loranscholar.ca/the-program/how-to-apply/',
    sourceReviewed: '2026-11-30',
  },
  {
    slug: 'ubc-international-scholars-program-guide',
    name: 'UBC International Scholars Program',
    provider: 'University of British Columbia',
    region: 'canada',
    officialUrl: 'https://you.ubc.ca/financial-planning/scholarships-awards-international-students/international-scholars/',
    sourceReviewed: '2026-11-30',
  },
  {
    slug: 'quebec-aide-financiere-aux-etudes-afe-loans-and-bursaries-explained',
    name: 'Aide financière aux études (AFE) — Loans and Bursaries',
    provider: 'Gouvernement du Québec',
    region: 'canada',
    officialUrl: 'https://www.quebec.ca/en/education/student-financial-assistance/loans-bursaries-full-time-studies',
    sourceReviewed: '2026-11-30',
  },

  // ── East & Southeast Asia ─────────────────────────────────────────────────
  {
    slug: 'gks-korean-government-scholarship-guide',
    name: 'Global Korea Scholarship (GKS)',
    provider: 'National Institute for International Education (NIIED)',
    region: 'east-southeast-asia',
    officialUrl: 'https://www.studyinkorea.go.kr/en/plan/scholarship.do?tab=gks-tab1',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'japanese-government-scholarship-application-process',
    name: 'Japanese Government (MEXT) Scholarship',
    provider: 'Ministry of Education, Culture, Sports, Science and Technology (MEXT)',
    region: 'east-southeast-asia',
    officialUrl: 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'hong-kong-phd-fellowship-scheme-hkpfs-guide',
    name: 'Hong Kong PhD Fellowship Scheme (HKPFS)',
    provider: 'Research Grants Council of Hong Kong',
    region: 'east-southeast-asia',
    officialUrl: 'https://cerg1.ugc.edu.hk/hkpfs/index.html',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'taiwan-moe-scholarship-application-guide',
    name: 'MOE Taiwan Scholarship',
    provider: 'Ministry of Education, Taiwan',
    region: 'east-southeast-asia',
    officialUrl: 'https://english.moe.gov.tw/cp-24-16833-23C09-1.html',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'jasso-honors-scholarship-for-students-in-japan',
    name: 'Monbukagakusho Honors Scholarship',
    provider: 'Japan Student Services Organization (JASSO)',
    region: 'east-southeast-asia',
    officialUrl: 'https://www.jasso.go.jp/en/ryugaku/scholarship_j/shoreihi/index.html',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'adb-japan-scholarship-program-guide',
    name: 'ADB–Japan Scholarship Program (ADB-JSP)',
    provider: 'Asian Development Bank',
    region: 'east-southeast-asia',
    officialUrl: 'https://www.adb.org/work-with-us/careers/japan-scholarship-program',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'moe-tuition-grant-and-service-bond-explained',
    name: 'Singapore MOE Tuition Grant Scheme',
    provider: 'Ministry of Education, Singapore',
    region: 'east-southeast-asia',
    officialUrl: 'https://www.moe.gov.sg/financial-matters/tuition-grant-scheme',
    sourceReviewed: '2026-11-29',
  },

  // ── Europe ────────────────────────────────────────────────────────────────
  {
    slug: 'eiffel-scholarship-france-guide',
    name: 'France Excellence Eiffel Scholarship',
    provider: 'French Ministry for Europe and Foreign Affairs — Campus France',
    region: 'europe',
    officialUrl: 'https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'holland-scholarship-and-netherlands-funding-guide',
    name: 'NL Scholarship',
    provider: 'Study in NL',
    region: 'europe',
    officialUrl: 'https://www.studyinnl.org/finances/nl-scholarship',
    sourceReviewed: '2026-11-06',
  },
  {
    slug: 'deutschlandstipendium-and-germany-scholarships',
    name: 'Deutschlandstipendium',
    provider: 'Deutschlandstipendium — BMFTR',
    region: 'europe',
    officialUrl: 'https://www.deutschlandstipendium.de/deutschlandstipendium/de/services/english/english_node.html',
    sourceReviewed: '2026-11-06',
  },
  {
    slug: 'erasmus-mundus-scholarships-guide',
    name: 'Erasmus Mundus Joint Masters',
    provider: 'European Commission — Erasmus+',
    region: 'europe',
    officialUrl: 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters',
    sourceReviewed: '2026-11-06',
  },
  {
    slug: 'swedish-institute-and-nordic-scholarships-guide',
    name: 'Swedish Institute Scholarships',
    provider: 'Swedish Institute',
    region: 'europe',
    officialUrl: 'https://si.se/en/apply/scholarships/',
    sourceReviewed: '2026-11-06',
  },
  {
    slug: 'stipendium-hungaricum-scholarship-guide',
    name: 'Stipendium Hungaricum Scholarship Programme',
    provider: 'Tempus Public Foundation — Government of Hungary',
    region: 'europe',
    officialUrl: 'https://stipendiumhungaricum.hu/about/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'swiss-government-excellence-scholarships-guide',
    name: 'Swiss Government Excellence Scholarships',
    provider: 'Federal Commission for Scholarships for Foreign Students (FCS) — SERI',
    region: 'europe',
    officialUrl: 'https://www.sbfi.admin.ch/en/swiss-government-excellence-scholarships',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'nawa-and-banach-scholarships-for-poland-guide',
    name: 'Stefan Banach Scholarship Programme',
    provider: 'Polish National Agency for Academic Exchange (NAWA)',
    region: 'europe',
    officialUrl: 'https://nawa.gov.pl/en/students/foreign-students/the-banach-scholarship-programme',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'invest-your-talent-in-italy-scholarship-guide',
    name: 'Invest Your Talent in Italy (IYT)',
    provider: 'Ministry of Foreign Affairs and International Cooperation, Italy',
    region: 'europe',
    officialUrl: 'https://investyourtalentapplication.esteri.it/SitoIYT/EN/invest-your-talent-in-italy',
    sourceReviewed: '2026-11-29',
  },

  // ── India ─────────────────────────────────────────────────────────────────
  {
    slug: 'inspire-scholarship-guide',
    name: 'INSPIRE Scholarship for Higher Education (SHE)',
    provider: 'Department of Science and Technology, Government of India',
    region: 'india',
    officialUrl: 'https://www.online-inspire.gov.in/Account/FAQ',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'iccr-scholarships-a2a-portal-guide',
    name: 'ICCR Scholarship Schemes (A2A Portal)',
    provider: 'Indian Council for Cultural Relations, Government of India',
    region: 'india',
    officialUrl: 'https://a2ascholarships.iccr.gov.in/',
    sourceReviewed: '2026-11-29',
  },

  // ── Middle East ───────────────────────────────────────────────────────────
  {
    slug: 'qatar-university-and-education-city-scholarships',
    name: 'Qatar University International Students Scholarship',
    provider: 'Qatar University',
    region: 'middle-east',
    officialUrl: 'https://www.qu.edu.qa/en-us/students/admission/scholarships/types',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'kaust-fellowship-guide',
    name: 'KAUST Fellowship',
    provider: 'King Abdullah University of Science and Technology',
    region: 'middle-east',
    officialUrl: 'https://admissions.kaust.edu.sa/fees-funding',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'khalifa-university-scholarships-guide',
    name: 'Khalifa University Scholarships',
    provider: 'Khalifa University',
    region: 'middle-east',
    officialUrl: 'https://www.ku.ac.ae/scholarships',
    sourceReviewed: '2026-11-29',
  },

  // ── Russia & CIS ──────────────────────────────────────────────────────────
  {
    slug: 'russian-government-scholarship-and-open-doors',
    name: 'Open Doors: Russian Scholarship Project',
    provider: 'Global Universities Association',
    region: 'russia',
    // The entire official site is this named programme, not an organisation homepage.
    officialUrl: 'https://od.globaluni.ru/',
    sourceReviewed: '2026-10-28',
  },

  // ── United Kingdom & Ireland ──────────────────────────────────────────────
  {
    slug: 'chevening-scholarship-guide',
    name: 'Chevening Scholarships',
    provider: 'UK Government — Chevening',
    region: 'uk-ireland',
    officialUrl: 'https://www.chevening.org/scholarships/',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'rhodes-scholarship-guide',
    name: 'Rhodes Scholarship',
    provider: 'Rhodes Trust — University of Oxford',
    region: 'uk-ireland',
    officialUrl: 'https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'gates-cambridge-scholarship-guide',
    name: 'Gates Cambridge Scholarship',
    provider: 'Gates Cambridge Trust — University of Cambridge',
    region: 'uk-ireland',
    officialUrl: 'https://www.gatescambridge.org/programme/the-scholarship/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'commonwealth-scholarship-guide',
    name: 'Commonwealth Scholarships',
    provider: 'Commonwealth Scholarship Commission in the UK',
    region: 'uk-ireland',
    officialUrl: 'https://cscuk.fcdo.gov.uk/scholarships/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'great-scholarships-and-uk-university-scholarships',
    name: 'GREAT Scholarships',
    provider: 'British Council — Study UK',
    region: 'uk-ireland',
    officialUrl: 'https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'government-of-ireland-international-education-scholarship-guide',
    name: 'Government of Ireland International Education Scholarships',
    provider: 'Higher Education Authority (HEA), Ireland',
    region: 'uk-ireland',
    officialUrl: 'https://hea.ie/policy/internationalisation/goi-ies/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'saas-student-funding-in-scotland-explained',
    name: 'SAAS Undergraduate Funding',
    provider: 'Student Awards Agency Scotland (SAAS)',
    region: 'uk-ireland',
    officialUrl: 'https://www.saas.gov.uk/full-time/undergraduates',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'ireland-free-fees-initiative-and-susi-grants-explained',
    name: 'SUSI Student Grant Scheme',
    provider: 'Student Universal Support Ireland (SUSI)',
    region: 'uk-ireland',
    officialUrl: 'https://www.susi.ie/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'felix-scholarship-guide',
    name: 'Felix Scholarship',
    provider: 'The Felix Scholarship',
    region: 'uk-ireland',
    officialUrl: 'https://www.felixscholarship.org/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'cambridge-trust-scholarships-guide',
    name: 'Cambridge Trust Scholarships',
    provider: 'The Cambridge Trust — University of Cambridge',
    region: 'uk-ireland',
    officialUrl: 'https://www.cambridgetrust.org/find-a-scholarship/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'nhs-learning-support-fund-lsf-for-uk-healthcare-degrees',
    name: 'NHS Learning Support Fund (LSF)',
    provider: 'NHS Business Services Authority (NHSBSA)',
    region: 'uk-ireland',
    officialUrl: 'https://www.nhsbsa.nhs.uk/nhs-learning-support-fund-lsf',
    sourceReviewed: '2026-11-30',
  },
  {
    slug: 'marshall-scholarships-uk-postgraduate-guide',
    name: 'Marshall Scholarships',
    provider: 'Marshall Aid Commemoration Commission — UK Government',
    region: 'uk-ireland',
    officialUrl: 'https://www.marshallscholarship.org/apply/eligibility/',
    sourceReviewed: '2026-11-30',
  },

  // ── United States ─────────────────────────────────────────────────────────
  {
    slug: 'fulbright-foreign-student-program-for-international-students',
    name: 'Fulbright Foreign Student Program',
    provider: 'Fulbright — U.S. Department of State',
    region: 'usa',
    officialUrl: 'https://foreign.fulbrightonline.org/about/foreign-student-program',
    sourceReviewed: '2026-10-28',
  },
  {
    slug: 'posse-scholarship-and-nomination-process-explained',
    name: 'Posse Scholarship',
    provider: 'The Posse Foundation',
    region: 'usa',
    officialUrl: 'https://www.possefoundation.org/recruiting-students/the-nomination-process',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'florida-state-university-system-and-bright-futures',
    name: 'Florida Bright Futures Scholarship Program',
    provider: 'Florida Department of Education — Office of Student Financial Assistance',
    region: 'usa',
    officialUrl: 'https://www.floridastudentfinancialaidsg.org/SAPBFMAIN/SAPBFMAIN',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'wue-and-regional-tuition-exchange-programs-explained',
    name: 'Western Undergraduate Exchange (WUE)',
    provider: 'Western Interstate Commission for Higher Education (WICHE)',
    region: 'usa',
    officialUrl: 'https://www.wiche.edu/tuition-savings/wue/',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'federal-pell-grant-fseog-and-work-study-explained',
    name: 'Federal Pell Grant',
    provider: 'U.S. Department of Education — Federal Student Aid',
    region: 'usa',
    officialUrl: 'https://studentaid.gov/understand-aid/types/grants/pell',
    sourceReviewed: '2026-11-29',
  },
  {
    slug: 'nsf-grfp-and-federal-stem-phd-fellowships-explained',
    name: 'NSF Graduate Research Fellowship Program (NSF GRFP)',
    provider: 'U.S. National Science Foundation (NSF)',
    region: 'usa',
    officialUrl: 'https://www.nsf.gov/funding/initiatives/grfp',
    sourceReviewed: '2026-11-29',
  },
];

export function scholarshipCatalogue(): ScholarshipCatalogue {
  return {
    awards: REVIEWED_AWARDS.map((award) => {
      const guide = getGuideBySlug(award.slug);
      if (!guide || guide.category !== 'scholarships') throw new Error(`Missing scholarship guide: ${award.slug}`);
      return { ...award, guideTitle: guide.titleEn };
    }),
  };
}

export function scholarshipForGuide(slug: string): ScholarshipOption | undefined {
  return scholarshipCatalogue().awards.find((award) => award.slug === slug);
}
