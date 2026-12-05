import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 5B (2026-12-04) — Substantive subject- and jurisdiction-specific differentiation
 * for UK & Ireland (6), Australia & New Zealand (6), Canada (3), Europe (2), and USA (1).
 */
export const WAVE5B_PEERS_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── UK & Ireland (6 guides) ───────────────────────────────────────────────
  'how-to-get-into-oxford-or-cambridge': {
    descriptionEn:
      'Comparing Oxford vs Cambridge undergraduate UCAS strategy — the one-choice-only rule, mid-October UCAS deadline, My Cambridge Application, UCAT/TMUA/LNAT/Oxford tests, and December interviews.',
    sections: [
      {
        headingEn: 'How Oxford tutorials and Cambridge supervisions shape Oxbridge selection',
        bodyEn:
          'Both the University of Oxford (ox.ac.uk) and the University of Cambridge (undergraduate.study.cam.ac.uk) organise undergraduate teaching around autonomous residential colleges paired with weekly small-group academic teaching — called **tutorials** at Oxford and **supervisions** at Cambridge.\n\nBecause tutors assess how candidates reason through unfamiliar academic problems rather than broad extracurricular checklists, Oxbridge selection compresses into an accelerated autumn calendar starting on **UCAS (ucas.com)**. Confirm exact annual dates and test lists directly on both universities’ official undergraduate pages.',
      },
      {
        headingEn: 'The UCAS "choose Oxford OR Cambridge" rule in a single cycle',
        bodyEn:
          'On a single undergraduate UCAS form (which holds up to five course choices), first-degree applicants may normally apply to **either the University of Oxford or the University of Cambridge, not both** in the same admissions year (subject only to narrow published UCAS exceptions such as graduate-affiliate second-BA rules).\n\nCompare syllabus structure carefully before deciding: for example, Cambridge groups physical and biological sciences inside its broad **Natural Sciences Tripos** whereas Oxford admits directly into single-subject courses such as Physics, Chemistry, or Biochemistry.',
      },
      {
        headingEn: 'Mid-October UCAS deadline and Cambridge’s supplementary questionnaire',
        bodyEn:
          'While most UK undergraduate UCAS choices close in January, all Oxford and Cambridge courses (alongside UK Medicine, Dentistry, and Veterinary courses) close at the **early mid-October UCAS deadline** (historically 15 October at 18:00 UK time — verify the exact annual date on ucas.com).\n\nCambridge applicants must additionally complete **My Cambridge Application** within days of submitting UCAS, supplying school module transcripts and curriculum context.',
      },
      {
        headingEn: 'Course-specific admissions tests (UCAT, LNAT, TMUA/ESAT, Oxford tests) and written work',
        bodyEn:
          'Most Oxbridge courses require a separate pre-interview admissions assessment whose registration deadline can close **before** or alongside the October UCAS deadline, plus samples of marked school essays for humanities courses.\n\nNote that BMAT was permanently discontinued after autumn 2023: both Oxford and Cambridge Medicine now require the **UCAT**, Law uses the **LNAT** at designated faculties, Cambridge STEM courses widely use **ESAT** or **TMUA**, and Oxford runs subject tests via its official test partner. Verify your exact course’s test and registration window on ox.ac.uk or cam.ac.uk.',
        bullets: [
          'Check pre-interview test registration dates separately — several close ahead of mid-October',
          'Prepare school-marked essays where humanities or social-science faculties request written work',
          'Medicine applicants sit UCAT (BMAT was retired after 2023)',
        ],
      },
      {
        headingEn: 'December subject interviews and winter pooling / moderation',
        bodyEn:
          'Shortlisted candidates are invited to academic interviews (typically held in December, with structured online arrangements for international applicants per each university’s current policy). Tutors work through unseen texts, graphs, equations, or legal/scientific scenarios aloud.\n\nBoth universities moderate college field strength — via Oxford reallocation and Cambridge’s Winter Pool — so strong candidates at an oversubscribed college can be interviewed or offered places by another college.',
      },
      {
        headingEn: 'Named college preference vs submitting an Open Application',
        bodyEn:
          'On UCAS you may either enter a four-character campus code for a specific Oxford or Cambridge college (comparing size, location, accommodation years, and library/catering setup) or select the **Open Application** code, where an algorithm assigns your file to a college with fewer applications in your subject.\n\nYour university lectures, examinations, and final BA/MChem/MEng degree are conferred identically by Oxford or Cambridge regardless of college.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why must I choose between Oxford and Cambridge before submitting UCAS?',
        answerEn:
          'UCAS rules normally prohibit listing both Oxford and Cambridge on the same undergraduate application in one cycle, so applicants compare course design (such as Cambridge’s broad Tripos vs Oxford’s specialist Joint/Single Schools) first.',
      },
      {
        questionEn: 'When does the UCAS deadline fall for Oxford and Cambridge?',
        answerEn:
          'Oxbridge courses close at UCAS’s early mid-October deadline (historically 15 October, months ahead of the late-January main UK deadline). Confirm the exact date and time on ucas.com each year.',
      },
      {
        questionEn: 'Which admissions test replaced BMAT for Oxford and Cambridge Medicine?',
        answerEn:
          'Following the retirement of BMAT after 2023, both Oxford and Cambridge Medicine use the UCAT alongside academic screening and interviews; verify current test rules on each medical school’s admissions page.',
      },
      {
        questionEn: 'Does making an Open Application hurt my chances at Oxbridge?',
        answerEn:
          'No — Open Applications are allocated to a college and assessed on identical academic criteria by subject tutors, and inter-college pooling moderates competition across colleges.',
      },
      {
        questionEn: 'Can coaching companies guarantee an Oxford or Cambridge offer?',
        answerEn:
          'No — decisions rest exclusively with Oxford and Cambridge admissions tutors based on academic records, test scores, written work, and interviews.',
      },
    ],
  },

  'how-to-study-in-the-uk-complete-guide': {
    descriptionEn:
      'Complete UK study roadmap for international students — 3-year England vs 4-year Scotland degrees, 5-choice UCAS applications, UCAT/LNAT/IELTS rules, CAS & GOV.UK Student visas, and Chevening/university funding.',
    sections: [
      {
        headingEn: '3-year English/Welsh/NI Honours vs 4-year Scottish MA/BSc structures',
        bodyEn:
          'Higher education in the United Kingdom is subject-led from Day 1 rather than built around US-style undeclared general education: in England, Wales, and Northern Ireland most bachelor’s Honours degrees span **three years** (four with a sandwich placement or integrated master’s MEng/MSci) and taught master’s degrees span **12 months**, whereas in Scotland undergraduate Honours degrees typically span **four years**.\n\nCompare module tables and professional accreditations directly on official `.ac.uk` university sites and **ucas.com** (attributing any QS or Times Higher Education rank to its publisher).',
        bullets: [
          'Pick your exact degree subject first — UK UCAS personal statements address one discipline across choices',
          'Note 3-year Honours in England/Wales/NI vs 4-year Honours in Scotland (1-year MSc/MA postgrad UK-wide)',
          'Verify course modules and fee status directly on each university’s official .ac.uk page',
        ],
      },
      {
        headingEn: 'Five-choice UCAS undergraduate applications vs direct postgraduate portals',
        bodyEn:
          'Nearly all full-time UK undergraduate degrees are applied for through **UCAS (ucas.com)** in a single online submission covering up to **five course choices** (capped at four choices for Medicine, Dentistry, or Veterinary Medicine), structured personal-statement questions, predicted/achieved grades, and one academic reference.\n\nTaught postgraduate (MSc, MA, LLM, MBA) and PhD applicants normally apply **directly** on each university’s `.ac.uk` postgraduate portal. Check mid-October (Oxbridge/Medicine) vs January equal-consideration UCAS deadlines on ucas.com.',
      },
      {
        headingEn: 'A-Level / IB / international tariffs, IELTS SELT, and UCAT/LNAT tests',
        bodyEn:
          'UK courses state academic entry offers in GCE A-Level grades (e.g. AAA–ABB), IB Diploma points/HL subjects, or country-specific international qualification tables (such as Indian Standard XII, US AP/SAT, or recognized International Foundation Years), paired with English proficiency via **IELTS Academic** (`ielts.org`) or another university-accepted test.\n\nClinical and selective degrees add national admissions tests — **UCAT** for Medicine/Dentistry, **LNAT** for participating Law faculties, and **TMUA/ESAT** or Oxford tests for selected STEM/Economics courses. Confirm exact offer conditions on the official course page.',
      },
      {
        headingEn: 'Licensed Student Sponsor CAS, IHS surcharge, and the GOV.UK Student visa',
        bodyEn:
          'Once you hold an **unconditional offer** and complete any ATAS security clearance (required for certain sensitive postgraduate science/engineering subjects) and deposit steps, your licensed UK university sponsor issues a 14-digit **Confirmation of Acceptance for Studies (CAS)** reference.\n\nYou use that CAS to apply online for the **UK Student visa (gov.uk/student-visa)**, paying the visa fee and **Immigration Health Surcharge (IHS)** and proving maintenance funds held for the required 28-day period where applicable. This is general factual information, not immigration advice; UKVI rules and maintenance amounts change frequently — verify every detail on **gov.uk/student-visa** before acting.',
      },
      {
        headingEn: 'Overseas tuition bands, Chevening / Commonwealth awards, and bursaries',
        bodyEn:
          'UK universities charge separate Home vs International/Overseas annual tuition rates (with laboratory and clinical courses priced higher than classroom degrees). External fully funded postgraduate schemes include **Chevening Scholarships** (1-year master’s) and **Commonwealth Scholarships**, alongside British Council GREAT Scholarships and automatic/application-based `.ac.uk` international merit waivers.\n\nNever pay third parties claiming "guaranteed UK scholarships" — verify award terms on official scheme pages.',
      },
      {
        headingEn: 'UKVI eVisa onboarding, GP registration, and campus enrolment',
        bodyEn:
          'Prior to travel, set up your digital **UKVI account / eVisa** status check, confirm hall-of-residence or PBSA tenancy dates, and complete university right-to-study document checks on arrival.\n\nPaying the Immigration Health Surcharge entitles Student-visa holders to register with a local **NHS General Practitioner (GP)**; confirm term-time attendance and work-hour conditions with your university’s international compliance team and gov.uk.',
      },
    ],
    faqs: [
      {
        questionEn: 'How many UK universities can I apply to on UCAS?',
        answerEn:
          'One undergraduate UCAS application (ucas.com) lets you select up to five courses (up to four for Medicine, Dentistry, or Veterinary courses, and only one of Oxford or Cambridge). Postgraduate master’s applications normally go directly to each university.',
      },
      {
        questionEn: 'What is a CAS number for the UK Student visa?',
        answerEn:
          'A Confirmation of Acceptance for Studies (CAS) is an electronic reference generated by a Home Office-licensed UK university sponsor once you accept an unconditional offer; it is mandatory to lodge a Student visa on gov.uk/student-visa.',
      },
      {
        questionEn: 'Which UK courses require UCAT, LNAT, or ATAS?',
        answerEn:
          'UK medical and dental schools generally require UCAT, participating law schools require LNAT, and certain postgraduate STEM/materials research subjects require free UK government ATAS clearance before CAS/visa issuance. Check your course page.',
      },
      {
        questionEn: 'Where do I check official UK Student visa financial maintenance amounts?',
        answerEn:
          'Directly on gov.uk/student-visa, which publishes distinct monthly living-cost figures for courses inside London vs outside London (up to 9 months) plus unpaid first-year tuition.',
      },
    ],
  },

  'top-universities-in-ireland-for-international-students': {
    descriptionEn:
      'Universities in the Republic of Ireland for international students — TCD, UCD, UCC, Galway, DCU, UL, TU Dublin & RCSI, EU CAO vs Non-EU direct portals, QQI/NFQ Level 8–9 degrees, and Stamp 2 rules.',
    sections: [
      {
        headingEn: 'English-speaking EU higher education under Ireland’s NFQ framework',
        bodyEn:
          'The Republic of Ireland — an Eurozone and European Union member state entirely distinct from Northern Ireland (UK) — aligns its public and specialist universities on Ireland’s National Framework of Qualifications (**NFQ**), where Honours bachelor’s degrees sit at **NFQ Level 8** (typically 3–4 years) and taught master’s degrees sit at **NFQ Level 9** (commonly 12 months), promoted internationally via **Education in Ireland (educationinireland.com)**.\n\nMatch programmes by faculty curriculum, industrial placement (such as cooperative work terms), and official fee status rather than headline rankings.',
      },
      {
        headingEn: 'Research, technological, and health-sciences universities across Dublin, Cork, Galway, and Limerick',
        bodyEn:
          'Ireland’s university landscape spans historic and research-intensive institutions in Dublin and regional cities alongside technological universities and specialist medical colleges.',
        bullets: [
          'Trinity College Dublin (tcd.ie), University College Dublin (ucd.ie), Dublin City University (dcu.ie), and Technological University Dublin in the capital',
          'University College Cork (ucc.ie) in Munster, University of Galway (universityofgalway.ie) in Connacht, and University of Limerick (ul.ie, noted for Co-op placements)',
          'RCSI University of Medicine and Health Sciences (rcsi.com) — specialist medical, pharmacy, and physiotherapy university in Dublin',
        ],
      },
      {
        headingEn: 'Crucial distinction: CAO (cao.ie) for EU/EEA vs direct portals for Non-EU undergraduates',
        bodyEn:
          'How you apply for an Irish bachelor’s degree depends on your **residency / fee status**, not nationality alone. **EU/EEA/Swiss/UK** undergraduate applicants apply centrally through the **Central Applications Office (CAO, cao.ie)** by the early-February normal deadline. By contrast, **Non-EU international** undergraduate applicants almost always apply **directly** to each Irish university’s international admissions portal (or via Common App / Atlantic Bridge at participating institutions).\n\nPostgraduate Master’s and PhD applicants (both EU and Non-EU) apply directly to the university or Postgraduate Applications Centre (PAC) where used; confirm your exact channel on the university’s official website.',
        bullets: [
          'EU / EEA / UK undergraduate status → Central Applications Office (cao.ie)',
          'Non-EU international undergraduate status → direct online portal at each Irish university',
          'Taught Master’s & PhD (NFQ Levels 9–10) → direct institutional or PAC portal',
        ],
      },
      {
        headingEn: 'Leaving Cert / IB / A-Level / Class XII equivalencies, IELTS/PTE, and HPAT rules',
        bodyEn:
          'Irish universities publish country-specific undergraduate entry tables (converting A-Levels, IB Diploma points, US High School + SAT/AP, or Indian CBSE/ISC percentages, plus higher-level Mathematics prerequisites for Computer Science, Engineering, and Quantitative Business) alongside English proficiency via **IELTS Academic**, **TOEFL iBT**, **PTE Academic**, or Duolingo where accepted.\n\nNote that **HPAT-Ireland** applies to EU CAO undergraduate medicine entry, whereas Non-EU undergraduate/graduate-entry medicine routes follow separate direct/GAMSAT/MCAT criteria — verify on the medical school’s official page.',
      },
      {
        headingEn: 'EU vs Non-EU euro tuition, GOI-IES scholarships, and Irish Stamp 2 permission',
        bodyEn:
          'Irish institutions publish distinct **EU/Free Fees** vs **Non-EU** annual tuition schedules in euros (EUR) alongside institutional merit scholarships and the Government of Ireland International Education Scholarship. Attribute any QS or THE ranking to its issuer and year.\n\nAdmitted Non-EU/EEA nationals apply for an Irish **D Study visa** (if visa-required) and register post-arrival for **Irish Residence Permit (IRP) Stamp 2** permission on **irishimmigration.ie** (also summarised on **citizensinformation.ie**). This is general factual information, not immigration advice; proof-of-funds, private medical insurance, and Stamp 2G post-study rules change frequently — verify on irishimmigration.ie before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Non-EU international students use Ireland’s CAO (cao.ie) or apply directly?',
        answerEn:
          'Non-EU undergraduate applicants normally apply directly to each Irish university’s international portal, whereas CAO (cao.ie) handles EU/EEA/Swiss/UK undergraduate applications. Confirm your fee-status assessment on the university’s official website.',
      },
      {
        questionEn: 'Can I include Irish universities on my UK UCAS application?',
        answerEn:
          'No — universities in the Republic of Ireland are completely separate from the UK’s UCAS system (UCAS covers Northern Ireland institutions such as Queen’s University Belfast, not Dublin, Cork, Galway, or Limerick).',
      },
      {
        questionEn: 'Which English language exams do Irish universities accept?',
        answerEn:
          'Irish universities widely accept IELTS Academic, TOEFL iBT, and PTE Academic (and check irishimmigration.ie separately for minimum English scores required for an Irish study visa).',
      },
      {
        questionEn: 'What is Stamp 2 for international students in Ireland?',
        answerEn:
          'Stamp 2 is the Irish immigration residence permission granted to non-EEA students enrolled full-time on an eligible degree programme listed on Ireland’s official register; verify current registration and financial rules at irishimmigration.ie and citizensinformation.ie.',
      },
    ],
  },

  'working-while-studying-in-the-uk': {
    descriptionEn:
      'UK Student visa part-time work conditions on GOV.UK (gov.uk/student-visa/work) — 20-hour degree term-time cap, official university vacation dates, self-employment bans, and eVisa status checks.',
    sections: [
      {
        headingEn: 'Checking the work condition on your UKVI eVisa / decision notice',
        bodyEn:
          'Whether an international student may take paid or unpaid work in the United Kingdom is determined strictly by the conditions attached to their **UK Student visa** (`gov.uk/student-visa/work`) and displayed in their online **UKVI eVisa** share-code status. Full-time degree-level students sponsored by a higher-education provider with a track record of compliance normally receive restricted work permission, whereas short-term Visitor/part-time study routes prohibit work altogether.\n\nThis guide summarises official **GOV.UK** rules as general factual information, never legal or immigration advice. Rules change frequently — check your personal eVisa conditions and gov.uk/student-visa/work before accepting any shift.',
      },
      {
        headingEn: 'Weekly term-time caps: 20 hours (RQF Level 6+ degrees) vs 10 hours',
        bodyEn:
          'Under UK Home Office Student-route rules, the maximum weekly cap during official university **term time** depends on your qualification level: normally up to **20 hours in any week** for full-time degree-level courses (RQF Level 6 / SCQF Level 9 or above) at a qualifying higher-education provider, and up to **10 hours per week** for eligible below-degree-level courses.\n\nUKVI defines a "week" as a rolling seven-day period from Monday to Sunday, counting all paid and unpaid work across every employer combined — never averaged across a month.',
        bullets: [
          'Full-time UK degree (RQF 6+ at qualifying HEI): normally up to 20 hours/week during term time',
          'Eligible below-degree Student visa courses: normally up to 10 hours/week during term time',
          'Counted across ALL employers combined per Monday–Sunday week (including unpaid work)',
          'Check your exact eVisa condition on gov.uk before starting employment',
        ],
      },
      {
        headingEn: 'Vacation-period full-time work (especially critical for taught Master’s students)',
        bodyEn:
          'Students holding work permission on a UK Student visa may generally work **full-time** before their course start date (if visa conditions permit), during **official university vacation periods**, and after their official course end date while holding valid Student permission.\n\nCrucial trap for 12-month **taught Master’s** students: summer months spent researching and writing your **dissertation** normally count as **term time** on UK university calendars (capping work at 20 hours/week until formal submission/course end date). Always verify exact vacation dates in writing with your university.',
      },
      {
        headingEn: 'Prohibited work categories under the UK Student route',
        bodyEn:
          'Even within your 20-hour weekly cap or during vacations, UK Student visa conditions forbid specific categories of economic activity unless switching to an eligible work visa.',
        bullets: [
          'No self-employment, freelance contracting, or business activity (including gig/freelance invoicing)',
          'No filling a permanent full-time job vacancy (unless under specific Graduate-route transition rules after submitting a valid Graduate application — verify on gov.uk)',
          'No working as a professional sportsperson (including sports coach) or entertainer',
          'Assessed industrial work placements must meet UKVI integral-and-assessed placement rules',
        ],
      },
      {
        headingEn: 'National Insurance numbers, right-to-work share codes, and UKVI compliance',
        bodyEn:
          'UK employers verify your working hours and vacation calendar using a **GOV.UK Right to Work share code** plus your university’s official term-date statement, and you apply for a UK **National Insurance (NI) number** for PAYE tax/NI records.\n\nExceeding your weekly hour cap by even a single hour — or working freelance — breaches UK immigration law and risks visa curtailment and Graduate-route refusal. Verify every rule on **gov.uk/student-visa/work**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does summer dissertation writing count as holiday for UK Master’s students?',
        answerEn:
          'Usually NO — at most UK universities, summer dissertation months on a 1-year taught Master’s count as official term time, meaning the 20-hour/week limit still applies until your official course end date. Confirm your exact calendar with your university.',
      },
      {
        questionEn: 'Can I do freelance remote work or Uber/delivery self-employment on a UK Student visa?',
        answerEn:
          'UK Student visa rules prohibit self-employment and business activity. Always check gov.uk/student-visa/work before accepting any contractor or gig-platform arrangement.',
      },
      {
        questionEn: 'How do UK employers check how many hours I am allowed to work?',
        answerEn:
          'You generate a digital Right to Work share code from your UKVI account on gov.uk and provide your university’s published term and vacation dates.',
      },
      {
        questionEn: 'Can I average 15 hours one week and 25 hours the next during UK term time?',
        answerEn:
          'No — UKVI enforces the 20-hour (or 10-hour) cap strictly inside each seven-day week without averaging across weeks. Check gov.uk/student-visa/work.',
      },
    ],
  },

  'uk-student-visa-guide': {
    descriptionEn:
      'UK Student visa factual overview (gov.uk/student-visa) — licensed sponsor CAS, 70-point UKVI framework, Immigration Health Surcharge (IHS), 28-day financial evidence, and digital eVisa steps.',
    sections: [
      {
        headingEn: 'Scope of the UK Student route (formerly Tier 4 General)',
        bodyEn:
          'International nationals aged 16 or over enrolling in an eligible full-time degree or approved course at a Home Office-licensed student sponsor apply under the **UK Student visa** route (**gov.uk/student-visa**) — distinct from the 6–11 month Short-term Study (English language) visa or Standard Visitor route.\n\nEligibility follows a points-based structure requiring a valid **CAS**, proven **financial maintenance**, and **English language** proficiency. Rules, fees, and dependant restrictions change periodically — confirm every requirement directly on gov.uk/student-visa.',
      },
      {
        headingEn: 'CAS issuance, online UKVI filing, IHS payment, and biometrics',
        bodyEn:
          'Your UK visa application cannot be submitted until you accept an unconditional offer (and hold **ATAS** clearance if studying designated postgraduate STEM research subjects) and your university issues a **Confirmation of Acceptance for Studies (CAS)**, valid for six months. Earliest offshore filing is six months before course start.\n\nOnline on gov.uk, you pay the Student visa fee plus the annual **Immigration Health Surcharge (IHS)** (granting NHS healthcare access), verify identity via the UK Immigration: ID Check app or a Visa Application Centre (VAC) biometrics appointment, and upload 28-day maintenance-fund bank statements or official sponsorship letters (unless exempt under UKVI’s differential-evidence nationality list, though UKVI can still request evidence).',
        bullets: [
          'Obtain unconditional offer, ATAS (if applicable), and 14-digit CAS from your licensed .ac.uk sponsor',
          'Prepare 28-day financial evidence covering unpaid Year 1 tuition + London/non-London living maintenance',
          'Pay the Immigration Health Surcharge (IHS) and visa application fee online at gov.uk/student-visa',
          'Complete biometrics / ID Check app and set up your digital UKVI eVisa account prior to travel',
        ],
      },
      {
        headingEn: 'Authoritative verification on GOV.UK (gov.uk/student-visa)',
        bodyEn:
          '**GOV.UK (`gov.uk/student-visa`)** is the sole statutory publication for UK Student visa fees, IHS rates, monthly London vs outside-London maintenance figures, tuberculosis (TB) test clinic lists, and student dependant rules (currently restricted largely to government-sponsored students and PhD/research-based postgraduate degrees).\n\nAlways read the live GOV.UK pages rather than relying on older consultancy PDFs.',
      },
      {
        headingEn: 'Credibility interviews and non-advice notice',
        bodyEn:
          'UK Visas and Immigration (UKVI) caseworkers may conduct a short credibility interview checking your genuine study plans, course modules, and financial source, and make all decisions under the UK Immigration Rules — no agent can guarantee visa approval.\n\nThis guide provides neutral factual information only, not legal or immigration advice (regulated in the UK under OISC / IAA and SRA rules). Verify every rule on **gov.uk/student-visa** before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'How early can I apply for a UK Student visa once I have my CAS?',
        answerEn:
          'Applicants applying from outside the UK can submit up to 6 months before their course start date (up to 3 months if applying from inside the UK), using a CAS issued within the last 6 months. Confirm current timelines on gov.uk/student-visa.',
      },
      {
        questionEn: 'Can taught Master’s or undergraduate students bring dependants on a UK Student visa?',
        answerEn:
          'Under current UK Immigration Rules, student dependants are restricted primarily to full-time PhD / research-based higher degrees and eligible government-sponsored scholars. Verify exact eligibility on gov.uk/student-visa.',
      },
      {
        questionEn: 'Where are current UK visa maintenance funds and IHS fees published?',
        answerEn:
          'Exclusively on gov.uk/student-visa (including the official IHS calculator and London vs outside-London monthly maintenance rates).',
      },
    ],
  },

  'working-while-studying-in-ireland': {
    descriptionEn:
      'Casual employment rules for non-EEA Stamp 2 students in Ireland — 20h term vs 40h statutory holiday windows (June–Sept & 15 Dec–15 Jan), Stamp 2A exclusion, PPS numbers, and irishimmigration.ie checks.',
    sections: [
      {
        headingEn: 'IRP Stamp 2 eligibility and the qualifying programme register',
        bodyEn:
          'In the Republic of Ireland, non-EEA international students do not receive automatic work rights simply by entering the country: permission to take casual employment attaches specifically to holding a valid **Irish Residence Permit (IRP) with Stamp 2** while enrolled full-time on a recognised programme listed on Ireland’s official register of eligible programmes (**ILEP** / transitioning to the statutory **TrustEd Ireland** international education mark).\n\nThis guide sets out general factual information from **irishimmigration.ie** and **citizensinformation.ie**, not legal or immigration advice. Rules change frequently — check your IRP card and irishimmigration.ie before starting any job.',
      },
      {
        headingEn: 'Fixed Irish statutory calendar for 20-hour vs 40-hour weeks',
        bodyEn:
          'Unlike countries where each university’s semester dates define full-time holiday work, Irish Immigration sets **fixed national calendar windows** for Stamp 2 students (`irishimmigration.ie`): eligible Stamp 2 holders are commonly permitted up to **20 hours per week** during the rest of the year, and up to **40 hours per week** strictly during the two statutory holiday windows (**June, July, August, and September**, plus **15 December to 15 January** inclusive).\n\nVerify whether those statutory dates and weekly caps remain unchanged on **irishimmigration.ie** for your current registration year.',
        bullets: [
          'Standard academic-year cap on Stamp 2: up to 20 hours per week',
          'Statutory 40 hours/week windows: June–September (inclusive) and 15 December–15 January',
          'Permission ceases immediately when your Stamp 2 permission expires',
          'Confirm current statutory dates and conditions on irishimmigration.ie',
        ],
      },
      {
        headingEn: 'Stamp 2 vs Stamp 2A and prohibited business/self-employment activities',
        bodyEn:
          'Students registered on **Stamp 2A** (for example semester study-abroad or courses outside the eligible full-time register) have **zero right to work** in Ireland. Even on **Stamp 2**, students may take employee roles only — operating a business, self-employment/freelancing, or taking permanent full-time career posts outside Stamp 1G post-study graduate permission is prohibited.\n\nInspect the exact stamp printed on your IRP card before signing an employment contract.',
      },
      {
        headingEn: 'PPS number, Revenue myAccount (avoiding Emergency Tax), and workplace rights',
        bodyEn:
          'To be paid legally by an Irish employer, Stamp 2 students apply through MyWelfare for a **Personal Public Service (PPS) number** (supplying an employer offer letter and proof of address) and register their job on **Irish Revenue’s myAccount** so standard tax credits apply instead of Emergency Tax.\n\nNon-EEA Stamp 2 workers are protected by Irish national minimum-wage and Working Time legislation summarised on **citizensinformation.ie**; never work cash-in-hand or beyond your Stamp 2 hour limits, as breaches jeopardise IRP renewal and future **Stamp 1G** eligibility.',
        bullets: [
          'Apply for an Irish PPS number once you hold a signed job offer',
          'Register your employment on Revenue myAccount to avoid Emergency Tax deductions',
          'Stay strictly inside 20h / statutory-window 40h Stamp 2 caps and keep payslips',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why are Ireland’s 40-hour student holiday work dates fixed by calendar months?',
        answerEn:
          'Irish Immigration specifies fixed national dates (traditionally June–September and 15 December–15 January) during which Stamp 2 holders may work up to 40 hours/week, rather than using individual university mid-term breaks. Confirm current dates on irishimmigration.ie.',
      },
      {
        questionEn: 'What is the difference between Stamp 2 and Stamp 2A in Ireland?',
        answerEn:
          'Stamp 2 (granted for eligible full-time degree/approved courses) permits casual part-time work within statutory limits, whereas Stamp 2A prohibits all employment in Ireland.',
      },
      {
        questionEn: 'Why do new student workers in Ireland need a PPS number and Revenue myAccount?',
        answerEn:
          'Without a PPS number and registering your employer on Irish Revenue’s myAccount, payroll applies high Emergency Tax rates until your tax certificate issues. Check citizensinformation.ie for steps.',
      },
      {
        questionEn: 'Can Stamp 2 students work as self-employed delivery riders or freelancers in Ireland?',
        answerEn:
          'Stamp 2 conditions prohibit self-employment and running a business; employment must be as a PAYE employee within permitted hours. Verify current conditions on irishimmigration.ie.',
      },
    ],
  },

  // ── Europe (2 guides) ─────────────────────────────────────────────────────
  'how-to-get-admission-in-heidelberg-university': {
    descriptionEn:
      'Applying to Heidelberg University (Ruprecht-Karls-Universität Heidelberg) in Baden-Württemberg — heiCO portal, ZAB/anabin HZB checks, DSH-2 German vs English MSc rules, and state non-EU tuition.',
    sections: [
      {
        headingEn: 'Ruprecht-Karls-Universität Heidelberg (Germany’s oldest university, in Baden-Württemberg)',
        bodyEn:
          'Heidelberg University (**uni-heidelberg.de**), founded in 1386 in Heidelberg, Baden-Württemberg, is a German University of Excellence spanning twelve faculties across biosciences, medicine (Heidelberg & Mannheim faculties), physics and astronomy, mathematics and computer science, chemistry/earth sciences, law, economics/social sciences, philosophy, humanities, and modern languages.\n\nNote that Ruprecht-Karls-Universität Heidelberg in Germany (`uni-heidelberg.de`) is completely unrelated to Heidelberg University in Ohio, USA.',
      },
      {
        headingEn: 'Checking NC-restricted vs open subjects and Bachelor’s vs Master’s entry',
        bodyEn:
          'Start on **uni-heidelberg.de/en/study/application-enrolment** to check three structural variables for your chosen subject: whether it is an undergraduate Bachelor’s / State Examination (*Staatsexamen* in Medicine, Dentistry, Pharmacy, or Law) vs a consecutive Master’s or PhD; whether places are **admission-restricted** (local/national *Numerus Clausus*) or unrestricted; and whether teaching runs in German or English (English-medium degrees sit mainly at Master’s and doctoral level, such as Physics, Molecular Biosciences, Computer Engineering, or Economics).',
      },
      {
        headingEn: 'HZB school-leaving recognition (anabin / Studienkolleg) and APS certificates',
        bodyEn:
          'Non-EU undergraduate applicants must hold a secondary diploma recognised as a German higher-education entrance qualification (**Hochschulzugangsberechtigung, HZB**) under Germany’s ZAB **anabin** framework (`study-in-germany.com`). Candidates whose 12-year school certificate requires a preparatory year first apply for Heidelberg’s **Studienkolleg** assessment test (*Aufnahmeprüfung*) leading to the *Feststellungsprüfung (FSP)*.\n\nApplicants holding qualifications from **India, China, or Vietnam** must also obtain an official **APS (Akademische Prüfstelle)** certificate prior to enrolment/visa steps — confirm current APS and preliminary-review rules on uni-heidelberg.de.',
        bullets: [
          'Check direct HZB vs Studienkolleg (FSP) status under Germany’s ZAB / anabin rules',
          'Obtain mandatory APS verification early if your prior schooling/degree is from India, China, or Vietnam',
          'Verify whether your nationality/programme applies directly via Heidelberg’s heiCO portal',
        ],
      },
      {
        headingEn: 'DSH-2 / TestDaF German certificates vs English Master’s language proof',
        bodyEn:
          'German-taught degrees at Heidelberg generally require **DSH-2** (Deutsche Sprachprüfung für den Hochschulzugang, which Heidelberg’s International Study Centre also administers for conditionally admitted students) or an accepted equivalent such as **TestDaF TDN 4×4**, Goethe C2, or telc C1 Hochschule (some humanities subjects require DSH-3).\n\nConsecutive English-taught Master’s programmes waive German in favour of programme-specific **IELTS Academic** or **TOEFL iBT** scores (plus GRE where specified by faculties like Economics or Physics); verify exact certificates on the faculty’s official admission statutes (*Zulassungsordnung*).',
        bullets: [
          'German-medium Bachelor/Staatsexamen/Master: DSH-2 (or DSH-3) / TestDaF 4×4 / telc C1 Hochschule',
          'English-medium Master’s: programme-defined IELTS Academic or TOEFL iBT score without DSH',
          'Read the legally binding Zulassungsordnung PDF on uni-heidelberg.de for your exact major',
        ],
      },
      {
        headingEn: 'heiCO online portal, Baden-Württemberg non-EU tuition law, and blocked-account visas',
        bodyEn:
          'International applications are submitted digitally via Heidelberg’s **heiCO (Heidelberg Campus Online)** portal by the winter-semester (commonly 15 July for restricted undergraduate non-EU entry; earlier Master’s deadlines apply — check exact dates) or summer-semester deadline.\n\nImportant regional cost fact: unlike most German federal states, **Baden-Württemberg** charges statutory semester tuition to non-EU/EEA international first-degree students alongside the standard semester contribution (with published exemptions). Non-EU students also arrange a German national study visa (including blocked-account *Sperrkonto* proof of funds and health insurance). This is general factual information, not immigration advice; verify current Baden-Württemberg fees, heiCO dates, and German visa rules on **uni-heidelberg.de** and **study-in-germany.com**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Heidelberg University charge tuition fees to non-EU international students?',
        answerEn:
          'Because Heidelberg sits in the federal state of Baden-Württemberg, state law sets a statutory per-semester tuition fee for non-EU/EEA international students on Bachelor’s and consecutive Master’s courses (in addition to the semester administration fee), with specific statutory exemptions. Verify current EUR amounts on uni-heidelberg.de.',
      },
      {
        questionEn: 'What portal does Heidelberg University use for international applications?',
        answerEn:
          'Heidelberg processes online applications and digital enrolment primarily through its heiCO (Heidelberg Campus Online) portal; confirm your exact degree’s route and deadline at uni-heidelberg.de/en/study/application-enrolment.',
      },
      {
        questionEn: 'Do Indian, Chinese, or Vietnamese applicants need an APS certificate for Heidelberg?',
        answerEn:
          'Yes — applicants with qualifications from India, China, or Vietnam generally require an Academic Evaluation Centre (APS) certificate for German university admission and student-visa processing. Check current timing on uni-heidelberg.de and study-in-germany.com.',
      },
      {
        questionEn: 'Can I study a Master’s in English at Heidelberg without DSH-2 German?',
        answerEn:
          'Yes for Heidelberg’s designated English-taught Master’s and PhD programmes (such as in Physics, Molecular Biosciences, Scientific Computing, or Economics), which specify IELTS/TOEFL requirements instead of DSH-2.',
      },
    ],
  },

  'mbbs-in-poland-for-indian-students': {
    descriptionEn:
      '6-year English Division MD (Lekarski) in Poland for Indian students — NAWA recognition statements, university Biology/Chemistry competency exams (or MCAT/UCAT/GAMSAT), Lekarski Staż/LEK licensing, and NMC FMGL rules.',
    sections: [
      {
        headingEn: 'Six-year "Kierunek Lekarski" English Divisions at Polish public medical universities',
        bodyEn:
          'In Poland — a European Union and Schengen member state — undergraduate medicine is taught as a **six-year long-cycle integrated Master’s degree (*jednolite studia magisterskie*, Kierunek Lekarski)** awarding the title **Lekarz (MD)** through dedicated **English Divisions** at public medical universities such as the Medical University of Warsaw, Medical University of Gdańsk, and Jagiellonian University Medical College (`study.gov.pl`).\n\nUnlike open-admission destinations, Polish public medical faculties screen international candidates through competitive Biology/Chemistry entrance exams and strict Polish **NAWA** secondary-credential verification.',
      },
      {
        headingEn: 'English Division science competency exams vs MCAT / UCAT / GAMSAT pathways',
        bodyEn:
          'As documented on Poland’s official NAWA **Study in Poland** portal (`study.gov.pl`) and institutional English Division rules, Polish medical universities require applicants either to sit the university’s own written **Competency / Entrance Exam** in **Biology and Chemistry** (frequently paired with Physics/Mathematics questions and an oral structured interview, as at Gdańsk or Warsaw) OR — at institutions like the Medical University of Warsaw — to submit a qualifying **MCAT, GAMSAT, or UCAT** score within validity.\n\nHigh-school Biology and Chemistry must also appear on your Class 12 / IB / A-Level transcript; check each Polish medical university’s ORS recruitment portal for exact exam dates and point rubrics.',
        bullets: [
          'University-run written Biology & Chemistry entrance exam + interview at most Polish English Divisions',
          'Alternative international test pathway (MCAT, UCAT, or GAMSAT) accepted at selected universities such as Warsaw',
          'NAWA Director’s recognition statement / apostilled Class 12 PCB certificate required under Polish law',
        ],
      },
      {
        headingEn: 'B2/C1 English certificates at entry and Polish patient communication in clinics',
        bodyEn:
          'Under Polish Ministry of Science and Higher Education regulations, international applicants to English Divisions must submit a recognised English-proficiency certificate (commonly **IELTS Academic**, **TOEFL iBT**, **C1 Advanced**, or **TOEIC** meeting statutory four-skill minimums) unless holding an exempted diploma such as IB or English-country schooling per ministerial decree.\n\nAlthough all six years of lectures and exams run in English, Polish medical curricula include compulsory **medical Polish** classes in Years 1–3 so students can take patient histories on hospital wards in Warsaw, Kraków, Gdańsk, Wrocław, or Łódź.',
      },
      {
        headingEn: 'Auditing Polish MD + Staż Podyplomowy against India’s NMC FMGL rules',
        bodyEn:
          'Indian citizens and OCIs must qualify in **NTA NEET-UG** (`neet.nta.nic.in`) prior to Polish medical admission (valid for three years per NMC). Crucially, under **NMC’s Foreign Medical Graduate Licentiate (FMGL) Regulations 2021** (`nmc.org.in/page/information-desk-for-students-to-study-abroad`), graduates must complete >=54 months of medical study, a **12-month practical clerkship/internship in the same foreign country/institution**, and hold legal eligibility to register/practise medicine in Poland.\n\nIn Poland, full medical licensing involves the six-year MD (which incorporates practical 6th-year clinical rotations under updated Polish standards) plus Poland’s postgraduate internship (*staż podyplomowy*) and **LEK** (Medical Final Examination, available in Polish/English rules per Polish Chamber of Physicians). Verify in writing how Poland’s 6th-year practical training vs *staż* + LEK maps onto current NMC FMGL advisories on **nmc.org.in** before enrolling.',
        bullets: [
          'Qualify in NTA NEET-UG before admission (3-year NMC eligibility validity)',
          'Verify how Polish 6-year MD practical rotations, Staż Podyplomowy, and LEK map onto NMC FMGL 2021 rules',
          'Pass NBEMS FMGE / NExT + 12-month Indian hospital internship upon return to register in India',
        ],
      },
      {
        headingEn: 'EU Directive 2005/36/EC context vs country-by-country medical licensing',
        bodyEn:
          'Polish *Lekarz* diplomas sit inside the European Union’s regulated-professions framework, yet graduating with an academic MD degree is never identical to holding an unrestricted medical licence: practising in Poland, Germany, Ireland, or the UK requires meeting that jurisdiction’s post-degree internship, licensing exam (such as LEK or UKMLA), C1 medical-language exam, and work-visa rules, while practising in India requires full NMC FMGL + FMGE/NExT compliance.\n\nThis guide provides factual educational information only, not legal, immigration, or medical-licensing advice.',
        bullets: [
          'Academic MD graduation ≠ automatic clinical licence without internship, board exam, and local language',
          'EU status never exempts Indian citizens from NEET-UG, NMC FMGL, or FMGE/NExT in India',
          'Confirm Polish D-type national student visa and NAWA document rules on official .gov.pl sources',
        ],
      },
      {
        headingEn: 'Applying directly via official .edu.pl portals without "guaranteed seat" agents',
        bodyEn:
          'Public Polish medical universities publish transparent PLN/EUR annual English Division fees and run direct online recruitment portals (ORS/IRK). Reject any consultancy promising to waive entrance exams or "guarantee NMC/EU licensing" — cross-check every requirement on `.edu.pl` sites, **study.gov.pl**, and **nmc.org.in**.',
        bullets: [
          'Register directly on the Polish medical university’s official English Division ORS/IRK system',
          'Prepare apostilled Class 12 PCB transcripts and NAWA recognition documentation early',
          'Verify every NMC FMGL and NBEMS rule directly on nmc.org.in and natboard.edu.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Polish medical universities test international English Division applicants?',
        answerEn:
          'Public Polish medical universities administer written entrance exams in Biology and Chemistry (often with Physics/Math and an interview), while selected schools such as the Medical University of Warsaw also recognise MCAT, UCAT, or GAMSAT scores. Check study.gov.pl and each .edu.pl site.',
      },
      {
        questionEn: 'What new Polish NAWA document rule affects non-EU secondary certificates?',
        answerEn:
          'Polish admission and student-visa rules increasingly require an apostilled high-school diploma alongside an individual recognition statement from NAWA (Polish National Agency for Academic Exchange) where applicable, plus a ministerial-listed B2+ English certificate such as IELTS or TOEFL. Confirm on study.gov.pl.',
      },
      {
        questionEn: 'Why must Indian students check Poland’s 6th-year practical training, Staż, and LEK against NMC?',
        answerEn:
          'Because NMC’s FMGL 2021 rules require both a 12-month internship/clerkship in the country of study and eligibility to register/practise medicine there, verify on nmc.org.in how Poland’s 6-year MD, postgraduate staż, and LEK examination satisfy current NMC notifications.',
      },
      {
        questionEn: 'Does studying in an EU country like Poland waive NEET-UG or FMGE/NExT for India?',
        answerEn:
          'No — EU medical graduates returning to India must still hold pre-admission NEET-UG qualification, satisfy NMC FMGL rules, clear FMGE/NExT via NBEMS, and complete a 12-month Indian internship.',
      },
      {
        questionEn: 'Will I study Polish during an English Division MD in Poland?',
        answerEn:
          'Yes — while scientific and clinical exams are conducted in English, compulsory medical Polish classes prepare you to speak with patients during clinical hospital rotations.',
      },
    ],
  },

  // ── Australia & New Zealand (6 guides) ────────────────────────────────────
  'subclass-189-skilled-independent-visa-guide': {
    descriptionEn:
      'Australia’s Skilled Independent visa (subclass 189) — MLTSSL occupation list, federal SkillSelect invitation rounds without state/employer sponsorship, points test factors, and Home Affairs verification.',
    sections: [
      {
        headingEn: 'Points-tested stream of Subclass 189: federal PR without state or employer nomination',
        bodyEn:
          'Australia’s **Skilled Independent visa (subclass 189 — Points-tested stream)** (`immi.homeaffairs.gov.au`) is a federal permanent residence visa for invited skilled workers whose nominated occupation sits on Australia’s **Medium and Long-term Strategic Skills List (MLTSSL)** — requiring **zero** employer sponsorship, state/territory government nomination, or regional residence tie.\n\nThis guide provides high-level factual information only, never migration or legal advice (regulated in Australia under OMARA / legal-practice law). Migration settings change frequently — verify every criterion on **immi.homeaffairs.gov.au** before acting.',
      },
      {
        headingEn: 'MLTSSL skills assessment and federal SkillSelect invitation rounds',
        bodyEn:
          'You cannot lodge a Subclass 189 application uninvited. First, obtain a positive **migration skills assessment** from the designated Australian assessing authority for an eligible **MLTSSL** occupation (note that a university degree alone is not a skills assessment — many authorities require post-qualification work experience or accredited coursework) and valid English test results, then submit an **Expression of Interest (EOI)** in **SkillSelect**.\n\nUnlike state-run 190/491 allocations, Subclass 189 invitations are issued directly by the **Department of Home Affairs** in periodic federal SkillSelect rounds, prioritising occupations according to national labour shortages.',
        bullets: [
          'Occupation must appear on the Subclass 189 MLTSSL skilled occupation list',
          'Valid positive skills assessment + competent-or-higher English required at time of invitation',
          'Federal SkillSelect invitation volumes and priority occupations fluctuate sharply between rounds',
        ],
      },
      {
        headingEn: 'Schedule 6D points factors (and zero state/regional bonus points)',
        bodyEn:
          'Because Subclass 189 involves no state or regional nomination, applicants claim **0 nomination points** (unlike +5 on Subclass 190 or +15 on Subclass 491) and compete solely on individual points factors: age (under 45 at invitation), Superior/Proficient English (e.g. IELTS or PTE Academic bands accepted by Home Affairs), overseas/Australian skilled employment, qualifications, Australian Study Requirement, Specialist Education (STEM research Master’s/PhD), NAATI credentialled community language, Professional Year, and partner skills/single status.\n\nMeeting the statutory **65-point pool floor** merely allows an EOI to sit in SkillSelect; actual Subclass 189 invitation scores vary widely by occupation in published SkillSelect round reports on **immi.homeaffairs.gov.au**.',
        bullets: [
          'Aged under 45 at invitation with >= statutory minimum points in SkillSelect',
          'No +5/+15 nomination bonus — points come entirely from age, English, experience, study, and partner/STEM factors',
          'Inspect published SkillSelect round results on immi.homeaffairs.gov.au rather than outdated cut-off rumours',
        ],
      },
      {
        headingEn: 'Unrestricted nationwide living and working rights upon grant',
        bodyEn:
          'When granted, Subclass 189 confers Australian **permanent residence** from grant (or first entry if offshore), allowing holders to live, work, and study in **any Australian city or state** without a two-year state-commitment expectation or regional postcode condition, enrol in Medicare, and accrue residence toward Australian citizenship under five-year travel-facility rules. Confirm current visa conditions on immi.homeaffairs.gov.au.',
      },
      {
        headingEn: 'Why studying in Australia never guarantees a Subclass 189 invitation',
        bodyEn:
          'Enrolling in an Australian CRICOS degree on a Student visa (subclass 500) never locks in future MLTSSL lists, assessing-authority rules, or SkillSelect invitation rounds — many Subclass 189 rounds heavily favour healthcare/teaching or high-point experienced applicants while issuing few invitations in oversubscribed fields.\n\nAlways verify current occupation lists, visa charges, and points calculators directly on **immi.homeaffairs.gov.au**, and consult an OMARA-registered migration agent or Australian immigration lawyer if seeking personal migration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Subclass 189 differ from Subclass 190 and Subclass 491?',
        answerEn:
          'Subclass 189 is independent federal permanent residence restricted to MLTSSL occupations with no state nomination (+0 bonus points) and freedom to live anywhere in Australia; Subclass 190 adds state nomination (+5 points, wider occupation list, state residence expectation); and Subclass 491 is a 5-year provisional regional visa (+15 points). Check immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Is 65 points enough to receive a Subclass 189 invitation?',
        answerEn:
          '65 points is only the legal minimum to lodge a valid EOI in SkillSelect; actual invitation cut-offs vary sharply by occupation and federal round size. Check official SkillSelect invitation-round outcomes on immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Do all Australian university degrees qualify for the Subclass 189 occupation list?',
        answerEn:
          'No — only occupations on the Medium and Long-term Strategic Skills List (MLTSSL) are eligible for the Subclass 189 Points-tested stream, and you must pass the relevant assessing authority’s skills assessment.',
      },
      {
        questionEn: 'Does completing a degree in Australia guarantee Subclass 189 PR?',
        answerEn:
          'Never — occupation lists, points thresholds, and federal invitation priorities can change while you study. Choose a course for its genuine academic and career merit and verify rules on immi.homeaffairs.gov.au.',
      },
    ],
  },

  'subclass-190-state-nominated-visa-guide': {
    descriptionEn:
      'Australia’s Skilled Nominated visa (subclass 190) — NSW/VIC/QLD/SA/WA/TAS/ACT/NT state nomination (+5 points), STSOL + MLTSSL occupation access, ROI/matrix selection, and Home Affairs verification.',
    sections: [
      {
        headingEn: 'Two-gate permanent residence: State/Territory nomination + Home Affairs grant',
        bodyEn:
          'Australia’s **Skilled Nominated visa (subclass 190)** (`immi.homeaffairs.gov.au`) is a points-tested **permanent residence** visa requiring formal nomination by one of Australia’s eight state or territory governments (NSW, Victoria, Queensland, South Australia, Western Australia, Tasmania, ACT, or Northern Territory) prior to a SkillSelect visa invitation.\n\nThis guide sets out general factual information only, never migration or legal advice. Because both federal rules and all eight state migration programs revise criteria mid-year, verify every detail on **immi.homeaffairs.gov.au** and the nominating state’s official migration portal before acting.',
      },
      {
        headingEn: 'Broader occupation lists (MLTSSL + STSOL) and annual state nomination quotas',
        bodyEn:
          'Compared with Subclass 189 (MLTSSL only), Subclass 190 opens occupations across both the **MLTSSL** and the **Short-term Skilled Occupation List (STSOL)** — *provided* a state or territory includes your ANZSCO occupation on its own active state nomination list and still holds federal nomination-allocation places for that program year.\n\nEach jurisdiction enforces distinct residency, onshore employment, salary, or graduate-stream rules — for instance ACT’s Canberra Matrix, Victoria’s Registration of Interest (ROI), NSW targeted sector rounds, or WA/SA graduate streams — and states routinely open, pause, or re-weight streams during the financial year.',
        bullets: [
          'Accesses both MLTSSL and STSOL occupations when listed by a participating state or territory',
          'Each of the 8 states/territories receives a capped annual Subclass 190 allocation from the Commonwealth',
          'Many states require a separate state Registration of Interest (ROI) or Matrix alongside your SkillSelect EOI',
        ],
      },
      {
        headingEn: '+5 state nomination points, skills assessments, and dual-portal workflow',
        bodyEn:
          'Receiving state or territory Subclass 190 nomination awards **+5 points** toward Australia’s Schedule 6D points test (meaning an applicant with 60 base points reaches the 65-point statutory eligibility floor upon nomination, though competitive state selection often requires higher points, onshore skilled earnings, or specific graduate ties) and triggers an **automatic invitation** in SkillSelect to lodge the Subclass 190 visa within 60 days.\n\nYou must hold a valid positive skills assessment, be under 45 at invitation, and meet both Home Affairs and state-specific English thresholds.',
        bullets: [
          'Lodge SkillSelect EOI selecting specific state(s) + submit state ROI where required (e.g. VIC, ACT, SA, TAS)',
          'Approved state Subclass 190 nomination adds +5 points and triggers your 60-day Home Affairs visa invitation',
          'Every point claimed in your EOI must be evidenced at the date of invitation',
        ],
      },
      {
        headingEn: 'Living and working in your nominating state or territory (2-year commitment)',
        bodyEn:
          'Although Subclass 190 is a permanent visa from grant (not a provisional regional visa like Subclass 491), nominating states and territories require nominees to sign a formal declaration committing to **live and work in that nominating state or territory — typically for at least the first two years** after visa grant/arrival, and to respond to post-grant settlement surveys.\n\nApply for nomination only to a state or territory where you genuinely intend to settle and work; read the exact nominee obligations on that state’s official migration website.',
      },
      {
        headingEn: 'Checking official Home Affairs and state/territory portals directly',
        bodyEn:
          'Graduating in a particular Australian state never guarantees that state will nominate your occupation under Subclass 190 when you finish — state quotas shrink and expand annually.\n\nVerify federal criteria on **immi.homeaffairs.gov.au** alongside the official state migration portals (Live in Melbourne, NSW Government Migration, Migration Queensland, Move to South Australia, Migration WA, Migration Tasmania, ACT Government Migration, The Territory), and seek an OMARA-registered migration agent if you require personalised migration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How many extra points does Subclass 190 state nomination add, and does it guarantee an invitation?',
        answerEn:
          'Approved state or territory nomination for Subclass 190 adds +5 points and triggers an invitation to lodge the visa, but winning state nomination itself is competitive and capped by each state’s annual federal quota. Verify on immi.homeaffairs.gov.au and state portals.',
      },
      {
        questionEn: 'Do I only submit a SkillSelect EOI for Subclass 190, or a separate state form too?',
        answerEn:
          'Depends on the jurisdiction: several states/territories (such as Victoria, ACT, South Australia, and Tasmania) require submitting a separate state ROI/Matrix in addition to your SkillSelect EOI, while others select directly from SkillSelect before requesting a full state application.',
      },
      {
        questionEn: 'Is Subclass 190 permanent residence from day one, or provisional like Subclass 491?',
        answerEn:
          'Subclass 190 is direct permanent residence upon grant, paired with a commitment to live and work in your nominating state or territory (commonly for two years). Subclass 491 is a 5-year provisional regional visa leading to Subclass 191.',
      },
      {
        questionEn: 'Where are each state’s Subclass 190 occupation lists published?',
        answerEn:
          'Each of Australia’s eight state and territory governments publishes its own Subclass 190 occupation list, onshore/offshore streams, and quota updates on its official `.gov.au` migration website.',
      },
    ],
  },

  'rmit-university-admission-guide': {
    descriptionEn:
      'International admission to RMIT University (CRICOS 00122A) in Melbourne City, Brunswick & Bundoora — dual-sector VE/degree pathways, design folios, IELTS/PTE vs Subclass 500 English rules, and VTAC vs direct applications.',
    sections: [
      {
        headingEn: 'Melbourne’s dual-sector design, technology, and engineering university',
        bodyEn:
          'RMIT University (**rmit.edu.au**, CRICOS Provider Code 00122A) is a public Australian Technology Network (ATN) and **dual-sector** institution anchored on Swanston Street in central Melbourne CBD alongside specialist campuses in **Brunswick** (textiles, fashion, graphic design) and **Bundoora** (engineering, health, biomedical, and sports facilities).\n\nBecause RMIT delivers both **Vocational Education (VE)** diplomas/associate degrees and **Higher Education** bachelor’s, master’s, and PhD degrees under one roof, students frequently package an RMIT pathway directly into a degree. Attribute any QS World University or Subject ranking (such as Art & Design or Architecture) to QS and verify the current edition.',
      },
      {
        headingEn: 'Country-equivalent academic tariffs and creative folio / selection tasks',
        bodyEn:
          'RMIT publishes country-by-country secondary equivalencies (converting Indian CBSE/ISC/state Class XII percentages, GCE A-Levels, IB Diploma scores, or US High School + SAT/ACT) alongside course-specific subject prerequisites such as VCE-equivalent Mathematical Methods.\n\nA hallmark of RMIT admissions in Architecture, Industrial/Communication Design, Animation, Fashion, Media, and Fine Art is the mandatory **selection task or digital folio** (and occasional interview), evaluated alongside academic grades. Check your exact BP/MC programme code on `rmit.edu.au` early.',
        bullets: [
          'Academic qualification matched to RMIT’s country-specific entry table for your BP/MC course code',
          'Compulsory Selection Task / portfolio upload for Architecture, Design, Fashion, and Fine Art majors',
          'Prerequisite mathematics or science subjects where listed on the course page',
          'Certified transcripts, graduation certificate, and passport bio-page',
        ],
      },
      {
        headingEn: 'RMIT English entry vs Home Affairs Subclass 500 student-visa English rules',
        bodyEn:
          'RMIT’s English requirements page (`rmit.edu.au/.../english-requirements`) sets minimum bands per course across **IELTS Academic**, **TOEFL iBT**, **PTE Academic**, **C1 Advanced**, **RMIT English Worldwide (REW)** ELICOS levels, or recent recognised English-medium qualifications (where the RMIT course requires IELTS 6.5 or below and RMIT’s country/recency rules are met).\n\nWatch the admission-vs-visa split carefully: the Australian **Student visa (subclass 500, immi.homeaffairs.gov.au)** enforces its own statutory list of accepted English exams and minimum scores — **Duolingo English Test is NOT accepted for Subclass 500 visa purposes**, and TOEFL/IELTS/PTE visa minimums were raised by Home Affairs. Always verify both RMIT and Home Affairs tables.',
        bullets: [
          'Satisfy RMIT course-level IELTS Academic, PTE Academic, TOEFL iBT, C1 Advanced, or REW pathway levels',
          'Higher IELTS/PTE bands apply to Nursing, Education, Pharmacy, and Allied Health degrees',
          'Duolingo is NOT accepted by Home Affairs for the Australian Subclass 500 student visa',
        ],
      },
      {
        headingEn: 'Dual-sector RMIT University Pathways and packaged CoEs',
        bodyEn:
          'Applicants whose Year 12 scores or English bands sit just below direct bachelor’s entry can apply through **RMIT University Pathways (RMIT UP)**: **Foundation Studies**, **Vocational Education (VE) Diplomas / Associate Degrees** that articulate with block credit into Year 2 of a linked RMIT bachelor’s degree, or **ELICOS English for Academic Purposes**.\n\nAdmitted pathway students normally receive a single **packaged offer** generating linked Confirmations of Enrolment (**CoEs**) covering both the pathway and the destination bachelor’s degree.',
      },
      {
        headingEn: 'Semester 1 (Feb/Mar), Semester 2 (Jul), and selected Semester 3 intakes',
        bodyEn:
          'Most RMIT Melbourne higher-education degrees open **Semester 1 (late February / March)** and **Semester 2 (July)** intakes, while RMIT also runs a targeted **Semester 3 (late October / November)** intake on selected business/IT courses (VE diplomas may follow slightly different term dates).\n\nSubmit months ahead so RMIT Genuine Student (GS) screening, deposit/OSHC payment, CoE issuance, and Subclass 500 visa processing conclude before orientation.',
      },
      {
        headingEn: 'Applying via RMIT’s international portal vs VTAC (onshore/IB Year 12)',
        bodyEn:
          'International applicants holding overseas secondary or bachelor’s qualifications apply **directly through RMIT’s online international portal** (`rmit.edu.au/.../application-methods`) or via an RMIT-registered education representative. Only international students currently completing **Australian Year 12** (in Australia or offshore) or an **IB Diploma inside Australia or New Zealand** apply for undergraduate courses through **VTAC**.\n\nAccepting an unconditional RMIT offer and arranging Overseas Student Health Cover (OSHC) generates your **CoE** for lodging the Subclass 500 visa on `immi.homeaffairs.gov.au`. This is general factual information, not immigration advice — verify current visa and fee rules on official websites.',
        bullets: [
          'Overseas qualifications (CBSE/ISC, overseas A-Levels/IB, bachelor’s) → RMIT International Portal (or RMIT agent)',
          'Australian Year 12 or IB inside Australia/NZ → VTAC undergraduate portal',
          'Accept unconditional offer + OSHC + tuition deposit → receive CoE → lodge Subclass 500 visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do RMIT’s Melbourne City, Brunswick, and Bundoora campuses differ?',
        answerEn:
          'Melbourne City (Swanston St CBD) hosts business, IT, architecture, media, and central engineering/science; Brunswick specialises in fashion, textiles, and graphic design; and Bundoora hosts health/biomedical sciences, nursing, and heavy engineering labs.',
      },
      {
        questionEn: 'When does an international student use VTAC instead of RMIT’s direct portal?',
        answerEn:
          'Use VTAC only if you are completing Australian Year 12 (onshore or offshore) or the IB Diploma in Australia or New Zealand; all other international undergraduate and postgraduate applicants use RMIT’s direct portal or an authorised RMIT agent.',
      },
      {
        questionEn: 'Why do Architecture and Design applicants at RMIT need a Selection Task?',
        answerEn:
          'Many RMIT creative, design, and architecture courses assess visual/spatial problem-solving through a mandatory digital Selection Task or folio alongside high-school transcripts — check deadlines on your specific course page.',
      },
      {
        questionEn: 'How does an RMIT Vocational Education (VE) Diploma lead into a Bachelor’s degree?',
        answerEn:
          'Because RMIT is a dual-sector university, completing a linked 1–2 year RMIT VE Diploma or Associate Degree can articulate with defined block credit into a later year of the paired RMIT bachelor’s degree under a packaged offer.',
      },
      {
        questionEn: 'Does RMIT offer a November / Semester 3 intake for international students?',
        answerEn:
          'RMIT runs main Semester 1 (Feb/Mar) and Semester 2 (July) intakes plus a Semester 3 intake on a subset of courses; check the Intake field on your exact course page at rmit.edu.au.',
      },
      {
        questionEn: 'Why must I check Home Affairs English tests separately from RMIT’s admission table?',
        answerEn:
          'Australian Student visa (subclass 500) regulations set their own accepted test list and minimum scores (excluding Duolingo English Test), so verify both rmit.edu.au and immi.homeaffairs.gov.au before booking a test.',
      },
    ],
  },

  'it-and-computer-science-courses-in-australia': {
    descriptionEn:
      'Bachelor of Computer Science, BIT, and Master of IT/AI/Cybersecurity in Australia — ACS ICT professional accreditation, math prerequisites, CRICOS course checks, and Subclass 500 visa rules.',
    sections: [
      {
        headingEn: 'Bachelor of Computer Science vs BIT vs conversion/extension Master’s degrees',
        bodyEn:
          'Australian CRICOS-registered universities structure computing qualifications across three distinct degree families (`studyaustralia.gov.au`): three-year **Bachelor of Computer Science / BSc** (four years with Honours or Bachelor of Software Engineering Honours), three-year applied **Bachelor of Information Technology (BIT)**, and 1.5-to-2-year postgraduate **Master of Information Technology, Master of Computer Science, Master of Data Science, or Master of Cyber Security** (many offering both a 2-year conversion stream for non-computing graduates and a 1.5-year advanced stream for CS graduates).\n\nCompare CRICOS duration, Honours/thesis options, and Work-Integrated Learning (WIL) studio units directly on each `.edu.au` course page.',
      },
      {
        headingEn: 'Major tracks across AI, cybersecurity, software engineering, and cloud systems',
        bodyEn:
          'Most Australian computing faculties share first-year programming (Python/Java/C++), discrete structures, databases, and networks before students declare a major or studio capstone.',
        bullets: [
          'Algorithms, Artificial Intelligence, Machine Learning, and Computer Vision',
          'Offensive/Defensive Cyber Security, Cryptography, and Network Forensics',
          'Full-Stack Software Engineering, Distributed Cloud Systems, and DevOps',
          'Data Engineering, Business Information Systems, and Human–Computer Interaction (HCI)',
        ],
      },
      {
        headingEn: 'Calculus prerequisites for CS vs BIT and IELTS/PTE/TOEFL requirements',
        bodyEn:
          'Check mathematics entry rules carefully: selective **Bachelor of Computer Science** and **Software Engineering** degrees at Group of Eight and ATN universities frequently mandate Australian Year 12 **Mathematical Methods** (calculus-based Class 12 / A-Level / IB Mathematics), whereas many **Bachelor of Information Technology (BIT)** and 2-year conversion **Master of IT** tracks accept general mathematics or any quantitative bachelor’s degree.\n\nEnglish proficiency is demonstrated via **IELTS Academic**, **PTE Academic**, **TOEFL iBT**, or **C1 Advanced** — cross-checking both the university’s course minimum and Home Affairs’ **Subclass 500** student-visa English rules (`immi.homeaffairs.gov.au`).',
      },
      {
        headingEn: 'Australian Computer Society (ACS) vs Engineers Australia accreditation',
        bodyEn:
          'In Australia, computing degree accreditation sits with the **Australian Computer Society (ACS, acs.org.au)** under the Seoul Accord (accrediting ICT Professional and Advanced Professional levels across campus-specific degree codes), while four-year **Bachelor of Software Engineering (Honours)** degrees may hold **Engineers Australia** accreditation under the Washington Accord (or dual ACS + EA accreditation).\n\nBecause ACS accredits specific campus/delivery versions of a degree and separate post-graduation work experience is required for ACS migration skills assessments, look up the exact university and degree title on **acs.org.au/cpd-education/acs-accreditation-program.html**.',
        bullets: [
          'Search ACS’s official Accredited Courses directory (acs.org.au) by university, campus, and start year',
          'Four-year Software Engineering (Honours) courses may also appear on Engineers Australia’s accredited list',
          'Note that ACS academic accreditation is distinct from a post-study ACS migration skills assessment',
        ],
      },
      {
        headingEn: 'AUD tuition verification, Subclass 500 Genuine Student rules, and PR cautions',
        bodyEn:
          'Australian international computing fees are charged per EFTSL / credit point in Australian dollars (AUD) and adjusted annually; check exact course schedules on official `.edu.au` sites and **studyaustralia.gov.au**.\n\nOnshore study requires an Australian **Student visa (subclass 500)** (`immi.homeaffairs.gov.au`), including Overseas Student Health Cover (OSHC), Genuine Student (GS) assessment, and financial-capacity proof. This is general factual information, not immigration advice — studying an ACS-accredited IT or CS degree never guarantees employment, Temporary Graduate (485) extensions, or skilled migration.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Bachelor of Computer Science and Bachelor of IT differ at Australian universities?',
        answerEn:
          'Bachelor of Computer Science typically requires Year 12 calculus-based mathematics and goes deeper into algorithms, theory, compilers, and AI, whereas Bachelor of IT often focuses on enterprise systems, cloud/networking, cybersecurity, and UX with broader math entry options. Check each .edu.au syllabus.',
      },
      {
        questionEn: 'Can non-CS graduates study a 2-year Master of IT or Data Science in Australia?',
        answerEn:
          'Yes — many Australian universities design 2-year (96-point / 16-unit) Master of IT, Cyber Security, or Data Science tracks with foundational coding semesters specifically for bachelor’s graduates from other disciplines, alongside 1.5-year credit-reduced tracks for CS graduates.',
      },
      {
        questionEn: 'How do I check whether a specific Australian IT degree is ACS-accredited?',
        answerEn:
          'Look up the exact university, degree title, campus, and accreditation year on the Australian Computer Society’s official directory at acs.org.au/cpd-education/acs-accreditation-program.html.',
      },
      {
        questionEn: 'Does an ACS-accredited degree automatically pass an ACS skills assessment for PR?',
        answerEn:
          'No — ACS migration skills assessments generally require post-degree relevant ICT employment (or an approved Professional Year) on top of an accredited degree, and skilled visas depend on federal/state invitations on immi.homeaffairs.gov.au.',
      },
    ],
  },

  'scholarships-to-study-in-new-zealand': {
    descriptionEn:
      'International scholarships for New Zealand’s eight public universities and Te Pūkenga / ITPs — Manaaki New Zealand Scholarships, PhD domestic-fee parity, Study with New Zealand database, and scam checks.',
    sections: [
      {
        headingEn: 'Three funding channels across Aotearoa New Zealand’s universities',
        bodyEn:
          'International funding for study across New Zealand’s eight public universities (Auckland, Otago, Canterbury, Victoria University of Wellington, Waikato, Massey, Lincoln, and AUT) and polytechnics splits across three channels (`studywithnewzealand.govt.nz` / `enz.govt.nz`): **Manaaki New Zealand Scholarships** funded by the NZ Government for eligible partner countries, **institutional university awards** (entrance fee-discounts and doctoral stipends), and **PhD domestic-tuition fee parity**.\n\nEvery scheme sets its own nationality list, GPA cut-off, and closing date — verify current rules on official `.ac.nz` and `.govt.nz` pages.',
        bullets: [
          'New Zealand Government awards — Manaaki New Zealand Scholarships (eligible developing/partner countries only)',
          'NZD tuition-credit entrance awards across New Zealand’s eight `.ac.nz` universities',
          'Doctoral policy & doctoral scholarships — international PhD candidates often qualify for domestic NZD tuition rates plus competitive stipends',
        ],
      },
      {
        headingEn: 'University entrance awards vs competitive Doctoral scholarships (.ac.nz)',
        bodyEn:
          'For coursework **bachelor’s and taught master’s** students from non-Manaaki countries (such as India, China, North America, or Europe), the primary scholarships are **partial NZD tuition-fee awards** offered directly by each `.ac.nz` university (typically partial NZD tuition-fee credits toward first-year fees, some assessed automatically on offer and others requiring a separate online application — verify current amounts and academic-year regulations on each university’s official `.ac.nz` site).\n\nAt **PhD** level, New Zealand offers a major structural advantage: eligible international PhD students conducting supervised research in New Zealand generally pay **domestic PhD tuition rates** rather than international rates, and can compete for university Doctoral Scholarships covering full tuition plus a tax-free NZD living stipend.',
      },
      {
        headingEn: 'Manaaki New Zealand Scholarships and external/home-country fellowships',
        bodyEn:
          'The New Zealand Government’s flagship **Manaaki New Zealand Scholarships** (administered via MFAT / Education New Zealand channels linked from `studywithnewzealand.govt.nz`) provide full tuition, living allowance, establishment grant, medical/travel insurance, and airfares — **strictly for citizens of listed Pacific, Asian, African, Caribbean, and Latin American partner countries** studying development-aligned subjects, usually with a post-study home-country return condition.\n\nAlways check the official Manaaki country-eligibility checker first before counting on government funding.',
      },
      {
        headingEn: 'Searching Study with New Zealand’s official database and timing applications',
        bodyEn:
          'Start on Education New Zealand’s official **Study with New Zealand Scholarships Search (`studywithnewzealand.govt.nz/en/study-options/scholarships`)**, filtering by your citizenship and study level, then open each shortlisted university’s `.ac.nz/scholarships` regulations PDF.\n\nRemember that partial NZD fee waivers do not satisfy Immigration New Zealand’s **Fee Paying Student Visa** living-funds requirement on their own — you must still evidence remaining tuition plus mandatory annual NZD living maintenance.',
      },
      {
        headingEn: 'Zero-fee application rule and scholarship-fraud safeguards',
        bodyEn:
          'Legitimate New Zealand universities and government agencies (`enz.govt.nz`, `studywithnewzealand.govt.nz`) never charge "scholarship processing fees" or sell guaranteed awards through agents.\n\nSubmit scholarship forms exclusively through official `.ac.nz` and `.govt.nz` portals, and verify all current Student Visa financial rules on Immigration New Zealand’s official website before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are all nationalities eligible for fully funded Manaaki New Zealand Scholarships?',
        answerEn:
          'No — Manaaki New Zealand Scholarships are restricted to citizens of specific partner countries listed by the New Zealand Government and usually require returning home for at least two years after graduation. Check studywithnewzealand.govt.nz for your passport country.',
      },
      {
        questionEn: 'How does PhD funding work for international students in New Zealand?',
        answerEn:
          'Under New Zealand government policy, eligible onshore international PhD candidates normally pay low domestic NZD tuition fees rather than international fees, and can also compete for university Doctoral Scholarships that cover fees plus an annual living stipend. Verify conditions on each .ac.nz graduate-research site.',
      },
      {
        questionEn: 'Are bachelor’s and taught master’s scholarships at NZ universities full or partial?',
        answerEn:
          'Outside Manaaki partner-country awards, most New Zealand university undergraduate and taught-master’s international scholarships are partial NZD tuition credits rather than full tuition-plus-living packages. Check each university’s official scholarships database.',
      },
      {
        questionEn: 'Where is the official government directory of New Zealand scholarships?',
        answerEn:
          'Education New Zealand maintains the official searchable scholarships tool at studywithnewzealand.govt.nz/en/study-options/scholarships.',
      },
    ],
  },

  'studying-in-sydney-student-guide': {
    descriptionEn:
      'Studying in Sydney, New South Wales — USyd, UNSW, UTS, Macquarie, Western Sydney & TAFE NSW campuses, Opal transit rules, NSW rental budgeting, OSHC, and Subclass 500 checks.',
    sections: [
      {
        headingEn: 'Campus districts across Sydney CBD, Kensington, Camperdown, Macquarie Park, and Parramatta',
        bodyEn:
          'Sydney — capital of New South Wales (NSW) and Australia’s largest metropolitan economy — spreads its campuses across distinct urban corridors rather than a single student quarter: **Camperdown/Darlington** and **Ultimo/Broadway** bordering the CBD, **Kensington/Randwick** in the Eastern Suburbs near Coogee, **Macquarie Park’s** northern tech precinct, and **Parramatta / Greater Western Sydney**.\n\nPicking accommodation and transport links starts with knowing which exact Sydney campus hosts your faculty.',
      },
      {
        headingEn: 'Public research, technology, and vocational institutions in Sydney',
        bodyEn:
          'Sydney hosts five public NSW universities alongside national/multi-state campuses and NSW’s public vocational provider (`studyaustralia.gov.au`). Where QS or Times Higher Education rankings inform your research, attribute them to the issuing publisher and edition year.',
        bullets: [
          'The University of Sydney (sydney.edu.au, Camperdown/Darlington) & UNSW Sydney (Kensington)',
          'University of Technology Sydney (UTS, Ultimo/Central CBD), Macquarie University (Macquarie Park Metro), & Western Sydney University (Parramatta and Greater West campuses)',
          'Australian Catholic University (North Sydney/Strathfield), University of Notre Dame Australia (Broadway), and TAFE NSW vocational institutes',
        ],
      },
      {
        headingEn: 'Sydney weekly rent realities, rental bonds, and Subclass 500 financial proof',
        bodyEn:
          'In Australia, residential rent is quoted **per week** (with a regulated four-week NSW Fair Trading rental bond) and Sydney consistently records the highest inner-suburb rents among Australian state capitals — making suburb choice (e.g. Parramatta, Burwood, Ashfield, Kingsford, or Marsfield vs inner Ultimo/Glebe PBSA studios) your single largest budget lever alongside groceries, utilities, and **Overseas Student Health Cover (OSHC)**.\n\nUse official university cost-of-living breakdowns (such as `sydney.edu.au`), **studyaustralia.gov.au**, and the statutory annual living-cost proof figure published on **immi.homeaffairs.gov.au** for the **Student visa (subclass 500)**.',
        bullets: [
          'Australian leases quote rent weekly plus a standard 4-week NSW Rental Bonds Online deposit',
          'Compare on-campus residential colleges vs PBSA studios vs suburban rail-line share houses',
          'Check current Subclass 500 financial-capacity thresholds directly on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Transport for NSW: Opal cards, Sydney Metro/Trains/Light Rail, and adult-fare budgeting',
        bodyEn:
          'Greater Sydney runs an integrated **Transport for NSW** network spanning suburban **Sydney Trains**, the automated driverless **Sydney Metro** (linking Tallawong, Macquarie Park, Chatswood, Martin Place, Central, and Sydenham), **L1–L3 Light Rail** (linking Central directly to UTS/Chinatown, Randwick/UNSW, and Circular Quay), buses, and Sydney Harbour ferries, paid via contactless cards or an **Opal** card.\n\nImportant NSW budgeting fact: unlike domestic NSW tertiary students, most full-fee **international** coursework students in NSW pay **Adult Opal fares** (benefiting from weekly Opal fare caps and off-peak discounts rather than domestic Concession Opal cards, unless enrolled on specific eligible Australian Government/research scholarships). Verify current NSW concession rules on `transportnsw.info`.',
      },
      {
        headingEn: 'NSW international student support, beach/water safety, and Fair Work protections',
        bodyEn:
          'Alongside campus international-student advisors, Study NSW operates arrival welcome desks and legal/tenancy signposting (`studyaustralia.gov.au`). Coastal beaches such as Bondi, Coogee, and Manly sit on surf ocean swells (always swim strictly between red-and-yellow surf-lifesaving flags), and international students working part-time within **Subclass 500** fortnightly hour caps hold full Australian **Fair Work Ombudsman** minimum-wage protections.\n\nThis is general factual information, not immigration or legal advice; verify current visa and work conditions on **immi.homeaffairs.gov.au**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international students in Sydney get NSW Concession Opal transport cards?',
        answerEn:
          'Generally no — in New South Wales, most full-fee international students pay Adult Opal fares (using off-peak discounts and weekly Opal caps), with concessions limited mainly to domestic students and recipients of specific Australian Government scholarships. Confirm on transportnsw.info.',
      },
      {
        questionEn: 'How are Sydney campuses connected by rail and light rail?',
        answerEn:
          'UTS sits beside Central Station; USyd is a short bus/walk from Redfern and Central; UNSW Kensington is served directly by the L2/L3 Light Rail from Central; Macquarie University has its own Sydney Metro station; and Western Sydney’s vertical campuses sit beside Parramatta rail/light-rail hubs.',
      },
      {
        questionEn: 'Why are Sydney accommodation prices listed per week?',
        answerEn:
          'Australian residential leases and student halls advertise weekly rent (multiply by 52 and divide by 12 for a calendar-month equivalent, never by 4), with NSW rental bonds capped at four weeks’ rent lodged with NSW Rental Bonds Online.',
      },
      {
        questionEn: 'Is Overseas Student Health Cover (OSHC) compulsory to study in Sydney?',
        answerEn:
          'Yes — maintaining continuous approved OSHC across your entire stay is a mandatory visa condition for Student visa (subclass 500) holders unless a narrow national exemption applies; verify on immi.homeaffairs.gov.au.',
      },
    ],
  },

  // ── Canada (3 guides) ─────────────────────────────────────────────────────
  'educationplannerbc-application-guide': {
    descriptionEn:
      'Applying to UBC, SFU, UVic, and British Columbia public colleges via EducationPlannerBC (educationplannerbc.ca) — BC Personal Profile, per-institution CAD fees, transcript routing, and IRCC PAL + study permits.',
    sections: [
      {
        headingEn: 'British Columbia’s provincial post-secondary application hub (educationplannerbc.ca)',
        bodyEn:
          '**EducationPlannerBC (EPBC, educationplannerbc.ca)** is the Province of British Columbia’s official common online application platform connecting applicants to BC’s public research universities — including the **University of British Columbia** (`you.ubc.ca`, Vancouver & Okanagan), **Simon Fraser University (SFU)**, **University of Victoria (UVic)**, and **UNBC** — alongside teaching universities (such as KPU, Capilano, VIU, UFV, TRU) and BC public colleges/institutes (such as BCIT, Langara, Douglas, and Camosun).\n\nBecause a few graduate faculties or specialist programs still use institutional portals, confirm on your target BC school’s admissions page before starting.',
        bullets: [
          'Single BC provincial account covering participating public universities, colleges, and institutes',
          'Covers UBC (Vancouver & Okanagan), SFU, UVic, UNBC, KPU, Langara, Douglas, Camosun, and peers',
          'Undergraduate focus — most BC Master’s/PhD programs use separate institutional graduate portals',
        ],
      },
      {
        headingEn: 'Setting up your EPBC Common Profile (PEN vs international applicants)',
        bodyEn:
          'Create one account at **educationplannerbc.ca** to enter your reusable **Common Profile**: legal passport name (matching your passport MRZ character for character), citizenship/immigration status in Canada, contact address, and complete secondary/post-secondary attendance history.\n\nBC high-school students enter their 9-digit **BC Personal Education Number (PEN)** for electronic Ministry transcript linkage, whereas out-of-province and international secondary applicants leave PEN blank unless they previously studied in a BC school.',
        bullets: [
          'Match your legal name and birth date exactly to your passport for later Letter of Acceptance / IRCC alignment',
          'Enter BC PEN only if you attended a British Columbia K–12 or offshore BC-certified school',
          'Reuse one saved academic history across every BC institution you add',
        ],
      },
      {
        headingEn: 'Institution-specific questions (such as UBC’s Personal Profile) and separate CAD fees',
        bodyEn:
          'Unlike Ontario’s OUAC (which bundles multiple choices into a base fee), EducationPlannerBC forwards each application **individually** as you check out per institution: you select an institution, pick its campus/degree choice(s) (for example first- and second-choice degrees at UBC on `you.ubc.ca/applying-ubc/`), complete institution-specific sections such as **UBC’s Personal Profile** essays or SFU/UVic supplemental questions, and pay that institution’s non-refundable CAD international application fee.\n\nBecause UBC’s main undergraduate deadline (historically mid-January, earlier for Major Entrance Scholarship consideration) closes months before rolling college diplomas, submit each institution ahead of its own deadline.',
        bullets: [
          'Each BC institution charges its own CAD international vs domestic application fee at EPBC checkout',
          'Selective faculties (such as UBC Vancouver/Okanagan or SFU Beedie) embed supplemental essays/profiles',
          'You can submit and pay for UBC in December/January and add another BC institution later from the same account',
        ],
      },
      {
        headingEn: 'Activating campus student IDs (CWL / goSFU / NetLink) to send transcripts and IELTS/TOEFL',
        bodyEn:
          'Submitting on EducationPlannerBC does **not** upload your final official transcripts or IELTS/TOEFL score reports by itself. Within days of EPBC submission, each BC university emails your institutional student number and portal login (for example UBC’s Campus-Wide Login / Applicant Service Centre, SFU’s goSFU, or UVic’s NetLink) listing your personalised To-Do document checklist, self-reported grade windows, and official board/ETS/IELTS electronic delivery codes.\n\nAccepting an offer and paying the tuition deposit generates your official **Letter of Acceptance (LOA)**.',
        bullets: [
          'Watch your email after EPBC checkout to activate each institution’s applicant portal',
          'Transmit official IELTS/TOEFL/PTE scores and high-school transcripts directly to each BC university as instructed',
          'Pay the acceptance deposit by the offer deadline to receive your official LOA (and PAL where applicable)',
        ],
      },
      {
        headingEn: 'BC Provincial Attestation Letter (PAL) and federal IRCC study permit (canada.ca)',
        bodyEn:
          'An EPBC admission offer is provincial/institutional only; studying in Canada longer than six months requires a federal **Study Permit** from **Immigration, Refugees and Citizenship Canada (IRCC, canada.ca)**. Under current Canadian federal study-permit caps, most international undergraduate and college applicants (plus many graduate applicants under updated IRCC rules) must also include a **British Columbia Provincial Attestation Letter (PAL)** issued through their Designated Learning Institution (DLI) after deposit payment.\n\nThis is general factual information, not immigration advice; IRCC PAL exemptions, GIC/proof-of-funds rules, and PGWP-eligible CIP program lists change frequently — verify every detail on **canada.ca** before acting.',
        bullets: [
          'Confirm your BC school’s Designated Learning Institution (DLI) number and PGWP eligibility on canada.ca',
          'Obtain your BC Provincial Attestation Letter (PAL) from the admitting institution alongside your LOA',
          'Verify current IRCC financial-support thresholds and study-permit rules directly on canada.ca',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does one EducationPlannerBC fee cover multiple BC universities?',
        answerEn:
          'No — while one EPBC account lets you reuse your profile across UBC, SFU, UVic, and BC colleges, each institution charges its own separate CAD application fee when you submit its application.',
      },
      {
        questionEn: 'Do I write UBC’s Personal Profile inside EducationPlannerBC?',
        answerEn:
          'Yes — when you select UBC on educationplannerbc.ca, UBC’s institution-specific application module includes your first/second program choices and Personal Profile short-essay questions (details on you.ubc.ca/applying-ubc/).',
      },
      {
        questionEn: 'Where do I upload transcripts and IELTS/TOEFL scores after submitting EPBC?',
        answerEn:
          'After EPBC forwards your application, each BC university emails login instructions for its own applicant portal (such as UBC’s Applicant Service Centre or SFU’s goSFU) telling you how to upload scans and send official board/test-centre reports.',
      },
      {
        questionEn: 'How do I get a British Columbia Provincial Attestation Letter (PAL) for my study permit?',
        answerEn:
          'Students do not apply directly to the BC government for a PAL: after you accept your offer and pay the required deposit at a BC Designated Learning Institution, the institution requests and issues the BC PAL to attach to your IRCC study-permit application. Verify current PAL rules on canada.ca.',
      },
      {
        questionEn: 'How does EducationPlannerBC differ from ApplyAlberta and Ontario’s OUAC?',
        answerEn:
          'EducationPlannerBC serves British Columbia public post-secondary institutions only; ApplyAlberta serves Alberta institutions, and OUAC serves Ontario universities. Each province operates an independent portal.',
      },
    ],
  },

  'biology-and-life-sciences-degrees-in-canada': {
    descriptionEn:
      'Four-year BSc Honours Biology, Biochemistry, Microbiology, and Life Sciences in Canada — Year 1 gateway cohorts, honours thesis labs, Science Co-op work permits (IRCC), and post-BSc tracks.',
    sections: [
      {
        headingEn: 'Gateway Year 1 Life Sciences vs direct-entry BSc majors at Canadian universities',
        bodyEn:
          'Undergraduate biological education across Canadian public universities (`univcan.ca`) is typically structured as a **four-year, 120-credit Bachelor of Science (BSc / Honours BSc)** (or three-year 90-credit general BSc; four years in Québec after CEGEP, or three years with CEGEP/IB/A-Level advanced standing). Many large faculties admit first-year students into a broad **Life Sciences or Faculty of Science gateway** covering two semesters of introductory biology, general/organic chemistry, calculus, and physics before competitive Year 2 admission into specialised majors.\n\nPopular upper-year streams include Molecular Genetics, Biochemistry, Microbiology & Immunology, Cell & Systems Biology, Neuroscience, Physiology, Pharmacology, Marine Biology, and Ecology & Evolutionary Biology.',
      },
      {
        headingEn: 'Wet-lab practicals, field stations, and fourth-year Honours thesis projects',
        bodyEn:
          'Canadian BSc curricula pair weekly three-hour wet-lab sessions — sterile cell/bacterial culture, gel electrophoresis, PCR, spectrophotometry, histological microscopy, and R/Python biostatistics — with summer marine or boreal ecology field courses on coastal/mountain campuses.\n\nStudents targeting MSc/PhD graduate schools or research careers typically pursue the **Honours BSc** track, culminating in a two-semester **4th-year undergraduate Honours research thesis** inside a professor’s NSERC- or CIHR-funded laboratory (often subject to minimum 3rd-year GPA thresholds).',
        bullets: [
          'Core Year 1–2 wet labs in molecular genetics, organic/analytical chemistry, microbiology, and biostatistics',
          'Field-station courses in marine, freshwater, conservation, and boreal ecology',
          'Competitive Year 4 Honours research thesis under direct faculty lab supervision',
          'Summer undergraduate research awards or work-study lab assistantships (check citizenship/eligibility rules per award)',
        ],
      },
      {
        headingEn: 'Grade 12 Calculus, Chemistry, and Biology prerequisites plus IELTS/TOEFL',
        bodyEn:
          'Check Grade 12 prerequisites closely: almost every Canadian BSc Life Sciences faculty mandates **Grade 12 Calculus/Pre-Calculus Mathematics** and **Grade 12 Chemistry** alongside **Biology** (and often Grade 11/12 Physics) — missing senior Chemistry or Calculus can block admission even with high Biology marks.\n\nInternational applicants submit official **IELTS Academic**, **TOEFL iBT**, **PTE Academic**, **CAEL**, or **Duolingo** scores per institutional minimums; confirm exact board-specific prerequisites on each university’s admissions website.',
      },
      {
        headingEn: 'Science Co-op alternating terms and IRCC Co-op Work Permit rules (canada.ca)',
        bodyEn:
          'Many Canadian universities (such as Waterloo, UBC, SFU, UVic, Ottawa, Dalhousie, McMaster, and Toronto Scarborough) run structured **Science Co-op** streams adding 12–20 months of paid alternating four- or eight-month work terms in biotech, pharmaceutical QC, hospital research institutes, agri-food, or government labs (extending total graduation time to ~4.5–5 years).\n\nUnder **IRCC (`canada.ca/.../work/intern.html`)** rules, international students whose Canadian DLI curriculum requires a work placement or Co-op term must hold a valid **Co-op / Intern Work Permit** alongside their Study Permit before starting any placement. This is general factual information, not immigration advice — verify current IRCC Co-op and PGWP rules on **canada.ca**.',
      },
      {
        headingEn: 'Research/biotech roles, Job Bank context, and reality checks on Canadian MD/DDS seats',
        bodyEn:
          'BSc Life Sciences graduates enter clinical-trial coordination, biotech/biomanufacturing QA/QC, environmental consulting, public-health analytics, or funded **MSc/PhD** research (explore occupation trends neutrally on the Government of Canada’s **Job Bank, jobbank.gc.ca**).\n\nImportant international-applicant reality check: while domestic Canadian BSc graduates frequently apply to post-bachelor **MD (Medicine)** or **DDS/DMD (Dentistry)** schools, the vast majority of Canadian medical schools restrict seats strictly to **Canadian citizens and permanent residents** (with tiny supernumerary international quotas at only a handful of faculties). Verify professional-school citizenship rules directly on official faculty pages before using a Canadian BSc as a "pre-med" plan.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students enter Canadian MD medical schools easily after a Canadian BSc?',
        answerEn:
          'Be very careful: most Canadian MD schools accept applications only from Canadian citizens and permanent residents, with extremely few seats open to international study-permit holders nationwide. Always check citizenship eligibility on each medical faculty’s official website first.',
      },
      {
        questionEn: 'Why do Canadian Biology degrees require Grade 12 Chemistry and Calculus?',
        answerEn:
          'First-year Canadian BSc Life Sciences curricula include mandatory university general/organic chemistry and calculus for life sciences, so senior high-school Chemistry and Mathematics are strict entry prerequisites alongside Biology.',
      },
      {
        questionEn: 'How long is a Co-op Honours BSc in Biology in Canada?',
        answerEn:
          'A standard Honours BSc spans four academic years (three in Québec post-CEGEP), while adding 3–5 paid Science Co-op work terms typically extends completion to 4.5 or 5 years.',
      },
      {
        questionEn: 'Do international Science Co-op students need a separate IRCC permit?',
        answerEn:
          'Yes — IRCC requires international students completing mandatory Co-op or internship terms to hold a Co-op Work Permit in addition to their Study Permit (canada.ca). Confirm current application timing with your university’s Co-op office.',
      },
      {
        questionEn: 'What is the difference between a 3-year General BSc and a 4-year Honours BSc in Canada?',
        answerEn:
          'A 4-year Honours BSc (120 credits) includes advanced 400-level seminars and often a supervised research thesis required by most MSc/PhD graduate schools, whereas a 3-year BSc (90 credits) is shorter and generally does not meet direct MSc research entry.',
      },
    ],
  },

  'studying-in-british-columbia-guide': {
    descriptionEn:
      'Studying in British Columbia (BC), Canada — Research universities vs BC Transfer System (bctransferguide.ca) colleges, Metro Vancouver vs Victoria/Okanagan/Interior climates & housing, MSP health cover, and IRCC PAL/study permits.',
    sections: [
      {
        headingEn: 'Canada’s Pacific gateway: Metro Vancouver, Vancouver Island, Okanagan, and Northern BC',
        bodyEn:
          'British Columbia (BC) spans distinct campus regions from **Metro Vancouver** (Vancouver, Burnaby, Surrey, New Westminster, Richmond, North Vancouver) and **Vancouver Island** (Victoria, Nanaimo) across the **Thompson-Okanagan** (Kelowna, Kamloops) to **Northern BC** (Prince George).\n\nCompare institutions on programme accreditation, PGWP eligibility (`canada.ca`), campus region, and full multi-year CAD budgets rather than city scenery alone.',
      },
      {
        headingEn: 'Research/teaching universities and the BC Transfer System (bctransferguide.ca)',
        bodyEn:
          'BC’s public post-secondary network combines four research universities (**UBC** Vancouver/Okanagan, **SFU**, **UVic**, **UNBC**), teaching-intensive/polytechnic universities (**KPU**, **Capilano**, **VIU**, **UFV**, **TRU**, **Emily Carr**, **BCIT**), and public community colleges (**Langara**, **Douglas**, **Camosun**, **Okanagan College**, **College of New Caledonia**).\n\nA signature institution of the province is the **BC Transfer System (`bctransferguide.ca`)**, managed by BCCAT: published course-to-course articulation agreements allow students to take accredited Year 1–2 university-transfer credits at a participating BC college and apply competitively to transfer into Year 3 at UBC, SFU, or UVic (transfer admission remains GPA-competitive, never automatic). Attribute any QS, THE, or Maclean’s ranking to its publisher.',
        bullets: [
          'Research universities (UBC, SFU, UVic, UNBC) + applied polytechnics/teaching universities (BCIT, KPU, TRU, VIU)',
          'Course-by-course articulation published officially on bctransferguide.ca (BCCAT)',
          'Verify whether public vs private BC institutions qualify for IRCC Post-Graduation Work Permits on canada.ca',
        ],
      },
      {
        headingEn: 'Coastal temperate rainforest (Vancouver/Victoria) vs snowy Okanagan & Northern BC',
        bodyEn:
          'BC does **not** have a single climate: coastal **Vancouver and Victoria** experience mild, wet Pacific winters (heavy autumn/winter rain, occasional slushy snow, temperatures rarely far below freezing) with U-Pass BC transit access on SkyTrain/SeaBus/BC Transit, whereas **Kelowna, Kamloops, and especially Prince George** sit inland with genuine sub-zero Canadian winter snow requiring insulated winter gear.',
      },
      {
        headingEn: 'Metro Vancouver housing costs, BC MSP health fee, and IRCC proof-of-funds',
        bodyEn:
          'Housing in **Metro Vancouver** and **Victoria** ranks among the tightest and costliest rental markets in Canada, whereas smaller interior/northern BC cities can differ — always build a city-specific CAD budget using official university housing/tuition pages.\n\nInclude two BC-specific items in your budget: (1) British Columbia charges international study-permit holders a monthly **BC Medical Services Plan (MSP)** health-care coverage fee (plus private temporary bridge insurance during the initial ~3-month MSP waiting period), and (2) **IRCC (`canada.ca`)** enforces federal financial proof-of-funds minimums on top of first-year tuition and travel.',
      },
      {
        headingEn: 'Provincial admission (EPBC + BC PAL) vs federal IRCC Study Permit',
        bodyEn:
          'This is general factual information, not immigration advice. Admission is decided provincially by each BC institution (often via **educationplannerbc.ca**), whereas permission to enter and study in Canada is decided federally by **IRCC (`canada.ca`)**.\n\nUnder federal allocation caps, most international study-permit applicants to BC institutions require a **British Columbia Provincial Attestation Letter (PAL)** issued through their admitting BC Designated Learning Institution alongside their Letter of Acceptance. Rules change frequently — verify current DLI, PAL, work-hour, and PGWP rules directly on **canada.ca** before paying deposits.',
        bullets: [
          'Step 1 (Provincial/Institutional): Apply via educationplannerbc.ca / school portal → obtain LOA + BC PAL',
          'Step 2 (Federal): Lodge IRCC Study Permit on canada.ca with LOA, BC PAL, biometrics, and proof of funds',
          'Check IRCC’s DLI list on canada.ca to confirm PGWP eligibility before choosing any BC college',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the BC Transfer Guide (bctransferguide.ca) work?',
        answerEn:
          'Run by the BC Council on Admissions & Transfer (BCCAT), bctransferguide.ca shows official course-by-course credit equivalencies across BC public colleges and universities; however, transferring into a destination university like UBC or SFU still requires meeting competitive transfer GPA cut-offs.',
      },
      {
        questionEn: 'Do international students in British Columbia get provincial health coverage?',
        answerEn:
          'Study-permit holders residing in BC for six months or longer must enrol in BC’s Medical Services Plan (MSP), which carries a monthly international-student health fee after an initial waiting period covered by temporary private/campus insurance. Verify current BC MSP rates officially.',
      },
      {
        questionEn: 'Is winter weather the same in Vancouver, Kelowna, and Prince George?',
        answerEn:
          'No — coastal Vancouver and Victoria have mild, rainy winters, whereas interior Kelowna/Kamloops and northern Prince George experience cold, snowy continental winters.',
      },
      {
        questionEn: 'Does every private college in British Columbia qualify for a Post-Graduation Work Permit (PGWP)?',
        answerEn:
          'No — holding a DLI number lets a school host study-permit students, but many private colleges and non-degree programs are NOT PGWP-eligible, and IRCC added field-of-study rules for non-degree routes. Always check IRCC’s official DLI/PGWP table on canada.ca before applying.',
      },
    ],
  },

  // ── United States (1 guide) ───────────────────────────────────────────────
  'us-f1-student-visa-guide': {
    descriptionEn:
      'US F-1 academic student visa factual overview — SEVP-certified Form I-20, I-901 SEVIS fee (studyinthestates.dhs.gov), Form DS-160 & consular interviews (travel.state.gov), and status compliance.',
    sections: [
      {
        headingEn: 'Scope of the F-1 nonimmigrant academic student classification',
        bodyEn:
          'The **F-1 nonimmigrant visa** (`travel.state.gov`) is the standard United States entry classification for international students admitted to a **full course of academic study** at an accredited US college, university, conservatory, or academic language-training program certified by the Department of Homeland Security’s **Student and Exchange Visitor Program (SEVP, studyinthestates.dhs.gov)** (vocational/non-academic technical programs use M-1, and sponsored exchange visitors use J-1).\n\nUS immigration statutes, SEVIS fees, and consular procedures change periodically — confirm every current rule on official `.gov` websites before acting.',
      },
      {
        headingEn: 'Form I-20, I-901 SEVIS fee, DS-160 filing, and US embassy interview',
        bodyEn:
          'The F-1 process starts only **after** you accept an offer at an SEVP-certified US institution and submit financial documentation covering at least first-year Cost of Attendance, prompting your school’s **Designated School Official (DSO)** to issue **Form I-20 (Certificate of Eligibility for Nonimmigrant Student Status)** bearing your unique SEVIS ID.\n\nWith your Form I-20 in hand, you pay the federal **I-901 SEVIS Fee** (`fmjfee.com` linked via `studyinthestates.dhs.gov`), complete the online **Form DS-160** Nonimmigrant Visa Application, pay the Machine Readable Visa (MRV) application fee, and attend an in-person visa interview at a US Embassy or Consulate (new F-1 visas may be issued up to 365 days before the I-20 program start date, while initial US port-of-entry admission is permitted no more than **30 days** before that start date).',
        bullets: [
          'Receive SEVIS Form I-20 signed by your SEVP-certified university’s Designated School Official (DSO)',
          'Pay the mandatory DHS I-901 SEVIS Fee on your SEVIS ID prior to your consular appointment',
          'Submit Form DS-160 online, pay the MRV visa fee, and attend your US Embassy / Consulate F-1 interview',
          'Enter the United States no earlier than 30 days before the program start date printed on Form I-20',
        ],
      },
      {
        headingEn: 'Authoritative .gov portals: Department of State and DHS Study in the States',
        bodyEn:
          'Two federal `.gov` domains govern F-1 students: the **U.S. Department of State (`travel.state.gov`)** for DS-160 filing, MRV/reciprocity fees, embassy appointment wait times, and visa issuance; and **U.S. Department of Homeland Security (`studyinthestates.dhs.gov`)** for SEVP school certification, Form I-20/SEVIS rules, full-course-of-study maintenance, on-campus work limits, and **CPT / OPT** practical-training regulations.\n\nRely strictly on `.gov` pages and your university’s DSO / international student office rather than commercial agents.',
      },
      {
        headingEn: 'Nonimmigrant-intent adjudication, status maintenance, and non-advice notice',
        bodyEn:
          'Under US immigration law (INA), F-1 visa issuance is adjudicated individually by a US consular officer assessing bona fide academic plans, financial sufficiency, and nonimmigrant ties; border admission and `I-94` ("D/S" Duration of Status) entry are separately determined by **U.S. Customs and Border Protection (CBP)**. No third party can guarantee an F-1 visa.\n\nThis page provides neutral factual information only, never legal or immigration advice — consult official `.gov` sources and a licensed US immigration attorney or your school’s DSO for case-specific questions.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between Form I-20, the I-901 SEVIS fee, and the F-1 visa stamp?',
        answerEn:
          'Form I-20 is the SEVIS eligibility certificate issued by your US university’s DSO; the I-901 SEVIS fee funds DHS’s student-tracking system; and the F-1 visa foil placed in your passport by a US Embassy/Consulate allows you to travel to a US port of entry and request F-1 student admission (confirm on studyinthestates.dhs.gov and travel.state.gov).',
      },
      {
        questionEn: 'How early can a new F-1 student apply for the visa vs enter the United States?',
        answerEn:
          'Per travel.state.gov, embassies can issue new F-1 visas up to 365 days ahead of your Form I-20 start date, whereas DHS rules allow initial F-1 entry into the United States no earlier than 30 days before the program start date.',
      },
      {
        questionEn: 'Can an education consultant guarantee US F-1 visa approval?',
        answerEn:
          'No — F-1 interviews are adjudicated solely by US Department of State consular officers under US law. Verify all current requirements directly on travel.state.gov and studyinthestates.dhs.gov.',
      },
    ],
  },
};
