import type { EntranceExam } from '@/lib/admission-guides';

/**
 * Wave 24C — Standalone Statutory, National & Professional Licensure Examinations
 * (6 live HTTP 200-verified exams across 6 distinct peer destinations -> 225 -> 231 exams):
 *   1. mrcs-uk                            — Intercollegiate MRCS (Part A MCQ & Part B OSCE) [UK & Ireland]
 *   2. navle-usa-canada                   — North American Veterinary Licensing Examination (NAVLE) [USA / Canada]
 *   3. cpnre-canada                       — Canadian Practical Nurse Registration Examination (CPNRE) [Canada]
 *   4. tms-germany                        — TMS (Test für medizinische Studiengänge — German Medical Aptitude Test) [Europe]
 *   5. otc-occupational-therapy-australia — Occupational Therapy Council of Australia (OTC) Assessments [Australia & New Zealand]
 *   6. snb-licensure-singapore            — Singapore Nursing Board (SNB) Licensure Examinations (RN & EN) [East & Southeast Asia]
 *
 * Every fact, statutory rule, fee, timetable, validity window, and URL was verified directly
 * against live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official Tier-1 regulator, examination board, and statutory PDF sources on 2026-12-14.
 */
export const WAVE24C_STANDALONE_EXAMS: EntranceExam[] = [
  {
    id: 'mrcs-uk',
    slug: 'mrcs-uk',
    shortName: 'Intercollegiate MRCS',
    fullName: 'Membership of the Royal College of Surgeons (Intercollegiate MRCS — Part A MCQ & Part B OSCE)',
    region: 'uk-ireland',
    domain: 'medicine',
    conductingBody:
      'Intercollegiate Committee for Basic Surgical Examinations (ICBSE — Four Surgical Royal Colleges of the UK and Ireland)',
    frequency:
      'Held at least three times each year across the four Surgical Royal Colleges (Edinburgh, England, Glasgow, and Ireland); Part B (OSCE) runs across a two-week window per sitting',
    mode: 'both',
    duration:
      'Part A (MCQ): 5 hours on one day (3-hour Paper 1 Applied Basic Sciences + 2-hour Paper 2 Principles of Surgery-in-General, delivered via Pearson VUE test centres); Part B (OSCE): normally 17 examined stations of 9 minutes each (plus possible preparation stations and one unscored pre-test station)',
    totalMarks:
      'Part A combines Paper 1 and Paper 2 marks (candidates must show minimum competence in each paper and meet or exceed the combined Part A pass mark); Part B (OSCE) assesses Applied Knowledge (anatomy, surgical pathology, applied surgical science, critical care) and Applied Skills (communication, history taking, clinical & procedural skills) across 17 examined stations',
    eligibility:
      'Must hold a completed Primary Medical Qualification (PMQ) acceptable to the UK General Medical Council (Full or Provisional Registration) or Medical Council in Ireland (Full or Temporary Registration), or acceptable to the Councils of the four Colleges for overseas candidates (World Directory of Medical Schools), evidenced by a formal degree completion certificate including required placements/internships. Candidates need not hold a recognised training post. Part A must be passed before applying for Part B (OSCE); failing Part B does not require retaking Part A (candidates retake all OSCE stations). Attempt caps: maximum 6 attempts at Part A and 4 attempts at Part B (OSCE), plus at most 1 additional attempt under the Additional Attempt Policy. Candidates must pass Part B within 7 years of passing Part A (otherwise Part A must be retaken within remaining attempt allowances) and may not sit Part B within 6 weeks of a prior sitting across any of the four Colleges.',
    websiteUrl: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/mrcs-exam-overview/',
    costUsd:
      'Effective 1 January 2027 (3% increase announced 4 August 2026): MRCS Part A £670 (up from £650); MRCS Part B (OSCE) £1,212 (up from £1,177). Fee concessions are published for refugee doctors under the Refugee Concessions Policy.',
    descriptionEn:
      'Intercollegiate MRCS is the two-part surgical membership exam (Part A MCQ and Part B OSCE) run by the four UK and Ireland Surgical Royal Colleges. Overseen by the Intercollegiate Committee for Basic Surgical Examinations (ICBSE) on behalf of The Royal College of Surgeons of Edinburgh, The Royal College of Surgeons of England, The Royal College of Physicians and Surgeons of Glasgow, and The Royal College of Surgeons in Ireland, the identical examination forms a core requirement of Early Years / Core Surgical Training before progression to higher specialty training (trainees entering Otolaryngology complete Part A). Conducted in English at least three times each year, candidates apply through only one of the four Colleges per sitting (entering multiple Colleges in the same sitting forfeits additional fees) and become eligible for election to Membership at the College where they pass Part B. Part A is a 5-hour computer-based examination delivered globally at Pearson VUE test centres (3-hour Paper 1 Applied Basic Sciences and 2-hour Paper 2 Principles of Surgery-in-General on one day; 2027 fee £670). Part B is an in-person Objective Structured Clinical Examination (OSCE) held over a two-week window normally comprising 17 examined 9-minute stations covering Applied Knowledge and Applied Skills (2027 fee £1,212). Regulations updated January 2025 set caps of 6 attempts for Part A and 4 attempts for Part B (with one possible extra attempt under the Additional Attempt Policy), enforce a 7-year limit to pass Part B after Part A, and prohibit sitting Part B within 6 weeks of a previous sitting. This summary provides general educational information, not UK/Irish medical registration or immigration advice — verify active College dates, regulations, and Pearson VUE booking windows directly on intercollegiatemrcsexams.org.uk.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICBSE — MRCS Exam Overview (Four Surgical Royal Colleges & Core Surgical Training)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/mrcs-exam-overview/',
      },
      {
        label: 'ICBSE — MRCS Candidate Guidance (Part A Written & Part B OSCE)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/candidate-guidance/',
      },
      {
        label: 'ICBSE — MRCS Regulations & Formal Documents (Additional Attempts & Refugee Concessions)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/mrcs-regulations-and-formal-documents/',
      },
      {
        label: 'ICBSE — Intercollegiate MRCS Regulations (Updated January 2025 PDF: Format, Attempts & 7-Year Rule)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/-/media/ICBSE-2025/MRCS-Regulations-January-2025-Clean-v2.pdf',
      },
      {
        label: 'ICBSE — MRCS Examination Dates (Two-Week Part B OSCE Window & College Links)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/mrcs-examination-dates/',
      },
      {
        label: 'ICBSE — Applying for the MRCS (Four Surgical Royal Colleges)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/about-the-mrcs/applying-for-the-mrcs/',
      },
      {
        label: 'ICBSE — MRCS Part A Delivery with Pearson VUE',
        url: 'https://www.intercollegiatemrcsexams.org.uk/mrcs-part-a/mrcs-part-a-pearson-vue-information/',
      },
      {
        label: 'ICBSE — MRCS Exam Fee Increase 2027 (£670 Part A / £1,212 Part B from 1 January 2027)',
        url: 'https://www.intercollegiatemrcsexams.org.uk/announcements/mrcs-exam-fee-increase-2027/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'navle-usa-canada',
    slug: 'navle-usa-canada',
    shortName: 'NAVLE',
    fullName: 'North American Veterinary Licensing Examination (NAVLE)',
    region: 'usa',
    regions: ['usa', 'canada'],
    domain: 'medicine',
    conductingBody: 'International Council for Veterinary Assessment (ICVA)',
    frequency:
      'Three annual testing windows (2026–2027 cycle: Oct 12–Nov 14 2026 [apply Jun 1–Jul 15]; Mar 1–20 2027 [apply Dec 1–Jan 7]; Jul 12–Aug 7 2027 [apply Apr 1–May 7])',
    mode: 'online',
    duration:
      'Approximately 7.5 hours total at Prometric test centres: 10-minute optional tutorial, 12 testing blocks of 33 minutes each (effective Oct–Nov 2026), and 50 minutes total authorized break time between blocks',
    totalMarks:
      '360 clinical multiple-choice questions (12 blocks of 30 questions; ~15–20% include photos or radiographs); raw correct answers are converted to a three-digit scaled score with Pass/Fail designation and content-area diagnostic report via the NBME portal (no exam review, rescores, or appeals)',
    eligibility:
      'Graduates or students graduating within 10 months of the last date of the testing window (in Canada and most US states) from an AVMA Council on Education (AVMA COE)-accredited veterinary college, OR foreign/non-accredited graduates enrolled in or certified by ECFVG (with BCSE completed) or PAVE (with QSE completed). Candidates seeking Canadian licensure apply through the Canadian National Examining Board (NEB); US candidates apply through one state/territorial licensing board or choose the ICVA option and later send official scores via AAVSB VAULT.',
    websiteUrl: 'https://www.icva.net/navle/',
    costUsd:
      'USD 825 standard NAVLE fee (US, US territories, and Canada); USD 1,220 outside the US, US territories, and Canada (USD 825 + USD 395 international fee). Non-refundable and non-transferable. USD 100 Testing Region Change Fee (at least 10 business days before window start); USD 25 personal duplicate score report.',
    descriptionEn:
      'NAVLE is the North American Veterinary Licensing Examination required for veterinary licensure across all US and Canadian jurisdictions. Administered by the International Council for Veterinary Assessment (ICVA) since 2000 and delivered via computer-based testing at Prometric centres worldwide, the NAVLE runs across three fixed annual testing windows (2026–2027: October 12–November 14, 2026; March 1–20, 2027; and July 12–August 7, 2027, with strict no-extension application deadlines and non-refundable fees of USD 825 in the US/Canada or USD 1,220 internationally). Beginning with the October–November 2026 sitting, the 7.5-hour examination is structured into 12 blocks of 30 multiple-choice questions (360 clinical vignette questions total, 33 minutes per block, ~15–20% featuring photos or radiographs), alongside a 10-minute tutorial and 50 minutes of authorized break time between blocks. Eligible candidates must be graduates or within 10 months of graduation from an AVMA COE-accredited veterinary school, or foreign/non-accredited graduates in ECFVG (post-BCSE) or PAVE (post-QSE); Canadian licensure candidates apply via the National Examining Board (NEB), while US applicants select a single state/territorial board (or the ICVA option). Scores release via the secure NBME portal roughly 4–5 weeks after the testing window closes, are reported automatically to the selected board (accessible online for one year) and to the American Association of Veterinary State Boards (AAVSB), and subsequent jurisdictional transfers run through AAVSB VAULT. This summary provides general educational information, not veterinary licensing or immigration advice — verify active board requirements, retake rules, and deadlines directly on icva.net and with your state or provincial licensing authority.',
    collegesAccepting: [],
    sources: [
      {
        label: 'ICVA — NAVLE Overview & 2026–2027 Testing Cycle Dates',
        url: 'https://www.icva.net/navle/',
      },
      {
        label: 'ICVA — NAVLE Application Process, AVMA COE/ECFVG/PAVE Eligibility & Fees (USD 825 / USD 1,220)',
        url: 'https://www.icva.net/navle/application-process/',
      },
      {
        label: 'ICVA — Get Ready for Exam Day (Prometric CBT, 12 Blocks of 30 Questions & Check-In Rules)',
        url: 'https://www.icva.net/navle/exam-day/',
      },
      {
        label: 'ICVA — Receive Your Results (4–5 Week Release, NBME Portal & AAVSB Reporting)',
        url: 'https://www.icva.net/navle/receive-your-results/',
      },
      {
        label: 'ICVA — NAVLE Score Transfers via AAVSB',
        url: 'https://www.icva.net/navle/score-transfers/',
      },
      {
        label: 'ICVA — State & Provincial Licensing Boards Directory (NEB Canada & 1-Year Board Score Access)',
        url: 'https://www.icva.net/licensing-boards/',
      },
      {
        label: 'ICVA — Candidate & Partner FAQs Hub',
        url: 'https://www.icva.net/support/faqs/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'cpnre-canada',
    slug: 'cpnre-canada',
    shortName: 'CPNRE',
    fullName: 'Canadian Practical Nurse Registration Examination (CPNRE)',
    region: 'canada',
    domain: 'medicine',
    conductingBody:
      'Yardstick Assessment Strategies (on behalf of participating Canadian provincial and territorial practical nurse regulators)',
    frequency:
      'Multiple computer-based testing windows annually at Pearson VUE test centres across more than 100 Canadian cities and towns (confirm active window dates with your provincial or territorial regulator)',
    mode: 'online',
    duration: '4 hours (computer-based examination offered in English and French at proctored Pearson VUE test centres)',
    totalMarks:
      '160–170 four-option multiple-choice questions (40–60% independent questions, 40–60% case-based scenarios; includes unscored experimental items); 1 mark per scored question with a criterion-referenced national pass mark (no bell curving), reported as Pass or Fail',
    eligibility:
      'Graduates of practical nursing programmes in Canada and practical nurses educated in other countries must first apply to and receive eligibility confirmation from their provincial or territorial practical nurse regulatory authority (cpnre.ca lists regulators for Alberta, Manitoba, New Brunswick, Newfoundland and Labrador, Northwest Territories & Nunavut, Nova Scotia, Prince Edward Island, Saskatchewan, and Yukon; Quebec does not use the CPNRE). Once approved, candidates receive a Pearson VUE Authorization to Test (ATT) email with Candidate ID and authorized scheduling dates; accommodations must also be approved in advance by the regulator.',
    websiteUrl: 'https://www.cpnre.ca/about-the-exam/',
    costUsd:
      'CPNRE does not publish uniform examination registration fees on cpnre.ca; remarking fees and result or appeal enquiries are handled through each participating provincial or territorial regulator — confirm active examination fees directly with your regulator.',
    descriptionEn:
      'CPNRE is the Canadian Practical Nurse Registration Examination assessing entry-level practical nursing competence in English and French. First administered in 1971 and developed by Yardstick Assessment Strategies (YAS) with Canadian nursing subject-matter experts on behalf of participating provincial and territorial regulators (excluding Quebec), the 4-hour computer-based test is delivered at proctored Pearson VUE test centres across more than 100 Canadian cities and towns. Each sitting consists of 160–170 four-option multiple-choice questions split between independent items (40–60%) and brief case-based scenarios of roughly three to five questions (40–60%), including unscored experimental items. Blueprint questions map across three cognitive levels (Knowledge & Comprehension, Application, and Critical Thinking) and three competency categories (Professional, Ethical, and Legal Practice; Foundations of Practice; and Collaborative Practice). Every scored item carries equal weight of one mark with no mandatory critical questions; a national panel sets a criterion-referenced pass mark (never bell-curved) equated across exam forms and across English and French versions, with borderline results close to the pass mark automatically re-checked and results reported as Pass or Fail. Eligibility confirmation, testing accommodations, result enquiries, remarking requests, and appeals are administered directly by each provincial or territorial regulator (including CLPNA Alberta, CLPNM Manitoba, ANBLPN New Brunswick, CLPNNL Newfoundland and Labrador, CANNN Northwest Territories & Nunavut, NSCN Nova Scotia, CLPNPEI Prince Edward Island, SALPN Saskatchewan, and Yukon PLRA), and CPNRE’s FAQ notes that candidates have a limited number of writing attempts. This summary provides general educational information, not Canadian nursing registration or immigration advice — verify active exam adoption, sitting windows, and fees directly with your provincial or territorial regulator and cpnre.ca.',
    collegesAccepting: [],
    sources: [
      {
        label: 'CPNRE — About the Exam (1971 History, English/French Delivery & Scope)',
        url: 'https://www.cpnre.ca/about-the-exam/',
      },
      {
        label: 'CPNRE — Participating Provincial & Territorial Regulatory Authorities Directory',
        url: 'https://www.cpnre.ca/about-the-exam/regulatory-authorities/',
      },
      {
        label: 'CPNRE — Computer-Based Testing via Pearson VUE (100+ Cities & Authorization to Test)',
        url: 'https://www.cpnre.ca/about-the-exam/computer-based-testing/',
      },
      {
        label: 'CPNRE — Writing the CPNRE (4-Hour Format, 160–170 MCQs & Case/Independent Split)',
        url: 'https://www.cpnre.ca/about-the-exam/writing-the-cpnre/',
      },
      {
        label: 'CPNRE — Exam Blueprint (Cognitive Levels & Competency Framework)',
        url: 'https://www.cpnre.ca/about-the-exam/exam-blueprint/',
      },
      {
        label: 'CPNRE — Frequently Asked Questions (Criterion-Referenced Scoring, Pass/Fail, Remarking & Appeals)',
        url: 'https://www.cpnre.ca/about-the-exam/faq/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'tms-germany',
    slug: 'tms-germany',
    shortName: 'TMS (Germany)',
    fullName: 'TMS — Test für medizinische Studiengänge (German Medical & Dental Studies Aptitude Test)',
    region: 'europe',
    domain: 'medicine',
    conductingBody: 'heiTEST Coordination Office (Medical Faculty, University of Heidelberg) with ITB Consulting Bonn',
    frequency:
      'Two cycles per year (Spring TMS and Autumn TMS, two dates per cycle; 2026 dates: 9–10 May 2026 and 7–8 November 2026). Current TMS format concludes in November 2026; a new medical aptitude test is planned for 2027.',
    mode: 'offline',
    duration:
      'Full-day in-person paper test (~5 hours 7 minutes active test time across 8 subtests plus a 1-hour midday break; test-centre check-in 08:00–09:30)',
    totalMarks:
      'Scored by ITB Consulting: 1 point per correct scored item (wrong/unanswered items carry no penalty; up to 6 unscored pretest items per subtest; max 20 scored points per subtest, 18 in Text Comprehension), statistically equated onto Standardwert (mean 100, SD 10, typically ~70–130), Prozentrang (percentile rank), and Notenäquivalent (1.0–4.0 grade equivalent)',
    eligibility:
      'Voluntary German-language aptitude test open to German citizens and legally equivalent applicants (§1 Satz 2 HZVO) who hold a Hochschulzugangsberechtigung (HZB) or will earn one in the current or following school year (minors must present signed guardian consent on test day). Non-EU citizens with a non-German university entrance qualification are explicitly informed by tms-info.org that the TMS is NOT part of the admission process for their separate quota. Under 2026 rules, first-time sitters register in Phase 1 and may retake once within 12 months via residual seats in Phase 3 (or Phase 2 if deferred); both scores remain valid. Because November 2026 is scheduled as the final sitting of the current format, the planned 2027 replacement test will be open even to candidates who already sat the current TMS twice.',
    websiteUrl: 'https://www.tms-info.org/ueber-den-tms/',
    costUsd:
      'EUR 100 participation fee paid online upon registration by credit card or PayOne Direct Debit to University Hospital Heidelberg (strictly non-refundable after payment, except Phase 3 repeaters if no free nationwide seats remain).',
    descriptionEn:
      'TMS (Germany) is the voluntary German medical, dental, veterinary, and pharmacy aptitude test used in university selection (ZEQ and AdH) across Germany. Organised nationwide by the heiTEST Coordination Office at the Medical Faculty of the University of Heidelberg and developed/scored by ITB Consulting in Bonn, the paper-based German-language exam evaluates scientific reasoning, visual-spatial perception, quantitative problem-solving, text comprehension, memory, and chart/table interpretation rather than Abitur memorisation. Participating public faculties across Germany (including Aachen, Berlin, Bonn, Dresden, Frankfurt, Freiburg, Göttingen, Heidelberg, Köln, Leipzig, Munich, Münster, Tübingen, and Würzburg for Human and Dental Medicine, five Veterinary faculties, and Braunschweig for Pharmacy) may weight TMS scores in the Zusätzliche Eignungsquote (ZEQ) and Auswahlverfahren der Hochschulen (AdH) via Stiftung für Hochschulzulassung without penalising applicants who omit it; non-EU citizens with non-German qualifications are explicitly advised that TMS is not part of their separate admission quota. The EUR 100 full-day test spans 5 hours 7 minutes of active testing across eight subtests (Pattern Recognition 30m, Medical-Scientific Reasoning 60m, Tube Figures 15m, Quantitative/Formal Problems 60m, a 1-hour break, Memorisation Encoding 10m, Text Comprehension 60m, Memorisation Recall 12m, and Diagrams & Tables 60m). Results release online (30 June for Spring; 18–20 December for Autumn) as an equated Standardwert (mean 100, SD 10), Prozentrang, and 1.0–4.0 Notenäquivalent, and accounts purge on 1 October / 1 April so candidates must print and save their coded score certificate. Notably, tms-info.org states that November 2026 is the final sitting of the current TMS format, with a new test planned for 2027 open to all eligible candidates regardless of prior attempts. This summary provides general educational information, not German legal or university-admission advice — verify 2027 test announcements, hochschulstart.de quotas, and registration phases directly on tms-info.org.',
    collegesAccepting: [],
    sources: [
      {
        label: 'heiTEST / TMS-Info — Über den TMS (8 Subtests, Participating Faculties & Non-EU Note)',
        url: 'https://www.tms-info.org/ueber-den-tms/',
      },
      {
        label: 'heiTEST / TMS-Info — Fristen und Termine (2026 Spring & Autumn Dates & Phases)',
        url: 'https://www.tms-info.org/fristen-und-termine/',
      },
      {
        label: 'heiTEST / TMS-Info — Anmeldephasen (Phases 1–3 & Planned 2027 New Test)',
        url: 'https://www.tms-info.org/anmeldephasen/',
      },
      {
        label: 'heiTEST / TMS-Info — Bezahlung der Gebühren (EUR 100 Non-Refundable Fee)',
        url: 'https://www.tms-info.org/bezahlung-der-gebuehren/',
      },
      {
        label: 'heiTEST / TMS-Info — Wiederholung (12-Month Retake Rule, Both Scores Valid & 2027 Reset)',
        url: 'https://www.tms-info.org/wiederholung/',
      },
      {
        label: 'heiTEST / TMS-Info — Wichtiges am Testtag (Check-In 08:00–09:30, ID & Allowed Items)',
        url: 'https://www.tms-info.org/wichtiges-am-testtag/',
      },
      {
        label: 'heiTEST / TMS-Info — Ergebnis und Auswertung (Standardwert, Prozentrang, Notenäquivalent & Account Deletion)',
        url: 'https://www.tms-info.org/ergebnis-und-auswertung/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'otc-occupational-therapy-australia',
    slug: 'otc-occupational-therapy-australia',
    shortName: 'OTC Australia Assessment',
    fullName: 'Occupational Therapy Council of Australia (OTC) — Assessment of Competence & Assessment for Migration',
    region: 'australia-nz',
    domain: 'medicine',
    conductingBody: 'Occupational Therapy Council of Australia Ltd (OTC)',
    frequency:
      'Applications accepted year-round (no fixed examination windows) for both Assessment for Migration (desktop skills assessment) and Assessment of Competence (supervised practice following Ahpra limited registration)',
    mode: 'both',
    duration:
      'Assessment of Competence supervised practice is generally 6 months full-time equivalent: submit Supervised Practice Implementation Plan (SPIP) within 2 weeks of starting employment, complete 4 direct practice observations in the first 6 weeks + 2 before the midway Progress Report (typically invited 8–12 weeks after SPIP approval), then Final Report & Endorsement of Competence',
    totalMarks:
      'Competency-based evaluation by two OTC assessors against the Occupational Therapy Board of Australia (OTBA) Australian Occupational Therapy Competency Standards via SPIP, Supervision Log, direct observations (in-person or real-time video), Progress Report, and Final Report / Endorsement; Assessment for Migration issues a desktop skills assessment outcome letter (valid 3 years)',
    eligibility:
      'Effective 27 October 2025, international qualification assessment for Australian occupational therapy registration moved to Ahpra (on behalf of OTBA). Internationally qualified occupational therapists placed on Ahpra’s Individual Qualification Assessment Pathway must secure an approved OT role, nominate Ahpra-approved primary and secondary supervisors, obtain Ahpra limited registration, and complete the OTC Assessment of Competence (legacy applicants who commenced OTC Stage 1 before 10 October 2025 and hold a valid Stage 1 outcome letter issued within 2 years may proceed directly to Assessment of Competence without re-assessing qualifications through Ahpra). Separately, occupational therapists (including international students who graduated in Australia) applying for Department of Home Affairs skilled migration under ANZSCO 252411 require the OTC Assessment for Migration, which does not confer registration to practise.',
    websiteUrl: 'https://otcouncil.com.au/practitioner-assessment/',
    costUsd:
      'GST-free non-refundable fees (direct bank transfer): Assessment of Competence AUD 1,500 (AUD 1,000 for legacy applicants who completed Stage 1 prior to 27 October 2025, eligible for an AUD 300 cultural responsiveness training refund on certificate issue); Level 1 or Level 2 Appeal AUD 600; Non-endorsement review AUD 350; Assessment for Migration AUD 800.',
    descriptionEn:
      'OTC Australia Assessment covers the Occupational Therapy Council’s supervised-practice Assessment of Competence and ANZSCO 252411 Assessment for Migration. Appointed as Australia’s independent assessing authority for occupational therapists, the Occupational Therapy Council of Australia Ltd (OTC) operates two separate pathways with distinct regulatory purposes. First, for general registration to practise under the Occupational Therapy Board of Australia (OTBA), international qualification assessment transferred to Ahpra on 27 October 2025; internationally qualified practitioners referred under Ahpra’s Individual Qualification Assessment Pathway (as well as eligible legacy applicants who commenced OTC Stage 1 before 10 October 2025 with a Stage 1 outcome letter issued within two years) complete the OTC Assessment of Competence during generally six months full-time equivalent of supervised practice under Ahpra-approved limited registration and approved supervisors (AUD 1,500 GST-free; AUD 1,000 for pre-27 October 2025 Stage 1 completers). Candidates submit a Supervised Practice Implementation Plan (SPIP) within two weeks of starting employment, maintain a Supervision Log, complete four direct practice observations in the first six weeks and two more before an invited midway Progress Report (typically 8–12 weeks post-SPIP), and conclude with a Final Report and Endorsement of Competence evaluated by two OTC assessors. Second, the OTC Assessment for Migration (AUD 800 GST-free) is a desktop skills assessment for Department of Home Affairs skilled migration visas under ANZSCO 252411 — required even for Australian-qualified international graduates where a visa demands a skills assessment — whose positive outcome is generally valid for three years from issue and does not by itself authorise clinical practice. This summary provides general educational information, not Australian registration or migration advice — verify active pathways, Ahpra requirements, and Department of Home Affairs rules directly on otcouncil.com.au, ahpra.gov.au, and homeaffairs.gov.au.',
    collegesAccepting: [],
    sources: [
      {
        label: 'OTC Australia — Practitioner Assessment Overview (Migration vs Competence & Ahpra Role)',
        url: 'https://otcouncil.com.au/practitioner-assessment/',
      },
      {
        label: 'OTC Australia — Assessment of Competence (Post-10 Oct 2025 Ahpra Pathway & Legacy 2-Year Stage 1 Rule)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-of-competence/',
      },
      {
        label: 'OTC Australia — Process for Assessment of Competence (SPIP, Direct Observations, Progress & Final Reports)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-of-competence/process-for-assessment-of-competence/',
      },
      {
        label: 'OTC Australia — Assessment of Competence Schedule of Fees (AUD 1,500 / AUD 1,000 / Appeals GST-Free)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-of-competence/fees/',
      },
      {
        label: 'OTC Australia — Assessment of Competence FAQs (6-Month FTE, Workplace Changes & Real-Time Supervision)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-of-competence/faqs/',
      },
      {
        label: 'OTC Australia — Assessment for Migration (ANZSCO 252411 Skills Assessment & 3-Year Outcome Validity)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-for-migration/',
      },
      {
        label: 'OTC Australia — Assessment for Migration Fees (AUD 800 GST-Free & 3-Year Validity)',
        url: 'https://otcouncil.com.au/practitioner-assessment/assessment-for-migration/fees/',
      },
    ],
    lastVerified: '2026-12-14',
  },

  {
    id: 'snb-licensure-singapore',
    slug: 'snb-licensure-singapore',
    shortName: 'SNB Licensure (Singapore)',
    fullName: 'Singapore Nursing Board (SNB) Registered Nurse & Enrolled Nurse Licensure Examinations',
    region: 'east-southeast-asia',
    domain: 'medicine',
    conductingBody: 'Singapore Nursing Board (SNB — delivered via Pearson VUE)',
    frequency:
      'Scheduled continuously at designated Pearson VUE Test Centers within the candidate’s Authorisation to Test (ATT) window following SNB approval of the employer-submitted application',
    mode: 'online',
    duration:
      '60 minutes (one hour) of multiple-choice questions with no time extension, preceded by a 5-minute Non-Disclosure Agreement (NDA) and a short tutorial (on-screen calculator provided; Computer-Based Testing via Pearson VUE effective 28 November 2024)',
    totalMarks:
      'Multiple-choice questions assessing competencies and skills against SNB’s Core Competencies and Generic Skills for Registered Nurses (RN) and Enrolled Nurses (EN) (2023); results are processed and released to the prospective employer rather than directly by Pearson VUE',
    eligibility:
      'Required for foreign-trained nurses and midwives seeking Registered Nurse (RN) or Enrolled Nurse (EN) registration/enrolment with the Singapore Nursing Board. Candidates must first hold an employment offer from an eligible Singapore healthcare institution with inpatient services; the employing institution’s HR submits both the registration/enrolment application and the SNB Examination application via NRS1.5 (SNB does NOT work with employment agents). Applicants must have completed an equivalent pre-registration/pre-enrolment nursing/midwifery programme, hold nursing/midwifery registration from the country where trained alongside a current practising licence, show relevant clinical nursing/midwifery practice in their home country within the past 5 years, and arrange direct institutional verification of registration (sent from the authority’s official email to SNB_Verifications@spb.gov.sg) and transcripts. (Local graduates of SNB-accredited Singapore nursing programmes at NUS, SIT, Nanyang Polytechnic, Ngee Ann Polytechnic, and ITE College East apply within 5 years of completion.)',
    websiteUrl:
      'https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/snb-licensure-examinations/',
    costUsd:
      'SNB levies an Application Fee (at online submission), Registration/Enrolment Fee (upon approval), and Practising Certificate Fee (upon approval), alongside Pearson VUE payment required to finalise the CBT date and venue; verify active SGD fee schedules directly on snb.gov.sg and pearsonvue.com/us/en/snb.html.',
    descriptionEn:
      'SNB Licensure (Singapore) is the computer-based Registered Nurse and Enrolled Nurse examination for foreign-trained nurses registering in Singapore. Administered by the Singapore Nursing Board (SNB) — Singapore’s sole statutory regulatory authority for nurses and midwives — and conducted via Computer-Based Testing (CBT) at designated Pearson VUE Test Centers since 28 November 2024, the Registered Nurse (RN) and Enrolled Nurse (EN) Licensure Examinations consist of multiple-choice questions completed within 60 minutes (one hour, with no time extension, preceded by a 5-minute Non-Disclosure Agreement and short tutorial, and with an on-screen calculator available) assessing candidate readiness against SNB’s Core Competencies and Generic Skills for Registered Nurses and Enrolled Nurses (2023). Foreign-trained nurses cannot self-register directly for the examination: they must hold an offer of employment from an eligible Singapore inpatient healthcare institution whose Human Resources department confirms employer eligibility with SNB and submits the registration and SNB Examination application via NRS1.5 (SNB explicitly does not work with employment agents, and submitted documents are retained permanently without return). Applicants must document an equivalent pre-registration or pre-enrolment programme, nursing/midwifery registration from the country where trained, a current practising licence, and relevant clinical practice in their home country within the past 5 years, supported by certified English translations where needed and direct official verification of registration emailed to SNB_Verifications@spb.gov.sg. Once SNB authorises a candidate, Pearson VUE sends an Authorisation to Test (ATT) email defining the exact period within which the candidate must create an account, pay to finalise a test date and venue, and sit the exam; SNB LE results are processed and released to the prospective employer (not directly by Pearson VUE), who informs the candidate of the outcome. Local graduates of SNB-accredited Singapore programmes (NUS, SIT, Nanyang Polytechnic, Ngee Ann Polytechnic, and ITE College East) follow the separate local-graduate pathway within 5 years of completing their programme (with a 6-month Competency Assessment required if applying from the 4th year). This summary provides general educational information, not Singapore nursing registration or immigration advice — verify active RN/EN Licensure Examination resource PDFs, CBT FAQs, SGD fees, and work-pass requirements directly on snb.gov.sg and pearsonvue.com/us/en/snb.html.',
    collegesAccepting: [],
    sources: [
      {
        label: 'Singapore Nursing Board — Apply for Registration / Enrolment Overview',
        url: 'https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/',
      },
      {
        label: 'Singapore Nursing Board — SNB Licensure Examinations (CBT Mode, NRS1.5 & Pearson VUE ATT)',
        url: 'https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/snb-licensure-examinations/',
      },
      {
        label: 'Singapore Nursing Board — Foreign Trained Nurses / Midwives (Eligibility, 5-Year Practice & Verifications)',
        url: 'https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/foreign-trained-nurses-midwives/',
      },
      {
        label: 'Singapore Nursing Board — Local Graduates (Accredited Singapore Institutions & 5-Year Window)',
        url: 'https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/local-graduates/',
      },
      {
        label: 'Pearson VUE — Singapore Nursing Board (SNB) Official CBT Landing Page (ATT Window & 2023 Competencies)',
        url: 'https://www.pearsonvue.com/us/en/snb.html',
      },
    ],
    lastVerified: '2026-12-14',
  },
];
