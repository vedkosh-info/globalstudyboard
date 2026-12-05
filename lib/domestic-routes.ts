/**
 * Verified domestic-student route summaries, guide slugs and official portals
 * for each of the 8 non-India study destinations (India's domestic/international
 * copy sits alongside in `app/regions/[region]/page.tsx`).
 *
 * Ensures that home students toggling "Domestic" on any destination hub receive
 * genuine, Tier-1-sourced guidance and direct links to our domestic guides
 * (AGENTS.md Global Voice directive).
 */

import type { RegionSlug } from '@/lib/regions';

export interface DomesticRegionGuidance {
  /** Eyebrow label above the domestic summary card. */
  eyebrow: string;
  /** Concise, neutral summary of domestic admissions and statutory aid, with verify nudge. */
  summary: string;
  /** Published domestic-focused guide slugs in `lib/guides.ts`. */
  guideSlugs: readonly string[];
  /** Official Tier-1 domestic portals verified HTTP 200. */
  officialLinks: readonly { label: string; url: string }[];
}

export const DOMESTIC_REGION_GUIDANCE: Record<Exclude<RegionSlug, 'india'>, DomesticRegionGuidance> = {
  usa: {
    eyebrow: 'Domestic students · U.S. citizens & eligible noncitizens',
    summary:
      'U.S. citizens, permanent residents and eligible noncitizens apply through the Common App, Coalition on Scoir, QuestBridge or state university systems (such as the UC and CSU portals) without needing a student visa. File the Free Application for Federal Student Aid (FAFSA) for Pell Grants, Federal Direct Loans and Federal Work-Study, check CSS Profile deadlines at private colleges, and verify state residency rules for public in-state tuition and state grant schemes on official .gov and university financial-aid websites.',
    guideSlugs: [
      'fafsa-explained-how-to-apply',
      'in-state-vs-out-of-state-admission-and-tuition',
      'how-to-establish-state-residency-for-tuition',
    ],
    officialLinks: [
      { label: 'Federal Student Aid — FAFSA', url: 'https://studentaid.gov/h/apply-for-aid/fafsa' },
      { label: 'Common App — First-time students', url: 'https://www.commonapp.org/apply/first-time-students' },
    ],
  },
  canada: {
    eyebrow: 'Domestic students · Canadian citizens & permanent residents',
    summary:
      'Canadian citizens, permanent residents and protected persons qualify for domestic tuition schedules (with several provinces also distinguishing in-province from out-of-province residents) and need no study permit. Apply via provincial hubs such as OUAC in Ontario or directly through university portals, and submit a single integrated student-aid application to your home province or territory (such as OSAP, StudentAid BC or Alberta Student Aid — or standalone Aide financière aux études in Quebec) for government grants, bursaries and loans. Always verify current institution-designation rules and deadlines on official provincial and Canada.ca portals.',
    guideSlugs: [
      'applying-to-canadian-universities-as-a-domestic-student',
      'osap-and-provincial-student-aid',
      'quebec-aide-financiere-aux-etudes-afe-loans-and-bursaries-explained',
      'schulich-leader-scholarships-stem-canada-guide',
      'loran-award-undergraduate-scholarship-canada-guide',
    ],
    officialLinks: [
      { label: 'Canada.ca — Canada Student Grants and Loans', url: 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans.html' },
      { label: 'Ontario.ca — OSAP', url: 'https://www.ontario.ca/page/osap-ontario-student-assistance-program' },
      { label: 'Québec.ca — Aide financière aux études (AFE)', url: 'https://www.quebec.ca/en/education/student-financial-assistance/loans-bursaries-full-time-studies' },
      { label: 'StudentAid BC', url: 'https://studentaidbc.ca/explore/grants-scholarships' },
      { label: 'Alberta Student Aid', url: 'https://studentaid.alberta.ca/' },
    ],
  },
  'uk-ireland': {
    eyebrow: 'Domestic students · UK & Ireland home students',
    summary:
      'Home undergraduate applicants apply through UCAS in the UK (up to five course choices) and the Central Applications Office (CAO) in Ireland. Universities assess both immigration status and ordinary residence to confirm UK Home fee status or Ireland’s Free Fees Initiative. Eligible home students fund study through Student Finance on GOV.UK (or SAAS in Scotland) and SUSI grants in Ireland. Fee-status and grant rules change regularly — verify on GOV.UK, SAAS, CAO and SUSI before applying.',
    guideSlugs: [
      'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
      'uk-student-finance-loans-explained-tuition-and-maintenance',
      'saas-student-funding-in-scotland-explained',
      'ireland-free-fees-initiative-and-susi-grants-explained',
    ],
    officialLinks: [
      { label: 'GOV.UK — Student finance', url: 'https://www.gov.uk/student-finance' },
      { label: 'Student Awards Agency Scotland (SAAS)', url: 'https://www.saas.gov.uk/' },
      { label: 'Central Applications Office (CAO)', url: 'https://www.cao.ie/' },
      { label: 'SUSI — Student Universal Support Ireland', url: 'https://www.susi.ie/' },
    ],
  },
  europe: {
    eyebrow: 'Domestic & EU/EEA students · national portals & statutory aid',
    summary:
      'Citizens of EU/EEA states and Switzerland generally pay zero tuition or regulated statutory fees at European public universities and require no student visa within the EU/EEA. Domestic undergraduate applications run through national platforms — such as Parcoursup in France, Studielink in the Netherlands, Hochschulstart in Germany, or Universityadmissions.se in Sweden — while statutory living grants and loans (such as DUO in the Netherlands, SU in Denmark and CSN in Sweden) depend on citizenship or EU equal-status rules. Verify eligibility on each national portal.',
    guideSlugs: [
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'bafoeg-german-federal-student-aid-grants-and-loans',
      'crous-bcs-student-social-criteria-grants-france',
      'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
      'parcoursup-vs-etudes-en-france-which-applies-to-you',
      'studielink-application-process-netherlands-explained',
      'numerus-clausus-and-hochschulstart-germany-explained',
    ],
    officialLinks: [
      { label: 'BAföG (Germany) — Federal student grants & loans', url: 'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/das-bafoeg-alle-infos-auf-einen-blick_node.html' },
      { label: 'Service-Public.fr — CROUS social-criteria grants (BCS)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en' },
      { label: 'Kela (Finland) — Student financial aid', url: 'https://www.kela.fi/students' },
      { label: 'Lånekassen (Norway) — Grants and loans', url: 'https://lanekassen.no/en-US/grants-and-loans/' },
      { label: 'DUO (Netherlands) — Student finance', url: 'https://duo.nl/particulier/student-finance/' },
      { label: 'SU (Denmark) — State Educational Grant and Loan Scheme', url: 'https://www.su.dk/english/' },
      { label: 'CSN (Sweden) — Right to Swedish student finance', url: 'https://www.csn.se/languages/english/the-right-to-swedish-student-finance.html' },
    ],
  },
  'australia-nz': {
    eyebrow: 'Domestic students · Australian & New Zealand citizens and eligible residents',
    summary:
      'In Australia, domestic undergraduates apply primarily via state Tertiary Admissions Centres (such as UAC, VTAC and QTAC) for Commonwealth Supported Places (CSPs) and can defer their student contribution through income-contingent HECS-HELP loans if eligible. In New Zealand, domestic students apply directly to universities and access Student Loans and Student Allowances through StudyLink (note that Inland Revenue confirmed NZ Fees Free ends on 31 December 2026). Always verify census dates and residency rules on StudyAssist and StudyLink.',
    guideSlugs: [
      'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      'new-zealand-studylink-student-allowance-and-loan-explained',
      'acer-isat-and-stat-admission-tests-australia-explained',
      'postgraduate-research-funding-australia-new-zealand',
    ],
    officialLinks: [
      { label: 'StudyAssist — Commonwealth supported places (CSPs)', url: 'https://www.studyassist.gov.au/financial-and-study-support/commonwealth-supported-places-csps' },
      { label: 'StudyAssist — HECS-HELP', url: 'https://www.studyassist.gov.au/financial-and-study-support/hecs-help' },
      { label: 'StudyLink (New Zealand)', url: 'https://www.studylink.govt.nz/' },
      { label: 'New Zealand Inland Revenue — Fees Free', url: 'https://www.feesfree.govt.nz/' },
    ],
  },
  russia: {
    eyebrow: 'Domestic students · Russian & CIS national admission tracks',
    summary:
      'Russian secondary-school graduates sit State Final Attestation (GIA-11 / the Unified State Exam, EGE) overseen by Rosobrnadzor and apply for state-funded budget seats or fee-paying contract seats through the federal Gosuslugi VuzOnline portal and university admissions offices (with internal entrance exams or Olympiad privileges at designated universities). CIS states operate their own national testing systems (such as UNT in Kazakhstan). Confirm annual subject combinations and priority-wave deadlines on official portals.',
    guideSlugs: [
      'russia-domestic-university-admission-ege-and-gosuslugi-guide',
      'state-vs-private-universities-in-russia-cis',
    ],
    officialLinks: [
      { label: 'Rosobrnadzor — GIA-11 / Unified State Exam (EGE)', url: 'https://obrnadzor.gov.ru/gia/gia-11/' },
      { label: 'Gosuslugi — VuzOnline admission service', url: 'https://www.gosuslugi.ru/vuzonline' },
    ],
  },
  'middle-east': {
    eyebrow: 'Domestic students · Gulf citizens & local secondary graduates',
    summary:
      'Host-country citizens in the UAE, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait often apply through national higher-education portals (such as HEAC in Oman) or public university citizen tracks (such as UAEU, Khalifa University and Qatar University), where eligible citizens may qualify for state-funded undergraduate tuition. Expatriate residents completing secondary school locally apply directly to public, private and branch campuses and should verify Ministry of Education high-school equivalency and merit-scholarship rules early.',
    guideSlugs: [
      'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
      'are-gulf-universities-tuition-free',
      'school-certificate-equivalency-for-gulf-universities',
    ],
    officialLinks: [
      { label: 'United Arab Emirates University — Admissions', url: 'https://www.uaeu.ac.ae/en/admission/' },
      { label: 'Khalifa University — Undergraduate Admissions', url: 'https://www.ku.ac.ae/undergraduate-admissions' },
      { label: 'Sultan Qaboos University — Admission through HEAC', url: 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC' },
    ],
  },
  'east-southeast-asia': {
    eyebrow: 'Domestic students · local examination & subsidy routes across Asia',
    summary:
      'Domestic applicants across East and Southeast Asia typically enter public universities through national school-leaving examinations and central or local university channels — such as JUPAS (HKDSE 332A baseline) in Hong Kong, Singapore-Cambridge GCE A-Level / polytechnic / MOE Tuition Grant tracks in Singapore, Common Test + individual university exams in Japan, CSAT (Suneung) in South Korea, GSAT/AST in Taiwan, Gaokao in mainland China, and UPUOnline in Malaysia. Always verify citizen subsidy and bond rules on your ministry and university websites.',
    guideSlugs: [
      'hong-kong-jupas-and-singapore-domestic-university-admission-guide',
      'non-jupas-application-route-for-hong-kong-universities-explained',
    ],
    officialLinks: [
      { label: 'HKEAA — HKDSE reporting system & 332A baseline', url: 'https://www.hkeaa.edu.hk/en/hkdse/assessment/the_reporting_system/' },
      { label: 'Singapore MOE — Post-secondary admissions', url: 'https://www.moe.gov.sg/post-secondary/admissions' },
      { label: 'Singapore MOE — Tuition Grant Scheme', url: 'https://www.moe.gov.sg/financial-matters/tuition-grant-scheme' },
    ],
  },
};
