/**
 * Server-only Month-by-Month Regional Admissions & Exam Calendars across all
 * nine study destinations (`/calendar` and `/regions/[region]/calendar`).
 *
 * Every milestone describes recurring annual windows or explicitly verified
 * official cycle dates, paired with a verified Tier-1 official source URL and
 * an explicit nudge to confirm exact dates for the student's target intake.
 * Never import this module in client components (bundle guard).
 */

import type { Audience } from '@/lib/audience';
import type { TaskKind } from '@/lib/planner';
import type { RegionSlug } from '@/lib/regions';

export const CALENDAR_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export type CalendarMonth = (typeof CALENDAR_MONTHS)[number];

export interface CalendarMilestone {
  month: CalendarMonth;
  title: string;
  detail: string;
  audience: Audience;
  kind: TaskKind;
  sourceLabel: string;
  sourceUrl: string;
  examSlug?: string;
  guideSlug?: string;
}

export interface RegionCalendar {
  region: RegionSlug;
  cycleNote: string;
  milestones: readonly CalendarMilestone[];
}

export const ADMISSIONS_CALENDARS: Record<RegionSlug, RegionCalendar> = {
  usa: {
    region: 'usa',
    cycleNote:
      'Most U.S. four-year universities centre first-year and graduate admissions on the Fall (August/September) intake, with Early Action / Early Decision deadlines in October–November and Regular Decision deadlines in January. Confirm every campus deadline on its official admissions page.',
    milestones: [
      {
        month: 'August',
        title: 'Common App opens for the new Fall admissions cycle & August Digital SAT',
        detail:
          'Common App refreshes member-college questions and essay prompts for incoming first-year applicants, and College Board holds its August Digital SAT weekend sitting.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Common App — First-year application guide',
        sourceUrl: 'https://www.commonapp.org/apply/first-time-students',
        examSlug: 'sat',
        guideSlug: 'how-to-write-the-common-app-essay',
      },
      {
        month: 'September',
        title: 'Autumn ACT & GRE/GMAT sittings and graduate faculty shortlisting',
        detail:
          'ACT holds its September sitting; Fall Ph.D. and master’s applicants confirm whether target departments require or accept GRE/GMAT scores and contact recommenders.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'ACT — Test dates and registration',
        sourceUrl: 'https://www.act.org',
        examSlug: 'act',
      },
      {
        month: 'October',
        title: 'FAFSA preparation & October SAT/ACT sittings ahead of Early rounds',
        detail:
          'U.S. citizens and eligible noncitizens create StudentAid.gov accounts (FSA IDs) and check federal and state priority aid dates on studentaid.gov.',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'Federal Student Aid — Apply for Aid (FAFSA)',
        sourceUrl: 'https://studentaid.gov/h/apply-for-aid/fafsa',
        guideSlug: 'fafsa-explained-how-to-apply',
      },
      {
        month: 'November',
        title: 'Early Decision / Early Action deadlines & UC application window',
        detail:
          'Many Early Decision I and Early Action rounds close in early November, and University of California campuses close their Fall first-year filing window at the end of November. Check each campus’s exact date and time zone.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'UCLA Undergraduate Admission — First-year applicants',
        sourceUrl: 'https://admission.ucla.edu/apply/first-year',
        guideSlug: 'early-decision-vs-early-action-explained',
      },
      {
        month: 'December',
        title: 'Ph.D. deadlines, Early round decisions & final autumn SAT/ACT dates',
        detail:
          'Many U.S. doctoral programmes close applications in December, Early Decision/Action results begin releasing mid-month, and December SAT/ACT sittings offer a final testing opportunity for January Regular Decision schools that accept December scores.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'College Board — SAT dates and deadlines',
        sourceUrl: 'https://satsuite.collegeboard.org/sat/dates-deadlines',
        examSlug: 'sat',
      },
      {
        month: 'January',
        title: 'Regular Decision & Early Decision II application deadlines',
        detail:
          'Regular Decision deadlines at selective U.S. colleges cluster in early January alongside institutional financial-aid supplements. Verify whether self-reported or official test score reports are required at submission.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Common App — First-time students',
        sourceUrl: 'https://www.commonapp.org/apply/first-time-students',
      },
      {
        month: 'February',
        title: 'Mid-year school reports & state grant priority deadlines',
        detail:
          'Domestic applicants verify state grant priority FAFSA submission cut-offs and ensure school counselors upload mid-year transcripts where requested.',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'Federal Student Aid — Types of Aid',
        sourceUrl: 'https://studentaid.gov/understand-aid/types',
        guideSlug: 'in-state-vs-out-of-state-admission-and-tuition',
      },
      {
        month: 'March',
        title: 'Regular Decision notifications & financial-aid award letters',
        detail:
          'Most four-year colleges release Regular Decision outcomes and financial-aid packages across March; spring Digital SAT runs for the next cohort.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'College Board — SAT dates and deadlines',
        sourceUrl: 'https://satsuite.collegeboard.org/sat/dates-deadlines',
      },
      {
        month: 'April',
        title: 'Compare aid offers & prepare I-20 financial documentation',
        detail:
          'Admitted international students gather passport copies and liquid financial documentation so their chosen campus’s Designated School Official (DSO) can issue Form I-20 after enrolment confirmation.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'DHS Study in the States — Students',
        sourceUrl: 'https://studyinthestates.dhs.gov/',
        guideSlug: 'f1-visa-interview-preparation',
      },
      {
        month: 'May',
        title: 'Candidate Reply Date (commonly May 1), AP Exams & SEVIS I-901 fee',
        detail:
          'Many colleges ask admitted first-year students to confirm enrolment in early May (confirm your offer letter’s exact date), College Board holds AP Exams in May, and incoming international students pay the I-901 SEVIS fee and schedule F-1 visa interviews.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'U.S. Department of State — Student Visas',
        sourceUrl: 'https://travel.state.gov/content/travel/en/us-visas/study.html',
        examSlug: 'ap-exams',
      },
      {
        month: 'June',
        title: 'Final high-school transcripts & embassy F-1 visa interviews',
        detail:
          'Enrolling students arrange final official transcripts, complete housing and immunisation forms, and international admits attend F-1 visa appointments at U.S. embassies or consulates.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'U.S. Department of State — Student Visas',
        sourceUrl: 'https://travel.state.gov/content/travel/en/us-visas/study.html',
      },
      {
        month: 'July',
        title: 'Pre-departure checks & U.S. port-of-entry arrival window',
        detail:
          'Initial F-1 students verify DHS rules on entering the United States (up to 30 days before the programme start date printed on Form I-20) and register for campus orientation.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'DHS Study in the States',
        sourceUrl: 'https://studyinthestates.dhs.gov/',
      },
    ],
  },

  canada: {
    region: 'canada',
    cycleNote:
      'Fall (September) is the primary intake across Canadian universities, with Winter (January) and Summer (May) intakes offered on selected programmes. Provincial portals and study-permit processing times require early planning.',
    milestones: [
      {
        month: 'September',
        title: 'Fall term begins & Fall-next-year undergraduate portals open',
        detail:
          'Provincial portals (such as OUAC in Ontario and ApplyAlberta / EducationPlannerBC) and university direct portals begin opening in autumn for the following September intake.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
      },
      {
        month: 'October',
        title: 'Major international scholarship nominations & Casper test dates',
        detail:
          'Flagship international undergraduate scholarships (such as U of T’s Lester B. Pearson International Scholarship) hold school-nomination and early application deadlines in autumn, while health-professions applicants book program-specific Casper dates.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Acuity Insights — About Casper',
        sourceUrl: 'https://acuityinsights.app/casper/',
        examSlug: 'casper',
      },
      {
        month: 'November',
        title: 'Early undergraduate consideration & research supervisor outreach',
        detail:
          'Thesis-based master’s and Ph.D. applicants contact prospective faculty supervisors and check December–January graduate departmental deadlines.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
      },
      {
        month: 'December',
        title: 'Early-admission / entrance-scholarship cut-offs at major universities',
        detail:
          'Several U15 universities set December deadlines for first-round consideration or automatic/major entrance awards; verify your faculty’s deadline on its official admissions page.',
        audience: 'common',
        kind: 'scholarship',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
      },
      {
        month: 'January',
        title: 'Main Ontario (OUAC) & U15 undergraduate application deadlines',
        detail:
          'Mid-January is the main undergraduate application deadline window for Ontario high-school applicants and many competitive faculties across Canada, while Winter-intake classes commence.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
        guideSlug: 'applying-to-canadian-universities-as-a-domestic-student',
      },
      {
        month: 'February',
        title: 'Supplementary applications, portfolios & interim grade uploads',
        detail:
          'Engineering, business and computer-science applicants submit required supplementary profiles, video responses and first-semester Grade 12 / senior-year transcripts.',
        audience: 'common',
        kind: 'document',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
      },
      {
        month: 'March',
        title: 'Admission offers roll out & PAL/TAL study-permit preparation',
        detail:
          'Admitted international students accept an offer, request any required Provincial or Territorial Attestation Letter (PAL/TAL), and submit their IRCC study-permit application as early as possible.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'IRCC — Study in Canada',
        sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
      },
      {
        month: 'May',
        title: 'Offer-acceptance deadlines & provincial student-aid openings',
        detail:
          'Canadian citizens and permanent residents open spring/summer provincial student-aid applications (OSAP, StudentAid BC, Alberta Student Aid) at least 60 days ahead of Fall study and check school designation.',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'Canada.ca — Canada Student Grants and Loans',
        sourceUrl: 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans.html',
        guideSlug: 'osap-and-provincial-student-aid',
      },
      {
        month: 'June',
        title: 'Ontario high-school response date, residence deposits & biometrics',
        detail:
          'Early June commonly marks undergraduate offer-response and residence-guarantee deadlines; international applicants complete biometrics and medical exams requested by IRCC.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'IRCC — Study in Canada',
        sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
      },
      {
        month: 'July',
        title: 'Final official transcripts & course registration',
        detail:
          'Incoming students send final secondary or degree transcripts and register for Fall lecture and lab sections as university enrolment windows open.',
        audience: 'common',
        kind: 'document',
        sourceLabel: 'EduCanada — Study in Canada',
        sourceUrl: 'https://www.educanada.ca/',
      },
      {
        month: 'August',
        title: 'Port-of-entry study permit issuance & provincial health setup',
        detail:
          'International students travel with their IRCC Port of Entry Letter of Introduction, valid travel document, PAL/TAL where applicable and proof of funds; confirm provincial health coverage rules on arrival.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'IRCC — Study in Canada',
        sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html',
      },
    ],
  },

  'uk-ireland': {
    region: 'uk-ireland',
    cycleNote:
      'UK and Irish universities operate primarily on an Autumn (September/October) intake, with strict early UCAS deadlines in October for Oxford, Cambridge and clinical degrees, a January UCAS equal-consideration deadline, and a 1 February CAO closing date in Ireland.',
    milestones: [
      {
        month: 'September',
        title: 'UCAS submissions open, LNAT starts & October ESAT/TMUA booking closes',
        detail:
          'UCAS begins accepting completed undergraduate applications for next autumn; LNAT sittings run from September; and UAT-UK closes October ESAT/TMUA test bookings in late September (28 September 2026 for 2027 entry).',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'UAT-UK — Key dates and deadlines for 2027 entry',
        sourceUrl: 'https://esat-tmua.ac.uk/deadlines/',
        examSlug: 'esat',
      },
      {
        month: 'October',
        title: 'Oxbridge & Medicine UCAS deadline, ESAT/TMUA Window 1 & Chevening',
        detail:
          'Mid-October is the UCAS deadline for Oxford, Cambridge and most medicine, dentistry and veterinary courses; ESAT and TMUA Window 1 runs 12–16 October 2026; and Chevening / Gates Cambridge rounds typically fall in autumn.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'UAT-UK — Key dates and deadlines for 2027 entry',
        sourceUrl: 'https://esat-tmua.ac.uk/deadlines/',
        examSlug: 'tmua',
        guideSlug: 'ucas-application-process-explained',
      },
      {
        month: 'November',
        title: 'CAO opens in Ireland & Oxbridge college assessments/interviews',
        detail:
          'Ireland’s Central Applications Office (CAO) opens online undergraduate registration in November, while Oxford and Cambridge shortlist candidates for December interviews.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Central Applications Office (CAO)',
        sourceUrl: 'https://www.cao.ie/',
      },
      {
        month: 'December',
        title: 'Oxbridge interviews & January UAT-UK access/bursary deadlines',
        detail:
          'Shortlisted Oxford and Cambridge applicants attend interviews in December, and UAT-UK closes access-arrangement, bursary and test bookings for the January ESAT/TMUA sitting.',
        audience: 'common',
        kind: 'interview',
        sourceLabel: 'UAT-UK — Key dates and deadlines for 2027 entry',
        sourceUrl: 'https://esat-tmua.ac.uk/deadlines/',
      },
      {
        month: 'January',
        title: 'ESAT/TMUA Window 2, CAO €35 early-bird (20 Jan) & UCAS equal consideration',
        detail:
          'UAT-UK runs Sitting 2 on 4–8 January 2027 (non-Oxbridge courses); CAO’s €35 discounted online fee closes before 20 January; and UCAS’s main January equal-consideration deadline closes late in the month.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Central Applications Office (CAO)',
        sourceUrl: 'https://www.cao.ie/',
        guideSlug: 'uk-and-ireland-domestic-undergraduate-admissions-ucas-and-cao',
      },
      {
        month: 'February',
        title: 'CAO normal closing date (1 Feb 17:00) & HPAT-Ireland sitting',
        detail:
          'CAO normal applications close on 1 February at 17:00, and ACER administers HPAT-Ireland online (12–15 February 2027 for 2027 entry) for Irish undergraduate medicine.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'ACER — HPAT-Ireland',
        sourceUrl: 'https://hpat-ireland.acer.org/',
        examSlug: 'hpat',
      },
      {
        month: 'March',
        title: 'STEP Mathematics registration opens (1 Mar) & UK Student Finance opens',
        detail:
          'Cambridge OCR opens STEP Mathematics registration on 1 March 2027 (closing 4 May 2027), while domestic students begin filing UK Student Finance, SAAS and SUSI grant applications as spring portals open.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Cambridge OCR — STEP key dates and fees',
        sourceUrl: 'https://www.ocr.org.uk/students/step-mathematics/key-dates-and-fees/',
        examSlug: 'step',
      },
      {
        month: 'April',
        title: 'SUSI grant applications in Ireland & UK postgraduate funding rounds',
        detail:
          'Eligible home and EU students in Ireland submit SUSI grant applications via the SUSI student portal before priority summer deadlines.',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'SUSI — Student Universal Support Ireland',
        sourceUrl: 'https://www.susi.ie/',
        guideSlug: 'ireland-free-fees-initiative-and-susi-grants-explained',
      },
      {
        month: 'May',
        title: 'STEP registration closes (4 May) & A-Level / IB summer exam series',
        detail:
          'Centres must complete STEP Mathematics entries by 4 May 2027, and A-Level, IB and Irish Leaving Certificate summer exam timetables get underway.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Cambridge OCR — STEP key dates and fees',
        sourceUrl: 'https://www.ocr.org.uk/students/step-mathematics/key-dates-and-fees/',
      },
      {
        month: 'June',
        title: 'UCAS Firm/Insurance replies & STEP Papers 2 and 3 (14 & 21 Jun)',
        detail:
          'UCAS applicants reply to conditional/unconditional offers with Firm and Insurance choices; STEP Paper 2 runs on 14 June 2027 and STEP Paper 3 on 21 June 2027.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Cambridge OCR — STEP key dates and fees',
        sourceUrl: 'https://www.ocr.org.uk/students/step-mathematics/key-dates-and-fees/',
        examSlug: 'step',
      },
      {
        month: 'July',
        title: 'UK CAS issuance, Student visa applications & UCAT summer testing',
        detail:
          'International applicants holding unconditional offers receive their Confirmation of Acceptance for Studies (CAS) to apply for the UK Student visa (or Irish study visa where visa-required), while next-cycle medical applicants sit UCAT.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'GOV.UK — Student visa',
        sourceUrl: 'https://www.gov.uk/student-visa',
        guideSlug: 'uk-student-visa-requirements-and-process',
      },
      {
        month: 'August',
        title: 'A-Level, STEP (12 Aug) & Leaving Cert results, UCAS Clearing & CAO offers',
        detail:
          'Cambridge OCR releases STEP results on 12 August 2027 alongside A-Level results and UCAS Confirmation/Clearing; Irish Leaving Certificate results and CAO Round 1 offers follow later in August.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Cambridge OCR — STEP key dates and fees',
        sourceUrl: 'https://www.ocr.org.uk/students/step-mathematics/key-dates-and-fees/',
      },
    ],
  },

  europe: {
    region: 'europe',
    cycleNote:
      'Most European universities launch their main academic year in September or October (Winter Semester), while several German, Austrian and Swiss universities also admit for a March/April Summer Semester. Non-EU/EEA deadlines often close months ahead of EU/domestic deadlines.',
    milestones: [
      {
        month: 'October',
        title: 'Studielink (Netherlands) & Swedish/Nordic autumn portals open',
        detail:
          'Dutch universities open next-September applications in Studielink, and Nordic central portals (such as Universityadmissions.se in Sweden) open international master’s/bachelor’s rounds.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Studielink — Netherlands higher education portal',
        sourceUrl: 'https://www.studielink.nl/',
        guideSlug: 'studielink-application-process-netherlands-explained',
      },
      {
        month: 'November',
        title: 'Études en France, Eiffel Excellence & ETH Zurich master’s windows',
        detail:
          'Non-EU international applicants to French universities and Eiffel Excellence scholarships face early autumn/winter deadlines, and selective Swiss/European English-taught master’s rounds open.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Campus France — France Excellence Eiffel Scholarship',
        sourceUrl: 'https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program',
        guideSlug: 'apply-to-eth-zurich-international',
      },
      {
        month: 'December',
        title: 'German Summer-Semester deadlines & Erasmus Mundus consortium calls',
        detail:
          'Many Erasmus Mundus Joint Masters consortia and German Summer-Semester non-EU university tracks close between December and January.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'European Commission — Erasmus Mundus Catalogue',
        sourceUrl: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en',
      },
      {
        month: 'January',
        title: 'Dutch Numerus Fixus (15 Jan), Nordic non-EU rounds & Parcoursup registration',
        detail:
          'Numerus Fixus selective programmes in the Netherlands commonly close on 15 January in Studielink; Sweden and Finland close main international rounds in January; and France’s Parcoursup opens domestic/EU undergraduate registration.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Studielink — Netherlands',
        sourceUrl: 'https://www.studielink.nl/',
        guideSlug: 'parcoursup-vs-etudes-en-france-which-applies-to-you',
      },
      {
        month: 'February',
        title: 'Swedish Institute & Stipendium Hungaricum / Banach scholarship windows',
        detail:
          'European national government scholarship portals hold winter application windows; check exact country eligibility and required employer/ministry documents.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Swedish Institute — Scholarships',
        sourceUrl: 'https://si.se/en/apply/scholarships/',
      },
      {
        month: 'March',
        title: 'Parcoursup wish-list lock & TestDaF / TestAS spring sittings',
        detail:
          'Undergraduate applicants using Parcoursup finalise course wishes in March, while applicants to German universities sit TestAS or TestDaF ahead of Winter-Semester portals.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'TestAS — Official participant portal',
        sourceUrl: 'https://www.testas.de/en/participants/my-testas/faq/faq-results-and-certificates',
        examSlug: 'testas',
      },
      {
        month: 'April',
        title: 'Dutch non-EU bachelor’s/master’s deadlines & Numerus Fixus rankings',
        detail:
          'Many Dutch research universities close non-EU/EEA non-fixus applications around April–May so residence permits can be processed before September.',
        audience: 'international',
        kind: 'application',
        sourceLabel: 'European Commission — EU Immigration Portal',
        sourceUrl: 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en',
      },
      {
        month: 'May',
        title: 'Uni-Assist & German Winter-Semester international openings',
        detail:
          'German public universities open Winter-Semester portals (directly and via Uni-Assist), with non-EU deadlines often closing between May and 15 July.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'European Education Area — European Commission',
        sourceUrl: 'https://education.ec.europa.eu/',
        guideSlug: 'english-taught-bachelors-germany',
      },
      {
        month: 'June',
        title: 'Schengen long-stay student visa & blocked-account preparation',
        detail:
          'Admitted non-EU/EEA students arrange proof of financial resources (such as a German Sperrkonto or Dutch financial guarantee) and book national D-visa appointments early.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'European Commission — EU Immigration Portal',
        sourceUrl: 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en',
        guideSlug: 'blocked-account-germany',
      },
      {
        month: 'July',
        title: 'German 15 July deadline & DUO / SU / CSN statutory finance setup',
        detail:
          'July 15 is the classic Winter-Semester cut-off at many German public universities; Dutch, Danish and Swedish domestic/eligible EU students configure DUO, SU or CSN student finance ahead of autumn start.',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'DUO (Netherlands) — Student finance overview',
        sourceUrl: 'https://duo.nl/particulier/student-finance/',
        guideSlug: 'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      },
      {
        month: 'August',
        title: 'Municipal registration, health insurance & semester-fee enrolment',
        detail:
          'Incoming students pay statutory semester contributions, confirm European/public health insurance, and book local municipal address registration upon arrival.',
        audience: 'common',
        kind: 'document',
        sourceLabel: 'European Education Area — European Commission',
        sourceUrl: 'https://education.ec.europa.eu/',
      },
    ],
  },

  'australia-nz': {
    region: 'australia-nz',
    cycleNote:
      'Australia and New Zealand follow the Southern Hemisphere academic calendar: Semester 1 (February/March) is the primary intake and Semester 2 (July/August) is the mid-year intake.',
    milestones: [
      {
        month: 'February',
        title: 'Semester 1 commences & UCAT ANZ access/concession applications open',
        detail:
          'Orientation and Semester 1 lectures start across Australia and New Zealand; UCAT ANZ opens concession and access-arrangement applications in mid-February (16 February 2026 for the 2026 cycle).',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'UCAT ANZ — Test cycle dates and fees',
        sourceUrl: 'https://www.ucat.edu.au/about-ucat-anz/ucat-anz-test-cycle/',
        examSlug: 'ucat-anz',
      },
      {
        month: 'March',
        title: 'UCAT ANZ bookings open (3 Mar), GAMSAT March sitting & Australia Awards',
        detail:
          'UCAT ANZ test bookings open in early March (closing 15 May standard / 5 June final late); ACER holds its March GAMSAT sitting; and Australia Awards / Manaaki New Zealand scholarship windows commonly run in Feb–Apr.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'ACER — GAMSAT',
        sourceUrl: 'https://gamsat.acer.org/',
        examSlug: 'gamsat',
      },
      {
        month: 'April',
        title: 'Semester 2 international applications & CoE / Subclass 500 filing',
        detail:
          'International students targeting the July/August mid-year intake finalise direct university applications, accept offers, obtain their Confirmation of Enrolment (CoE) and lodge Australian Subclass 500 or NZ Fee-Paying Student Visa applications.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'Department of Home Affairs — Student visa (subclass 500)',
        sourceUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
        guideSlug: 'australia-student-visa-financial-requirements',
      },
      {
        month: 'May',
        title: 'UCAT ANZ standard booking deadline (15 May)',
        detail:
          'Standard UCAT ANZ bookings and access-arrangement requests close on 15 May (11:59pm AEST), with late-fee windows closing by 5 June.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'UCAT ANZ — Booking your test',
        sourceUrl: 'https://www.ucat.edu.au/register/booking-your-test/',
        examSlug: 'ucat-anz',
      },
      {
        month: 'July',
        title: 'UCAT ANZ testing window (1 Jul – 5 Aug) & Semester 2 begins',
        detail:
          'Candidates sit UCAT ANZ at Pearson VUE centres between 1 July and 5 August for next-year medical and dental entry, while mid-year Semester 2 orientation begins.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'UCAT ANZ — Test cycle dates and fees',
        sourceUrl: 'https://www.ucat.edu.au/about-ucat-anz/ucat-anz-test-cycle/',
        examSlug: 'ucat-anz',
      },
      {
        month: 'August',
        title: 'Australian Tertiary Admissions Centres (UAC, VTAC, QTAC) open for Year 12',
        detail:
          'Domestic Year 12 and undergraduate applicants open preference lists in state TAC portals (UAC, VTAC, QTAC, SATAC, TISC) and check early-bird fee dates and equity schemes (EAS/SRS).',
        audience: 'domestic',
        kind: 'application',
        sourceLabel: 'Universities Admissions Centre (UAC) — How to apply',
        sourceUrl: 'https://www.uac.edu.au/future-applicants/how-to-apply-for-uni',
        guideSlug: 'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      },
      {
        month: 'September',
        title: 'UCAT ANZ results delivered to universities & September GAMSAT sitting',
        detail:
          'UCAT ANZ delivers scores to consortium universities in early September; ACER holds the second annual GAMSAT window; and TAC on-time medicine/dentistry preference deadlines close.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'UCAT ANZ — Test cycle',
        sourceUrl: 'https://www.ucat.edu.au/about-ucat-anz/ucat-anz-test-cycle/',
      },
      {
        month: 'October',
        title: 'Semester 1 international applications & RTP research scholarship rounds',
        detail:
          'International applicants targeting the main February/March Semester 1 intake submit university and Research Training Program (RTP) applications in October–November to leave adequate visa runway.',
        audience: 'international',
        kind: 'application',
        sourceLabel: 'Australian Government — Research Training Program',
        sourceUrl: 'https://www.education.gov.au/research-block-grants/research-training-program',
      },
      {
        month: 'November',
        title: 'Senior secondary exams (HSC/VCE/NCEA) & OSHC / Student Visa lodgement',
        detail:
          'Domestic school leavers complete Year 12 / Year 13 exams; international Semester 1 offer-holders arrange Overseas Student Health Cover (OSHC) and lodge Subclass 500 or NZ student-visa applications.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'Immigration New Zealand — Study visas',
        sourceUrl: 'https://www.immigration.govt.nz/study/study-visas/',
      },
      {
        month: 'December',
        title: 'ATAR release, main TAC offer rounds, StudyLink & NZ Fees Free end (31 Dec 2026)',
        detail:
          'Australian ATAR results and main December TAC offer rounds release; NZ domestic students apply to StudyLink via RealMe (note: Inland Revenue confirmed NZ Fees Free ends on 31 December 2026).',
        audience: 'domestic',
        kind: 'scholarship',
        sourceLabel: 'StudyLink (New Zealand) & StudyAssist (Australia)',
        sourceUrl: 'https://www.studylink.govt.nz/',
        guideSlug: 'australia-and-new-zealand-domestic-admissions-csp-hecs-help-and-studylink',
      },
      {
        month: 'January',
        title: 'January TAC offer rounds, HECS-HELP setup & pre-Semester-1 arrival',
        detail:
          'Further TAC offer rounds run in January; Australian CSP students prepare their TFN and USI ahead of the Semester 1 census date, and international students arrive for February orientation.',
        audience: 'common',
        kind: 'document',
        sourceLabel: 'StudyAssist — HECS-HELP',
        sourceUrl: 'https://www.studyassist.gov.au/financial-and-study-support/hecs-help',
      },
    ],
  },

  russia: {
    region: 'russia',
    cycleNote:
      'Russian and CIS universities start the academic year on 1 September. International government-quota and Open Doors Olympiad tracks open in autumn, while direct fee-paying and domestic EGE/VuzOnline campaigns peak from June to August.',
    milestones: [
      {
        month: 'September',
        title: 'Academic year starts (1 Sep) & Open Doors Olympiad registration opens',
        detail:
          'Classes and preparatory-faculty Russian courses commence in September, and the Open Doors International Olympiad opens online portfolio registration for tuition-free bachelor’s, master’s and doctoral tracks.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Open Doors: Russian Scholarship Project',
        sourceUrl: 'https://od.globaluni.ru/',
        guideSlug: 'russian-government-scholarship-and-open-doors',
      },
      {
        month: 'October',
        title: 'Russian Government Quota portal opens for foreign nationals',
        detail:
          'International applicants register on the official state admission portal (`education-in-russia.com`) for Russian Government state-funded quota seats (including preparatory Russian year where needed).',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Official Russian Government admission portal',
        sourceUrl: 'https://education-in-russia.com/',
      },
      {
        month: 'December',
        title: 'Qualifying final essay for GIA-11 & Open Doors Stage 1 cut-off',
        detail:
          'Russian Grade 11 students sit the compulsory qualifying essay/summary required for admission to State Final Attestation (GIA-11 / EGE).',
        audience: 'domestic',
        kind: 'test',
        sourceLabel: 'Rosobrnadzor — GIA-11',
        sourceUrl: 'https://obrnadzor.gov.ru/gia/gia-11/',
        guideSlug: 'russia-domestic-university-admission-ege-and-gosuslugi-guide',
      },
      {
        month: 'February',
        title: 'Deadline to lock EGE subject choices & Open Doors Stage 2/3 rounds',
        detail:
          'Domestic GIA-11 candidates finalise their chosen EGE profile subjects by 1 February, while Open Doors Olympiad finalists complete proctored subject exams and doctoral interviews.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Rosobrnadzor — GIA-11',
        sourceUrl: 'https://obrnadzor.gov.ru/gia/gia-11/',
      },
      {
        month: 'April',
        title: 'Direct international university portals & TORFL testing',
        detail:
          'State-accredited Russian and CIS universities open spring/summer direct admission portals for English-medium and Russian-medium contract seats; Russian-medium applicants confirm TORFL B1/B2 requirements.',
        audience: 'international',
        kind: 'application',
        sourceLabel: 'St Petersburg University — TORFL overview',
        sourceUrl: 'https://testingcenter.spbu.ru/en/exams/russian/torfl.html',
        examSlug: 'torfl',
      },
      {
        month: 'May',
        title: 'Main Unified State Exam (EGE) period begins & Indian NEET-UG check',
        detail:
          'The main May–June EGE examination timetable starts across Russia; Indian citizens considering English-medium MBBS in Russia or CIS must sit and qualify India’s NEET-UG and verify NMC FMGL compliance.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Rosobrnadzor — GIA-11',
        sourceUrl: 'https://obrnadzor.gov.ru/gia/gia-11/',
        guideSlug: 'mbbs-abroad-eligibility-neet-and-nmc-rules',
      },
      {
        month: 'June',
        title: 'Gosuslugi VuzOnline opens (20 Jun) for domestic budget & contract seats',
        detail:
          'Russian universities open document reception around 20 June via Gosuslugi VuzOnline and university admissions committees for bachelor’s, specialist and master’s places.',
        audience: 'domestic',
        kind: 'application',
        sourceLabel: 'Gosuslugi — VuzOnline admission service',
        sourceUrl: 'https://www.gosuslugi.ru/vuzonline',
        guideSlug: 'russia-domestic-university-admission-ege-and-gosuslugi-guide',
      },
      {
        month: 'July',
        title: 'University internal exams (DVI), invitation letters & Student Visa filing',
        detail:
          'Domestic priority/main budget waves close in late July; admitted international students wait for official Ministry/university visa invitation letters to apply for the Russian Student Visa (type O).',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'Official Russian Government admission portal',
        sourceUrl: 'https://education-in-russia.com/',
        guideSlug: 'russia-student-visa-guide',
      },
      {
        month: 'August',
        title: 'Budget enrolment orders, contract signings & arrival registration',
        detail:
          'Universities publish August budget enrolment orders and finalise contract agreements; arriving international students must complete migration registration immediately with the university international office.',
        audience: 'common',
        kind: 'visa',
        sourceLabel: 'Official Russian Government admission portal',
        sourceUrl: 'https://education-in-russia.com/',
      },
    ],
  },

  'middle-east': {
    region: 'middle-east',
    cycleNote:
      'Universities across the UAE, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait run primary Fall (August/September) intakes, with Spring (January) intakes at many American-style and private campuses.',
    milestones: [
      {
        month: 'October',
        title: 'KAUST, Education City & NYU Abu Dhabi Fall portals open',
        detail:
          'Graduate research fellowships (such as KAUST and MBZUAI) and American-style undergraduate campuses in Abu Dhabi and Doha Education City open Fall admissions rounds.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'KAUST — Admissions & Fellowship',
        sourceUrl: 'https://admissions.kaust.edu.sa/',
        guideSlug: 'kaust-fellowship-guide',
      },
      {
        month: 'November',
        title: 'Early Decision / Early Action & Round 1 graduate fellowship cut-offs',
        detail:
          'American-model campuses hold Early Decision rounds in November, while full-scholarship STEM research institutes close early priority rounds between November and January.',
        audience: 'common',
        kind: 'scholarship',
        sourceLabel: 'KAUST — Admissions',
        sourceUrl: 'https://admissions.kaust.edu.sa/',
      },
      {
        month: 'January',
        title: 'Regular Decision rounds, Spring intake starts & IELTS/SAT testing',
        detail:
          'Spring-semester classes start in January, and Fall undergraduate/graduate portals at Khalifa University, UAEU, Qatar University and AUS enter their main winter–spring windows.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'Khalifa University — Undergraduate Admissions',
        sourceUrl: 'https://www.ku.ac.ae/undergraduate-admissions',
        guideSlug: 'how-to-get-admission-in-khalifa-university',
      },
      {
        month: 'March',
        title: 'Public university international scholarship windows (Qatar, UAE, Saudi)',
        detail:
          'Gulf public universities hold competitive international scholarship windows in spring; check whether test-centre IELTS/TOEFL or SAT Math scores must reach the university before the portal closes.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Khalifa University — Scholarships',
        sourceUrl: 'https://www.ku.ac.ae/scholarships',
      },
      {
        month: 'April',
        title: 'GCC citizen & resident national portal registrations (UAE & Oman HEAC)',
        detail:
          'Domestic high-school seniors register preferences on national higher-education systems (such as Oman’s HEAC for Sultan Qaboos University and UAE federal university portals).',
        audience: 'domestic',
        kind: 'application',
        sourceLabel: 'Sultan Qaboos University — Admission through HEAC',
        sourceUrl: 'https://www.squ.edu.om/admissions/Admissions/ADMISSION-THROUGH-HEAC',
        guideSlug: 'gulf-domestic-university-admission-uae-oman-and-gcc-citizens',
      },
      {
        month: 'June',
        title: 'Document attestation & Ministry of Education certificate equivalency',
        detail:
          'Admitted students from foreign or international curricula arrange home-country attestation and Gulf Ministry of Education secondary-certificate equivalency required for final enrolment.',
        audience: 'common',
        kind: 'document',
        sourceLabel: 'UAE Ministry of Higher Education and Scientific Research',
        sourceUrl: 'https://www.mohesr.gov.ae/',
        guideSlug: 'school-certificate-equivalency-for-gulf-universities',
      },
      {
        month: 'July',
        title: 'University-sponsored Student Residence Visa processing',
        detail:
          'International admits submit passport copies, photographs and medical/security forms through their host university’s visa office to obtain entry permits ahead of August orientation.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'UAE Ministry of Higher Education and Scientific Research',
        sourceUrl: 'https://www.mohesr.gov.ae/',
        guideSlug: 'uae-student-visa-guide',
      },
      {
        month: 'August',
        title: 'In-country medical fitness, national ID biometrics & Fall orientation',
        detail:
          'Arriving international students complete mandatory local medical fitness screening, health insurance and Emirates ID / Qatar ID / residency biometrics before or during Fall orientation.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'UAE Ministry of Higher Education and Scientific Research',
        sourceUrl: 'https://www.mohesr.gov.ae/',
      },
    ],
  },

  india: {
    region: 'india',
    cycleNote:
      'Indian public and private universities run their primary academic intake in July–August, driven by national entrance tests from November through June and centralised counselling in June–August.',
    milestones: [
      {
        month: 'September',
        title: 'CAT, GATE & IIT JAM online registrations',
        detail:
          'Registration windows for CAT (MBA at IIMs), GATE (M.Tech./PSU) and IIT JAM (M.Sc. at IITs/IISc) typically run between August and October for the upcoming academic year.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'GATE 2027 Information Brochure (IIT Madras)',
        sourceUrl: 'https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf',
        examSlug: 'gate',
      },
      {
        month: 'November',
        title: 'CAT examination, JEE (Main) Session 1 registration & INI-CET January session',
        detail:
          'IIMs conduct CAT on the last Sunday of November; NTA opens JEE (Main) Session 1 registration; and AIIMS conducts the January-session INI-CET for MD/MS seats.',
        audience: 'domestic',
        kind: 'test',
        sourceLabel: 'IIMs — CAT 2026 Information Bulletin',
        sourceUrl: 'https://cdn.digialm.com/per/g06/pub/32842/EForms/image/CAT2026/CAT2026InformationBulletin_26-07-2026_V2.pdf',
        examSlug: 'cat',
      },
      {
        month: 'December',
        title: 'CLAT & AILET law entrance examinations (for next July intake)',
        detail:
          'The Consortium of NLUs conducts CLAT (6 December 2026 for 2027–28 entry) and NLU Delhi conducts AILET (13 December 2026), followed immediately by CLAT centralized counselling.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Consortium of NLUs — CLAT 2027 FAQs',
        sourceUrl: 'https://consortiumofnlus.ac.in/clat-2027/FAQs.html',
        examSlug: 'clat',
      },
      {
        month: 'January',
        title: 'JEE (Main) Session 1, UCEED/CEED & IIM WAT/AWT/PI shortlists',
        detail:
          'NTA holds JEE (Main) Session 1 in January; IIT Bombay conducts UCEED and CEED for design admissions; and IIMs release CAT shortlists for February–April interviews.',
        audience: 'domestic',
        kind: 'test',
        sourceLabel: 'IIT Bombay — Bachelors’ Programmes',
        sourceUrl: 'https://acad.iitb.ac.in/admissions/bachelors',
        examSlug: 'jee-main',
      },
      {
        month: 'February',
        title: 'GATE & IIT JAM examinations, Class XII boards & ICCR / Study in India',
        detail:
          'GATE and IIT JAM take place on February weekends; simultaneously, international applicants monitor Study in India (`studyinindia.gov.in`) and ICCR A2A scholarship portals for July entry.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'Study in India — Ministry of Education',
        sourceUrl: 'https://www.studyinindia.gov.in/',
        examSlug: 'iit-jam',
      },
      {
        month: 'March',
        title: 'CUET (UG/PG) exams, IISc B.S. (Research) & IIT/IISc OIR international portals',
        detail:
          'NTA administers CUET-PG in March and opens CUET-UG/NEET-UG forms, while IISc and IIT international offices open spring portals for foreign-national and OCI(F) applicants.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'IISc Bangalore — Admissions Portal',
        sourceUrl: 'https://www.iisc.ac.in/admissions/',
        guideSlug: 'how-to-get-admission-in-iisc-bangalore',
      },
      {
        month: 'April',
        title: 'JEE (Main) Session 2, NLSAT & BITSAT / state CET registrations',
        detail:
          'JEE (Main) Session 2 determines final JEE (Advanced) cut-offs and All-India Ranks for NITs/IIITs; NLSIU conducts NLSAT for 3-year LL.B., B.A. and MPP.',
        audience: 'domestic',
        kind: 'test',
        sourceLabel: 'NLSIU Bengaluru — Admissions',
        sourceUrl: 'https://www.nls.ac.in/admissions/',
        guideSlug: 'how-to-get-admission-in-nlsiu-bengaluru',
      },
      {
        month: 'May',
        title: 'NEET-UG, JEE (Advanced), CUET-UG, BITSAT Session 1 & COAP M.Tech. rounds',
        detail:
          'May is peak examination month across India: NEET-UG, JEE (Advanced) (for both domestic qualifiers and direct foreign-national registrants), CUET-UG and BITSAT Session 1, while COAP begins M.Tech. GATE offer rounds.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'JEE (Advanced) — Official Archive',
        sourceUrl: 'https://jeeadv.ac.in/archive.html',
        examSlug: 'jee-advanced',
      },
      {
        month: 'June',
        title: 'JoSAA, CCMT/CCMN & DASA / ISA counselling portals open',
        detail:
          'JoSAA opens choice filling for IITs, NITs, IIITs and GFTIs; CCMT/CCMN open for NIT postgraduate seats; and NRI/PIO/OCI/foreign applicants apply via DASA (`dasanit.org`) or BITS ISA.',
        audience: 'common',
        kind: 'application',
        sourceLabel: 'NIT Tiruchirappalli — B.Tech. / B.Arch. Admissions',
        sourceUrl: 'https://www.nitt.edu/home/admissions/btech/',
        guideSlug: 'josaa-counselling-process-explained',
      },
      {
        month: 'July',
        title: 'MCC NEET-UG counselling, DU CSAS seat allocation & Indian Student Visa / FRRO',
        detail:
          'MCC All-India NEET counselling and university CUET portals allocate seats; IITs and IIMs begin new cohorts; and incoming foreign nationals secure their Indian Student Visa and complete FRRO registration within 14 days of arrival.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'Government of India — Indian Visa Online',
        sourceUrl: 'https://indianvisaonline.gov.in/',
      },
    ],
  },

  'east-southeast-asia': {
    region: 'east-southeast-asia',
    cycleNote:
      'Academic calendars vary across East and Southeast Asia: Singapore, Hong Kong, mainland China and the Philippines start mainly in August–September; Japan starts in April (with September/October English-taught intakes); and South Korea starts in March (Spring) and September (Fall).',
    milestones: [
      {
        month: 'September',
        title: 'Hong Kong Non-JUPAS Early Round & Korea Spring-intake portals open',
        detail:
          'Hong Kong universities (HKU, HKUST, CUHK, PolyU, HKBU) open Non-JUPAS international applications in autumn with strong early-round scholarship consideration in Nov–Dec, while Korean universities open March-intake portals.',
        audience: 'international',
        kind: 'application',
        sourceLabel: 'Study in Korea — Official Government Portal',
        sourceUrl: 'https://www.studyinkorea.go.kr/en/main.do',
        guideSlug: 'non-jupas-application-route-for-hong-kong-universities-explained',
      },
      {
        month: 'October',
        title: 'Hong Kong JUPAS opens for local HKDSE students & Singapore international portals open',
        detail:
          'Local Secondary 6 students in Hong Kong open JUPAS preference lists, while NUS, NTU, SMU and SUTD begin opening international undergraduate qualification tracks.',
        audience: 'domestic',
        kind: 'application',
        sourceLabel: 'University of Hong Kong — JUPAS Admissions',
        sourceUrl: 'https://admissions.hku.hk/apply/jupas',
        examSlug: 'hkdse',
        guideSlug: 'hong-kong-jupas-and-singapore-domestic-university-admission-guide',
      },
      {
        month: 'November',
        title: 'EJU Session 2 (Japan), Hong Kong Early-Round cut-offs & HKPFS Ph.D. deadline',
        detail:
          'JASSO administers the second annual EJU sitting in November; Hong Kong Non-JUPAS early rounds close mid-Nov to early Dec; and the Hong Kong PhD Fellowship Scheme (HKPFS) initial deadline falls on 1 December.',
        audience: 'international',
        kind: 'test',
        sourceLabel: 'JASSO — Examination for Japanese University Admission (EJU)',
        sourceUrl: 'https://www.jasso.go.jp/en/ryugaku/eju/index.html',
        examSlug: 'eju',
      },
      {
        month: 'December',
        title: 'JLPT December sitting & Japanese English-taught (September) early rounds',
        detail:
          'The Japan Foundation and JEES hold the December JLPT worldwide, and Japanese SGU English-medium undergraduate programmes (such as Tokyo PEAK, Kyoto iUP, Waseda and Keio) process winter rounds.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'JLPT — Official FAQ',
        sourceUrl: 'https://www.jlpt.jp/e/faq/',
        examSlug: 'jlpt',
      },
      {
        month: 'February',
        title: 'Korea GKS Graduate & Taiwan MOE Scholarship embassy calls open',
        detail:
          'NIIED announces Global Korea Scholarship (GKS) graduate embassy/university tracks in Feb–Mar, and Taiwan’s MOE Scholarship runs from 1 February to 31 March at overseas missions.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Study in Korea — GKS Scholarships',
        sourceUrl: 'https://www.studyinkorea.go.kr/en/main.do',
        guideSlug: 'gks-korean-government-scholarship-guide',
      },
      {
        month: 'March',
        title: 'Singapore local A-Level/Diploma window, HKDSE exams & Korean Spring semester',
        detail:
          'Following Singapore-Cambridge GCE A-Level results, local applicants submit NUS/NTU/SMU applications and MOE Tuition Grant declarations; HKDSE written papers begin in Hong Kong; and South Korea’s main March academic year starts.',
        audience: 'domestic',
        kind: 'application',
        sourceLabel: 'Singapore MOE — Tuition Grant Scheme',
        sourceUrl: 'https://www.moe.gov.sg/financial-matters/tuition-grant-scheme',
        guideSlug: 'hong-kong-jupas-and-singapore-domestic-university-admission-guide',
      },
      {
        month: 'April',
        title: 'Japanese academic year begins & MEXT Embassy-Recommendation calls open',
        detail:
          'Japanese universities open their main April academic year, and Japanese embassies/consulates worldwide open MEXT Government Scholarship screening for the following year.',
        audience: 'international',
        kind: 'scholarship',
        sourceLabel: 'Study in Japan — Official Government Guide',
        sourceUrl: 'https://www.studyinjapan.go.jp/en/',
        guideSlug: 'mext-scholarship-guide-for-indian-students',
      },
      {
        month: 'June',
        title: 'EJU Session 1 (June) & Singapore Student’s Pass / Hong Kong student visa',
        detail:
          'JASSO conducts the June EJU sitting; international admits heading to Singapore (August intake) or Hong Kong (September intake) submit ICA SOLAR Student’s Pass or Hong Kong Immigration student-visa applications.',
        audience: 'international',
        kind: 'visa',
        sourceLabel: 'Immigration & Checkpoints Authority, Singapore',
        sourceUrl: 'https://www.ica.gov.sg/',
        examSlug: 'eju',
      },
      {
        month: 'July',
        title: 'HKDSE results & JUPAS reprioritisation, JLPT July sitting & NMAT registration',
        detail:
          'HKEAA releases HKDSE results in July followed by the JUPAS choice-modification window and August main offers; JLPT holds its July sitting; and Philippine medical applicants check CEM’s NMAT registration windows.',
        audience: 'common',
        kind: 'test',
        sourceLabel: 'HKEAA — HKDSE Reporting System',
        sourceUrl: 'https://www.hkeaa.edu.hk/en/hkdse/assessment/the_reporting_system/',
        examSlug: 'hkdse',
      },
    ],
  },
};

export function calendarHref(region?: RegionSlug): string {
  return region ? `/regions/${region}/calendar` : '/calendar';
}
