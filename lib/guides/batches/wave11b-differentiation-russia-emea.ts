import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 11B (2026-12-07) — Russia & CIS, Middle East, Europe & UK/Ireland same-region 0.37–0.39 overlap differentiation (40 guides).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE11B_RUSSIA_EMEA_PATCHES: Record<string, GuideDifferentiationPatch> = {
  'converting-a-gulf-student-visa-to-a-work-permit': {
    descriptionEn:
      'Transitioning from university-sponsored student residency to employer-sponsored work residency across UAE (MOHRE/ICP), Saudi Arabia (Qiwa/Iqama), Qatar (Hukoomi), Oman (ROP), Bahrain (LMRA) & Kuwait.',
    sections: [
      {
        headingEn: 'Student-residence cancellation + fresh employment-residence issuance across the GCC',
        bodyEn:
          'In none of the six Gulf Cooperation Council states does a university-sponsored student permit automatically roll over into open employment rights upon graduation. Moving onto a local payroll means **cancelling (or status-changing) your educational residence** and issuing a **new employment-based residence** tied to a licensed local sponsor: a MOHRE work permit + ICP residence visa & Emirates ID in the **UAE** (**u.ae**), a labour contract + **Iqama** in **Saudi Arabia** (**my.gov.sa/en/services/116997**), a work residence permit in **Qatar** (**hukoomi.gov.qa**), labour clearance + **Royal Oman Police** employment visa in **Oman** (**rop.gov.om/english/Visas.aspx**), an **LMRA** work permit in **Bahrain**, or a **PAM + MOI** residency in **Kuwait**.\n\nRules change frequently — this is general information, not immigration advice; verify active status-change procedures on the official government portal of that GCC state before acting.',
      },
      {
        headingEn: 'Licensed corporate PRO filing vs graduate document readiness',
        bodyEn:
          'Standard private- and public-sector hiring across the Gulf is **employer-led**: your hiring company’s HR/PRO department submits the establishment quota check, labour-contract registration, and entry/status-change permit, while you supply attested degree transcripts, medical fitness screening, and biometric ID enrollment.\n\nGraduates cannot lodge an ordinary corporate work permit unilaterally (distinct self-sponsored or freelance categories, such as UAE Green/Golden or freelance permits, operate under separate statutory criteria).',
        bullets: [
          'Obtain a written offer confirming the hiring entity holds valid labour-quota capacity to sponsor your residency',
          'Clarify with both your university visa desk and new HR whether an in-country status change applies or exit/re-entry is needed',
          'Initiate degree attestation / ministry equivalency immediately after Senate conferral so labour-skill-tier classification is not delayed',
          'Complete government medical-fitness blood/chest-X-ray screening and national biometric ID capture when scheduled',
        ],
      },
      {
        headingEn: 'Authority-by-authority transition chain across the six Gulf states',
        bodyEn:
          'Each GCC jurisdiction splits labour-ministry approval from interior/identity card issuance: in the **UAE**, **MOHRE** (or the relevant Dubai/Abu Dhabi free-zone authority) approves the work permit before **ICP / GDRFA** cancels the university file and issues the work residence + Emirates ID (**u.ae**). In **Saudi Arabia**, employer contract registration links to **Iqama** issuance on **my.gov.sa**.\n\nIn **Qatar**, employers file through **Ministry of Labour / Ministry of Interior (Hukoomi)** channels; in **Oman**, employers obtain Ministry of Labour clearance prior to **Royal Oman Police** residence stamping (**rop.gov.om**); in **Bahrain**, **LMRA** handles work permits alongside NPRA residency; and in **Kuwait**, **PAM** + Ministry of Interior process Article 18 transfers/issuance. Every step depends on establishment compliance — zero approval is automatic.',
      },
      {
        headingEn: 'Post-cancellation grace days, overstay fines & bridging the graduation gap',
        bodyEn:
          'When your university cancels your student sponsorship after final exams or graduation, a strict **statutory grace countdown** begins (varying by GCC country and permit subcategory on **u.ae**, **my.gov.sa**, **hukoomi.gov.qa**, and **rop.gov.om**) within which your new employer must lodge an in-country status change or you must depart the country to avoid daily overstay penalties.\n\nCoordinate exact student-visa cancellation dates with your university’s student-affairs office so cancellation aligns cleanly with your employer’s work-permit quota approval.',
        bullets: [
          'Ask your university visa officer the exact calendar date your student file will be cancelled',
          'Verify the current post-cancellation grace-day allowance and daily overstay fine table on the official .gov portal',
          'Do not travel internationally mid-status-change unless HR confirms your entry/residence state allows travel',
          'Check regulated-profession licensing (health, engineering, teaching, accounting) separately from work-visa sponsorship',
        ],
      },
      {
        headingEn: 'Graduate document packet & scam-avoidance rules',
        bodyEn:
          'Have your graduation packet assembled before final semester ends, and **never pay recruitment brokers** claiming paid "open work visas" or Azza/free-visa sponsorships — under GCC labour law, statutory work-permit and residency-issuance fees belong to the sponsoring employer process on official government channels.',
        bullets: [
          'Passport with at least 6+ months validity + university student-visa cancellation paper',
          'Conferred degree parchment + transcript carrying required Ministry of Higher Education / MOFA attestations',
          'Countersigned ministry/free-zone employment offer & contract',
          'Government-centre medical fitness clearance, biometric fingerprints & national ID application',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does graduating from a UAE, Qatari, or Saudi university automatically convert my student residency to a work permit?',
        answerEn:
          'No — educational residency and employment residency are legally separate across all six GCC states; your student sponsorship is closed and your hiring employer applies for a new work permit and employment residence (verify on u.ae, my.gov.sa, hukoomi.gov.qa, or rop.gov.om).',
      },
      {
        questionEn: 'Can a new graduate self-apply for a standard GCC work permit without an employer?',
        answerEn:
          'Not for standard corporate employment — only a registered establishment sponsors ordinary work permits, though selected states (notably the UAE on u.ae) publish separate freelance, job-seeker, or Golden/Green self-sponsored categories with distinct criteria.',
      },
      {
        questionEn: 'Can I switch from student status to employer status without flying home?',
        answerEn:
          'Several GCC jurisdictions (such as the UAE via ICP/GDRFA in-country status change) allow onshore switching for eligible visas, while specific free-zone/mainland or country rules may require exit and re-entry — confirm with HR and the official immigration portal.',
      },
      {
        questionEn: 'Why must I coordinate student-visa cancellation dates with my university?',
        answerEn:
          'Cancelling your student residence starts a fixed statutory grace window before daily overstay fines accrue, so aligning cancellation with your employer’s ready-to-file work-permit approval prevents status gaps.',
      },
      {
        questionEn: 'Is it lawful for an intermediary to sell an "open Gulf work visa" to a graduate?',
        answerEn:
          'No — paying intermediaries for "free/open" sponsorship violates GCC labour and residency statutes; accept sponsorship solely from your genuine employing establishment via official government portals.',
      },
    ],
  },

  'cost-of-studying-in-europe-by-country': {
    descriptionEn:
      'Country-by-country study budget mechanics across Europe: German Semesterbeitrag vs Baden-Württemberg non-EU fees (daad.de), French Campus France differentiated rates, Dutch Nuffic institutional fees, and Swedish SEK tuition.',
    sections: [
      {
        headingEn: 'Four structural drivers of European university budgets',
        bodyEn:
          'Across continental Europe, total annual study outlays swing dramatically depending on four statutory variables: (1) **destination country**, (2) **public state university vs private business/grande école**, (3) **EU/EEA/Swiss citizenship vs non-EU/EEA third-country nationality**, and (4) **capital/metropolitan rent vs university-town housing**.\n\nBecause ministries and university senates revise EUR, SEK, DKK, NOK, and CHF schedules annually, use the structural map below alongside live figures on **daad.de**, **campusfrance.org**, **studyinnl.org**, and **universityadmissions.se**.',
      },
      {
        headingEn: 'Keeping campus charges separate from municipal living & blocked-account floors',
        bodyEn:
          'Model every European destination across three distinct ledgers rather than one blended total: institutional charges (tuition or semester administrative contributions), monthly city living costs (student Studierendenwerk / CROUS / SSH dormitories vs private market rent, statutory health insurance, groceries, transit), and immigration proof-of-funds thresholds required upfront for a non-EU national study visa.',
        bullets: [
          'Academic charges — zero-tuition Semesterbeitrag, regulated public tariffs, or full non-EU institutional tuition',
          'Monthly municipal living — rent + utilities, mandatory student health cover, groceries & transit',
          'Upfront immigration proof — German Sperrkonto / Dutch IND / Swedish Migrationsverket monthly solvency norms',
        ],
      },
      {
        headingEn: 'Germany: public Semesterbeitrag vs Baden-Württemberg non-EU fees (daad.de)',
        bodyEn:
          'Across 15 of Germany’s 16 federal Länder, state-funded public universities charge **zero undergraduate and consecutive Master’s tuition** to domestic and non-EU international students alike, billing only a per-semester **Semesterbeitrag** (Studierendenwerk, student union, and often a regional Deutschlandsemesterticket transit pass) (**daad.de/en/studying-in-germany/living-in-germany/finances/**).\n\nWatch specific statutory exceptions: public universities in **Baden-Württemberg** (and selected Bavarian institutions exercising autonomous non-EU fee clauses under the Bavarian Higher Education Innovation Act, plus non-consecutive executive Master’s and private universities) charge per-semester tuition to non-EU/EEA nationals — verify your exact campus fee page AND Germany’s annual blocked-account (Sperrkonto) living figure on daad.de.',
      },
      {
        headingEn: 'France (Campus France), the Netherlands (Nuffic) & Sweden/Nordics compared',
        bodyEn:
          'Outside Germany, Western and Northern European public systems split sharply by EU/EEA nationality:\n\nIn **France** (**campusfrance.org/en/tuition-fees-France**), public universities charge low state-regulated rates to EU/EEA students and higher **differentiated registration fees** (droits différenciés) to non-EU entrants (unless granted a partial institutional/embassy exemption), while private grandes écoles set independent market tuition. In **the Netherlands** (**studyinnl.org/finances**), EU/EEA students pay the Dutch **statutory tuition fee** (wettelijk collegegeld) whereas non-EU/EEA students pay substantially higher **institutional tuition** (instellingscollegegeld). In **Sweden** (**universityadmissions.se/en/fees-scholarships-residence-permit/**) and across Finland, Denmark, and Norway, EU/EEA/Swiss citizens study tuition-free at public institutions while non-EU/EEA entrants pay per-programme SEK/EUR/DKK/NOK tuition.',
        bullets: [
          'France (campusfrance.org): state-regulated EU rates vs non-EU differentiated public fees (check campus exemptions); grandes écoles separate',
          'Netherlands (studyinnl.org): statutory wettelijk rate (EU/EEA) vs higher instellingscollegegeld (non-EU/EEA)',
          'Sweden & Nordics (universityadmissions.se): SEK/EUR/DKK/NOK programme tuition + application fee for non-EU/EEA; tuition-free for EU/EEA/Swiss',
        ],
      },
      {
        headingEn: 'Step-by-step multi-currency European budget check',
        bodyEn:
          'Compare shortlisted European degrees by checking: (1) exact non-EU vs EU annual tuition + semester fees on the university’s official webpage, (2) the national immigration authority’s current 12-month living-funds figure (**daad.de**, **campusfrance.org**, **studyinnl.org**, **universityadmissions.se**), and (3) real student-housing waitlists (for example Room.nl in Dutch cities or Studierendenwerk queues in Munich/Berlin).\n\nNote that QS or THE academic rankings bear zero relationship to European public tuition — major German or French public research universities frequently cost a fraction of unranked private colleges. Rules and statutory subsistence thresholds change annually — this is general information, not financial or immigration advice; verify current tuition and visa proof-of-funds figures on official university and national immigration websites before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do "tuition-free" German public universities mean studying in Germany costs nothing?',
        answerEn:
          'No — even where tuition is EUR 0, every student pays a per-semester Semesterbeitrag, Baden-Württemberg (and selected Bavarian campuses) charge non-EU tuition, and non-EU visa applicants must fund full annual living expenses (commonly in a blocked account — verify current EUR amounts on daad.de).',
      },
      {
        questionEn: 'Why do European cost estimates vary so widely across websites?',
        answerEn:
          'Because Europe spans multiple currencies (EUR, SEK, DKK, NOK, CHF, PLN, CZK, HUF), sharp EU vs non-EU fee splits, and major rent gaps between capitals (Amsterdam, Paris, Stockholm, Munich) and regional university towns — always check live official portals.',
      },
      {
        questionEn: 'What is the difference between Dutch statutory tuition and institutional tuition?',
        answerEn:
          'Per studyinnl.org/finances, Dutch law sets one nationwide statutory tuition rate for eligible EU/EEA/Swiss students, whereas universities set their own higher institutional rates by faculty for non-EU/EEA students.',
      },
      {
        questionEn: 'In which European countries do living expenses outweigh tuition?',
        answerEn:
          'In low-tuition public systems (such as most German federal states or partially exempted French public universities), rent, health insurance, and food form the overwhelming share of your multi-year outlay, whereas in Dutch or Nordic non-EU tracks both tuition and rent are substantial.',
      },
    ],
  },

  'denmark-university-application-portal-and-admission-explained': {
    descriptionEn:
      'Danish university admissions (studyindenmark.dk): optagelse.dk (15 March noon CET non-Danish/Quota 2 cut-off) vs direct Master’s portals, Kvote 1 vs Kvote 2, Danish Levels A/B/C, and SIRI ST1 permits (nyidanmark.dk).',
    sections: [
      {
        headingEn: 'Bachelor’s optagelse.dk vs direct university Master’s portals in Denmark',
        bodyEn:
          'Danish higher-education admissions (**studyindenmark.dk**) split cleanly by degree cycle. Undergraduate applicants to **Bachelor’s, Professional Bachelor’s, and AP Degree** programmes apply centrally via the Ministry’s national portal **optagelse.dk** (generating signature/verification pages per institution).\n\nApplicants to **two-year Master’s (kandidat) programmes** bypass optagelse.dk and submit directly inside each Danish university’s own online application portal (such as DTU, University of Copenhagen, Aarhus, CBS, AAU, SDU, or RUC) — often against **earlier non-EU winter deadlines (commonly mid-January for September intake)** so SIRI residence permits finish in time.',
        bullets: [
          'Undergraduate (Bachelor / Prof. Bachelor / AP): centralized filing via optagelse.dk',
          'Master’s (kandidat): direct online portals per Danish university (non-EU deadlines often fall in January–March)',
          'Verify exact portal and CET timestamp cut-offs on studyindenmark.dk and your target university',
        ],
      },
      {
        headingEn: 'Kvote 1 (GPA rank) vs Kvote 2 (holistic + 15 March noon CET deadline)',
        bodyEn:
          'Danish undergraduate selection on **optagelse.dk** operates two parallel pools: **Quota 1 (Kvote 1)** ranks eligible candidates strictly from highest to lowest converted qualifying grade point average (on Denmark’s 7-point grading scale, -3 to 12), whereas **Quota 2 (Kvote 2)** evaluates institution-defined holistic tests — such as cognitive/academic admission tests (kvote 2-prøve), structured interviews, motivation essays, or documented relevant work/study credits.\n\nCrucially, **all applicants holding non-Danish / international upper-secondary certificates** (and all Quota 2 applicants) face Denmark’s strict **15 March at 12:00 noon CET** national optagelse.dk deadline rather than the 5 July domestic Quota 1 date — verify current-year dates on optagelse.dk.',
        bullets: [
          'Quota 1 (Kvote 1): pure descending converted GPA cut-off (adgangskvotient)',
          'Quota 2 (Kvote 2): university entrance tests, interviews, relevant credits, or holistic screening',
          'International / non-Danish secondary qualifications must submit on optagelse.dk by the early 15 March noon CET deadline',
        ],
      },
      {
        headingEn: 'Danish subject Levels A, B & C plus English A / English B rules',
        bodyEn:
          'Beyond holding an upper-secondary diploma comparable to the Danish gymnasial eksamen (checked against the Danish Agency for Higher Education and Science **International Exam Handbook**), Danish bachelor’s programmes stipulate **specific secondary subjects completed at Danish Level A (highest), Level B (intermediate), or Level C** — measured by instructional hours and syllabus depth (for example **Mathematics A** and **Physics B** for engineering/IT, plus **English B or English A**).\n\nEnglish-taught Bachelor’s and Master’s programmes match **English B** or **English A** against specific IELTS Academic, TOEFL iBT, or Cambridge C1/C2 score thresholds — confirm subject-hour equivalency and English bands on the university’s admission page.',
        bullets: [
          'Upper-secondary comparability + instructional-hour mapping to Danish subject Levels A, B, and C',
          'English-taught courses specify either "English B" or higher "English A" test score equivalents',
          'Master’s (kandidat) entry requires strict ECTS course-by-course alignment between your Bachelor’s and the Danish Master’s',
        ],
      },
      {
        headingEn: 'EU/EEA tuition exemption vs non-EU/EEA DKK/EUR fees & Danish state waivers',
        bodyEn:
          'At Danish public universities and university colleges, **EU/EEA and Swiss citizens** (plus holders of qualifying permanent/family Danish residence statuses defined in Danish law) pay **zero tuition fees**. **Non-EU/EEA citizens** pay annual tuition quoted in DKK or EUR per ECTS/year.\n\nFee-paying non-EU/EEA Master’s applicants at public Danish universities can be considered for a limited pool of **Danish Government Scholarships** (administered directly by each university as full/partial tuition waivers sometimes paired with monthly DKK living grants) — highly competitive and never promised.',
        bullets: [
          'EU/EEA & Swiss citizens: tuition-free public degrees in Denmark',
          'Non-EU/EEA citizens: annual DKK/EUR tuition billed per semester ahead of SIRI permit filing',
          'Check university-administered Danish Government Scholarship deadlines on your target Master’s page',
        ],
      },
      {
        headingEn: 'SIRI ST1 higher-education residence permit on nyidanmark.dk',
        bodyEn:
          'Once a non-EU/EEA applicant accepts an offer and pays first-semester tuition, the Danish university initiates **Part 1 of the ST1 application** with the **Danish Agency for International Recruitment and Integration (SIRI)** (**nyidanmark.dk/en-GB/You-want-to-apply/Study**), after which the student completes **Part 2**, pays the SIRI government case-order fee plus embassy charge, documents self-support funds (where tuition/scholarship does not already exempt), and records biometric features within the statutory window.\n\nRules change frequently — this is general information, not immigration advice; verify active ST1 procedures, limited student work-hour caps, and CPR registration steps on **nyidanmark.dk** before acting.',
        bullets: [
          'Two-part online ST1 form initiated by your Danish university and completed by you on nyidanmark.dk',
          'Biometrics capture required at a Danish diplomatic mission / VFS centre within SIRI’s stated day limit',
          'Verify current SIRI monthly living-fund documentation and student work-hour limits on nyidanmark.dk',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why must international Bachelor’s applicants submit on optagelse.dk in March instead of July?',
        answerEn:
          'Holders of non-Danish upper-secondary diplomas (and all Quota 2 candidates) face Denmark’s earlier 15 March at 12:00 noon CET deadline on optagelse.dk so foreign subject levels (A/B/C) and Quota 2 tests can be assessed; Master’s applicants apply even earlier directly on university portals.',
      },
      {
        questionEn: 'How do Quota 1 and Quota 2 differ at Danish universities?',
        answerEn:
          'Quota 1 allocates seats solely by descending qualifying GPA, whereas Quota 2 allocates seats using institution-specific admission tests (kvote 2-prøve), interviews, or holistic criteria alongside academic prerequisites.',
      },
      {
        questionEn: 'What do "Mathematics A" and "English B" mean on a Danish university course page?',
        answerEn:
          'Denmark grades secondary subject depth as Level A (highest), Level B, and Level C based on upper-secondary teaching hours and syllabus content; English B and English A also map to specific IELTS/TOEFL thresholds.',
      },
      {
        questionEn: 'Who initiates the Danish ST1 student residence permit on nyidanmark.dk?',
        answerEn:
          'Your admitting Danish institution completes Part 1 of the ST1 form (commonly after first-semester tuition payment) and sends you the reference/password to complete Part 2 with SIRI on nyidanmark.dk — verify current immigration steps officially.',
      },
    ],
  },

  'document-attestation-chain-for-gulf-study-step-by-step': {
    descriptionEn:
      'Sequential 4-link attestation chain for non-Hague / consular Gulf academic documents (vs Apostille states): home notary/board → home MOFA → GCC Embassy → host-country MOFA (u.ae / moe.gov.sa), separate from equivalency.',
    sections: [
      {
        headingEn: 'Why stamp sequence governs Gulf consular legalisation (and where Apostille differs)',
        bodyEn:
          'Bringing a secondary-school mark sheet or bachelor’s parchment into a Gulf Cooperation Council (GCC) university or visa portal requires proving **signature-by-signature authenticity**. In traditional consular legalisation (for example for the **UAE** on **u.ae/en/information-and-services/visa-and-emirates-id/certificate-attestation**, Qatar, Kuwait, or non-Apostille bilateral routes), each office verifies **solely the seal immediately preceding it** — skipping Link 2 causes Link 3 to reject the file outright.\n\nNote one vital check before starting: **Saudi Arabia, Oman, and Bahrain** are parties to the **1961 Hague Apostille Convention**, whereas the **UAE, Qatar, and Kuwait** require full **embassy/consular attestation** — always confirm on the destination mission and **moe.gov.sa** / **u.ae** whether your home-to-host corridor uses an Apostille or the four-step consular chain below.',
      },
      {
        headingEn: 'Link 1 — Issuing board / university / state education verification in your home country',
        bodyEn:
          'Every chain begins inside the jurisdiction where the diploma was earned. Before a national foreign ministry touches an educational parchment, many home countries require **primary-issuer or state-level authentication** — for example State Higher Education Department / HRD / SDM or issuing-board verification — confirming the registrar’s signature on the **original diploma and mark sheets** (never laminated; peel lamination off only via official duplicate issuance, as cutting lamination voids certificates).',
      },
      {
        headingEn: 'Link 2 — Home-country Ministry of Foreign Affairs (MOFA / MEA) stamp',
        bodyEn:
          'Once local/state educational verification is affixed, your home country’s **Ministry of Foreign Affairs** (for example India’s MEA, UK FCDO, US Department of State Office of Authentications, or equivalent national foreign ministry) places its national legalisation stamp (or Hague Apostille where both states use the Apostille Convention).\n\nA destination GCC embassy in your home country verifies **this national foreign-ministry seal**, not a local school principal’s signature.',
      },
      {
        headingEn: 'Link 3 — Destination GCC Embassy or Consulate in the issuing country',
        bodyEn:
          'For non-Apostille GCC destinations (such as the **UAE**, **Qatar**, and **Kuwait** — or where consular attestation is requested), the document next goes to the **Embassy or Consulate of that exact GCC state located in the country that issued the certificate** (often routed via authorised VFS/consular attestation centres).\n\nIf you studied in Country A but now live in Country B, the GCC Embassy in Country B generally **cannot** attest a Country A diploma — the stamp must come from the GCC mission accredited to Country A.',
      },
      {
        headingEn: 'Link 4 — Host-country MOFA attestation on arrival (distinct from Ministry Equivalency)',
        bodyEn:
          'After arriving in (or couriering to) the destination Gulf country, the host state’s own **Ministry of Foreign Affairs** (for example UAE MOFA digital/courier attestation via **u.ae**) validates its overseas embassy’s seal so local registrars and immigration portals accept the document.\n\nKeep **Attestation** and **Academic Equivalency** strictly separate: Link 1–4 attestation proves the paper is **genuine**, whereas **Ministry of Education Certificate Equivalency** (such as equalising high-school certificates on **u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates** or **moe.gov.sa**) is a separate academic evaluation confirming your curriculum matches local K–12 or degree standards.',
        bullets: [
          'Link 1 — Issuing board/university + designated state education/notary authentication (issuing country)',
          'Link 2 — Issuing country’s Ministry of Foreign Affairs (MOFA / MEA) legalisation (check Hague Apostille for Saudi/Oman/Bahrain)',
          'Link 3 — Destination GCC Embassy/Consulate in the issuing country (mandatory for UAE, Qatar, Kuwait)',
          'Link 4 — Host-country Ministry of Foreign Affairs counter-attestation inside the Gulf state',
          'Separate track — Host Ministry of Education K–12 / degree Equivalency Certificate where required for enrolment',
        ],
      },
      {
        headingEn: 'Practical rules: never laminate originals, match transcripts & avoid fast-track scams',
        bodyEn:
          'Never laminate original degree parchments or final mark sheets (official stamps must bond to the paper back), ask your university whether **both the degree parchment AND full-year transcripts** require attestation (Qatar in particular frequently demands final transcripts plus an institutional bonafide/mode-of-study letter), and start weeks ahead of intake.\n\nRely strictly on published government/embassy channels (**u.ae**, **moe.gov.sa**, and official consular fee tables) — no courier can bypass a missing Link-2 MOFA stamp. Rules change frequently — this is general information, not legal, consular, or immigration advice; verify current attestation, Hague Apostille, and equivalency procedures on official ministry and consular websites before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why must attestation stamps be applied in the issuing country before flying to the Gulf?',
        answerEn:
          'A host-country Ministry of Foreign Affairs inside the Gulf only counter-attests the seal of its own Embassy in the country where the diploma was issued, and that Embassy in turn requires the issuing country’s MOFA stamp first.',
      },
      {
        questionEn: 'Do all six GCC countries use embassy attestation, or do some accept a Hague Apostille?',
        answerEn:
          'The UAE, Qatar, and Kuwait require consular embassy + host-MOFA attestation, whereas Saudi Arabia, Oman, and Bahrain have acceded to the Hague Apostille Convention — verify exact Apostille vs embassy rules for your home-to-host pair on official ministry/consular sites.',
      },
      {
        questionEn: 'Does a MOFA-attested high-school certificate automatically satisfy UAE or Saudi Equivalency?',
        answerEn:
          'No — MOFA attestation confirms signature authenticity, while K–12 or university Equivalency (e.g. on u.ae or moe.gov.sa) is a separate Ministry of Education academic comparability decision.',
      },
      {
        questionEn: 'What if my original Class 12 or bachelor’s certificate is laminated?',
        answerEn:
          'Attestation ministries and embassies refuse to stamp over plastic lamination and warn against peeling it yourself if doing so tears security fibres; check official board/university duplicate-certificate or authorised delamination instructions early.',
      },
    ],
  },

  'gulf-student-visa-guide-overview': {
    descriptionEn:
      'University-sponsored student residence visas across the 6 GCC states: UAE ICP/GDRFA + Emirates ID (u.ae), Saudi Study in Saudi (studyinsaudi.sa), Qatar Hukoomi educational residence, medical screening, and work limits.',
    sections: [
      {
        headingEn: 'Institutional sponsorship model across UAE, Saudi Arabia, Qatar, Oman, Bahrain & Kuwait',
        bodyEn:
          'Unlike destinations where admitted students lodge an independent consular visa before their school touches immigration, student residence across the six GCC states normally operates under **university sponsorship** (unless a student already resides locally under a parent’s or spouse’s Gulf residence visa): once you accept an unconditional admission offer and pay the required tuition/visa deposit, the **admitting accredited university** initiates your Student Entry Permit inside the host government’s e-immigration system.\n\nStart every step with your admitting university’s Student Visa Office alongside the official government portals (**u.ae**, **studyinsaudi.sa/en**, and **hukoomi.gov.qa**).',
      },
      {
        headingEn: 'Five-step onboarding arc: Entry Permit → Arrival → Medical Fitness → Biometrics → National ID',
        bodyEn:
          'Although portal names and validity lengths (commonly 12-month renewable student residences, plus multi-year Golden/outstanding-student categories where applicable in the UAE) differ by state, onshore activation follows one clear administrative sequence:',
        bullets: [
          'Accept unconditional admission at a ministry/free-zone licensed institution and upload passport scans, white-background photos & fee deposit',
          'University obtains your electronic Student Entry Permit (valid for a fixed entry window) so you can board your flight',
          'Upon arrival, attend a government-designated Medical Fitness Centre (mandatory blood screening & chest X-ray for adult entrants)',
          'Complete biometric fingerprinting with the interior/identity authority and receive your digital/stamped Student Residence Permit',
          'Collect your mandatory National Civil ID card (Emirates ID in UAE; Muqeem/Absher Iqama in Saudi Arabia; QID in Qatar; Civil ID in Oman/Bahrain/Kuwait) needed for SIM cards, bank accounts & leases',
        ],
      },
      {
        headingEn: 'Official government portals to bookmark by GCC destination',
        bodyEn:
          'Verify current medical rules, insurance policies, and entry-permit fees solely on the official state platforms:',
        bullets: [
          'United Arab Emirates: u.ae (Residence visa for studying in the UAE — ICP federal / GDRFA Dubai + Emirates ID)',
          'Saudi Arabia: studyinsaudi.sa/en (Unified Ministry of Education international-student platform + Saudi consular educational visa & Iqama)',
          'Qatar: hukoomi.gov.qa/en/service/apply-for-educational-residence-visa (Ministry of Interior / Qatar Foundation / university sponsorship + QID)',
          'Oman, Bahrain & Kuwait: admitting university’s international affairs office paired with Royal Oman Police, Bahrain NPRA, or Kuwait MOI portals',
        ],
      },
      {
        headingEn: 'Strict rules on off-campus work & dependant sponsorship (not immigration advice)',
        bodyEn:
          'Treat Gulf student visas differently from Canadian, UK, or Australian student visas: across GCC jurisdictions, **ordinary student residence does not confer open off-campus employment rights** — permitted internships, campus assistantships, or UAE MOHRE juvenile/student training permits require explicit statutory permits and university NOCs, and sponsoring family dependants as a student is tightly restricted to specific financial/housing criteria (such as qualifying UAE rules on u.ae).\n\nRules, fees, and medical criteria change frequently — this is general information, not immigration advice; verify every rule on the official GCC government source before acting.',
      },
      {
        headingEn: 'Passport validity, annual renewal windows & cancellation before leaving',
        bodyEn:
          'Ensure your passport carries **at least 6–12 months of remaining validity** ahead of university filing, budget for mandatory campus health insurance and visa/Emirates-ID/QID deposits, and remember **two critical exit rules**: renew 12-month student residences before expiry each academic year, and **formally cancel your university-sponsored student visa** before permanently departing the country after graduation or withdrawal so you do not trigger an absconding/unclosed-residency block.',
        bullets: [
          'Deal exclusively with your accredited university’s visa department and official .gov/.ae/.sa/.qa portals — never paid visa brokers',
          'Keep digital + printed copies of your Entry Permit, health insurance, and Civil ID throughout enrolment',
          'Complete formal student-visa cancellation with your university before final departure or employer status switch',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I apply for a UAE or Qatari student residence visa before choosing a university?',
        answerEn:
          'No — Gulf student residence visas require sponsorship by an accredited admitting institution (unless studying on an existing parent/family residence visa inside that country); check u.ae, studyinsaudi.sa, or hukoomi.gov.qa.',
      },
      {
        questionEn: 'What does the post-arrival Gulf medical fitness test check?',
        answerEn:
          'Adult residence-visa applicants attend an approved government medical fitness clinic after arrival for statutory communicable-disease blood tests and a chest X-ray prior to Emirates ID / QID / Iqama issuance — verify exact country rules officially.',
      },
      {
        questionEn: 'Are international students automatically allowed 20 hours/week of casual work in the Gulf?',
        answerEn:
          'No — unlike Western student visas, GCC student residences generally prohibit unauthorized employment unless an official labour-authority student/training permit and university NOC apply; verify current labour rules on the official government portal.',
      },
      {
        questionEn: 'What happens if I leave the country after graduating without cancelling my Gulf student visa?',
        answerEn:
          'Leaving an institution-sponsored Gulf residence unclosed or staying outside beyond statutory absence limits (often 6 months unless an exemption applies) causes administrative blocks on future GCC visas — always complete formal cancellation with your university.',
      },
    ],
  },

  'high-school-gpa-and-percentage-thresholds-for-gulf-universities': {
    descriptionEn:
      'Secondary-school percentage, CGPA, and STEM/Medical subject minimums across GCC universities: UAE MoE stream/equivalency rules (moe.gov.ae), Saudi Qudurat/Tahsili vs international tracks (studyinsaudi.sa), Qatar & Oman.',
    sections: [
      {
        headingEn: 'Decentralised university cut-offs layered over Ministry equivalency floors',
        bodyEn:
          'Universities across the UAE (**moe.gov.ae/en**), Saudi Arabia (**studyinsaudi.sa/en**), Qatar (**edu.gov.qa/en**), Oman (**moheri.gov.om**), Bahrain, and Kuwait publish **curriculum-specific Grade 12 admission tables** rather than one region-wide percentage.\n\nTwo separate bars interact: first, the host country’s **Ministry of Education secondary-certificate equivalency** rules (confirming subject count, 12-year schooling span, and General vs Advanced science stream status); second, the individual university’s **major-specific minimum percentage or unweighted 4.0 GPA** — which sits noticeably higher for Medicine, Dentistry, Pharmacy, Architecture, Computer Science, and Engineering than for general humanities or business.',
      },
      {
        headingEn: 'Two-part screening: overall Grade 12 aggregate + individual STEM subject floors',
        bodyEn:
          'Clearing a Gulf university’s overall percentage or GPA headline is only half the check. Accredited engineering, computing, architecture, and health faculties routinely enforce **minimum individual marks in prerequisite Grade 12 subjects** alongside the overall average:\n\nEngineering and Computer Science faculties look specifically at **higher-level Mathematics and Physics** (plus Chemistry where required), whereas MBBS/MD, Dental, and Pharmacy colleges scrutinise **Biology, Chemistry, and Physics/Mathematics** — falling 2% short in Grade 12 Physics or Biology can block direct major entry even when your overall five-subject average clears 85%–90%.',
        bullets: [
          'Check BOTH the overall Grade 12 percentage / 4.0 GPA floor AND individual subject minimums',
          'Engineering & Computing: Advanced/HL/Class-12 Mathematics + Physics subject thresholds',
          'Medicine, Dentistry & Pharmacy: high overall aggregate + Biology & Chemistry subject floors',
          'Confirm how your board (CBSE/ISC, British IGCSE+AS/A-Level, American Diploma, IB, or national Tawjihi) is converted',
        ],
      },
      {
        headingEn: 'Why public national universities, US-accredited campuses & UK branches score grades differently',
        bodyEn:
          'Grade formulas vary by institutional model within the same city: **public national universities** (such as federal/state universities on **studyinsaudi.sa**, **edu.gov.qa**, or **moheri.gov.om**) often compute weighted composite indices combining secondary percentages with standardized placement/aptitude scores; **US-style accredited campuses** evaluate Grade 10–12 cumulative GPA plus optional/required SAT or internal math/physics placement tests; and **UK/Australian branch campuses** map CBSE/ISC percentages, A-Level grades, or IB points directly from their home senate’s tariff — offering an accredited **International Foundation Year** where applicants hold 11–12 years of non-aligned curriculum or sit just below direct Year-1 entry.',
      },
      {
        headingEn: 'Pre-application verification checklist across shortlisted GCC majors',
        bodyEn:
          'Never extrapolate one campus’s CBSE or American-Diploma threshold to another Gulf university, and confirm every number directly on the active undergraduate admissions page for your intake semester:',
        bullets: [
          'Open the exact curriculum row (Indian CBSE/ISC, British IGCSE/IAL, IB Diploma, American HS, or Arab Tawjihi) on the university’s admissions table',
          'Verify host-ministry High School Equivalency stream rules (e.g. UAE MoE subject requirements on moe.gov.ae for Medicine/Engineering)',
          'Check whether conditional admission, remedial math/science bridge courses, or a 1-year Foundation pathway exists if your subject mark sits marginally below direct entry',
          'Treat published minimums as eligibility floors, not seat promises, especially in capped Medicine and scholarship cohorts',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does UAE or Gulf Ministry High School Equivalency matter alongside my university’s GPA rule?',
        answerEn:
          'At MoHESR/CAA-licensed UAE universities (moe.gov.ae) and peer GCC ministries, degree enrolment requires a secondary certificate eligible for Ministry Equivalency — including specific Grade 11–12 math/science subject combinations for Engineering and Medicine.',
      },
      {
        questionEn: 'How do Gulf universities evaluate British IGCSE/A-Level vs CBSE vs American High School grades?',
        answerEn:
          'Each university publishes separate conversion rows: percentages for CBSE/ISC/Tawjihi, letter-grade/subject counts across IGCSE + AS/A-Levels, IB Diploma points (out of 45), and 4.0 GPA (+ accreditation/equivalency proofs) for American High School Diplomas.',
      },
      {
        questionEn: 'Which Gulf majors enforce the strictest secondary grade and subject cut-offs?',
        answerEn:
          'Medicine (MBBS/MD), Dentistry, Pharmacy, Architecture, Artificial Intelligence/Computer Science, and Engineering consistently carry the highest overall averages plus strict individual Biology/Chemistry or Maths/Physics minimums.',
      },
      {
        questionEn: 'Can a Foundation Year help if my Grade 12 average or curriculum misses direct Year-1 entry?',
        answerEn:
          'Many UK/Australian branch campuses and several private GCC universities run 1-year Foundation or preparatory science/math tracks for non-clinical majors, though Medicine and federal/ministry rules vary — verify officially before enrolling.',
      },
    ],
  },

  'host-country-quality-regulators-for-gulf-branch-campuses': {
    descriptionEn:
      'Official host-country branch-campus regulators across the 6 GCC states: UAE federal CAA (caa.ae) vs Dubai KHDA (khda.gov.ae), Saudi ETEC/NCAAA, Qatar MoEHE, Oman MOHERI/OAAAQA, Bahrain HEC & Kuwait MOHE.',
    sections: [
      {
        headingEn: 'Host-country licensing vs home-campus charter at a Gulf branch campus',
        bodyEn:
          'An international branch campus operating in Dubai, Abu Dhabi, Doha, Riyadh, Muscat, Manama, or Kuwait City sits under **two regulatory umbrellas at once**: the overseas parent university’s home quality agency (for example UK OfS/QAA, Australian TEQSA, or a US regional accreditor) AND the **host GCC state’s statutory higher-education regulator**.\n\nChecking the host-country regulator’s live online directory tells you two decisive local facts: whether the campus is legally licensed to teach in that emirate/state, and whether its parchment qualifies for **local Ministry equivalency / public-sector & Golden-visa recognition** inside that Gulf country.',
      },
      {
        headingEn: 'United Arab Emirates: federal CAA (caa.ae) vs Dubai free-zone KHDA (khda.gov.ae)',
        bodyEn:
          'Understand the UAE’s two-track regulatory map before enrolling in Dubai or Abu Dhabi:\n\nAt the **federal level**, the **Commission for Academic Accreditation (CAA, caa.ae)** under the Ministry of Higher Education and Scientific Research licenses institutions and grants **programme-by-programme federal accreditation** across all seven emirates. Inside **Dubai’s academic free zones** (Dubai Knowledge Park and Dubai International Academic City), the **Knowledge and Human Development Authority (KHDA, khda.gov.ae/en)** issues institutional **Higher Education Permits** and runs quality assurance through its University Quality Assurance International Board (UQAIB), certifying KHDA-permitted branch degrees for Dubai use — while several Dubai branch campuses now hold **both KHDA permits AND federal CAA accreditation**. Check **both** caa.ae and khda.gov.ae so you know which recognition regime covers your exact intake.',
      },
      {
        headingEn: 'Saudi Arabia (ETEC / NCAAA) & Qatar (MoEHE + Education City)',
        bodyEn:
          'In **Saudi Arabia**, higher-education institutional and programme accreditation sits with the **Education and Training Evaluation Commission (ETEC)** acting through its **National Center for Academic Accreditation and Evaluation (NCAAA, etec.gov.sa/en/centers/ncaaa)** alongside Ministry of Education foreign-investment university licensing.\n\nIn **Qatar**, the **Ministry of Education and Higher Education (MoEHE, edu.gov.qa/en)** licenses private and international universities (including the partner branch universities operating inside Qatar Foundation’s Education City in Doha) and maintains Qatar’s official lists of licensed local and recognized prior-study institutions.',
      },
      {
        headingEn: 'Oman (MOHERI + OAAAQA), Bahrain (HEC) & Kuwait (MOHE / PUC)',
        bodyEn:
          'Across the remaining three GCC states, check both the licensing ministry and the quality-audit register before paying deposits:',
        bullets: [
          'Oman: Ministry of Higher Education, Research and Innovation (MOHERI) licenses private colleges/universities (many affiliated academically with UK/European/regional partners), while OAAAQA (oaaaqa.gov.om) publishes institutional & programme accreditation reports',
          'Bahrain: the Higher Education Council (HEC) under the Ministry of Education (moe.gov.bh/en) licenses private and transnational providers in Bahrain (paired with BQA quality reviews) and stamps graduate degrees',
          'Kuwait: the Ministry of Higher Education (mohe.gov.kw/site/en) / Private Universities Council (PUC) regulates licensed private/branch campuses in Kuwait and publishes foreign-degree equivalency lists',
        ],
      },
      {
        headingEn: 'Three-step register audit: institution licence, exact programme title & onward country rules',
        bodyEn:
          'Before signing an offer at any Gulf branch campus, verify three distinct rows in writing: (1) the **institution** holds an active licence on the host regulator’s portal, (2) your **exact degree title and concentration** (not just the university name — newly launched majors may still be pending review) appears as approved/accredited, and (3) if you plan to move on to **another GCC state, Europe, North America, or India (AIU / professional councils)**, verify both **who issues the degree certificate** (home senate vs local entity) and how your onward country evaluates transnational branch-campus degrees. This is general research guidance, not legal or credential-evaluation advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the practical difference between CAA accreditation and a KHDA permit in Dubai?',
        answerEn:
          'Federal CAA accreditation (caa.ae) provides nationwide UAE Ministry recognition across all seven emirates (including federal government & non-Dubai regulated sectors), whereas KHDA permits (khda.gov.ae) license and certify Dubai free-zone branch campuses under Dubai Law — several Dubai campuses hold both; verify your exact course on both portals.',
      },
      {
        questionEn: 'Where do I verify institutional and programme accreditation in Saudi Arabia?',
        answerEn:
          'Search the National Center for Academic Accreditation and Evaluation (NCAAA) directory under ETEC at etec.gov.sa/en/centers/ncaaa alongside Saudi Ministry of Education licensed-university lists.',
      },
      {
        questionEn: 'Does a KHDA, CAA, or MoEHE licence guarantee degree equivalency in another country?',
        answerEn:
          'No — host-country approval governs legal operation and recognition inside that specific Gulf jurisdiction; onward recognition in another country (e.g. Saudi equivalency for a Dubai free-zone degree, or home-country civil-service/council licensing) follows the receiving country’s own rules.',
      },
      {
        questionEn: 'Why must I check programme-level accreditation rather than only the campus name?',
        answerEn:
          'Regulators such as UAE CAA (caa.ae), Saudi NCAAA (etec.gov.sa), and Bahrain HEC approve individual degree programmes separately from the institutional licence, so a campus can be licensed while a brand-new major is not yet accredited.',
      },
    ],
  },

  'how-to-choose-a-country-to-study-in-europe': {
    descriptionEn:
      'Framework for choosing a European study country across the EHEA: Bachelor vs Master English-track availability, EU vs non-EU tuition models, Research University vs UAS (Fachhochschule/HBO), and post-study search visas.',
    sections: [
      {
        headingEn: 'Mapping the European Higher Education Area (EHEA) to your own constraints',
        bodyEn:
          'Europe is not a single admissions or immigration jurisdiction: across the European Union (**education.ec.europa.eu**, **europa.eu/youreurope/citizens/education/university/index_en.htm**), EEA states, and Switzerland, 30+ national systems share **Bologna ECTS credits** (typically 180–240 ECTS Bachelor’s + 60–120 ECTS Master’s) while setting completely independent rules on teaching language, non-EU tuition, blocked-account minimums, and post-graduation job-search permits.\n\nFilter countries from your non-negotiable constraints — **degree cycle, language, annual EUR/local-currency budget, and institution type** — rather than chasing generic "top destination" lists.',
      },
      {
        headingEn: 'Filter 1 — Degree cycle & classroom language vs street/internship language',
        bodyEn:
          'Availability of **100% English-taught programmes** splits sharply between undergraduate and postgraduate entry across continental Europe: at **Master’s level**, Germany, the Netherlands, Sweden, Denmark, Finland, Norway, Belgium, Austria, Italy, France, and Central European states run thousands of English-taught MSc/MA tracks; at **Bachelor’s level**, English-medium breadth is concentrated in countries such as the Netherlands, Ireland, Italy (selected medicine/economics/STEM), and targeted international tracks elsewhere, while most public continental Bachelor’s faculties teach in German, French, Spanish, Italian, Dutch, or Nordic languages.\n\nFactor in **outside-campus language** too: hospital clerkships, regulated professions, and SME internships commonly require B1–C1 local-language fluency even when lectures run in English.',
      },
      {
        headingEn: 'Filter 2 — Public tuition architecture + capital vs university-town housing',
        bodyEn:
          'Group European countries by how they price **non-EU/EEA vs EU/EEA** enrolments before falling in love with a city: low-fee/Semesterbeitrag public models (most German states, Austria public rates, income-bracketed Italian public fees + regional DSU grants, partially exempted French public rates) contrast sharply with higher non-EU institutional tuition in the Netherlands, Sweden, Denmark, Finland, Norway, and private European business schools.\n\nAlways pair tuition with **local housing reality** — student accommodation shortages in cities like Amsterdam, Utrecht, Dublin, Munich, Paris, and Stockholm require registering on official housing platforms months ahead.',
        bullets: [
          'Check non-EU/EEA vs EU/EEA public tuition splits on each country’s official national study portal',
          'Research real monthly rent and student-housing waitlists before picking a capital over a mid-sized university city',
          'Check bilateral/European scholarships (Erasmus Mundus Joint Masters on education.ec.europa.eu, DAAD, Campus France Eiffel, Stipendium Hungaricum, SI)',
        ],
      },
      {
        headingEn: 'Filter 3 — Research Universities vs Universities of Applied Sciences (UAS / HBO / FH)',
        bodyEn:
          'Several European systems (notably **Germany, the Netherlands, Austria, Switzerland, Finland, and Belgium**) operate a **binary higher-education structure**: **Research Universities** (Universitäten / WO) emphasize theoretical foundations, academic Master’s progression, and doctoral pathways, whereas **Universities of Applied Sciences** (Hochschulen für Angewandte Wissenschaften / HBO / AMK / Hogescholen) emphasize smaller classes, mandatory industry semesters, and applied engineering/business projects (note that moving from an HBO/UAS Bachelor’s into a Dutch or German Research Master’s often requires a pre-Master’s bridging track).\n\nWhen consulting QS or THE tables, remember that global research rankings omit or under-weight specialized applied-sciences schools and grandes écoles — inspect ECTS module syllabi directly.',
      },
      {
        headingEn: 'Filter 4 — National visa solvency, part-time work caps & post-study job-search permits',
        bodyEn:
          'Although Schengen student residence permits permit short Schengen travel, **study visas, part-time work hours, and post-graduation job-seeking residence permits are strictly national** — Germany’s 18-month graduate job-seeker permit, the Netherlands’ zoekjaar (Orientation Year), France’s RECE, Italy’s attesa occupazione, or Sweden/Finland/Denmark job-search extensions each enforce distinct solvency, health-insurance, and employer-salary rules.\n\nRules change frequently — this is general information, not immigration advice; verify current student work caps and post-study permit conditions on each country’s official interior/immigration ministry website before acting.',
      },
      {
        headingEn: 'Filter 5 — Application calendar, credential gates (APS / Studielink / Universitaly) & climate',
        bodyEn:
          'Check **timeline friction** early: Sweden and Finland close non-EU autumn Master’s rounds as early as **January**, Dutch numerus fixus closes on **15 January** in Studielink, Campus France Études en France closes in winter for many countries, and German applicants from India/China/Vietnam must factor **APS certificate** lead time.\n\nBalance calendar fit with climate (Nordic winter daylight vs Mediterranean or Central European seasons) using official national portals listed via **education.ec.europa.eu**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is country selection different for a European Bachelor’s versus a Master’s degree?',
        answerEn:
          'Across continental Europe, English-taught Master’s degrees are widespread in public research universities, whereas English-taught public Bachelor’s options are narrower and many countries require B2/C1 local language (or a preparatory year such as German Studienkolleg) for undergraduate study.',
      },
      {
        questionEn: 'What is the difference between a Research University and a University of Applied Sciences in Europe?',
        answerEn:
          'In binary systems (Netherlands WO vs HBO, Germany Universität vs HAW/FH, Finland University vs UAS), Research Universities focus on theoretical/research foundations and direct PhD/research-Master’s progression, whereas Applied Sciences institutions focus on practice-led, internship-integrated degrees.',
      },
      {
        questionEn: 'Why do French grandes écoles or German FH schools sometimes sit outside top QS headline ranks?',
        answerEn:
          'Global rankings issued by QS or THE weight large multi-faculty citation volume heavily, so small specialized engineering, business, design, or applied-sciences institutions should be evaluated on national accreditation, curriculum, and industry studios.',
      },
      {
        questionEn: 'Does a Schengen student residence permit let me work in any other EU country?',
        answerEn:
          'No — student work permissions and post-graduation job-search permits apply strictly within the issuing EU/EEA country (mobility schemes like Erasmus+ follow specific EU student-directive notifications; verify on europa.eu and national immigration sites).',
      },
    ],
  },

  'how-to-get-admission-in-american-university-of-sharjah': {
    descriptionEn:
      'American University of Sharjah (AUS) University City admissions (aus.edu): US MSCHE + UAE CAA dual accreditation, CEN/SBA/CAAD/CAS colleges, Sharakah school tracks, TOEFL/IELTS & placement tests, and UAE student visas.',
    sections: [
      {
        headingEn: 'University City Sharjah campus: US MSCHE + UAE CAA dual accreditation',
        bodyEn:
          'Located inside **University City in Sharjah**, United Arab Emirates (**aus.edu/admissions/bachelors-degrees**), the **American University of Sharjah (AUS)** is an independent not-for-profit coeducational university modelled on North American liberal-arts-plus-professional education across four academic units: the **College of Engineering (CEN)** (ABET-accredited engineering & CS programmes), the **School of Business Administration (SBA)** (AACSB-accredited), the **College of Architecture, Art and Design (CAAD)** (NAAB-accredited BArch & design studios), and the **College of Arts and Sciences (CAS)**.\n\nCrucially, AUS holds **both UAE federal CAA licensure/accreditation AND U.S. institutional accreditation from the Middle States Commission on Higher Education (MSCHE)** — verify current programme listings and cycle dates directly on aus.edu.',
      },
      {
        headingEn: 'Curriculum-by-curriculum Grade 12 minimums on aus.edu',
        bodyEn:
          'AUS evaluates freshman applicants on **aus.edu/admissions/bachelors-degrees/application-requirements** across the final three years of secondary schooling (Grades 10, 11, and 12) matched to your exact curriculum — British IGCSE + AS/A-Levels, IB Diploma, Indian CBSE/ISC Class 12, American High School Diploma, UAE MoE, or Arab/international boards — alongside **UAE Ministry of Education High School Equivalency** requirements.\n\nNote that CEN Engineering and CAAD Architecture/Design specify science/mathematics subject combinations (and early capacity caps on high-demand majors such as Architecture or Computer Science), while graduates of AUS **Sharakah Partner Schools** follow dedicated nomination benefits.',
        bullets: [
          'Choose your primary & alternate major across CEN, SBA, CAAD, or CAS on apply.aus.edu',
          'Check Grade 10–12 minimum averages + UAE MoE Equivalency stream rules for your exact board on aus.edu',
          'Prepare certified multi-year secondary transcripts, Grade 12 predicted/final results & passport/UAE ID scans',
          'Check whether your school participates in AUS’s Sharakah School Partnership programme',
        ],
      },
      {
        headingEn: 'TOEFL iBT / IELTS Academic English thresholds & AUS Testing Center placement exams',
        bodyEn:
          'Because AUS teaches entirely in English on a US credit-hour system, undergraduate applicants submit official **Internet-Based TOEFL (iBT)** or **IELTS Academic** scores (check AUS’s live minimum score for direct major entry vs Bridge/Achievement Academy conditional English entry on **aus.edu/admissions/bachelors-degrees/application-requirements**).\n\nSeparately from admission eligibility, admitted freshmen sit **AUS Testing Center** placement tests in Mathematics, Physics, Chemistry, or English writing (unless exempted via qualifying **SAT**, AP, IB HL, or A-Level subject scores published by AUS) to determine first-semester calculus/science course placement.',
      },
      {
        headingEn: 'Early vs Regular Fall/Spring cycles, AED credit tuition & AUS merit/family grants',
        bodyEn:
          'AUS opens online Fall and Spring admission cycles with **Early Admission** and **Regular Admission** deadlines on **aus.edu/admissions/bachelors-degrees**; applying in Early Admission secures conditional evaluation on Grade 10–11 + Term-1 Grade 12 transcripts and priority access to **AUS Merit Scholarships**, **Active Student Scholarships**, and **Financial Grants** (need-assisted tuition percentages).\n\nAnnual AED tuition, lab fees, and Sharjah on-campus residential-hall tariffs change periodically — check official AUS fee schedules directly and ignore any third party claiming paid seat or grant guarantees.',
      },
      {
        headingEn: 'UAE MoE Certificate Equivalency & AUS-sponsored Sharjah student residence visa',
        bodyEn:
          'Enrolling freshmen submit attested final Grade 12 certificates to obtain mandatory **UAE Ministry of Education Equivalency** within AUS’s grace deadline, while international students outside UAE family sponsorship arrange **AUS-sponsored UAE student residence visas** (medical fitness test + Emirates ID regulated federally by **ICP** on u.ae).\n\nRules change frequently — this is general information, not immigration advice; verify current UAE student-visa deposits, insurance, and ICP rules on official UAE Government portals and with AUS Sponsorship Liaison Services before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What dual institutional accreditations does the American University of Sharjah hold?',
        answerEn:
          'AUS is licensed and accredited in the UAE by the Commission for Academic Accreditation (CAA) and institutionally accredited in the United States by the Middle States Commission on Higher Education (MSCHE), alongside ABET, AACSB, and NAAB college accreditations — verify on aus.edu.',
      },
      {
        questionEn: 'Is the SAT mandatory to apply to AUS, or used for course placement?',
        answerEn:
          'Check aus.edu/admissions/bachelors-degrees/application-requirements for your exact secondary curriculum (for example American High School equivalency rules vs British/IB/CBSE boards), and note that qualifying SAT Math scores can also exempt admitted students from AUS Math placement testing.',
      },
      {
        questionEn: 'Which English proficiency exams does AUS list for bachelor’s admission?',
        answerEn:
          'AUS specifies official TOEFL iBT and IELTS Academic score thresholds (defining direct admission vs Achievement Academy bridge placement) on aus.edu/admissions/bachelors-degrees/application-requirements.',
      },
      {
        questionEn: 'Why should applicants file in AUS’s Early Admission cycle?',
        answerEn:
          'Early Admission allows conditional assessment using Grades 10–11 and first-term Grade 12 marks before high-demand majors (such as Architecture or Computer Engineering) reach capacity, and aligns with AUS Merit Scholarship and Financial Grant deadlines.',
      },
    ],
  },

  'how-to-get-admission-in-amity-dubai': {
    descriptionEn:
      'Amity University Dubai (Dubai International Academic City) admissions (amityuniversity.ae): MoHESR CAA + KHDA status, zero SAT/ACT gate, STEM internal placement tests, Aerospace/Forensics/Law/Business/Architecture, and UAE visas.',
    sections: [
      {
        headingEn: 'Dubai International Academic City campus: CAA accreditation & KHDA oversight',
        bodyEn:
          'Purpose-built inside **Dubai International Academic City (DIAC)** (**amityuniversity.ae**), **Amity University Dubai** is an Indian-origin private university holding institutional licensure from the UAE Ministry of Higher Education and Scientific Research (MoHESR), **programme accreditation through the federal Commission for Academic Accreditation (CAA)**, and Dubai free-zone oversight under **KHDA**.\n\nAcademic divisions span **Amity Business School** (BBA, BCom, Bachelor of Finance, MBA), the **School of Engineering, Architecture and Interior Design** (Aerospace, Mechanical, Civil, Electrical, Computer Science — AI/Cybersecurity, IT, Biotechnology, BArch, Interior Design), and the **School of Humanities, Arts and Applied Sciences** (Law LLB Hons, Forensic Science, Animation/Film, Digital Media, Fashion, Psychology, Hotel Management).',
        bullets: [
          'DIAC campus in Dubai holding UAE federal CAA accreditation + KHDA oversight',
          'Distinctive Dubai majors include Aerospace Engineering, Forensic Science, BArch, Law & AI/Cybersecurity',
          'Compare exact CAA-accredited degree list and AED tuition directly on amityuniversity.ae',
        ],
      },
      {
        headingEn: 'Direct secondary-grade screening without mandatory SAT, ACT, or JEE',
        bodyEn:
          'Unlike engineering campuses that gate international seats behind a competitive national entrance test or mandatory SAT/ACT, **Amity University Dubai evaluates international freshmen directly on Grade 12 board transcripts and subject marks** (**amityuniversity.ae/join-amity/admission-requirements**), adding portfolio/interview steps only where a studio or postgraduate track specifies.\n\nWhere technical degrees (Engineering, Computer Science, Biotechnology, Forensic Science) check foundational readiness, Amity administers **internal subject placement tests** (Mathematics, Physics, Chemistry, Biology) — granting exemptions to applicants whose Grade 12 STEM marks clear Amity’s direct-waiver percentage.',
        bullets: [
          'Zero mandatory SAT, ACT, or JEE entrance exam required for international freshmen',
          'Internal Amity Maths/Physics/Chemistry/Biology placement checks determine Year-1 course readiness',
          'Strong Grade 12 STEM board marks can exempt applicants from internal placement papers — verify on amityuniversity.ae',
        ],
      },
      {
        headingEn: '12-year secondary & UAE Equivalency rules (UG) vs CGPA thresholds (PG)',
        bodyEn:
          'Undergraduate applicants (**amityuniversity.ae/join-amity/admission-requirements**) require 12 years of recognised schooling eligible for **UAE Ministry of Education High School Equivalency**, meeting programme-specific aggregate percentages (plus Physics & Mathematics for BSc Engineering / 5-year BArch, or Biology/Chemistry for Biotechnology/Forensics; conditional probationary entry may apply within CAA margins).\n\nPostgraduate MBA and Master’s applicants require an accredited bachelor’s degree meeting Amity’s CAA-aligned **unconditional CGPA standard** (with conditional admission probation available within Amity’s published conditional CGPA band per course rules) — confirm exact CGPA thresholds on amityuniversity.ae/join-amity/admission-requirements.',
        bullets: [
          'Undergraduate: 12-year board certificate eligible for UAE MoE Equivalency + major STEM prerequisites',
          'Postgraduate: recognised bachelor’s degree meeting unconditional (or conditional probation) CGPA bands',
          'Verify 5-year BArch, LLB, Aerospace & Forensic Science subject rules on amityuniversity.ae/join-amity/admission-requirements',
        ],
      },
      {
        headingEn: 'IELTS / TOEFL / EmSAT English bands & conditional English support',
        bodyEn:
          'Because CAA-accredited degrees at Amity Dubai run in English, applicants submit **IELTS Academic**, **TOEFL iBT**, or recognised equivalents (with **postgraduate MBA/Master’s courses enforcing a higher minimum band than standard bachelor’s entry**, alongside published exemptions/waivers where prior study or board English meets CAA/Amity criteria; note also historic UAE EmSAT references on legacy tables).\n\nApplicants slightly below direct English thresholds may qualify for conditional admission paired with intensive English coursework — confirm active CAA-approved English test scores on amityuniversity.ae/join-amity/admission-requirements.',
        bullets: [
          'IELTS Academic and TOEFL iBT accepted; higher minimums apply to MBA and Master’s degrees',
          'Check whether English-medium bachelor’s transcripts or Grade 12 English marks qualify for an official waiver',
          'Conditional intensive-English entry available within CAA regulatory limits — verify per degree',
        ],
      },
      {
        headingEn: 'Autumn & Spring intakes, AED application fee & merit bursaries',
        bodyEn:
          'Amity Dubai processes applications on a rolling review once a complete dossier and the one-off AED application fee reach its admissions portal, admitting primarily into its **September (Fall)** intake plus **February/Spring** intakes on participating degrees.\n\nGrade-tiered freshman **Merit Scholarships** (based on CBSE/ISC, IB, A-Level, or national board percentages) and sports/sibling bursaries apply strictly on published terms and semester GPA continuation — never treat any percentage discount as automatic without written confirmation on your offer letter.',
        bullets: [
          'Primary September intake + Spring intake on open undergraduate/postgraduate degrees',
          'One-time AED application fee payable via Amity Dubai’s online portal',
          'Merit scholarships require maintaining required semester CGPA to renew in Years 2–4',
        ],
      },
      {
        headingEn: 'Portal uploads, certificate attestation & DIAC / GDRFA student visa sponsorship',
        bodyEn:
          'Submit your online application directly on **amityuniversity.ae**, uploading Grade 10 & Grade 12 mark sheets (or bachelor’s transcripts + degree certificate for PG), passport bio-page, passport photo, and IELTS/TOEFL report; upon conditional/unconditional offer acceptance and fee deposit, complete **UAE embassy + UAE MOFA attestation and MoE Equivalency** within the stated enrolment window.\n\nInternational students requiring residency coordinate **Dubai student residence visa sponsorship** (Entry Permit, Dubai medical fitness screening, and Emirates ID) through Amity Dubai’s visa team. Rules change frequently — this is general information, not immigration advice; verify active visa rules, deposits, and student work regulations on official UAE Government portals and amityuniversity.ae before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Amity University Dubai require JEE, SAT, or ACT for Aerospace or Computer Science?',
        answerEn:
          'No external SAT, ACT, or JEE score is required — Amity Dubai screens Grade 12 Physics/Mathematics percentages and uses internal STEM placement tests (with waivers for strong board marks) per amityuniversity.ae/join-amity/admission-requirements.',
      },
      {
        questionEn: 'What does dual CAA accreditation and DIAC/KHDA presence mean for an Amity Dubai degree?',
        answerEn:
          'Amity University Dubai operates in Dubai International Academic City and holds federal UAE MoHESR / Commission for Academic Accreditation (CAA) degree accreditation, enabling UAE Ministry attestation across all seven emirates — verify your exact major on caa.ae and amityuniversity.ae.',
      },
      {
        questionEn: 'How does conditional CGPA admission work for an MBA or Master’s at Amity Dubai?',
        answerEn:
          'Under CAA-aligned postgraduate rules on amityuniversity.ae/join-amity/admission-requirements, applicants below the unconditional CGPA bar who fall inside the permitted conditional CGPA band may be admitted under first-semester credit-load and GPA conditions — confirm your exact course’s threshold officially.',
      },
      {
        questionEn: 'Which intakes are open across the academic year at Amity University Dubai?',
        answerEn:
          'September (Fall) is the full-catalogue intake, with a Spring (January/February) intake offered across many business, IT, humanities, and engineering programmes — confirm your exact major’s start months on amityuniversity.ae.',
      },
      {
        questionEn: 'Do Indian CBSE/ISC students still need UAE attestation and Equivalency at Amity Dubai?',
        answerEn:
          'Yes — because Amity Dubai awards CAA-accredited UAE degrees under MoHESR rules, incoming undergraduates must submit attested Class 12 certificates to obtain UAE Ministry of Education High School Equivalency.',
      },
      {
        questionEn: 'How does Amity Dubai compare structurally with BITS Pilani Dubai or Manipal Dubai?',
        answerEn:
          'Compare three concrete variables across their official sites: regulatory framework (federal CAA + KHDA status per course), major catalogue (e.g. Amity’s Aerospace, Forensics, BArch & LLB vs engineering/business mixes elsewhere), and total four-year AED tuition.',
      },
    ],
  },

  'how-to-get-admission-in-coventry-university': {
    descriptionEn:
      'Coventry University (West Midlands & Coventry University London) international admissions (coventry.ac.uk): UCAS code C85 vs direct online portal, September/January/May intakes, ONCAMPUS/CU pathways, CAS & UK Student/Graduate visas.',
    sections: [
      {
        headingEn: 'Coventry city-centre campus & Coventry University London (Liverpool Street)',
        bodyEn:
          'Based in the West Midlands city of **Coventry** — alongside its business-and-finance **Coventry University London** campus near Liverpool Street (plus CU Coventry/Scarborough/London career-focused colleges) — **Coventry University** (**coventry.ac.uk**) is a modern public UK university known for automotive/transport design, aerospace & mechanical engineering, computing, nursing/allied health, and industry-focused taught master’s degrees.\n\nBecause module options, GBP tuition, and London vs non-London UKVI maintenance-fund figures differ between the Coventry city campus and Coventry University London, verify the exact delivery site on your course webpage before applying.',
        bullets: [
          'Main city-centre campus in Coventry (West Midlands) + separate Coventry University London campus',
          'Check campus location carefully — London vs outside-London changes UKVI monthly living-fund rules',
          'Compare official course modules, accreditations, and GBP fees directly on coventry.ac.uk',
        ],
      },
      {
        headingEn: 'UCAS code C85 vs Coventry’s direct international portal & approved representatives',
        bodyEn:
          'International applicants to Coventry (**coventry.ac.uk/international-students-hub/apply/**) have three sanctioned filing routes at undergraduate level and two at postgraduate level:\n\nUndergraduate applicants applying to multiple UK universities use **UCAS** (**institution code C85**, up to five UK choices), whereas international applicants applying **solely to Coventry** (or applying for **all taught Master’s — MSc/MA/MBA — degrees**) can apply directly through **Coventry’s online international application portal** or via an officially listed regional representative — confirm any current UCAS or portal fee terms on coventry.ac.uk.',
        bullets: [
          'Multi-university UK undergraduate shortlist: apply via UCAS using Coventry code C85',
          'Coventry-only undergraduate OR any taught postgraduate Master’s: apply directly via coventry.ac.uk’s online portal',
          'Optional: file via a Coventry-approved in-country representative listed on coventry.ac.uk',
          'Confirm any health/nursing or portfolio-course UCAS-only rules on coventry.ac.uk/study-at-coventry/apply-now/undergraduate/',
        ],
      },
      {
        headingEn: 'Country-by-country entry equivalencies (Class 12, bachelor’s honours, portfolios)',
        bodyEn:
          'On **coventry.ac.uk/international-students-hub/entry-requirements/**, Coventry publishes country-specific academic conversion tables matching overseas school-leaving credentials (such as Indian CBSE/ISC/state Class 12 percentages, IB points, A-Levels, or WAEC) to Year-1 Bachelor’s entry (or Advanced Entry / Top-Up Year 3 for recognised diplomas), and matching 3- or 4-year overseas bachelor’s percentages/CGPAs to UK 2:1 or 2:2 Master’s entry.\n\nAutomotive Design, Architecture, Media, and Health-Professions courses add digital portfolio reviews or online interviews — check your specific course page rather than third-party grade tables.',
        bullets: [
          'Country-specific Class 12 & undergraduate CGPA equivalency tables on coventry.ac.uk/international-students-hub/entry-requirements/',
          'Final-year Top-Up degrees available for qualifying HND / 3-year diploma holders in business & computing',
          'Design & creative courses evaluate digital portfolios; health courses run values-based interviews',
        ],
      },
      {
        headingEn: 'IELTS / UKVI SELT waivers, internal English tests & International Pathways',
        bodyEn:
          'Non-majority-English-country applicants satisfy Coventry’s language bar through **IELTS Academic**, **UKVI SELT**, or qualifying **Class 12 English marks** (for example CBSE/ISC/selected Indian state boards within Coventry’s published percentage and graduation-year window) or Coventry’s own pre-sessional/internal English assessment where eligible — confirm active bands per course on **coventry.ac.uk**.\n\nApplicants whose grades or English sit below direct Year-1 or Master’s entry can consider **International Foundation Year, International Year One, or Pre-Master’s** pathways delivered on campus (weighing the extra pathway tuition and months before committing).',
        bullets: [
          'Check whether your Class 12 board English percentage qualifies for an IELTS waiver on coventry.ac.uk',
          'Clinical health and NMC/HCPC-regulated courses enforce stricter IELTS sub-band floors with zero waiver',
          'Pre-sessional English, International Foundation, International Year One & Pre-Master’s routes available',
        ],
      },
      {
        headingEn: 'Three annual start windows: September, January & May intakes',
        bodyEn:
          'Unlike autumn-only UK universities, Coventry operates **up to three main intakes across the calendar year — September, January, and May** — on a wide roster of business, computing, engineering-management, and law courses (**coventry.ac.uk/study-at-coventry/apply-now/postgraduate/**).\n\nVerify which exact start months your course code offers, and leave ample runway before CASshield/CAS cut-offs to complete credibility interviews, tuition deposits, TB screening (where listed by country), and 28-day bank-statement seasoning.',
        bullets: [
          'Check course-page start-month pills: September (widest catalogue), January, and May intakes',
          'Factor in pre-CAS compliance interviews, deposit clearance, and 28-day UKVI financial-evidence rules',
          'Do not book flights until both your CAS and your UKVI Student eVisa decision are confirmed',
        ],
      },
      {
        headingEn: 'CAS issuance, UK Student visa (GOV.UK) & UK Graduate Route terms',
        bodyEn:
          'After meeting all offer conditions, clearing Coventry’s pre-CAS compliance check, and paying the required tuition deposit, Coventry issues your **Confirmation of Acceptance for Studies (CAS)** reference for a **UK Student visa** (paying the Immigration Health Surcharge and proving 9 months of outside-London — or London, for Coventry University London — maintenance funds per **gov.uk**).\n\nEligible degree completers holding valid UK Student permission may subsequently apply for the unsponsored **UK Graduate visa** (**gov.uk/graduate-visa**). Rules, dependant restrictions on taught courses, and Graduate Route durations are set by the UK Government and change — this is general information, not immigration advice; verify current terms directly on **gov.uk** before acting.',
        bullets: [
          'Meet offer conditions + pre-CAS check + deposit → Coventry issues your CAS number',
          'Verify outside-London vs London 28-day UKVI maintenance amounts and IHS charges on gov.uk',
          'Note UKVI restrictions on bringing dependants on taught undergraduate/master’s courses — check gov.uk',
          'Confirm current UK Graduate visa duration and eligibility directly on gov.uk/graduate-visa',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When should I use UCAS code C85 vs Coventry University’s direct portal?',
        answerEn:
          'Use UCAS (institution code C85) if applying to multiple UK undergraduate universities (or UCAS-mandatory health courses); use Coventry’s direct online portal if applying only to Coventry at undergraduate level or for any taught postgraduate Master’s degree, checking current UCAS/portal terms on coventry.ac.uk/international-students-hub/apply/.',
      },
      {
        questionEn: 'Do all Coventry University courses run in September, January, and May?',
        answerEn:
          'Many business, computing, and management degrees run across September, January, and May, whereas studio design, laboratory engineering, and clinical health degrees often run September-only (or September/January) — check the exact intake dropdown on your course page.',
      },
      {
        questionEn: 'Can Indian Class 12 CBSE or ISC English scores waive IELTS at Coventry University?',
        answerEn:
          'Coventry’s country entry page (coventry.ac.uk/international-students-hub/entry-requirements/) specifies Class 12 English percentage waivers for eligible non-clinical courses within a set recency window; confirm your exact board and course there.',
      },
      {
        questionEn: 'Why does UKVI maintenance money differ between Coventry campus and Coventry University London?',
        answerEn:
          'UKVI sets a higher monthly living-cost threshold for courses taught inside London (Coventry University London) than outside London (Coventry main campus in the West Midlands) — check current GBP figures on gov.uk.',
      },
      {
        questionEn: 'Are Coventry University graduates eligible for the UK Graduate visa?',
        answerEn:
          'Completing an eligible bachelor’s, master’s, or PhD degree at Coventry University on a valid UK Student visa generally meets the qualification requirement for the UK Graduate visa, subject to Home Office rules in force when you apply — verify current duration and conditions on gov.uk/graduate-visa (not immigration advice).',
      },
      {
        questionEn: 'What happens between accepting an unconditional Coventry offer and getting a CAS?',
        answerEn:
          'International offer-holders typically pay the stated tuition deposit, upload 28-day UKVI-compliant financial statements and ATAS/TB certificates where applicable, and pass Coventry’s pre-CAS compliance check before the CAS number is issued.',
      },
    ],
  },

  'how-to-get-admission-in-rudn-university': {
    descriptionEn:
      'RUDN University (Peoples’ Friendship University of Russia, Moscow & Sochi) admissions (international.rudn.ru): ab.rudn.ru portal, Classical vs Digital Preparatory Faculty, contract portfolio vs Rossotrudnichestvo & RUDN Open Olympiad.',
    sections: [
      {
        headingEn: 'Miklukho-Maklaya Moscow campus (plus Sochi) & RUDN’s international student pipeline',
        bodyEn:
          'Founded in 1960 in southwestern **Moscow** along Miklukho-Maklaya Street (with a branch institute in **Sochi**), **RUDN University — Peoples’ Friendship University of Russia** (**international.rudn.ru/undergraduate/**) was chartered specifically to educate overseas students alongside Russian cohorts, enrolling citizens from 150+ countries across Medicine, Engineering, Agrarian-Technological, Science, Law, Economics, Humanities/Social Sciences, Ecology, Philology, and Russian Language.\n\nRUDN awards **Bachelor’s, Specialist (e.g. General Medicine, Dentistry, Pharmacy), Master’s, PhD (aspirantura), and clinical Residency (ordinatura)** degrees — verify active programme availability and language of instruction directly on international.rudn.ru.',
      },
      {
        headingEn: 'Russian-medium, English-medium & 100+ partner dual-degree tracks',
        bodyEn:
          'RUDN’s online programme finder (**international.rudn.ru/undergraduate/**) filters courses across **Russian-taught**, **English-taught** (plus selected other foreign languages), and **joint educational programmes** with partner universities.\n\nCheck language by **exact degree level**: several specialties offered in English at Master’s level (or in General Medicine / Dentistry / Pharmacy tracks) operate primarily in Russian at standard Bachelor’s level, and English-taught tracks still verify English proficiency via interview/language testing while adding Russian classes for clinical/daily communication.',
        bullets: [
          'Filter international.rudn.ru by Level, Moscow vs Sochi, and Language (Russian vs English)',
          'English-taught Master’s and medical Specialist tracks still assess English readiness',
          'Russian-taught degrees without prior TORFL proficiency begin via RUDN’s Preparatory Faculty',
        ],
      },
      {
        headingEn: 'Classical (Moscow) vs Digital Pre-University Preparatory Faculty (year-round intake)',
        bodyEn:
          'Applicants targeting a Russian-medium degree without prior Russian fluency enrol first in RUDN’s **Institute of Russian Language Preparatory Faculty**, offered in two formats: the **Classical Preparatory Faculty** on campus in Moscow and the **Digital Pre-University Faculty** delivered online from home.\n\nDocument intake for the Preparatory Faculty runs year-round without competitive subject entrance exams, grouping learners into **Medical-Biological, Engineering-Technical, Natural-Science, Economic, or Humanities** streams alongside intensive Russian; passing final preparatory exams is still required before matriculating into Year 1 of your degree.',
        bullets: [],
      },
      {
        headingEn: 'Three admission channels: ab.rudn.ru Contract, Rossotrudnichestvo Quota & RUDN Open Olympiad',
        bodyEn:
          'Foreign nationals apply to RUDN (**international.rudn.ru/undergraduate/pravila-priema/**) through one of three distinct tracks:\n\n(1) **Contract (fee-paying) admission** directly inside RUDN’s **Applicant’s Personal Account (ab.rudn.ru)** — evaluated via language proficiency testing + personal portfolio assessment for Bachelor’s/Specialist and portfolio competition for Master’s/PhD; (2) **Russian Government Quota** scholarships filed via Rossotrudnichestvo at **education-in-russia.com**; or (3) academic olympiad routes — the **RUDN Open Olympiad for International Applicants** and **Open Doors International Olympiad** — which can confer state-funded tuition places to winners/prize-winners. Verify active Pravila Priema rules on international.rudn.ru.',
        bullets: [
          'Fee-paying contract route: register directly on ab.rudn.ru (language test + portfolio / Master’s-PhD portfolio)',
          'Russian Government Quota route: apply via Rossotrudnichestvo on education-in-russia.com',
          'Olympiad scholarship routes: RUDN Open Olympiad & Open Doors (verify eligible fields & dates on international.rudn.ru)',
        ],
      },
      {
        headingEn: 'Notarised Russian translations, apostille/legalisation & MVD visa invitations',
        bodyEn:
          'Prepare colour scans and originals of your passport (18+ months validity typically expected for Russian study-visa processing), secondary/bachelor’s diploma + transcript, **notarised Russian translations** matching passport Cyrillic spelling, medical/HIV certificates, and **Hague Apostille or Russian consular legalisation** (plus foreign-education recognition where countries lack a bilateral treaty with Russia).\n\nOnce contracted or quota-confirmed, RUDN submits your file for an official **Ministry of Internal Affairs (MVD) electronic visa invitation** used at a Russian consulate/visa centre, followed after Moscow arrival by **7-business-day migration registration** and mandatory medical/biometric procedures. Rules change frequently — this is general information, not immigration advice; verify current rules on international.rudn.ru before acting.',
        bullets: [
          'Passport (check minimum 18-month validity rule) + notarised Russian translations of diploma & transcript',
          'Hague Apostille (e.g. for Apostille-member states including India) or Russian consular legalisation where required',
          'RUDN-arranged MVD visa invitation → Russian student visa → post-arrival Moscow migration & biometric steps',
        ],
      },
      {
        headingEn: 'Checklist before committing (including NMC checks for General Medicine)',
        bodyEn:
          'Compare RUDN’s exact faculty syllabus, RUB annual contract fee, Miklukho-Maklaya campus dormitory availability, and English-all-6-years vs bilingual clinical teaching in writing via **ab.rudn.ru** before remitting tuition (Indian General Medicine applicants must also cross-check NEET-UG + NMC FMGL Regulations 2021 compliance independently on nmc.org.in).',
        bullets: [
          'Verify exact medium of instruction across all study years (including clinical hospital years) on international.rudn.ru',
          'Apply directly via ab.rudn.ru or education-in-russia.com rather than unverified third-party brokers',
          'Confirm RUB tuition, dormitory charges, and RUDN Open Olympiad dates on official RUDN pages',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I check which RUDN University degrees are taught wholly in English?',
        answerEn:
          'Use the Language of Instruction filter ("in English") on international.rudn.ru/undergraduate/ (and the corresponding Master’s/Residency tabs) and confirm whether an English interview or IELTS/TOEFL certificate is required.',
      },
      {
        questionEn: 'How do Contract, Government Quota, and RUDN Open Olympiad admissions differ?',
        answerEn:
          'Contract applicants apply on ab.rudn.ru via language + portfolio screening; Government Quota scholars apply via Rossotrudnichestvo (education-in-russia.com); and winners of the RUDN Open Olympiad or Open Doors can earn tuition-free state-funded places (international.rudn.ru).',
      },
      {
        questionEn: 'What is the difference between RUDN’s Classical and Digital Preparatory Faculties?',
        answerEn:
          'Both teach intensive Russian plus profile subjects (Medical, Engineering, Science, Economics, Humanities) with year-round document intake and zero competitive entry exam, with the Classical track taught in person in Moscow and the Digital track taught online.',
      },
      {
        questionEn: 'Where is RUDN’s official online portal for international fee-paying applicants?',
        answerEn:
          'International applicants register directly in the Applicant’s Personal Account at ab.rudn.ru (official rules published at international.rudn.ru/undergraduate/pravila-priema/).',
      },
      {
        questionEn: 'Do Indian educational certificates need Apostille and Russian translation for RUDN?',
        answerEn:
          'Yes — foreign diplomas and mark sheets generally require Hague Apostille (or consular legalisation for non-Apostille countries), notarised Russian translations, and where applicable Russian academic-recognition checks; confirm exact steps on international.rudn.ru.',
      },
    ],
  },

  'how-to-get-admission-in-tu-delft': {
    descriptionEn:
      'TU Delft (Delft University of Technology, Netherlands) admissions (tudelft.nl): Studielink + OSIRIS portal, 15 Jan Numerus Fixus BSc selection (Aerospace, CSE), non-EU 15 Jan MSc deadlines, GRE/CGPA rules, and IND MVV/VVR.',
    sections: [
      {
        headingEn: 'Dutch research engineering university (WO): BSc, MSc & EngD/PhD structure',
        bodyEn:
          'Founded in 1842 in **Delft**, South Holland (**tudelft.nl/en/education/admission-and-application**), **Delft University of Technology (TU Delft)** is the Netherlands’ largest public research technical university (wetenschappelijk onderwijs — WO), awarding three-year **Bachelor of Science (BSc)** degrees (several taught in English — such as Aerospace Engineering, Computer Science & Engineering, Applied Earth Sciences, Nanobiology — and the majority taught in Dutch or bilingual Dutch-English), two-year **English-taught Master of Science (MSc)** degrees across engineering, architecture/built environment, and industrial design, and salaried doctoral/EngD positions.\n\nTU Delft publishes deterministic academic/selection rules rather than US-style holistic admit rates — verify your exact track on tudelft.nl.',
      },
      {
        headingEn: 'Checking WO diploma equivalency, Mathematics/Physics depth & MSc CGPA/GRE rules',
        bodyEn:
          'Open the admission requirements tab for your exact BSc or MSc on **tudelft.nl/en/education/admission-and-application**:\n\nFor **BSc entry**, non-Dutch secondary diplomas must match Dutch pre-university **VWO** level (for example IB Diploma with HL Maths Analysis & Approaches + HL Physics, 3 GCE A-Levels at high grades, or 1 year of accredited university STEM after non-VWO-equivalent national boards — check TU Delft’s country list, as standard Indian Class 12 or standard US HS without APs often does not equate directly to VWO) plus compulsory **Studiekeuzecheck** matching on non-fixus tracks. For **MSc entry**, TU Delft checks a recognised BSc in a closely aligned engineering discipline, TU Delft’s country-specific **minimum CGPA** table on tudelft.nl, and **GRE revised General Test** scores on designated MSc tracks (such as Aerospace, Computer Science, Mechanical, Systems & Control — verify per MSc).',
      },
      {
        headingEn: '15 January Numerus Fixus BSc cap vs 15 January non-EU MSc / scholarship cut-offs',
        bodyEn:
          'Calendar discipline at TU Delft is unforgiving: **Numerus Fixus BSc programmes** (such as BSc Aerospace Engineering and BSc Computer Science & Engineering — check the active fixus list on tudelft.nl as caps change) have a fixed seat quota filled via TU Delft’s multi-part academic selection exams and carry an absolute **15 January (23:59 CET)** national **Studielink** deadline (and in Dutch law you may apply to at most two numerus fixus programmes nationwide, or one for certain healthcare/designated tracks — verify on studielink.nl).\n\nSeparately, for **MSc programmes**, **1 December** is the typical Justus & Louise van Effen / faculty scholarship deadline and **15 January** (or **1 April** depending on citizenship/programme — verify on tudelft.nl) is the strict non-EU/EEA MSc deadline.',
        bullets: [
          'Numerus Fixus BSc (e.g. Aerospace, CSE): hard 15 January Studielink deadline + academic selection exams',
          'MSc Justus & Louise van Effen / faculty scholarships: early December application cut-off (verify live date)',
          'Non-EU/EEA MSc & non-fixus BSc deadlines close months ahead of September — confirm exact date on tudelft.nl',
        ],
      },
      {
        headingEn: 'Two-portal submission: Studielink (studielink.nl) → TU Delft OSIRIS',
        bodyEn:
          'Every BSc and MSc applicant completes a **two-system sequence**: first, create an account on the Dutch national registration portal **studielink.nl** and lodge an enrolment request for your exact TU Delft CROHO programme code; after registering in Studielink, TU Delft emails login credentials for **OSIRIS** (TU Delft’s online application portal), where you upload certified transcripts, syllabus descriptions, MSc motivation/reference items, English/GRE reports, and pay the non-refundable EUR assessment fee.\n\nRegistering in Studielink alone without completing OSIRIS before the deadline leaves your application unassessed.',
        bullets: [
          'Step A: Submit enrolment request in studielink.nl well before the programme deadline',
          'Step B: Upload academic dossier & pay EUR application fee inside TU Delft’s OSIRIS portal',
          'Track ranking numbers (issued 15 April in Studielink for Numerus Fixus BSc) and 2-week seat-acceptance clocks',
        ],
      },
      {
        headingEn: 'TOEFL / IELTS / Cambridge C1–C2 rules, Financial Letter & IND MVV/VVR sponsorship',
        bodyEn:
          'English-taught BSc and MSc tracks at TU Delft enforce strict **TOEFL iBT (test-centre, with minimum sub-scores in all four skills)**, **IELTS Academic**, or **Cambridge C1 Advanced / C2 Proficiency** thresholds (plus **NT2 / VWO Dutch** on Dutch-taught BSc tracks — check exact sub-band floors and exempted nationalities on **tudelft.nl**).\n\nAdmitted non-EU/EEA students remit tuition + **IND living-cost deposit** per TU Delft’s Financial Letter so TU Delft, as a Dutch recognised sponsor, can file their **MVV entry visa and VVR residence permit** with the Dutch Immigration and Naturalisation Service (IND, **studyinnl.org**). Rules change frequently — this is general information, not immigration advice; verify active IND financial amounts and first-year BSA (Bindend Studieadvies) ECTS progress rules officially on tudelft.nl and studyinnl.org before acting.',
        bullets: [
          'Check both overall AND per-section sub-score minimums on TOEFL iBT, IELTS Academic, or C1/C2 on tudelft.nl',
          'Verify whether your country’s secondary diploma equals Dutch VWO before applying to a BSc',
          'TU Delft coordinates IND MVV/VVR study permits after receiving tuition + living-fund transfers',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is registering on Studielink enough to apply to TU Delft?',
        answerEn:
          'No — studielink.nl only initiates your enrolment request; you must then log into TU Delft’s OSIRIS portal (emailed after Studielink registration), upload all required academic/language documents, and pay the EUR handling fee before the deadline.',
      },
      {
        questionEn: 'What does Numerus Fixus mean for Aerospace or Computer Science BSc at TU Delft?',
        answerEn:
          'Numerus Fixus caps annual BSc seats, imposes a strict 15 January Studielink + OSIRIS deadline, requires sitting TU Delft’s academic selection tests (mathematics, physics/logical reasoning, teamwork/first-year material), and issues ranked offers on 15 April via Studielink.',
      },
      {
        questionEn: 'Does Indian Class 12 or a standard US High School Diploma grant direct BSc entry at TU Delft?',
        answerEn:
          'Often not on its own — Dutch research universities (WO) require VWO-equivalent depth (such as IB Diploma with required HLs, 3 GCE A-Levels, US HS + specified AP exams, or 1 year of recognised university STEM); verify TU Delft’s exact country diploma table on tudelft.nl.',
      },
      {
        questionEn: 'Do TU Delft MSc programmes require the GRE alongside IELTS or TOEFL?',
        answerEn:
          'Selected TU Delft MSc tracks (including Aerospace Engineering, Computer Science, Mechanical Engineering, and Systems & Control — check the current list on tudelft.nl) require official GRE General Test scores for non-Dutch BSc holders in addition to TOEFL/IELTS/Cambridge English proof.',
      },
    ],
  },

  'how-to-study-in-germany-complete-guide': {
    descriptionEn:
      'End-to-end roadmap to studying in Germany (study-in-germany.de): Semesterbeitrag vs Baden-Württemberg/TUM non-EU fees, APS India/China/Vietnam verification, anabin H+ / Studienkolleg checks, uni-assist VPD, and Sperrkonto visas.',
    sections: [
      {
        headingEn: 'Mapping Germany’s state-funded Research Universities & HAWs / Fachhochschulen',
        bodyEn:
          'Germany’s higher-education landscape (**study-in-germany.de/en/**, operated by DAAD) spans research-intensive **Universitäten / Technische Universitäten (TU9)** and practice-integrated **Hochschulen für Angewandte Wissenschaften (HAW / Fachhochschulen)**, offering widespread **English-taught Master’s** degrees alongside predominantly German-taught (and a growing roster of English-taught) Bachelor’s programmes.\n\nBecause university admissions fall under Germany’s 16 federal Länder while consular visas fall under federal law (**make-it-in-germany.com/en/**), work backwards from semester start dates — **Winter Semester (October)** and **Summer Semester (April)** — verifying every rule on official portals.',
      },
      {
        headingEn: 'Zero-tuition public Länder, Semesterbeitrag & the Baden-Württemberg / TUM exceptions',
        bodyEn:
          'At public universities across 15 of Germany’s 16 Länder, undergraduate and consecutive Master’s courses charge **EUR 0 tuition** to non-EU international students, billing only a mandatory **Semesterbeitrag** (covering Studierendenwerk services, student parliament, and frequently a Deutschlandsemesterticket transit pass).\n\nVerify **three statutory fee exceptions** before shortlisting: (1) public universities in the state of **Baden-Württemberg** charge per-semester non-EU tuition fees; (2) under the Bavarian Higher Education Innovation Act, **Technical University of Munich (TUM)** (and any adopting Bavarian campus) charges non-EU tuition fees; and (3) non-consecutive executive Master’s plus private universities charge full tuition — check your exact university’s fee statute.',
        bullets: [
          'Most public German universities: EUR 0 tuition + per-semester Semesterbeitrag (often including public transit)',
          'Statutory non-EU public tuition exceptions: Baden-Württemberg state campuses & Technical University of Munich (TUM)',
          'Non-consecutive continuing-education Master’s and private Hochschulen set full tuition schedules',
        ],
      },
      {
        headingEn: 'Mandatory APS Certificate (India, China, Vietnam) before uni-assist & visa filing',
        bodyEn:
          'Applicants holding secondary or university credentials from **India, mainland China, or Vietnam** must obtain an **APS Certificate** from the **Akademische Prüfstelle** attached to the German Embassy (for example APS India in New Delhi) — authenticating transcripts, board/university status, and TestAS/interview steps where applicable.\n\nCrucially, both **many German universities / uni-assist** AND **German visa missions** require the issued digital/paper APS Certificate — apply to APS months before university portals open, and confirm current APS exemptions (e.g. certain DAAD/EU-funded PhDs or pure international diplomas) on the official APS website (general information, not immigration advice).',
      },
      {
        headingEn: 'Checking HZB / anabin H+ status & whether you need a 1-year Studienkolleg',
        bodyEn:
          'Search DAAD’s admission database on **study-in-germany.de** and Germany’s **anabin** recognition portal first: for **Bachelor’s entry**, German law checks whether your 12-year secondary board grants **direct Hochschulzugangsberechtigung (HZB)** (for instance IB Diploma meeting KMK subject rules, 3 GCE A-Levels, or Indian Class 12 paired with JEE Advanced / 1 year of recognised H+ university study) or requires completing a **one-year foundation Studienkolleg (T/M/W/G-Kurs) + Feststellungsprüfung (FSP)** (requiring B1/B2 German).\n\nFor **Master’s entry**, German consecutive Master’s committees audit **exact undergraduate ECTS module overlap** alongside CGPA converted via the **Modified Bavarian Formula**, IELTS/TOEFL or TestDaF/DSH/Goethe C1 certificates, and GRE where specified.',
      },
      {
        headingEn: 'Applying via uni-assist (uni-assist.de + VPD) vs direct university portals',
        bodyEn:
          'Roughly 170 German universities outsource international credential screening to **uni-assist** (**uni-assist.de/en/**), charging a first-choice handling fee plus a lower fee per additional choice in that semester: some member universities route the entire application through My assist, while others require requesting a **Vorprüfungsdokumentation (VPD)** pre-check certificate from uni-assist weeks early and then uploading that VPD inside the university’s own portal (and non-member universities screen files directly without uni-assist).\n\nWinter-semester non-EU deadlines frequently close between **March and 15 July** (earlier for VPD + Master’s tracks) — check both uni-assist.de and the university’s admission page.',
      },
      {
        headingEn: 'German National Visa (Type D), Sperrkonto blocked account & statutory health insurance',
        bodyEn:
          'Admitted non-EU/EEA students lodge a **German National Student Visa (Type D)** via the German Foreign Office **Consular Services Portal** / diplomatic mission (**make-it-in-germany.com/en/**), presenting their Zulassungsbescheid, **APS Certificate** (where applicable), proof of annual living subsistence — typically deposited into a federal-regulated **Blocked Account (Sperrkonto)** releasing 1/12th monthly (or a formal Verpflichtungserklärung / DAAD scholarship) — and travel + German **statutory student health insurance** (gesetzliche Krankenversicherung for students under 30, or private cover where exempt), followed after arrival by city Anmeldung and Aufenthaltserlaubnis (§16b AufenthG).\n\nRules and annual Sperrkonto EUR amounts change periodically — this is general information, not immigration advice; verify current federal requirements on **make-it-in-germany.com** and your local German mission before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which German public universities charge tuition to non-EU international students?',
        answerEn:
          'Public universities across 15 states charge EUR 0 tuition (only a Semesterbeitrag), whereas public universities in Baden-Württemberg and Technical University of Munich (TUM) under Bavarian law charge per-semester non-EU tuition — confirm your exact campus fee statute on study-in-germany.de and the university website.',
      },
      {
        questionEn: 'When should Indian applicants apply for the APS Certificate?',
        answerEn:
          'Apply for APS India months before university portals open: both German student-visa missions and many uni-assist / university Master’s portals require the verified APS certificate prior to deadline.',
      },
      {
        questionEn: 'What is a uni-assist VPD (Vorprüfungsdokumentation)?',
        answerEn:
          'A VPD is an official grade-conversion and HZB verification document issued by uni-assist.de that certain German universities require you to obtain first and then upload into the university’s own online application portal.',
      },
      {
        questionEn: 'What does the Semesterbeitrag cover at a German public university?',
        answerEn:
          'Paid every semester by all domestic and international students, the Semesterbeitrag funds Studierendenwerk dining/counselling services, student administration, and at most campuses a regional or nationwide Deutschlandsemesterticket public-transport pass.',
      },
    ],
  },

  'how-to-study-in-italy-complete-guide': {
    descriptionEn:
      'Studying in Italy for non-EU students (studiare-in-italia.it & universitaly.it): Laurea vs Laurea Magistrale, mandatory Universitaly pre-iscrizione, Type D study visa & 8-day Permesso di Soggiorno, CIMEA/DOV, IMAT medicine, and ISEE/DSU grants.',
    sections: [
      {
        headingEn: 'MUR annual circular (studiare-in-italia.it) & Italy’s Laurea / Laurea Magistrale system',
        bodyEn:
          'Italian public and legally recognised non-state universities organise degrees into three-year **Laurea (L, 180 CFU/ECTS)** bachelor’s courses, two-year **Laurea Magistrale (LM, 120 CFU/ECTS)** master’s courses, and five-to-six-year **Laurea Magistrale a Ciclo Unico** single-cycle degrees (Medicine & Surgery, Dentistry, Pharmacy, Architecture, Law), alongside AFAM fine-arts/music academies.\n\nEvery spring, Italy’s Ministry of University and Research (MUR) publishes the authoritative inter-ministerial rules for non-EU applicants residing abroad on **studiare-in-italia.it/studentistranieri/** (requiring **at least 12 total years of schooling** for Laurea/Ciclo Unico entry) — read the active academic year’s MUR circular first.',
      },
      {
        headingEn: 'Two-step admission + mandatory Universitaly pre-enrolment (universitaly.it)',
        bodyEn:
          'Do not confuse a university offer with **Universitaly pre-enrolment**: non-EU applicants residing outside Italy normally **first apply directly on the chosen Italian university’s portal** (often between November and April) to obtain academic eligibility, and **second lodge mandatory online pre-iscrizione on the Ministry’s universitaly.it portal** for **one single chosen university and degree**.\n\nThe admitting Italian university validates your Universitaly summary (attaching CIMEA Statement of Comparability/Verification or consular Declaration of Value — Dichiarazione di Valore — instructions) and transmits it electronically to your responsible **Italian Embassy or Consulate** to unlock the Type D study visa.',
        bullets: [
          'Step 1: Secure an academic offer / eligibility check on the Italian university’s own admissions portal',
          'Step 2: Submit mandatory online pre-iscrizione for one institution & course on universitaly.it',
          'Step 3: University validates your Universitaly summary and forwards it digitally to the Italian Consulate',
        ],
      },
      {
        headingEn: 'National Type D Study Visa & the strict 8-working-day Permesso di Soggiorno rule',
        bodyEn:
          'Once your Universitaly summary is validated, non-EU students staying over 90 days book a **National Study Visa (Type D — Studio Immatricolazione Università)** through the Italian diplomatic mission / VFS centre, documenting personal/family bank subsistence (matching MUR’s annual EUR monthly table — cash deposits or third-party sponsors face strict consular scrutiny), return flight/accommodation, medical insurance, and CIMEA/DOV/Apostilled educational records.\n\n**Within 8 working days of entering Italy**, non-EU students must file their **Permesso di Soggiorno per Studio** kit via an Italian Poste Italiane (Sportello Amico) post office ahead of Questura fingerprinting and obtain an Italian **Codice Fiscale**. Rules change frequently — this is general information, not immigration advice; verify current consular checklists officially before acting.',
        bullets: [
          'Lodge Type D National Study Visa with validated Universitaly summary + MUR-compliant financial & housing proofs',
          'File the Poste Italiane Permesso di Soggiorno kit within 8 working days of landing in Italy',
          'Obtain your Codice Fiscale tax code for university matriculation, lease registration & NHS (SSN) enrollment',
        ],
      },
      {
        headingEn: 'Public English-taught Medicine & Surgery via the competitive IMAT exam',
        bodyEn:
          'More than a dozen Italian state universities (across Milan, Pavia, Rome, Bologna, Padua, Naples, Turin, Bari, Messina, and peers) teach **6-year Single-Cycle Medicine and Surgery (360 CFU) wholly in English**, allocating non-EU and EU quotas strictly by score rank on the **International Medical Admissions Test (IMAT)**.\n\nNote that non-EU visa-requiring IMAT candidates sit in a **fixed single-choice non-EU seat quota** (choosing their first-choice university carefully inside Universitaly before the IMAT registration/pre-enrolment cut-off, unlike EU scrolling ranking lists), while private English medical schools (Humanitas, Cattolica, UniSR, Campus Bio-Medico) run separate earlier entrance tests — confirm the active MUR IMAT decree on **universitaly.it**.',
      },
      {
        headingEn: 'ISEE Parificato income-bracketed public fees & regional DSU scholarships',
        bodyEn:
          'Italian state universities calculate annual tuition (tasse universitarie) on progressive household-income/asset brackets (**ISEE Parificato** for international students submitting apostilled, Italian-translated family income and property deeds — or flat country-band rates at several universities).\n\nSeparately from university admission, each Italian region’s **Diritto allo Studio Universitario (DSU) agency** (such as EDISU Piemonte, ER.GO Emilia-Romagna, DSU Toscana, DiSCo Lazio, or regional Lombard university calls) runs summer competitions awarding **need-and-merit tuition waivers, canteen access, dormitory beds, and EUR stipends** — deadlines often fall in **July–August** before classes start, and retaining DSU requires hitting strict first-year CFU exam credits.',
        bullets: [
          'Public Italian university tuition scales by ISEE Parificato (or flat country-tier schedules) plus the annual regional DSU tax (tassa regionale) and stamp duty (marca da bollo)',
          'Regional DSU calls open in summer and require legalised/translated family income & asset documents from your home country',
          'Keep Year-1 CFU credit milestones in mind — falling short of DSU CFU cut-offs can require repaying DSU benefits',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I pre-enrol at multiple Italian universities simultaneously on Universitaly?',
        answerEn:
          'No — while you may apply for initial academic evaluation at multiple Italian universities directly, non-EU visa-requiring candidates may submit Universitaly pre-enrolment (universitaly.it) for only one university and one course at a time.',
      },
      {
        questionEn: 'Does Italy accept 11-year secondary schooling for a Bachelor’s (Laurea) or IMAT Medicine?',
        answerEn:
          'No — MUR rules on studiare-in-italia.it/studentistranieri/ strictly require at least 12 years of total prior schooling (or recognized compensatory university/foundation credits as defined in the MUR circular) to matriculate into an Italian Laurea or Ciclo Unico.',
      },
      {
        questionEn: 'What must non-EU students do within 8 working days of arriving in Italy?',
        answerEn:
          'Non-EU Type D study-visa holders must submit their Permesso di Soggiorno (residence permit) application kit at an authorized Poste Italiane post office within 8 working days of entering Italy — verify current immigration rules officially.',
      },
      {
        questionEn: 'How do regional DSU scholarships in Italy work?',
        answerEn:
          'Regional DSU agencies assess apostilled, Italian-translated family income/property records (ISEE Parificato) in summer calls (often July–August), awarding fee waivers, meal cards, housing/stipends subject to annual CFU exam-credit progression.',
      },
    ],
  },

  'how-to-study-in-kazakhstan': {
    descriptionEn:
      'Studying in Kazakhstan (gov.kz & nu.edu.kz): Bologna 3-cycle system in Astana & Almaty, Nazarbayev University all-English research model vs national universities, C9 study visas & eQonaq arrival notification, and NMC checks.',
    sections: [
      {
        headingEn: 'Astana & Almaty university hubs under Kazakhstan’s Bologna three-cycle law',
        bodyEn:
          'Regulated by the **Ministry of Science and Higher Education of the Republic of Kazakhstan** (**gov.kz/?lang=en**) within the European Higher Education Area (Bologna Process), Kazakhstani universities award credit-based **Bachelor’s (typically 4 years / 240 ECTS)**, **Master’s (1–2 years)**, and **PhD** degrees (alongside integrated medical tracks).\n\nAcademic breadth centres on **Astana** (anchored by autonomous **Nazarbayev University** at **nu.edu.kz/admissions**, Eurasian National University, and Astana Medical University) and **Almaty** (Al-Farabi KazNU, Satbayev University, KBTU, KIMEP, Asfendiyarov KazNMU), where foreign citizens apply via **direct international admissions** rather than Kazakhstan’s domestic school-leaving **UNT** state-grant exam.',
      },
      {
        headingEn: '100% English-medium autonomous campuses (nu.edu.kz) vs trilingual national faculties',
        bodyEn:
          'Kazakhstan teaches across **Kazakh, Russian, and English**: autonomous research universities such as **Nazarbayev University** (**nu.edu.kz/admissions**) and specialized English-medium campuses (such as KBTU or KIMEP in Almaty) deliver all lectures, labs, and assessments in English, whereas national state universities offer designated **English-medium groups** alongside Russian- and Kazakh-taught streams (and preparatory language faculties for students choosing Russian/Kazakh instruction).\n\nEnglish-medium tracks require official **IELTS Academic** or **TOEFL iBT** score reports sent directly from the test provider (paired at Nazarbayev University with SAT/ACT or NUET/GRE/GMAT per school rules) — verify live cut-offs on the target institution’s website.',
        bullets: [
          'Nazarbayev University (nu.edu.kz, Astana): 100% English-medium schools of Engineering, Sciences, Mining, Medicine & Public Policy',
          'National & technical universities in Almaty/Astana: confirm exact English-group availability across all semesters',
          'Preparatory Russian/Kazakh foundation courses offered for non-English degree streams',
        ],
      },
      {
        headingEn: 'Direct university portals, Apostille / consular stamps & ENIC-Kazakhstan nostrification',
        bodyEn:
          'Foreign applicants register directly on their target university’s online admissions portal, uploading passport scans, secondary/bachelor’s diplomas and transcripts, notarised **Kazakh or Russian translations**, and **Hague Apostille** (Kazakhstan is an Apostille party — or consular legalisation for non-Apostille countries).\n\nDuring the first semester of enrolment (or prior to matriculation per institutional rules), foreign diplomas commonly undergo statutory **academic recognition (nostrification)** through Kazakhstan’s National Center for Higher Education Development under **gov.kz** — confirm exact translation and nostrification steps with your university’s international office.',
        bullets: [
          'Apply directly on nu.edu.kz/admissions or your target Kazakhstani national university’s portal',
          'Affix Hague Apostille (or consular legalisation) in your issuing country before travelling to Kazakhstan',
          'Prepare notarised Russian/Kazakh translations + documents for Kazakhstan’s statutory recognition check',
        ],
      },
      {
        headingEn: 'Kazakhstan C9 Study Visa invitations & 3-business-day arrival notification (gov.kz)',
        bodyEn:
          'Admitted degree students obtain an official visa-support reference number prepared by their Kazakhstani host university to apply for a **Category C9 (Study) visa** (single- or multiple-entry per consular/portal rules; never enter on a tourist/visa-free sightseeing allowance expecting to study full-time unless explicitly instructed under bilateral CIS rules).\n\nUpon crossing Kazakhstan’s border, host universities/landlords must submit statutory **migration arrival notification (within 3 business days of entry)** to the Migration Service under **gov.kz**. Rules change frequently — this is general information, not immigration advice; verify current C9 visa and migration rules on **gov.kz** and with your university before travelling.',
      },
      {
        headingEn: 'KZT tuition schedules, Abay Kunanbayev / Kazakh state scholarships & NMC medical checks',
        bodyEn:
          'Self-funded international contracts are published in **Kazakhstani tenge (KZT)** (or institutional schedules on **nu.edu.kz**), while competitive merit funding includes **Nazarbayev University’s Abay Kunanbayev / institutional tuition fellowships** and the **Ministry of Science and Higher Education’s Kazakhstani Government Scholarship Program for Foreign Citizens** announced via **gov.kz** — reject any agent charging fees for "assured" grants.\n\nApplicants from India or other regulated jurisdictions researching General Medicine in Kazakhstan must independently verify **54-month academic + 12-month same-institution internship duration, English instruction, host-country practice licensing, and prior NEET-UG qualification** against **nmc.org.in** before paying any fee.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international applicants have to sit Kazakhstan’s domestic UNT exam?',
        answerEn:
          'No for standard international routes — foreign citizens apply via direct university admissions (interviews, IELTS/TOEFL, and SAT/NUET at Nazarbayev University on nu.edu.kz/admissions) rather than Kazakhstan’s domestic school-leaving UNT.',
      },
      {
        questionEn: 'Does Kazakhstan accept a Hague Apostille on foreign school and university diplomas?',
        answerEn:
          'Yes — Kazakhstan is a party to the 1961 Hague Apostille Convention, so diplomas from fellow Apostille countries carry an Apostille paired with notarised Russian/Kazakh translations for statutory recognition (gov.kz).',
      },
      {
        questionEn: 'Why must I enter Kazakhstan on a Category C9 visa rather than visa-free tourist entry?',
        answerEn:
          'Full-time degree enrolment requires a study-purpose status (Category C9 backed by your university’s migration invitation), followed within 3 business days of arrival by host migration notification — verify active visa rules on gov.kz (not immigration advice).',
      },
      {
        questionEn: 'What scholarships exist for international students in Kazakhstan?',
        answerEn:
          'Check Nazarbayev University’s merit fellowships directly on nu.edu.kz/admissions alongside Kazakhstan’s annual Ministry of Science and Higher Education intergovernmental/foreign-citizen scholarship call on gov.kz.',
      },
    ],
  },

  'how-to-study-in-russia-complete-guide': {
    descriptionEn:
      'Complete guide to studying in Russia (studyinrussia.ru & education-in-russia.com): direct contract admission vs Rossotrudnichestvo Government Quota, Podfak foundation year, MVD visa invitations, 7-day migration & 90-day biometrics.',
    sections: [
      {
        headingEn: 'Separating studyinrussia.ru (information) from education-in-russia.com (state quota)',
        bodyEn:
          'International applicants navigating Russian higher education rely on **two distinct federal portals** plus individual university websites: **studyinrussia.ru/en/** serves as the official Ministry information directory profiling state universities, degree tracks, and Preparatory Faculties, whereas **education-in-russia.com** (operated with Rossotrudnichestvo) is the **state application portal specifically for the Russian Government Scholarship (federal tuition quota)**.\n\nThere is **no UCAS-style unified clearinghouse for fee-paying (contract) seats** — self-funded candidates apply directly inside each Russian university’s own international admissions portal.',
      },
      {
        headingEn: 'Selecting your Russian degree tier (Bachelor, 5–6 yr Specialist, Master, Aspirantura) & medium',
        bodyEn:
          'Before emailing admissions offices, confirm **both** the statutory qualification tier and classroom language across **all** years of study: Russia awards four-year **Bachelor’s (bakalavriat)**, five-to-six-year single-cycle **Specialist (spetsialitet)** diplomas (standard in General Medicine, Dentistry, Pharmacy, Nuclear/Aerospace Engineering, and Performing Arts), two-year **Master’s (magistratura)**, and research **Aspirantura**.\n\nCross-check on the university’s .ru domain (never via third-party agency flyers) whether your exact specialty runs **100% in English**, **bilingually**, or **wholly in Russian**.',
        bullets: [
          'Verify whether your field is a 4-year Bachelor’s or a 5–6 year single-cycle Specialist (spetsialitet)',
          'Confirm year-by-year teaching language (Russian vs full English) on the official .ru university site',
          'Compare RUB contract tuition and municipal dormitory availability directly on the university’s website',
        ],
      },
      {
        headingEn: 'Direct university contract entry vs the Rossotrudnichestvo Quota (education-in-russia.com)',
        bodyEn:
          'Russian universities recruit foreign nationals along two distinct timelines:\n\nFor **Russian Government Quota scholarships**, candidates register on **education-in-russia.com** (typically opening in autumn/winter a full year ahead of September entry), listing up to six Russian universities in priority order and passing Stage 1 country screening (Russian House / Rossotrudnichestvo tests & portfolio) followed by Stage 2 Ministry university placement. For **fee-paying contract seats**, candidates apply directly on each university’s online Personal Account during spring–summer windows, sitting online subject/language exams or portfolio interviews.',
      },
      {
        headingEn: 'MVD electronic visa invitations, initial 90-day student visa & 7-day / 90-day onshore rules',
        bodyEn:
          'Once you sign an admission contract (or receive your Ministry Quota assignment number), the Russian university requests an official **student visa invitation** through the Ministry of Internal Affairs (MVD) — taking several weeks to issue — which you take (with a passport typically valid **at least 18 months** from visa start plus required HIV-negative medical certificate) to a Russian Consulate/Visa Centre to receive an **initial single-entry 90-day Student Visa**.\n\nAfter landing in Russia, your university facilitates **migration registration within 7 business days**, conversion into a **multi-entry 1-year renewable student visa**, AND **mandatory federal fingerprinting, photographing, and medical screening within 90 calendar days of entry**. Rules change frequently — this is general information, not immigration advice; verify current consular and MVD rules on official Russian government sources before acting.',
      },
      {
        headingEn: 'Podfak (Preparatory Faculty) Russian immersion vs IELTS/TOEFL/internal English checks',
        bodyEn:
          'Students entering Russian-medium Bachelor’s, Specialist, Master’s, or Aspirantura tracks without certified Russian proficiency spend an initial academic year (7–10 months) inside a university **Preparatory Faculty (podgotovitelny fakultet / podfak)**, studying intensive Russian alongside profile science, engineering, economics, or humanities terminology (noting that Russian Government Quota awards cover a podfak year too when needed).\n\nApplicants to English-taught Master’s and Bachelor’s tracks verify whether their target university requests **IELTS** (**ielts.org**), **TOEFL** (**ets.org/toefl**), or an online university English examination.',
      },
      {
        headingEn: 'RUB tuition contracts, voluntary DMS health insurance & pre-departure document legalisation',
        bodyEn:
          'Budget in **Russian roubles (RUB)** directly from the university’s published contract schedule plus mandatory annual **voluntary medical insurance (DMS)** for foreign students, winter outerwear, and notarised Russian translations.\n\nBefore departing your home country, affix a **Hague Apostille** (or Russian consular legalisation for non-Apostille countries) to your original diploma and transcript, check on Rosobrnadzor’s **nic.gov.ru** whether foreign-credential recognition (nostrification) applies to your country, and confirm hostel check-in dates in writing with your university’s international office.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between studyinrussia.ru and education-in-russia.com?',
        answerEn:
          'studyinrussia.ru is Russia’s official government information portal describing universities and programmes, whereas education-in-russia.com is the state application portal for the Russian Government Scholarship (quota); fee-paying contract applicants apply directly on each university’s own .ru website.',
      },
      {
        questionEn: 'How does the Preparatory Faculty (podfak) work if I speak zero Russian?',
        answerEn:
          'Before starting a Russian-taught degree, international students spend 1 academic year in a university Preparatory Faculty studying intensive Russian plus profile subjects (Medical, Engineering, Economics, Humanities); even Government Quota scholarships cover this preparatory year when needed.',
      },
      {
        questionEn: 'Why is the initial Russian student visa issued for 90 days first?',
        answerEn:
          'Russian consulates normally issue an initial single-entry 90-day student visa based on your university’s MVD invitation; after you arrive, complete 7-business-day migration registration and 90-day medical/biometric rules, and your university extends it onshore into a multi-entry visa (verify current rules officially).',
      },
      {
        questionEn: 'Where do I verify official RUB tuition and dormitory rates at a Russian university?',
        answerEn:
          'Check the "Priemnaya Komissiya / Tuition Fees" order published directly on the university’s official .ru website rather than third-party agent package quotes, as RUB contract rates update annually.',
      },
    ],
  },

  'ielts-and-toefl-for-gulf-universities': {
    descriptionEn:
      'Submitting IELTS Academic (ielts.org) and TOEFL iBT (ets.org) to GCC universities: Academic vs General Training, institution-specific TOEFL DI codes vs IELTS TRF verification, 2-year validity rules, and waivers.',
    sections: [
      {
        headingEn: 'Four-skill academic English verification across English-medium GCC campuses',
        bodyEn:
          'Across the United Arab Emirates, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait, accredited English-medium faculties in engineering, medicine, architecture, computing, and business require objective proof of **academic Listening, Reading, Writing, and Speaking** before matriculating students into credit-bearing degree modules.\n\n**IELTS Academic** (**ielts.org**) and **TOEFL iBT** (**ets.org/toefl.html**) stand as the two universally recognised external benchmarks across national universities, US-accredited campuses, and UK/Australian branch campuses in the Gulf.',
      },
      {
        headingEn: 'Choosing the right test variant: IELTS Academic & centre-based TOEFL iBT',
        bodyEn:
          '**IELTS**, jointly owned by the British Council, IDP: IELTS Australia, and Cambridge, offers **IELTS Academic** (required for university admission — **never** book IELTS General Training for a degree) alongside **IELTS for UKVI** (used specifically where UK branch-campus transfer/pathway rules request a SELT). **TOEFL iBT**, administered by **ETS** (**ets.org/toefl.html**), measures integrated university-classroom tasks on a 0–120 scale.\n\nImportant booking check: several Gulf ministries and universities (for example UAE CAA-regulated campuses or Qatar Education City campuses) **reject TOEFL Essentials, IELTS Online, TOEFL iBT Home Edition, or institutional TOEFL ITP taken at another school** — confirm test-centre vs remote rules on your university’s official page before paying.',
        bullets: [
          'Book IELTS Academic (not General Training) via British Council / IDP (ielts.org)',
          'Book TOEFL iBT at an authorised test centre via ETS (ets.org/toefl.html) unless Home Edition is explicitly accepted',
          'Note that institutional TOEFL ITP / internal placement scores rarely transfer between different Gulf universities',
        ],
      },
      {
        headingEn: 'Overall band + sub-score floors differ by major and branch senate',
        bodyEn:
          'No single IELTS band or TOEFL iBT total covers every Gulf university: a UK branch campus in Dubai Knowledge Park, an Education City US branch in Doha, a UAE federal CAA engineering college, and a graduate MSc/MBA each publish their **own overall minimum AND per-skill (Writing/Speaking/Reading/Listening) sub-score minimums**.\n\nMissing a Writing sub-band by 0.5 can place an otherwise high overall score into conditional Intensive English rather than Year-1 credits — check both the overall score and the four skill floors on each shortlisted university’s admissions page.',
      },
      {
        headingEn: 'Two-year score validity (ets.org & ielts.org) and electronic institutional delivery',
        bodyEn:
          'Under official ETS policy (**ets.org/toefl/test-takers/ibt/faq/score-reports.html**), **TOEFL iBT scores remain valid and reportable for exactly two years after your test date**. Under official IELTS guidance (**ielts.org/organisations/ielts-for-organisations/verifying-ielts-results**), the IELTS partners **recommend a two-year acceptance window**, while each admitting university sets its exact cut-off date (commonly requiring scores to remain under two years old on the **first day of classes**, not merely on application day).\n\nOrder **electronic institutional score delivery** directly — entering the university’s **4-digit ETS Destination Institution (DI) code** or releasing your **IELTS Test Report Form (TRF) number** to the university’s verification account — because unverified student PDF printouts are rejected at final enrolment.',
        bullets: [
          'TOEFL iBT: 2-year validity from test date on ets.org; send scores via the university’s 4-digit ETS DI code',
          'IELTS Academic: recommended 2-year window on ielts.org; share your TRF number for online verification',
          'Confirm whether your score must remain valid through application submission OR first day of semester',
        ],
      },
      {
        headingEn: 'English-medium waivers, UAE EmSAT legacy rules & conditional bridge semesters',
        bodyEn:
          'Individual Gulf campuses define narrow waiver rules — for instance for applicants completing an entire accredited English-medium bachelor’s degree (for PG entry) or scoring high on IGCSE/IB English at designated branch campuses, whereas UAE CAA-accredited universities enforce ministry-approved test lists (note also historic UAE Ministry **EmSAT** references at **emsat.moe.gov.ae** alongside MoE curriculum updates — verify current UAE CAA English rules directly with your university).\n\nNever assume an English-medium high-school letter waives IELTS/TOEFL at a Gulf university without reading that exact campus’s official policy.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I submit IELTS General Training or TOEFL ITP to Gulf universities?',
        answerEn:
          'No for IELTS General Training — Gulf universities require IELTS Academic; and institutional TOEFL ITP is normally valid only at the exact institution administering it rather than externally like TOEFL iBT.',
      },
      {
        questionEn: 'Why must I check TOEFL iBT Home Edition acceptance before booking?',
        answerEn:
          'Several Gulf ministries and universities accept only in-person test-centre TOEFL iBT and IELTS Academic sittings and refuse online at-home editions — always check the exact accepted-edition footnote on the university’s admissions webpage.',
      },
      {
        questionEn: 'How do Gulf universities verify that my IELTS or TOEFL score is genuine?',
        answerEn:
          'Universities verify IELTS Academic online using your Test Report Form (TRF) number via the IELTS Verification Service (ielts.org) and receive TOEFL iBT scores electronically from ETS using their 4-digit institutional DI code (ets.org).',
      },
      {
        questionEn: 'How do the two-year validity rules work for TOEFL iBT vs IELTS Academic?',
        answerEn:
          'ETS stops reporting TOEFL iBT scores two years after the test date (ets.org), and IELTS recommends a two-year acceptance window (ielts.org) — check whether your Gulf university measures the two years against application day or orientation/semester start.',
      },
    ],
  },

  'internationally-trained-nurses-licensing-gulf': {
    descriptionEn:
      'GCC clinical nursing licensure for overseas-educated nurses: UAE DHA Sheryan / DOH / MOHAP Unified PQR, Saudi SCFHS Mumaris+ & SNLE CBT, Qatar DHP, Oman OMSB & Bahrain NHRA, DataFlow PSV, 6-month GSC, and BLS.',
    sections: [
      {
        headingEn: 'Statutory PQR clearance before any clinical nursing shift in the GCC',
        bodyEn:
          'Graduating with a B.Sc. Nursing / BSN (or nursing diploma) and holding an active home-country nursing-council pin never authorises bedside nursing in a Gulf hospital until the **statutory health regulator of that exact jurisdiction** grants professional registration/eligibility.\n\nAcross all six GCC states, internationally educated nurses clear one five-stage regulatory sequence: (1) matching degree duration + continuous post-licensure bedside experience against the regulator’s **Professional Qualification Requirements (PQR)**, (2) **DataFlow Primary Source Verification (PSV)**, (3) **Prometric / Pearson VUE computer-based nursing licensure MCQ**, (4) **Eligibility Letter / Professional Classification**, and (5) **employer-linked clinical licence activation**.',
      },
      {
        headingEn: 'Choosing the right portal: UAE’s 3 emirate-level authorities vs national GCC boards',
        bodyEn:
          'Inside the **United Arab Emirates**, clinical nursing licences split across **three territorial authorities** (with inter-emirate endorsement/transfer rules once licensed): **Dubai Health Authority (DHA)** via **Sheryan** (**services.dha.gov.ae**) for Dubai healthcare facilities; **Department of Health — Abu Dhabi (DOH)** via TAMM for Abu Dhabi and Al Ain; and **Ministry of Health and Prevention (MOHAP, mohap.gov.ae)** across Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah.\n\nEach other GCC state runs one nationwide regulator: **Saudi Commission for Health Specialties (SCFHS, scfhs.org.sa)** via **Mumaris+**, **Qatar Ministry of Public Health — Department of Healthcare Professions (DHP, dhp.moph.gov.qa)**, **Oman Medical Specialty Board (OMSB)**, **Bahrain National Health Regulatory Authority (NHRA)**, and **Kuwait Ministry of Health**.',
        bullets: [
          'UAE (matched to employer emirate): DHA Sheryan (Dubai), DOH (Abu Dhabi/Al Ain), MOHAP (Sharjah & Northern Emirates)',
          'Saudi Arabia: SCFHS Mumaris+ portal + Saudi Nursing Licensing Exam (SNLE) on scfhs.org.sa',
          'Qatar: MoPH Department of Healthcare Professions (dhp.moph.gov.qa)',
          'Oman & Bahrain: OMSB (Oman) and NHRA (Bahrain) national healthcare licensure portals',
        ],
      },
      {
        headingEn: 'Mapping BSN vs GNM Diploma & bedside years to RN, Assistant Nurse, or Specialty Nurse',
        bodyEn:
          'Under the **UAE Unified Healthcare PQR** (**mohap.gov.ae**) and parallel **SCFHS / DHP / NHRA** classification manuals (**scfhs.org.sa/en/professional-classification-requirements**), regulators assign distinct titles — **Registered Nurse (RN)**, **Specialty Nurse** (ICU, Emergency, Neonatal, Operating Theatre, Renal), **Registered Midwife**, or **Practical / Assistant Nurse** — based on **(a) qualification level (accredited 3–4 yr BSN vs diploma)** and **(b) continuous post-registration hospital experience**.\n\nWatch two common disqualifiers: pre-registration student clinical rotations do **not** count toward post-licensure experience, and **clinical discontinuity gaps exceeding 2 years** trigger mandatory CME hours and supervised clinical re-entry training.',
        bullets: [
          'BSN / B.Sc. Nursing + PQR-specified post-licensure hospital years maps to Registered Nurse (RN)',
          'Nursing diplomas map to Practical/Assistant Nurse or transitional PQR rules depending on the regulator — check live PQR PDFs',
          'Student internships before home-council registration date are excluded from experience counts',
          'Out-of-practice clinical gaps (>2 years away from patient care) trigger strict re-entry/CME conditions',
        ],
      },
      {
        headingEn: 'DataFlow Primary Source Verification (PSV) & Prometric / SNLE nursing CBT exams',
        bodyEn:
          'In **DataFlow PSV** (**dhp.moph.gov.qa/en/Pages/PrimarysourceVerification.aspx**), investigators contact your awarding nursing school, home nursing council, and former hospital HR offices directly to authenticate your degree, transcript, registration, and stamped experience certificates (stating exact start/end dates and clinical ward role).\n\nUnless you hold an active Tier-1 national license explicitly exempted inside that regulator’s PQR annex, you sit the regulator’s **computer-based nursing MCQ examination** (DHA/DOH/MOHAP/DHP/OMSB/NHRA Prometric or Saudi **SNLE** via Prometric after Mumaris+ eligibility) testing adult medical-surgical, maternal-child, paediatric, psychiatric, pharmacology/dosage calculation, and nursing leadership — strictly capped (commonly **maximum 3 lifetime attempts** across UAE Unified PQR).',
      },
      {
        headingEn: '6-month Good Standing Certificate (GSC) clock & AHA-aligned BLS / ACLS cards',
        bodyEn:
          'Regulators require a **Certificate of Good Standing (GSC)** issued directly by the nursing council of your current/most recent practice confirming active status and zero disciplinary findings — crucially, **GCC regulators reject a GSC older than 6 months on submission day** (and Qatar DHP / Saudi SCFHS / UAE authorities specify council-to-DataFlow verification rules).\n\nMaintain an unexpired **Basic Life Support (BLS)** provider card (plus ACLS/PALS/NRP where applying for ICU/ER/Paediatric/Midwifery scopes) alongside passport and vaccination/malpractice items required at facility onboarding.',
        bullets: [
          'Time your Nursing Council Good Standing Certificate (GSC) carefully — valid for 6 months from issue date',
          'Hold current hands-on/AHA-aligned Basic Life Support (BLS) (+ ACLS/PALS/NRP for critical-care specialties)',
          'Ensure hospital experience letters sit on official letterhead with HR stamps, exact dates & RN/staff-nurse job title',
          'Respect the 3-attempt Prometric nursing exam cap — prepare thoroughly before booking Attempt 1',
        ],
      },
      {
        headingEn: 'Converting an Eligibility Letter into an active Facility Licence & work residency',
        bodyEn:
          'Passing DataFlow PSV + the Prometric CBT issues a time-limited **DHA Eligibility Letter / MOHAP Evaluation / SCFHS Classification**, which turns into an **active clinical Nursing Licence** only when an approved Gulf hospital, clinic, or home-health establishment links your profile, submits malpractice insurance, and sponsors your work residence visa.\n\nRules and PQR editions update periodically — this is general regulatory orientation, not legal, clinical, or immigration advice; deal exclusively with **services.dha.gov.ae**, **mohap.gov.ae**, **scfhs.org.sa**, and **dhp.moph.gov.qa**, and reject recruitment scammers promising "Prometric-exempt Gulf RN licences" for a fee.',
        bullets: [
          'Eligibility Letter / SCFHS Classification → hospital job offer → active facility Nursing Licence + work visa',
          'UAE DHA, DOH & MOHAP support official inter-authority licence transfer/endorsement once licensed',
          'Verify all official PSV, CBT, and registration fees directly on .gov.ae, .org.sa, and .gov.qa portals',
          'Never pay third-party agents claiming paid Prometric waivers or assured hospital sponsorship',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does my Indian INC/State Nursing Council, Philippine PRC, or UK NMC pin let me work immediately in the Gulf?',
        answerEn:
          'No — an active home-country nursing registration is a prerequisite verified via DataFlow and a 6-month Good Standing Certificate, after which you must obtain local DHA/DOH/MOHAP, SCFHS, DHP, OMSB, or NHRA licensure before touching patients.',
      },
      {
        questionEn: 'How do the three UAE nursing regulators (DHA, DOH, MOHAP) divide the country?',
        answerEn:
          'DHA Sheryan (services.dha.gov.ae) licenses nurses working in Dubai; DOH licenses Abu Dhabi and Al Ain; and MOHAP (mohap.gov.ae) licenses Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah (with official transfer pathways between the three).',
      },
      {
        questionEn: 'Why do nurses sometimes have to reorder their Good Standing Certificate mid-application?',
        answerEn:
          'GCC health authorities enforce a strict 6-month validity limit from the GSC issue date, so ordering a GSC months before DataFlow or Mumaris+/Sheryan submission can cause it to expire before review.',
      },
      {
        questionEn: 'How are 3-year GNM diplomas classified compared with 4-year B.Sc. Nursing degrees in the Gulf?',
        answerEn:
          'Under current UAE Unified PQR and SCFHS/DHP manuals, a Bachelor of Nursing is generally required for Registered Nurse (RN) classification, whereas nursing diplomas map to Practical/Assistant Nurse (or transitional experience-specific rules) — read the live PQR PDF on your target regulator’s site.',
      },
      {
        questionEn: 'What is the difference between a DHA Eligibility Letter and an active DHA Nursing Licence?',
        answerEn:
          'Passing DataFlow + Prometric on Sheryan issues a DHA Eligibility Letter proving you meet clinical standards; it activates into a full DHA Nursing Licence once a Dubai healthcare employer links your Sheryan profile and activates sponsorship.',
      },
    ],
  },

  'linguistics-and-language-studies-degrees-in-russia-cis': {
    descriptionEn:
      'Linguistics (Lingvistika 45.03.02), Philology (Filologiya 45.03.01) & Specialist Translation (Perevod i perevodovedenie 45.05.01) across Russia & CIS universities (education-in-russia.com, msu.ru): tracks, podfak & admissions.',
    sections: [
      {
        headingEn: 'Separating Linguistics, Philology & Specialist Translation codes in Russia & CIS',
        bodyEn:
          'Under Russian federal state educational standards (FGOS group 45.00.00, mirrored closely across CIS national universities on **studyinrussia.ru/en/** and Lomonosov MSU at **msu.ru/en/**), language degrees split into **three distinct academic directions** rather than one generic "languages" major:\n\n**Linguistics (Lingvistika, e.g. 45.03.02)** studies phonetics, morphology, syntax, semantics, pragmatics, intercultural communication, and **computational / corpus linguistics (NLP)**; **Philology (Filologiya, e.g. 45.03.01)** pairs historical and synchronic grammar with **canonical literary history, textual criticism, and cultural studies**; and **Translation & Translation Studies (Perevod i perevodovedenie)** exists both as a Bachelor’s profile inside Linguistics AND as a standalone **five-year Specialist (spetsialitet, 45.05.01)** training conference simultaneous/consecutive interpreters and technical translators.',
      },
      {
        headingEn: 'Matching direction profiles (computational, literary, interpreting, or pedagogy) to your goal',
        bodyEn:
          'Inside each direction, Russian and CIS faculties assign incoming cohorts to a named **educational profile (profil)** plus **two (or three) mandatory foreign working languages** — for example pairing Russian/English with Mandarin, Arabic, German, French, Spanish, Turkish, or Kazakh/Uzbek/Armenian.\n\nInspect the exact semester curriculum grid (uchebny plan) on the faculty webpage before applying: a student aiming at **NLP / speech-technology localization** chooses Theoretical & Applied / Computational Linguistics, a student aiming at **Russian as a Foreign Language (RKI) teaching or Slavic literature** chooses Russian/Applied Philology, and a student aiming at **booth interpreting** checks simultaneous-interpreting lab hours.',
        bullets: [
          'Linguistics (Lingvistika): structural/theoretical linguistics, corpus & computational NLP, intercultural communication',
          'Philology (Filologiya): classical/modern language paired with literary canon, poetics & RKI teaching',
          'Translation & Interpreting: Bachelor’s profile OR 5-year Specialist (Perevod i perevodovedenie) with simultaneous-booth training',
          'Foreign-Language Pedagogy: Pedagogicheskoe obrazovanie tracks focused on classroom methodology',
        ],
      },
      {
        headingEn: 'Working-language baselines & Humanities Preparatory Faculty (podfak) year',
        bodyEn:
          'Medium of instruction in language faculties is nuanced: while selected Master’s tracks (for example English-taught Intercultural Communication, Cognitive/Applied Linguistics, or Russian Studies) lecture in English, **most undergraduate Philology and Translation tracks use Russian (or the CIS state language) as the base language of contrastive grammar and translation**.\n\nInternational applicants without TORFL-1/TORFL-2 Russian proficiency first complete a **Humanities-stream Preparatory Faculty (podfak, 1 academic year)** covering intensive Russian, Russian literature, history, and social studies before sitting faculty entrance exams.',
      },
      {
        headingEn: 'Bachelor / 5-yr Specialist / Master / Aspirantura progression & applying via official portals',
        bodyEn:
          'Most tracks follow the **4-year Bachelor’s → 2-year Master’s → 3-year Aspirantura** sequence (alongside the **5-year Specialist** in high-level diplomatic/technical translation). Foreign nationals apply either **directly on the university’s international portal** (such as **msu.ru/en/** or specialist linguistic universities) for contract seats or via **Rossotrudnichestvo’s state scholarship portal (education-in-russia.com)** for Russian Government Quota places.\n\nConfirm exact entrance subjects (commonly Russian language + foreign language + literature/interview), apostille/translation rules, and tuition directly on official university pages — no agent can promise quota selection.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Philology (Filologiya) differ from Linguistics (Lingvistika) at Russian & CIS universities?',
        answerEn:
          'Linguistics treats language scientifically as a formal/cognitive/computational system (plus applied translation/communication profiles), whereas Philology integrates deep language study with literary history, textual analysis, and cultural texts (msu.ru/en/).',
      },
      {
        questionEn: 'Is Translation & Interpreting a 4-year Bachelor’s or a 5-year Specialist degree in Russia?',
        answerEn:
          'Both exist: many universities offer a 4-year Bachelor’s in Linguistics (Translation profile) alongside a dedicated 5-year Specialist degree in Translation and Translation Studies (Perevod i perevodovedenie, 45.05.01) — check the exact qualification code on studyinrussia.ru.',
      },
      {
        questionEn: 'Can I study Russian as a Foreign Language (RKI) or Applied Linguistics in English?',
        answerEn:
          'Selected Russian and CIS universities run English-medium Master’s programmes in Applied/Cognitive Linguistics, Intercultural Communication, or Russian Studies, whereas most undergraduate philology/translation tracks require Russian as a working language — verify per course.',
      },
      {
        questionEn: 'Which Preparatory Faculty stream prepares international students for Philology or Linguistics?',
        answerEn:
          'Applicants without Russian fluency enrol in the Humanities (gumanitarny) stream of a university Preparatory Faculty, studying intensive Russian alongside introductory literature, history, and social sciences.',
      },
      {
        questionEn: 'How do Master’s degrees in Linguistics or Translation add specialization?',
        answerEn:
          'Two-year Master’s (magistratura) tracks allow Bachelor’s graduates to specialize in narrow domains such as Conference Simultaneous Interpreting, Computational/Corpus Linguistics, Audiovisual Translation, or Teaching Russian as a Foreign Language (RKI) — check education-in-russia.com and university portals.',
      },
    ],
  },

  'logistics-and-supply-chain-management-studies-in-the-gulf': {
    descriptionEn:
      'BSc/BBA and MSc Logistics & Supply Chain Management degrees across the GCC: Jebel Ali/Khalifa/Hamad/Jeddah/Salalah trade corridors, ERP/procurement/cold-chain coursework, CAA/MoEHE/ETEC + CILT/CIPS accreditation.',
    sections: [
      {
        headingEn: 'GCC multimodal trade corridors driving BSc, BBA & MSc supply-chain faculties',
        bodyEn:
          'Positioned along Europe–Asia sea-air transshipment arteries — from Jebel Ali, Khalifa Port, and DXB/DWC air-cargo hubs in the **UAE** to Jeddah/King Abdulaziz ports & logistics zones in **Saudi Arabia** (**studyinsaudi.sa/en**), Hamad Port/Airport in **Qatar** (**edu.gov.qa/en/**), Sohar/Salalah/Duqm in **Oman**, Khalifa Bin Salman Port in **Bahrain**, and **Kuwait** — Gulf business and industrial-engineering faculties offer English-taught **BBA / BSc and MSc / MBA concentrations in Logistics and Supply Chain Management**.\n\nUnlike marine-engineering or shipboard deck cadet diplomas, a **Supply Chain & Logistics** degree is an analytical **end-to-end commercial operations credential** covering strategic sourcing, demand forecasting, warehouse automation, multimodal freight, customs compliance, and network optimization.',
      },
      {
        headingEn: 'Quantitative, ERP & operations modules inside a Gulf supply-chain syllabus',
        bodyEn:
          'Accredited BBA/BSc and MSc Supply Chain curricula blend financial/operations management with linear programming, inventory models, enterprise resource planning (SAP/ERP), and GCC free-zone/customs case studies, frequently embedding credit-bearing industry internships inside logistics parks or retail/healthcare distributors:',
        bullets: [
          'Strategic procurement, supplier negotiation, contract law & sustainable sourcing',
          'Warehouse automation, cold-chain storage, EOQ/safety-stock inventory modelling & WMS tools',
          'Multimodal freight routing (air cargo, containerised ocean, GCC land corridors & last-mile e-commerce)',
          'Incoterms, GCC customs/free-zone documentation, trade finance & humanitarian/energy logistics',
          'Operations research, simulation, ERP systems & supply-chain risk/analytics',
          'Final-year industry capstone project or supervised supply-chain internship',
        ],
      },
      {
        headingEn: 'Checking statutory ministry recognition (CAA, KHDA, ETEC, MoEHE) + CILT / CIPS links',
        bodyEn:
          'Verify **two separate accreditation layers** before enrolling: first, statutory **host-country higher-education recognition** — federal **CAA** (**caa.ae**) under **MoHESR** (**mohesr.gov.ae**) and/or Dubai **KHDA** in the UAE, **ETEC/NCAAA** via **studyinsaudi.sa** in Saudi Arabia, **MoEHE** (**edu.gov.qa/en/**) in Qatar, and **MOHERI/OAAAQA**, Bahrain **HEC**, or Kuwait **MOHE** elsewhere.\n\nSecond, check whether the business/engineering school holds AACSB/EQUIS/ABET accreditation or **mapped exam exemptions** with professional bodies such as the **Chartered Institute of Logistics and Transport (CILT)** or **Chartered Institute of Procurement & Supply (CIPS)** — confirming exemption currency on CILT/CIPS’s own site.',
      },
      {
        headingEn: 'Procurement, 3PL freight, aviation/retail operations & realistic Gulf hiring notes',
        bodyEn:
          'Graduates compete for analyst and planner roles across third-party logistics (**3PL**) providers, free-zone distribution centres, airline cargo divisions, e-commerce fulfilment, hospital/pharma cold chains, energy-project procurement, and retail merchandising.\n\nRemember that Gulf graduate employment requires **employer-sponsored work residency** (subject to nationalisation quotas and labour rules in each GCC state), and no university degree promises a job offer or salary — evaluate programmes on verified module rigour, ERP/analytics lab training, and accredited internship partnerships.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Supply Chain Management differ from narrow transport or freight logistics?',
        answerEn:
          'Logistics concentrates on moving, clearing, and warehousing inventory across transport nodes, whereas Supply Chain Management spans the entire upstream-to-downstream value network — demand planning, supplier procurement, manufacturing scheduling, logistics, and reverse returns.',
      },
      {
        questionEn: 'Should I pick a Supply Chain degree or a specialized Maritime / Aviation degree?',
        answerEn:
          'Choose BBA/BSc/MSc Supply Chain Management if you want broad procurement, inventory, ERP, retail, and multimodal trade skills across industries; choose a dedicated Maritime/Ports or Aviation Management programme if you want technical port-terminal or airport/airline operations.',
      },
      {
        questionEn: 'What English and mathematics preparation do Gulf supply-chain degrees require?',
        answerEn:
          'English-taught BBA/BSc and MSc Supply Chain programmes typically require IELTS Academic or TOEFL iBT plus secondary Mathematics readiness (even stronger calculus/statistics prerequisites when the BSc sits inside an Industrial Engineering faculty) — check the exact university page.',
      },
      {
        questionEn: 'How do I check if a UAE logistics degree carries federal CAA accreditation?',
        answerEn:
          'Look up both the university and the exact BBA/BSc/MSc Supply Chain programme title on the UAE Commission for Academic Accreditation portal at caa.ae (and khda.gov.ae for Dubai free-zone campuses).',
      },
    ],
  },

  'mbbs-in-kyrgyzstan-for-indian-students': {
    descriptionEn:
      'General Medicine (MD) in Bishkek & Osh, Kyrgyzstan for Indian applicants: mandatory prior NTA NEET-UG (neet.nta.nic.in), 54-month + 12-month clerkship scrutiny under NMC FMGL 2021 (nmc.org.in), Kyrgyz study visa, and NBEMS FMGE/NExT.',
    sections: [
      {
        headingEn: 'Gate 1: Qualifying in NTA NEET-UG (neet.nta.nic.in) prior to any Kyrgyz admission',
        bodyEn:
          'For Indian citizens and Overseas Citizens of India (OCI) planning to return and practise medicine in India, **holding a valid qualifying NTA NEET-UG scorecard (neet.nta.nic.in) before taking admission** to any medical institution in Bishkek, Osh, Jalal-Abad, or Kant is a non-negotiable statutory prerequisite under **National Medical Commission (nmc.org.in)** rules.\n\nNever accept an agent’s claim that you can "join Year 1 in Kyrgyzstan now and pass NEET next year" — enrolling abroad without a valid pre-admission NEET-UG qualification permanently bars Indian screening-exam and State Medical Council eligibility. Confirm NEET score validity windows directly on neet.nta.nic.in and nmc.org.in.',
      },
      {
        headingEn: 'Gate 2: Auditing 5-year vs 6-year Kyrgyz MD curricula against NMC FMGL Regulations 2021',
        bodyEn:
          'Under India’s **NMC Foreign Medical Graduate Licentiate (FMGL) Regulations, 2021** (**nmc.org.in**), a foreign primary medical qualification is valid for Indian licensure **only if every cumulative condition is met**: (a) **minimum 54 months (4.5 years) of theoretical & clinical coursework**, PLUS (b) a **mandatory 12-month supervised internship/clerkship completed in the exact same foreign medical institution**, (c) **entirely English-medium instruction**, (d) coverage of all prescribed NMC Schedule-I clinical subjects, and (e) **grant of licence/registration eligibility to practise medicine in the Kyrgyz Republic** on par with Kyrgyz citizens.\n\nBecause several Kyrgyz medical schools historically marketed **5-year MD diplomas** (or split pre-clinical/clinical transfers across campuses), obtain written official confirmation from the Kyrgyz university registrar and cross-check NMC public notices on **nmc.org.in** before paying a single rupee.',
      },
      {
        headingEn: 'Direct Kyrgyz university verification, PCB marks & bedside Russian/Kyrgyz language classes',
        bodyEn:
          'Apply using the official .kg domain of an accredited Kyrgyz medical university (verifying Ministry of Education and Science of the Kyrgyz Republic accreditation plus attached teaching-hospital bed capacity), submitting Class 10 & Class 12 mark sheets (meeting PCB + English minimums under NMC Eligibility rules), your **NEET-UG scorecard**, and passport.\n\nEven inside a compliant English-taught Kyrgyz General Medicine curriculum, universities teach compulsory **Russian and/or Kyrgyz language modules** so clinical-year students can take patient histories in Bishkek or Osh public hospitals — verify semester tuition and hostel charges directly on the .kg website rather than third-party "all-inclusive INR package" brochures.',
        bullets: [
          'Verify valid pre-admission NTA NEET-UG qualification on neet.nta.nic.in',
          'Audit 54 months academic + 12 months same-institution internship + Kyrgyz practice license clause by clause against nmc.org.in',
          'Avoid mid-course campus or university transfers (FMGL requires completing study + internship at the SAME institution)',
          'Verify official USD/KGS tuition directly with the Kyrgyz university finance office — never pay unreceipted agent cash',
        ],
      },
      {
        headingEn: 'Kyrgyz Republic study e-Visa / consular visa & post-arrival address registration',
        bodyEn:
          'Admitted students receive university-backed Ministry of Foreign Affairs visa authorisation for a **Kyrgyz Republic student visa** (never travel on a tourist e-Visa expecting onshore student conversion without explicit official MFA rules), followed promptly after landing in Bishkek or Osh by **mandatory local address registration (talon), medical checks, and annual visa extension** through the university’s international dean’s office.\n\nRules change frequently — this is general information, not immigration advice; verify current Kyrgyz Republic student-visa and registration rules on official Kyrgyz MFA portals and with your admitting university before booking flights.',
      },
      {
        headingEn: 'Gate 3: NBEMS FMGE / NExT screening (natboard.edu.in) + 12-month Indian CRMI internship',
        bodyEn:
          'After completing a compliant Kyrgyz MD Physician degree, local 12-month clerkship, and Kyrgyz practice-licensing requirement, returning graduates must clear India’s statutory **Foreign Medical Graduate Examination (FMGE)** administered by **NBEMS (natboard.edu.in)** — transitioning to the **National Exit Test (NExT)** per NMC notifications — AND subsequently complete **another 12-month Compulsory Rotating Medical Internship (CRMI) in an NMC-approved Indian teaching hospital** before permanent State Medical Council registration.\n\nCheck NBEMS’s published **college-wise FMGE pass-rate PDFs** on **natboard.edu.in** before shortlisting any Kyrgyz medical institute — historical pass percentages vary sharply across Kyrgyz colleges.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is a standalone 5-year MD course in Kyrgyzstan risky under India’s NMC FMGL 2021 rules?',
        answerEn:
          'NMC’s FMGL Regulations 2021 (nmc.org.in) mandate at least 54 months of medical coursework PLUS an additional 12-month internship at the same foreign institution (totalling at least 5.5–6 years) alongside Kyrgyz practice-licence eligibility — verify exact compliance on nmc.org.in before enrolling.',
      },
      {
        questionEn: 'Can an Indian student transfer from one Kyrgyz medical school to another mid-degree?',
        answerEn:
          'Under NMC FMGL Regulations 2021 (nmc.org.in), the entire medical course and 12-month internship must be completed in the same foreign medical institution with no mid-course transfer across institutions or countries.',
      },
      {
        questionEn: 'Where can I check real historical FMGE pass rates of specific Kyrgyz medical colleges?',
        answerEn:
          'NBEMS and NMC publish official country-wise and institution-wise FMGE candidate/pass statistics on natboard.edu.in and nmc.org.in — review those official PDFs before choosing any college.',
      },
      {
        questionEn: 'Do graduates still complete an internship in India even after doing a 12-month clerkship in Kyrgyzstan?',
        answerEn:
          'Yes — under NMC FMGL rules, returning foreign medical graduates must complete both the 12-month clerkship abroad AND, after clearing FMGE/NExT (natboard.edu.in), a 12-month supervised CRMI internship in India prior to permanent registration.',
      },
    ],
  },

  'medical-universities-in-russia-for-international-students': {
    descriptionEn:
      'Studying 6-year General Medicine (Lechebnoe delo 31.05.01 Specialist) in Russia (studyinrussia.ru): English-medium vs bilingual vs Russian-medium medical universities, accreditation, and mandatory NMC / NEET-UG / FMGE-NExT checks.',
    sections: [
      {
        headingEn: 'Six-year Specialist General Medicine (Lechebnoe delo 31.05.01) at Russian universities',
        bodyEn:
          'In the Russian Federation (**studyinrussia.ru/en/**), primary undergraduate medical education is awarded not as a Bachelor’s degree, but as a **six-year full-time single-cycle Specialist (spetsialitet) diploma in General Medicine (Lechebnoe delo, federal code 31.05.01)** (alongside five-year Dentistry 31.05.03 and Pharmacy 33.05.01) taught at dedicated Ministry of Health medical universities and medical institutes inside classical federal/state universities.\n\nThis guide outlines Russia’s six-year Specialist medical curriculum, language models, and regulatory checks objectively — without ranking medical schools or promising foreign licensing.',
      },
      {
        headingEn: 'Years 1–3 pre-clinical sciences, Years 4–6 hospital rotations & State Final Attestation',
        bodyEn:
          'Russian General Medicine curricula spend Years 1–3 on anatomy, histology, biochemistry, physiology, pathology, microbiology, pharmacology, and propaedeutics of internal diseases (paired with medical Latin and clinical Russian), transitioning in Years 4–6 into rotation blocks across internal medicine, surgery, obstetrics/gynaecology, paediatrics, neurology, infectious diseases, and emergency care at affiliated city clinical hospitals, concluding with Russia’s three-stage **State Final Attestation (GIA)** and **primary specialist accreditation (pervichnaya akkreditatsiya)**.\n\nInspect each university’s official .ru website (for example standalone medical universities such as Sechenov University in Moscow or federal university medical faculties) to confirm Rosobrnadzor state accreditation, simulation-centre facilities, and entrance chemistry/biology exams.',
      },
      {
        headingEn: 'Full 6-year English-medium vs Russian-medium (and why bilingual claims break NMC rules)',
        bodyEn:
          'Verify the **exact language licence across all six years** in writing before applying: (1) **Full 6-year English-medium General Medicine** delivers lectures, seminars, and exams in English from Year 1 through Year 6 while teaching Russian as a compulsory subject so students can interview Russian-speaking ward patients; (2) **Russian-medium General Medicine** requires completing a 1-year Medical-Biological Preparatory Faculty (podfak) first; and (3) some legacy courses ran **"bilingual" (Years 1–3 English, Years 4–6 Russian)**.\n\nWarning for Indian applicants: India’s NMC FMGL rules require the **entire medical programme to be taught in English** — a bilingual course that switches lectures/assessments into Russian in Year 4 risks disqualification.',
      },
      {
        headingEn: 'Non-negotiable India-side audit (nmc.org.in, neet.nta.nic.in & natboard.edu.in)',
        bodyEn:
          'Indian citizens and OCI candidates intending to practise in India must verify **every clause of NMC’s Foreign Medical Graduate Licentiate (FMGL) Regulations 2021** directly on **nmc.org.in** before paying Russian admission or consultancy fees — including **valid prior NEET-UG qualification** (**neet.nta.nic.in**), **full English-medium delivery**, **how Russia’s 6-year 31.05.01 curriculum + Russian primary accreditation (pervichnaya akkreditatsiya, conducted in Russian under Russian Ministry of Health rules) satisfies NMC’s 54-month + 12-month same-institution internship AND host-country licence-to-practise clause**, followed on return by **NBEMS FMGE / NExT** (**natboard.edu.in**) and a 12-month Indian CRMI internship.\n\nRules and NMC FAQs/public notices update periodically — this is general regulatory information, not legal or licensing advice; read NMC’s official advisories on **nmc.org.in** yourself.',
        bullets: [
          'Mandatory pre-admission NEET-UG qualification verified on neet.nta.nic.in',
          'Audit full 6-year English instruction, internship hours & Russian pervichnaya akkreditatsiya practice-licence rules against nmc.org.in',
          'Zero mid-course university transfer permitted under NMC FMGL Regulations 2021',
          'Check official college-wise FMGE pass percentages published by NBEMS before shortlisting',
        ],
      },
      {
        headingEn: 'Verifying RUB tuition directly on .ru domains and avoiding package scams',
        bodyEn:
          'Look up annual **RUB contract tuition**, dormitory charges, and entrance exam dates directly on the Russian university’s official .ru website (and check World Directory of Medical Schools — WDOMS — listing if targeting USMLE/PLAB/AMC pathways outside India, verifying each regulator’s current ECFMG/GMC rules separately).\n\nReject any agent promising "NMC-assured seats without exams" or demanding full six-year upfront fee transfers into private offshore accounts.',
      },
    ],
    faqs: [
      {
        questionEn: 'What official Russian degree title corresponds to MBBS?',
        answerEn:
          'Russian universities confer a 6-year full-time Specialist (spetsialitet) qualification in General Medicine (Lechebnoe delo, code 31.05.01) — verify state accreditation and English-medium delivery across all 6 years on the university’s official .ru domain.',
      },
      {
        questionEn: 'Why must Indian students scrutinise Russian "bilingual" vs full English-medium medicine?',
        answerEn:
          'India’s NMC FMGL Regulations 2021 (nmc.org.in) require the entire foreign medical course to be taught in English, plus prior NEET-UG qualification (neet.nta.nic.in) and host-country registration eligibility — verify every FMGL requirement directly on nmc.org.in.',
      },
      {
        questionEn: 'What is Russian primary accreditation (pervichnaya akkreditatsiya) after Year 6?',
        answerEn:
          'In Russia, graduating medical specialists pass multi-stage federal pervichnaya akkreditatsiya (conducted under Russian health regulations) to obtain the right to practise medicine in Russia — Indian applicants must check how this interacts with NMC’s host-country licence requirement on nmc.org.in.',
      },
      {
        questionEn: 'How do I compare Russian medical universities objectively without marketing rankings?',
        answerEn:
          'Check four verifiable official sources: Rosobrnadzor accreditation + RUB fee orders on the university’s .ru website, studyinrussia.ru, WDOMS listing, and NBEMS’s published institution-wise FMGE pass-rate reports.',
      },
    ],
  },

  'netherlands-student-visa-and-residence-permit': {
    descriptionEn:
      'Dutch Entry and Residence Procedure (TEV) via IND recognised-sponsor universities (ind.nl & studyinnl.org): MVV provisional stay sticker vs VVR residence card, IND monthly financial norm, TB test, and MoMi 50% BSA progress rule.',
    sections: [
      {
        headingEn: 'Dutch recognised-sponsor TEV model: your university files with the IND (ind.nl)',
        bodyEn:
          'Unlike countries where admitted students queue independently to lodge a national visa dossier from scratch, non-EU/EEA/Swiss study immigration in the Netherlands runs through the **Entry and Residence Procedure (TEV)** led by your **Dutch research university or university of applied sciences acting as an IND Recognised Sponsor (erkend referent)** (**ind.nl/en/residence-permits/study**).\n\nOnce you accept an unconditional/visa-ready offer and satisfy the university’s visa-dossier upload and financial transfer, the university submits your application directly to the **Immigration and Naturalisation Service (IND)**. Rules change frequently — this is general information, not immigration advice; verify current IND fees and rules on **ind.nl** and **studyinnl.org** before acting.',
      },
      {
        headingEn: 'MVV entry sticker (90-day travel window) vs VVR student residence card',
        bodyEn:
          'The Dutch TEV procedure covers **two distinct immigration documents** depending on your passport (**ind.nl/en/residence-permits/study**): an **MVV (machtiging tot voorlopig verblijf)** is a Category-D provisional residence sticker placed into your passport at a Dutch Embassy/Consulate allowing you to **enter** the Netherlands, whereas the **VVR (verblijfsvergunning regulier voor studie)** is the biometric **Dutch student residence card** collected at an IND desk after you arrive.\n\nWhile most non-EU nationalities require **both MVV + VVR** via one combined TEV filing, citizens of statutory **MVV-exempt countries** (such as Australia, Canada, Japan, New Zealand, South Korea, UK, USA, Vatican City, Monaco — confirm the active list on **ind.nl**) skip the embassy MVV sticker while their Dutch university still files for their VVR residence permit.',
        bullets: [
          'MVV = 90-day passport entry sticker collected at a Dutch diplomatic mission prior to flying (for MVV-required nationalities)',
          'VVR = biometric Dutch residence-permit card collected at an IND desk after arriving in the Netherlands',
          'Only an IND Recognised Sponsor institution (listed in IND’s public register on ind.nl) can sponsor a study VVR',
        ],
      },
      {
        headingEn: 'IND monthly living-cost norm (studienorm), antecedent declaration & TB screening',
        bodyEn:
          'To let your Dutch university submit your TEV file to the IND, you upload your passport, signed **IND Antecedents Certificate**, **Tuberculosis (TB) Declaration** (nationalities not on IND’s TB-exempt list complete a GGD municipal chest X-ray within three months of arrival), and **proof of sufficient financial means**.\n\nTwice a year (1 January and 1 July) the IND updates the mandatory **monthly living-cost norm (normbedrag)** on **ind.nl/en/residence-permits/study** — Dutch universities commonly ask non-EU students either to transfer **12 months of IND living funds + Year-1 institutional tuition** into the university’s escrow/student account (refunded to your Dutch IBAN after arrival) or present IND-compliant scholarship/bank proofs.',
      },
      {
        headingEn: 'BRP municipal registration, MoMi 50% ECTS progress monitoring & TWV work limits',
        bodyEn:
          'Upon landing in the Netherlands, complete **municipal Basisregistratie Personen (BRP) registration** to obtain your **BSN citizen service number**, collect your VVR card at the IND desk, and arrange mandatory Dutch health/student insurance.\n\nThroughout enrolment, Dutch Modern Migration Policy (**MoMi**) obliges your university to monitor **annual study progress — requiring at least 50% of nominal annual credits (30 of 60 ECTS)** every academic year (separate from a university’s stricter Year-1 Bindend Studieadvies academic rule) or report insufficient progress to the IND. Part-time student work requires either an **employer-held TWV work permit capped at strict weekly term-time hours OR full-time June–August seasonal work** (and post-graduation **Orientation Year — zoekjaar** permits follow separate IND rules) — verify active IND work and progress rules on **ind.nl**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I lodge a Dutch student residence permit directly at an embassy without my university?',
        answerEn:
          'No — for higher-education study in the Netherlands, only a Dutch institution listed on the IND’s Public Register of Recognised Sponsors can lodge the TEV / study-residence application with the IND on your behalf (ind.nl/en/residence-permits/study).',
      },
      {
        questionEn: 'Why did my Dutch university ask me to transfer living expenses to its bank account?',
        answerEn:
          'Transferring 12 months of the IND’s statutory monthly living norm into the university’s account is a widely used IND-accepted way to prove financial solvency upfront; once you open a Dutch bank account after arrival, the university refunds your living deposit to you.',
      },
      {
        questionEn: 'What is the IND 50% ECTS study-progress rule (studievoortgangsnorm)?',
        answerEn:
          'To retain a Dutch study residence permit (VVR), students must earn at least 50% of nominal annual credits (30 ECTS out of 60 ECTS) each academic year unless documented excusable circumstances are accepted by the university — verify on ind.nl.',
      },
      {
        questionEn: 'Can non-EU students work part-time immediately on a Dutch VVR card?',
        answerEn:
          'Unlike countries where the student visa itself grants work access without employer paperwork, Dutch rules generally require your employer to obtain a free TWV work permit from UWV (choosing either capped weekly hours year-round OR seasonal full-time work in June–August — verify current self-employment & TWV rules on ind.nl).',
      },
    ],
  },

  'norway-university-admission-and-application-portal-explained': {
    descriptionEn:
      'Norwegian university admissions (studyinnorway.no): Søknadsweb direct international Master’s portals (Nov–Dec non-EU deadlines) vs Samordna opptak Norwegian-medium Bachelor’s, HK-dir GSU-listen, non-EU NOK tuition, and UDI study permits.',
    sections: [
      {
        headingEn: 'Søknadsweb international portals vs Samordna opptak domestic coordination',
        bodyEn:
          'International applicants researching **Norway** (**studyinnorway.no**) encounter two distinct application portals depending on qualification origin and teaching language:\n\n**Samordna opptak** (**samordnaopptak.no/info/english/** — the Norwegian Universities and Colleges Admission Service) coordinates **Norwegian-taught undergraduate admission** (requiring certified B2/Bergenstesten/Norwegian upper-secondary proficiency). By contrast, **non-EU/EEA and international applicants targeting English-taught Master’s degrees (and the small set of English-taught Bachelor’s degrees)** apply **directly inside each Norwegian university’s online portal (Søknadsweb)** — observe that **non-EU/EEA autumn deadlines close remarkably early, typically between 1 November and 15 December** of the preceding year!',
        bullets: [
          'English-taught Master’s & international Bachelor’s: apply directly via each university’s Søknadsweb portal (non-EU deadlines typically Nov–Dec)',
          'Norwegian-taught undergraduate degrees: coordinated via Samordna opptak (requires certified Norwegian + English)',
          'Confirm your exact applicant group (Non-EU/EEA vs EU/EEA vs Nordic) first on the university’s webpage',
        ],
      },
      {
        headingEn: 'HK-dir GSU-listen comparability & quantitative academic ranking (zero personal-essay fluff)',
        bodyEn:
          'Norwegian public universities screen credentials deterministically rather than holistically: for undergraduate entry, admissions officers check HK-dir’s **GSU List (Generell studiekompetanse — Higher Education Entrance Qualification)** — note that applicants from several countries whose secondary schooling spans 12 years (including India and the USA on GSU-listen) commonly require **1 year of accredited university education on top of high school** to achieve Norwegian GSU, plus specific real-fag mathematics/physics prerequisites where stated.\n\nFor **two-year Master’s (120 ECTS)** entry, committees verify an accredited Bachelor’s degree carrying **at least 80 ECTS of academic specialization** directly matching the Norwegian Master’s discipline and rank eligible candidates **strictly by converted undergraduate grade average (commonly C minimum on the ECTS A–F scale)**.',
        bullets: [
          'Check HK-dir’s GSU List first — several non-European 12-year school diplomas require +1 year of university study for Norwegian GSU',
          'Master’s screening requires 80+ ECTS in the relevant major discipline + minimum C-grade equivalent',
          'Seats allocate by calculated academic GPA / competition points, rarely by extracurriculars or essays',
        ],
      },
      {
        headingEn: 'English tests vs strict Norwegian B2 requirements on bachelor’s tracks',
        bodyEn:
          'Almost all public undergraduate degrees in Norway lecture in Norwegian (bokmål/nynorsk) and require **both** English proficiency AND certified upper-secondary / **Norwegian Test at CEFR B2** across all skills.\n\nConversely, Norway’s wide portfolio of **two-year English-taught Master’s degrees** requires **only English proficiency** — satisfied via **TOEFL iBT, IELTS Academic, PTE Academic, or Cambridge C1/C2** (or GSU-listed secondary/bachelor’s exemptions published on **studyinnorway.no** and each university’s Søknadsweb guide).',
        bullets: [
          'English-taught Master’s (2 years / 120 ECTS): TOEFL iBT, IELTS Academic, PTE Academic, or C1/C2',
          'Most Bachelor’s degrees in Norway teach in Norwegian and enforce certified CEFR B2 Norwegian',
          'Verify country-specific English exemptions on HK-dir’s GSU List and your university’s admission page',
        ],
      },
      {
        headingEn: 'Statutory NOK tuition for non-EU/EEA citizens vs tuition-free EU/EEA/Swiss study',
        bodyEn:
          'Under amendments to Norway’s Universities and University Colleges Act, **public Norwegian universities and university colleges charge full cost-covering NOK tuition fees to citizens from outside the EU/EEA and Switzerland** (with narrow statutory exemptions — such as incoming bilateral exchange students, selected NORPART/Panorama scholars, or holders of qualifying permanent/family Norwegian residence rights; check **studyinnorway.no**).\n\n**EU/EEA and Swiss citizens** continue to pay **zero tuition** at Norwegian public institutions, remitting only the small per-semester student-welfare contribution (**semesteravgift** to Studentsamskipnaden). Because NOK tuition varies sharply between humanities and lab/arts programmes, verify the exact annual NOK rate on the university’s official website.',
        bullets: [
          'Non-EU/EEA/Swiss degree entrants: pay university-set annual NOK tuition fees at public Norwegian institutions',
          'EU/EEA & Swiss citizens (plus statutory-exempt categories): NOK 0 tuition + per-semester semesteravgift',
          'Institutional tuition waivers in Norway are scarce — budget from verified official NOK schedules',
        ],
      },
      {
        headingEn: 'UDI Study Residence Permit (udi.no): NOK subsistence deposit & 20-hour work rule',
        bodyEn:
          'Admitted non-EU/EEA students apply online to the **Norwegian Directorate of Immigration (UDI)** (**udi.no/en/want-to-apply/studies/**) for a **Study Residence Permit**, documenting (1) official full-time admission, (2) **first-year NOK tuition payment** (unless exempt), (3) **12 months of living subsistence in NOK** matching UDI’s annual Lånekassen-linked rate — typically transferred into the admitting Norwegian university’s dedicated student deposit account — and (4) student housing.\n\nGranted UDI study permits typically include part-time work permission (commonly up to 20 hours/week in term and full-time in holidays, renewed annually only upon satisfactory study progress). Rules and NOK subsistence thresholds change annually — this is general information, not immigration advice; verify active UDI requirements directly on **udi.no** before acting.',
        bullets: [
          'Apply via udi.no/en/want-to-apply/studies/ + VFS/embassy document handover',
          'Document both NOK tuition AND UDI’s annual NOK subsistence deposit (often held temporarily in the university’s deposit account)',
          'Verify current UDI weekly work-hour limits, renewal study-progress checks & post-study job-seeker rules on udi.no',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do non-EU Master’s deadlines in Norway close as early as November or December?',
        answerEn:
          'Norwegian public universities close Søknadsweb international rounds in Nov–Dec for the following August intake so credential screening, NOK tuition/deposit transfers, and UDI study-permit processing finish before semester start.',
      },
      {
        questionEn: 'What is HK-dir’s GSU List in Norwegian university admissions?',
        answerEn:
          'The GSU List (Generell studiekompetanse) specifies country by country what secondary (and sometimes +1 year university) education plus English proof equals Norwegian Higher Education Entrance Qualification (samordnaopptak.no / studyinnorway.no).',
      },
      {
        questionEn: 'Do non-EU/EEA students now pay tuition at public universities in Norway?',
        answerEn:
          'Yes — non-EU/EEA/Swiss citizens entering degree programmes at Norwegian public universities pay cost-covering NOK tuition set per programme (unless covered by a specific statutory exemption such as exchange or qualifying Norwegian residence), while EU/EEA/Swiss citizens pay only the small semesteravgift.',
      },
      {
        questionEn: 'How do non-EU students demonstrate living funds for a Norwegian UDI study permit?',
        answerEn:
          'UDI requires documenting an annual NOK subsistence sum (revised each year on udi.no/en/want-to-apply/studies/) on top of unpaid tuition — commonly transferred into a student deposit account administered by your admitting Norwegian university until you open a Norwegian bank account.',
      },
    ],
  },

  'questions-to-ask-before-choosing-an-mbbs-university-russia-cis': {
    descriptionEn:
      'Written due-diligence checklist before enrolling in an MBBS/MD university in Russia, Kazakhstan, Kyrgyzstan, Uzbekistan, or Armenia: 6-year vs 5-year curriculum, NMC FMGL 2021 clauses (nmc.org.in), teaching hospitals & direct fee ledgers.',
    sections: [
      {
        headingEn: 'Conducting written pre-enrolment verification before paying any seat deposit',
        bodyEn:
          'Selecting a medical faculty across the Russian Federation, Kazakhstan, Kyrgyzstan, Uzbekistan, or Armenia commits six years of clinical training and every future medical-licensing exam you sit.\n\nUse the four-part written audit below — cross-referencing official .ru / .kz / .kg / .uz / .am university domains against **nmc.org.in**, **neet.nta.nic.in**, and **natboard.edu.in** — before wiring any admission or hostel fee, without relying on third-party consultancy brochures.',
      },
      {
        headingEn: 'Audit 1 — Official degree code, all-years English teaching & affiliated hospital beds',
        bodyEn:
          'Demand written registrar confirmation from the university’s official institutional email (for example on domains such as sechenov.ru, msu.ru, farabi.university, nu.edu.kz, or ysmu.am — never a lookalike .com/.org contractor site) covering the exact curriculum:',
        bullets: [
          'What is the exact state accreditation number, degree title (General Medicine / MD Physician), and nominal month/year length?',
          'Are all lectures, practical seminars, and semester exams in Years 1 through 6 conducted 100% in English (not "bilingual" switching to Russian in Year 4), alongside separate Russian/local patient-communication classes?',
          'Which named public/university clinical teaching hospitals host Year 4–6 bedside rotations, and do students examine real ward patients rather than simulation mannequins alone?',
          'Is the medical school listed in the World Directory of Medical Schools (WDOMS) with an active sponsor note if I ever sit non-Indian licensing exams?',
        ],
      },
      {
        headingEn: 'Audit 2 — Clause-by-clause alignment with India’s NMC FMGL Regulations 2021 (nmc.org.in)',
        bodyEn:
          'If you are an Indian citizen or OCI planning to register in India, verbal "NMC-approved" slogans mean nothing because the National Medical Commission does **not** endorse private agent lists — instead, NMC enforces **statutory criteria under the FMGL Regulations, 2021** (**nmc.org.in**). Verify every answer yourself against live NMC advisories:',
        bullets: [
          'Do I already hold a valid qualifying NEET-UG scorecard (neet.nta.nic.in) dated prior to matriculation?',
          'Does the curriculum provide at least 54 months of medical study PLUS a 12-month supervised internship/clerkship inside the SAME medical institution (with zero campus-to-campus or country transfer)?',
          'Upon graduation (and any host-country state accreditation exam, including whether that host exam requires Russian/local language), am I legally eligible to register and practise medicine in that exact host country on par with local citizens?',
        ],
      },
      {
        headingEn: 'Audit 3 — Historical NBEMS FMGE pass rates (natboard.edu.in) & NExT / CRMI readiness',
        bodyEn:
          'Download the official **institution-wise Foreign Medical Graduate Examination (FMGE) performance bulletins** published by **NBEMS (natboard.edu.in)** and **NMC (nmc.org.in)**: if a medical school graduated 300 Indian candidates last year and fewer than 15% cleared FMGE, treat that empirical pass rate as a hard signal on clinical teaching quality.\n\nRemember that returning graduates must pass **FMGE / NExT** AND complete an **additional 12-month Compulsory Rotating Medical Internship (CRMI) in India** before permanent State Medical Council registration.',
      },
      {
        headingEn: 'Audit 4 — Direct university bank invoices, hostel contracts & official study visas',
        bodyEn:
          'Separate **official university tuition** (paid directly to the university’s treasury account in RUB/KZT/KGS/UZS/AMD/USD per its published rector’s fee order) from inflated 6-year INR consultancy "packages", verify whether campus hostel beds are allocated for all 6 years or Year 1 only, and confirm **official study-visa invitation** steps (**education-in-russia.com** or national MFA portals).\n\nRules change frequently — this is general educational and regulatory information, not legal or immigration advice; verify every visa and licensing rule on official government websites before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does India’s NMC publish an "approved list" of Russian or CIS medical agents?',
        answerEn:
          'No — NMC (nmc.org.in) warns students never to rely on agent claims; instead, graduates are evaluated strictly against statutory NEET-UG + FMGL Regulations 2021 (duration, English medium, same-institution 12-month internship, and host-country registration eligibility).',
      },
      {
        questionEn: 'How can I tell an official Russian/CIS university website apart from an agent clone site?',
        answerEn:
          'Cross-check the exact institutional domain via federal directories (such as studyinrussia.ru, education-in-russia.com, or gov.kz) — many private recruiters build English .com or .org sites using a Russian state university’s crest.',
      },
      {
        questionEn: 'Why must I ask about the language of the host country’s own medical licensing exam?',
        answerEn:
          'Under NMC FMGL 2021 (nmc.org.in), foreign graduates must obtain registration/eligibility to practise in the country that awarded the medical degree; if that country gates practice registration behind a local-language state accreditation exam, verify that requirement upfront.',
      },
      {
        questionEn: 'Should I pay all six years of MBBS tuition upfront to an admission representative?',
        answerEn:
          'Never — pay semester or annual tuition directly into the university’s official institutional bank account against the rector’s published fee schedule after verifying every accreditation and NMC clause.',
      },
    ],
  },

  'residence-permit-after-arrival-kazakhstan-kyrgyzstan-uzbekistan-armenia': {
    descriptionEn:
      'Onshore student migration registration & temporary residence formalities after landing in Kazakhstan (gov.kz 3-day rule), Kyrgyzstan (mfa.gov.kg), Uzbekistan (gov.uz/en/mfa temporary registration) & Armenia (1-year resident card).',
    sections: [
      {
        headingEn: 'Why crossing the airport border is only Step 1 in Central Asia & the South Caucasus',
        bodyEn:
          'Across **Kazakhstan, Kyrgyzstan, Uzbekistan, and Armenia**, holding an entry e-Visa, consular study visa, or bilateral visa-free entry stamp gets you past airport passport control — it does **not** complete your lawful multi-semester student stay.\n\nEvery one of the four republics enforces a strict **post-arrival onshore registration or residence-card step** coordinated through your admitting university’s International / Visa & Migration Desk within days of landing. Rules change frequently — this is general information, not immigration advice; verify current day-count deadlines on **gov.kz**, **mfa.gov.kg**, **gov.uz/en/mfa**, and official Armenian migration portals before travelling.',
      },
      {
        headingEn: 'Kazakhstan (gov.kz) & the Kyrgyz Republic (mfa.gov.kg): study visas + rapid address registration',
        bodyEn:
          'In **Kazakhstan** (**gov.kz/?lang=en**), full-time international degree students normally enter on a university-invited **Category C9 Study Visa**, and the host institution / accommodation provider must file **electronic migration arrival notification within 3 business days of entry** (and update notification whenever address or passport details change).\n\nIn the **Kyrgyz Republic** (**mfa.gov.kg/en**), students entering on a Kyrgyz study e-Visa / consular visa report immediately to their university’s international department so **mandatory state address registration** (within the statutory business-day limit for their nationality) and annual academic-year visa renewals are lodged before penalties trigger.',
      },
      {
        headingEn: 'Uzbekistan (gov.uz/en/mfa) & Armenia (ysmu.am / Migration & Citizenship Service)',
        bodyEn:
          'In **Uzbekistan** (**gov.uz/en/mfa**), foreign students arrive on a university-sponsored **student entry visa (A-2 / study category per MFA rules)** and must have **temporary place-of-stay registration (vaqtincha ro‘yxatga olish via E-mehmon / internal-affairs migration offices)** completed within the short statutory window (commonly within 3 business days at dormitories/private leases), renewed alongside multi-entry study visas.\n\nIn **Armenia** (for example at Yerevan universities such as **ysmu.am/en/**), enrolled foreign students transition onshore from their initial entry visa / visa-free arrival into an **Armenian Temporary Residence Card (1-year renewable student residence card)** issued by the Migration and Citizenship Service after submitting a local medical certificate, notarised Armenian passport translation, enrolment order, and state duty.',
      },
      {
        headingEn: 'Day-by-day arrival compliance sequence across all four republics',
        bodyEn:
          'Avoid landing on a Friday evening ahead of a multi-day public holiday without notifying your university’s arrival coordinator first, because statutory business-day registration clocks start ticking at airport passport control:',
        bullets: [
          'Travel strictly on the study-category visa (or bilateral CIS study entry basis) instructed in writing by your admitting university — never a tourist e-Visa if onshore conversion is prohibited',
          'Report to your university International / Passport-Visa Office on Day 1 with your stamped passport, boarding pass/entry record, and hostel/landlord lease',
          'Confirm completion of 3-day / statutory address registration (Kazakhstan, Kyrgyzstan, Uzbekistan) or Temporary Residence Card filing (Armenia) and keep the registration slip/card with your passport',
          'Notify your university before moving flats, renewing your passport, or booking international holiday flights (check single- vs multiple-entry visa rules first!)',
        ],
      },
      {
        headingEn: 'Renewals, exit/transfer rules & zero tolerance for paid "registration brokers"',
        bodyEn:
          'Student residence cards and temporary registrations are normally issued for **up to one academic year at a time** and require timely renewal weeks before expiry based on active university enrolment orders; withdrawing or graduating requires properly closing/updating your migration status prior to departure.\n\nNever hand your passport or cash to street "registration fixers" — deal exclusively with your accredited university’s official Passport-Visa Office and verify active state fees on **gov.kz**, **mfa.gov.kg/en**, **gov.uz/en/mfa**, and official Armenian government websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Central Asian study visas + address registration differ from Armenia’s Temporary Residence Card?',
        answerEn:
          'In Kazakhstan (gov.kz), Kyrgyzstan (mfa.gov.kg), and Uzbekistan (gov.uz/en/mfa), students typically maintain an extendable study visa paired with strict post-arrival address/migration registration, whereas Armenia transitions enrolled students onto a 1-year renewable plastic Temporary Residence Card.',
      },
      {
        questionEn: 'Who files my 3-day arrival notification or temporary registration after I land?',
        answerEn:
          'Your admitting university’s International / Passport-Visa Office (together with the university dormitory or registered private landlord) submits onshore migration notification — report to them immediately after landing.',
      },
      {
        questionEn: 'What happens if I move from a campus dormitory into a private rented flat mid-semester?',
        answerEn:
          'Moving addresses without updating temporary migration registration within the statutory day limit triggers administrative fines in Kazakhstan, Kyrgyzstan, and Uzbekistan — notify your university visa office and ensure the landlord registers the lease officially before moving.',
      },
      {
        questionEn: 'Can I travel home during holidays and re-enter on the same CIS student visa?',
        answerEn:
          'Only if your active visa explicitly grants multiple-entry status (or you hold a valid Armenian Temporary Residence Card) — leaving on a single-entry study visa cancels re-entry unless an exit-entry/multi-entry extension was issued first; check with your university visa desk before buying tickets.',
      },
    ],
  },

  'russian-higher-education-degree-levels-explained': {
    descriptionEn:
      'Russia & CIS higher-education qualification tiers (education-in-russia.com & studyinrussia.ru): 4-yr Bakalavriat, 5–6 yr Spetsialitet (Specialist), 2-yr Magistratura, and Aspirantura (Candidate of Sciences) vs CIS Bologna PhD.',
    sections: [
      {
        headingEn: 'Four statutory qualification tiers in Russia (plus Bologna alignment in Kazakhstan/CIS)',
        bodyEn:
          'Prospective students comparing Russian universities (**education-in-russia.com**, **studyinrussia.ru/en/**) and CIS institutions (such as **nu.edu.kz** in Kazakhstan) encounter **four named university tiers**: **Bachelor (bakalavriat)**, **Specialist (spetsialitet)**, **Master (magistratura)**, and **Aspirantura** (postgraduate doctoral research; alongside clinical **Ordinatura** medical residency).\n\nWhile Kazakhstan moved completely onto a Western-style three-cycle **Bachelor → Master → PhD** framework, the Russian Federation operates **both** the two-tier Bachelor + Master path AND the continuous single-cycle **Specialist** diploma side by side (and is piloting national basic/specialized higher-education reforms at selected Russian universities — verify exact diploma titles per intake).',
      },
      {
        headingEn: 'Tier 1 — Bachelor (Bakalavriat, typically 4 years / 240 credits)',
        bodyEn:
          'Entered directly after Class 12 / complete secondary education (plus a 1-year podfak Preparatory Faculty if studying in Russian), the **Bachelor (bakalavriat)** is the standard four-year full-time undergraduate degree across IT, economics, management, natural sciences, humanities, and general engineering.\n\nCompleting the final fourth-year **State Final Attestation (GIA)** and defending a Bachelor’s graduation thesis (VKR) qualifies graduates both for graduate employment and for competitive admission into a **Master’s (magistratura)** — though **not** directly into Russian Aspirantura.',
        bullets: [
          'Standard entry after 12-year secondary schooling; nominal full-time length commonly 4 years',
          'Culminates in State Final Attestation (GIA) and a defended undergraduate thesis (VKR)',
          'Qualifies graduates to apply for a Master’s (magistratura), not directly to Aspirantura',
          'Confirm any Russian pilot-reform basic-higher-education lengths directly on the target .ru website',
        ],
      },
      {
        headingEn: 'Tier 2 — Specialist (Spetsialitet, continuous 5 to 6 years)',
        bodyEn:
          'Do not mistake a Russian **Specialist (spetsialitet)** diploma for a sub-degree technical certificate: in Russian higher-education law, the Specialist is a **continuous five-, five-and-a-half-, or six-year single-cycle university degree** mandated across regulated and high-safety professions — **6-year General Medicine (31.05.01), 5-year Dentistry (31.05.03), 5-year Pharmacy (33.05.01), Veterinary Medicine, Nuclear/Rocket/Mining Engineering, Specialist Translation, and Conservatoire Performing Arts**.\n\nCrucially, because a 5–6 year Spetsialitet already integrates undergraduate and advanced professional cycles, **Specialist graduates can apply directly to doctoral Aspirantura (or clinical Ordinatura) without needing a separate Master’s degree**.',
      },
      {
        headingEn: 'Tier 3 & Tier 4 — Master (Magistratura) and Aspirantura (Kandidat Nauk vs CIS PhD)',
        bodyEn:
          'Taken after a Bachelor’s (or Specialist) degree, **Master (magistratura, typically 2 years full-time)** combines advanced seminars with an independent research dissertation.\n\nFollowing a Master’s or Specialist diploma (never directly after a 4-year Bachelor’s), **Aspirantura** (commonly 3–4 years full-time in Russia) is Russia’s doctoral research tier: candidates complete candidate exams (kandidatskiy minimum), publish peer-reviewed research, and defend a dissertation before a Dissertation Council (VAK / autonomous university council) for the Russian research degree of **Candidate of Sciences (Kandidat Nauk, UNESCO ISCED Level 8)** — whereas Kazakhstan (**nu.edu.kz**) confers the Bologna **Doctor of Philosophy (PhD)**.',
      },
      {
        headingEn: 'Mapping your career target to the exact qualification tier before applying',
        bodyEn:
          'Check federal qualification codes (XX.03.XX = Bachelor, XX.04.XX = Master, XX.05.XX = Specialist, plus 31.08.XX clinical Ordinatura) on the Russian university’s .ru admissions table or **education-in-russia.com** before selecting a programme, ensuring both duration and onward home-country credential recognition match your plans.',
      },
    ],
    faqs: [
      {
        questionEn: 'How can I spot a Bachelor’s vs Specialist vs Master’s code on a Russian university page?',
        answerEn:
          'In Russia’s federal subject classification (studyinrussia.ru), middle digits .03. denote a Bachelor’s (bakalavriat), .04. denote a Master’s (magistratura), .05. denote a 5–6 year single-cycle Specialist (spetsialitet), and .08. denote clinical medical residency (ordinatura).',
      },
      {
        questionEn: 'Can a 5-year or 6-year Russian Specialist graduate enter Aspirantura (PhD-level) directly?',
        answerEn:
          'Yes — Russian law places both the Master’s (magistratura) and the 5–6 year Specialist (spetsialitet) at the qualification level eligible to apply directly to doctoral Aspirantura, whereas a 4-year Bachelor’s graduate must complete a Master’s first.',
      },
      {
        questionEn: 'What degree does Russian Aspirantura lead to compared with Kazakhstan?',
        answerEn:
          'Defending a dissertation after Russian Aspirantura leads to the research degree of Candidate of Sciences (Kandidat Nauk), whereas Bologna-aligned Kazakhstan (e.g. nu.edu.kz) awards a Doctor of Philosophy (PhD).',
      },
      {
        questionEn: 'Why are General Medicine and Dentistry taught as Specialist degrees rather than Bachelor’s in Russia?',
        answerEn:
          'Clinical professions in Russia require integrated multi-year pre-clinical and hospital training in one unbroken curriculum (6 years for General Medicine 31.05.01; 5 years for Dentistry 31.05.03) rather than splitting after Year 4.',
      },
      {
        questionEn: 'Are Russian degree durations changing under Russia’s higher-education pilot?',
        answerEn:
          'Selected Russian pilot universities are testing updated Basic Higher Education (4–6 yrs) and Specialized Higher Education (1–3 yrs) tiers alongside classic Bachelor/Specialist/Master intakes — always check the exact years and diploma title on the university’s active .ru admissions order.',
      },
    ],
  },

  'scholarships-for-international-students-in-the-uae': {
    descriptionEn:
      'University merit waivers, need-assisted grants & fully funded STEM/AI graduate fellowships in the UAE (u.ae): Abu Dhabi, Dubai & Sharjah campus channels, CAA vs KHDA accreditation checks, and GPA renewal rules.',
    sections: [
      {
        headingEn: 'Decentralised campus scholarship budgets across Abu Dhabi, Dubai & Sharjah',
        bodyEn:
          'Unlike countries with a single centralized foreign-ministry scholarship clearinghouse, financial aid for international students in the **United Arab Emirates** (**u.ae/en/information-and-services/education/higher-education**) is awarded **institution by institution** across federal/emirate universities (such as Khalifa University, UAEU, MBZUAI, NYU Abu Dhabi, Sorbonne Abu Dhabi), independent non-profit campuses (such as AUS or University of Sharjah), and Dubai/Ras Al Khaimah international branch campuses.\n\nStart on each shortlisted university’s official Scholarships & Financial Aid page and verify its regulatory status via **u.ae/en/information-and-services/education/higher-education/regulatory-authorities-of-higher-education**.',
      },
      {
        headingEn: 'Four distinct UAE award structures: percentage waivers, need aid & STEM/AI fellowships',
        bodyEn:
          'Separate UAE scholarships into four concrete mechanisms before budgeting, because "scholarship" in Dubai can mean a 15% Year-1 fee discount whereas in Abu Dhabi graduate research it can mean a 100% tuition + monthly AED stipend fellowship:',
        bullets: [
          'Tiered freshman merit discounts (typically 15%–50%, occasionally up to 100%): awarded on CBSE/ISC, IB, A-Level, or American GPA bands at private & branch campuses, requiring a minimum semester CGPA (often 3.0–3.5/4.0) to renew',
          'Holistic / need-assessed undergraduate aid: offered at select endowed campuses (e.g. NYU Abu Dhabi via CSS Profile, or AUS Financial Grants + Merit awards) based on documented academic/financial criteria',
          'Fully funded STEM, AI & doctoral research fellowships: competitive MSc/PhD tuition waivers + monthly AED stipends + housing/health cover at research-intensive Abu Dhabi/UAE institutes (such as MBZUAI or Khalifa University tiered fellowships)',
          'Sibling, alumni, athletic & Sharakah/school-partner bursaries: non-stacking percentage reductions on tuition',
        ],
      },
      {
        headingEn: 'Verifying regulatory recognition (CAA vs KHDA / ADEK) on u.ae before accepting an award',
        bodyEn:
          'A steep tuition discount on an unrecognised course is false economy. Cross-check every awarding campus on the official UAE regulatory portals linked from **u.ae/en/information-and-services/education/higher-education/regulatory-authorities-of-higher-education**: confirm **federal CAA accreditation** for UAE-wide ministry recognition and/or **KHDA Higher Education Permit** status in Dubai’s academic free zones (**ADEK** coordination in Abu Dhabi).\n\nRead the fine print on your scholarship offer letter: check whether the percentage waiver covers **tuition credits only** (leaving Sharjah/Dubai housing, lab fees, student-visa sponsorship, medical insurance, and books out-of-pocket) and what **semester CGPA** forfeits the award.',
        bullets: [
          'Check each university’s official .ac.ae / .edu Scholarships & Financial Aid tab first',
          'Cross-check institutional & programme licensing via u.ae (CAA, MoHESR, KHDA Dubai)',
          'Inspect CGPA continuation clauses — dropping below the required semester CGPA cancels renewal',
        ],
      },
      {
        headingEn: 'Aligning early-admission rounds, CSS/income files & graduate research proposals',
        bodyEn:
          'Most UAE undergraduate merit waivers are allocated automatically or via a short add-on form during **Early Admission rounds** (commonly winter/spring ahead of September Fall entry), whereas need-assisted grants require audited family income/bank statements and STEM/AI MSc–PhD fellowships require GRE/IELTS/TOEFL reports, coding/technical interviews, academic references, and research statements months before intake.\n\nSelection across UAE universities rests strictly on academic, research, or financial-need criteria published by each institution.',
      },
      {
        headingEn: 'Anti-scam rules & UAE student-visa / Golden-visa notes (not immigration advice)',
        bodyEn:
          'Legitimate UAE university scholarships never charge an "award processing fee" through third-party agents — submit solely on official university portals.\n\nRemember that even on a 50% or 100% tuition waiver, international students still complete **UAE student residence visa sponsorship** (Entry Permit, medical fitness test, Emirates ID, health insurance — and top-GPA graduates can separately check official **UAE Outstanding Student Golden Visa** criteria on **u.ae**). Rules change frequently — this is general information, not immigration or financial advice; verify every scholarship and visa rule on official sources before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does the UAE Government run one single portal to apply for all university scholarships?',
        answerEn:
          'No — while u.ae outlines UAE higher-education and Golden Visa frameworks, scholarships and graduate fellowships are applied for directly inside each individual UAE university’s admissions and financial-aid portal.',
      },
      {
        questionEn: 'Where in the UAE do 100% funded graduate stipends exist versus partial tuition discounts?',
        answerEn:
          'Full-tuition + monthly-stipend packages sit primarily in competitive MSc/PhD STEM and AI research institutes (notably in Abu Dhabi/Sharjah research tracks) and select endowed undergraduate campuses, whereas private/branch coursework campuses typically award 15%–50% merit tuition waivers — verify each campus’s live terms.',
      },
      {
        questionEn: 'What happens if my CGPA drops in Semester 2 on a UAE merit scholarship?',
        answerEn:
          'Almost all multi-year UAE tuition waivers attach a semester or annual CGPA retention floor (commonly 3.0 to 3.5 on a 4.0 scale) plus full-time credit load; falling below that bar suspends or terminates the discount.',
      },
      {
        questionEn: 'Do UAE tuition waivers cover Dubai/Abu Dhabi rent and student-visa fees too?',
        answerEn:
          'Usually not on standard percentage merit scholarships — percentage discounts apply strictly to credit-hour tuition unless a competitive residential/graduate fellowship explicitly lists housing, health insurance, and UAE visa coverage in writing.',
      },
    ],
  },

  'state-medical-council-registration-after-mbbs-abroad': {
    descriptionEn:
      'Provisional & Permanent State Medical Council (SMC) + NMC National Medical Register steps in India after MBBS abroad (nmc.org.in & natboard.edu.in): NBEMS Pass Certificate verification, 12-month CRMI allotment, and permanent licence.',
    sections: [
      {
        headingEn: 'Two-stage State Medical Council (SMC) registration: Provisional (CRMI) → Permanent',
        bodyEn:
          'Graduating from an overseas medical school — and even passing India’s screening exam — does **not** by itself permit independent clinical practice in India. Under the **National Medical Commission (NMC)** statutory framework (**nmc.org.in/registration/**), a Foreign Medical Graduate (FMG) interacts with a **State Medical Council (SMC)** in **two mandatory stages**:\n\nFirst, **Provisional Registration** with the relevant State Medical Council to legally undertake the compulsory **12-month Compulsory Rotating Medical Internship (CRMI)** in an NMC-approved Indian medical college hospital; second, **Permanent Registration** (plus National Medical Register / NMR ID enrollment on **nmc.org.in**) granted only after completing CRMI satisfactorily.',
      },
      {
        headingEn: 'Complete statutory chain before Permanent Registration is issued',
        bodyEn:
          'A State Medical Council verifies the **entire unbroken compliance trail** back to your pre-admission Class 12 and NEET-UG before issuing Provisional or Permanent Registration — missing an earlier link cannot be cured at the SMC counter:',
        bullets: [
          'Pre-admission NTA NEET-UG qualification (or legacy NMC Eligibility Certificate where applicable) + Class 12 PCB/English eligibility',
          'Foreign medical degree + 12-month same-institution overseas clerkship + host-country practice-registration compliance under NMC FMGL Regulations 2021 (apostilled/embassy-attested)',
          'Passing NBEMS FMGE (natboard.edu.in — transitioning to NExT per NMC notifications) and collecting the biometric-verified NBEMS Screening Test Pass Certificate',
          'SMC Provisional Registration → 12-month supervised CRMI (or NMC-notified extended period in specific legacy cases) at an NMC-approved teaching hospital → SMC Permanent Registration + NMC NMR',
        ],
      },
      {
        headingEn: 'How State Medical Councils, NBEMS direct verification & the NMC NMR portal connect',
        bodyEn:
          'In practice, once NBEMS issues your **FMGE Pass Certificate** after in-person biometric/original-credential verification (**natboard.edu.in**), you apply on the online portal of the **State Medical Council** governing the state where your CRMI seat is allotted (noting NMC’s rules capping/allocating FMG CRMI seats across approved medical-college hospitals and prohibiting charging internship fees to FMGs).\n\nBefore issuing Provisional or Permanent certificates, the SMC cross-verifies your Pass Certificate directly with NBEMS, embassies/foreign registrars, and Class 10/12 boards, after which permanent registrants complete **NMC National Medical Register (NMR)** onboarding on **nmc.org.in/registration/**.',
      },
      {
        headingEn: 'Zero clinical practice on an unverified degree — and avoiding CRMI/SMC middlemen',
        bodyEn:
          'Practising allopathic medicine, prescribing Schedule H/X medications, or using clinical registration numbers in India prior to holding valid SMC Provisional (strictly under supervised CRMI) or Permanent Registration violates the National Medical Commission Act.\n\nNo agent can "buy" a fast-track SMC number or bypass hospital CRMI logbook attendance — NMC and State Medical Councils cancel registrations obtained via forged clerkship/offline-study certificates upon embassy re-verification.',
      },
      {
        headingEn: 'Tracking live NMC circulars (CRMI seat lists, NExT transition & NMR updates)',
        bodyEn:
          'Because NMC periodically updates approved non-teaching/medical-college CRMI hospital lists, domicile/all-India SMC counselling rules for FMG internships, NExT rollout schedules, and NMR digital registration steps, check **nmc.org.in/registration/**, **natboard.edu.in**, and your target **State Medical Council’s official .gov.in / .org** website directly.\n\nThis guide provides general regulatory orientation, not legal, medical, or licensing advice — verify every prerequisite on official statutory portals before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between Provisional Registration and Permanent Registration for an FMG in India?',
        answerEn:
          'After passing FMGE/NExT (natboard.edu.in), an FMG first obtains Provisional Registration from a State Medical Council strictly to complete the mandatory 12-month supervised CRMI internship in India; Permanent Registration to practise independently is granted only after completing that Indian CRMI (nmc.org.in).',
      },
      {
        questionEn: 'How do State Medical Councils connect to NMC’s National Medical Register (NMR)?',
        answerEn:
          'Doctors obtain their primary Provisional and Permanent Registration through a statutory State Medical Council, which feeds into and links with NMC’s central National Medical Register (NMR) portal at nmc.org.in/registration/.',
      },
      {
        questionEn: 'Why does NBEMS verify original documents in person before issuing the FMGE Pass Certificate?',
        answerEn:
          'Passing the FMGE CBT alone does not release the Pass Certificate: NBEMS conducts in-person biometric and original-document verification (NEET/Eligibility, apostilled degree, passport entry-exit stamps) before issuing the Pass Certificate required by State Medical Councils.',
      },
      {
        questionEn: 'Where do I check approved Indian hospitals for my post-FMGE 12-month CRMI internship?',
        answerEn:
          'Only complete CRMI in medical college hospitals explicitly approved by NMC and allotted through the official State Medical Council / Directorate of Medical Education counselling process — verify live lists on nmc.org.in and your SMC portal.',
      },
    ],
  },

  'stipendium-hungaricum-scholarship-guide': {
    descriptionEn:
      'Government of Hungary Stipendium Hungaricum scholarship for Indian applicants (stipendiumhungaricum.hu & ugc.gov.in): dual Tempus DreamApply + MoE/UGC Sending Partner nomination, bilateral partner-country quota, BA/MA/OTM/PhD coverage & deadlines.',
    sections: [
      {
        headingEn: 'Government-to-government Hungarian scholarship managed by Tempus Public Foundation',
        bodyEn:
          'Established by the Government of Hungary and administered in Budapest by the **Tempus Public Foundation** (**stipendiumhungaricum.hu**), **Stipendium Hungaricum** funds international degree students across nearly thirty Hungarian host universities under bilateral educational work programmes signed with partner ministries worldwide (**Sending Partners list on apply.stipendiumhungaricum.hu**).\n\nBecause **India** participates as an active bilateral Partner Country, Indian citizens compete inside a **ring-fenced bilateral country quota** rather than an open worldwide pool — evaluated strictly on published academic, research, and institutional admission criteria. Confirm exact quota numbers, HUF stipend tiers, and annual deadlines (1 February 2027 for the 2027/2028 call) on **stipendiumhungaricum.hu**.',
        bullets: [
          'Funded by the Government of Hungary and administered via Tempus Public Foundation (stipendiumhungaricum.hu)',
          'Bilateral India–Hungary educational exchange quota rather than an open global lottery',
          'Evaluated strictly on academic merit, host-university entrance exams, and Sending Partner criteria',
          'Re-verify eligible degree fields, HUF allowances & deadlines in every annual Call for Applications',
        ],
      },
      {
        headingEn: 'Full-degree study levels: Bachelor’s, Master’s, One-Tier Master’s (OTM) & Doctoral',
        bodyEn:
          'Across Hungarian research and applied universities (in Budapest, Debrecen, Szeged, Pécs, Győr, Miskolc, Gödöllő, and peers), Stipendium Hungaricum supports **full-time English-taught** (plus Hungarian-preparatory) study across **Bachelor’s (BA/BSc)**, **Master’s (MA/MSc)**, **One-Tier Master’s (OTM — 5-to-6-year undivided professional degrees such as General Medicine, Dentistry, Pharmacy, Veterinary, Architecture)**, and **Doctoral (PhD/DLA)** programmes — subject to which **eligible fields of study** India’s bilateral agreement opens in that year’s Call.\n\nDoctoral (PhD) applicants check an extra mandatory gate in the Call: many Hungarian Doctoral Schools require uploading a written **Statement of Supervisor** from an accredited Hungarian doctoral supervisor inside DreamApply before the January deadline.',
        bullets: [
          'Covers BA/BSc, MA/MSc, 5–6 yr One-Tier Master’s (OTM), and 2+2 yr Doctoral (PhD/DLA) degrees',
          'Check the India Partner Country annex in the Sending Partners list on apply.stipendiumhungaricum.hu — bilateral agreements often restrict eligible study fields',
          'Applicants must be at least 18 years old by 31 August of the intake year (except Dance tracks) per Tempus rules',
          'PhD candidates commonly need a signed Hungarian Statement of Supervisor before the application deadline',
        ],
      },
      {
        headingEn: 'Mandatory Sending Partner gate for India: Ministry of Education / UGC (ugc.gov.in)',
        bodyEn:
          'Here is the single biggest trap that disqualifies uninformed applicants: **Tempus Public Foundation cannot consider your Hungarian portal file unless you are formally nominated by your home country’s Sending Partner** (**Sending Partners list on apply.stipendiumhungaricum.hu**).\n\nFor **Indian nationals**, the designated Sending Partner is the **Ministry of Education, Government of India / University Grants Commission (ugc.gov.in)** (cross-referenced via Embassy of India Budapest notices at **eoibudapest.gov.in/page/stipendium-hungaricum/**). Every winter (commonly December–January), MoE/UGC issues its own **Public Notice** specifying domestic eligibility rules, domestic portal/form submission (where required), and how India compiles its nominated & reserve shortlist for Tempus.',
        bullets: [
          'India’s official Sending Partner = Ministry of Education / University Grants Commission (ugc.gov.in)',
          'Submitting only on Hungary’s DreamApply portal WITHOUT satisfying MoE/UGC’s India Public Notice results in automatic rejection',
          'Monitor ugc.gov.in Notices and sakshat.ac.in / MoE scholarship announcements alongside stipendiumhungaricum.hu every Nov–Jan',
          'Check whether UGC restricts applicants who previously studied abroad on government scholarships or sets domestic percentage floors',
        ],
      },
      {
        headingEn: 'Two-choice DreamApply submission + Hungarian university oral/written entrance exams',
        bodyEn:
          'On the Hungarian side, candidates register on the **DreamApply online system (apply.stipendiumhungaricum.hu)** before the strict **Central European Time deadline** (1 February 2027, 14:00 for the 2027/2028 call), ranking **up to two study programmes** in order of preference and uploading transcripts, diplomas, motivation letters, English proficiency proof, passport scans, and PhD research plans (note that mandatory medical certificates are uploaded at the spring stage per current Calls).\n\nAfter Sending Partner nomination closes, **shortlisted nominees sit independent entrance exams/interviews conducted by both chosen Hungarian universities between March and May** before Tempus announces final awards in summer.',
        bullets: [
          'Rank up to 2 Hungarian degree choices inside DreamApply (apply.stipendiumhungaricum.hu) by the deadline (1 February 2027, 14:00 CET for 2027/2028)',
          'Complete MoE/UGC’s separate India Sending Partner application/requirements by the Indian deadline',
          'Prepare for Hungarian university subject tests & Skype/Teams interviews (March–May) if nominated by India',
          'Late uploads are blocked automatically when DreamApply locks at 14:00 CET on deadline day',
        ],
      },
      {
        headingEn: 'Tuition exemption, HUF stipend, dormitory / housing contribution & TAJ/private health cover',
        bodyEn:
          'Stipendium Hungaricum covers **100% of Hungarian university tuition**, a **free university dormitory bed OR a fixed monthly HUF accommodation contribution**, **supplementary health insurance + Hungarian public healthcare (TAJ)**, and a **monthly HUF living stipend** (set at one statutory HUF tier for BA/MA/OTM students and a higher split HUF tier across Semesters 1–4 and Semesters 5–8 for PhD students — confirm current HUF figures on **stipendiumhungaricum.hu**).\n\nImportant realism note from Tempus’s own Call for Applications: the monthly HUF stipend + housing contribution in Budapest is a **contribution toward living costs rather than full coverage of private market rent, flights, and personal expenses**, so scholars must budget supplementary personal funds (general information, not financial advice).',
        bullets: [
          '100% tuition-fee exemption across the nominal degree duration',
          'Monthly HUF living stipend (higher rate on Doctoral tracks) + dormitory place or monthly HUF housing contribution',
          'Hungarian health-care access + supplementary foreign-language medical insurance',
          'Flights, Schengen Type D visa charges, and rent gaps above the HUF contribution remain self-funded — verify live HUF amounts officially',
        ],
      },
      {
        headingEn: 'Zero application fees & rejecting third-party "nomination" scams',
        bodyEn:
          'Neither Tempus Public Foundation, Hungarian host universities (for Stipendium Hungaricum applicants), nor India’s Ministry of Education / UGC charges an application or "nomination" fee — any agency claiming paid UGC nomination or assured Hungarian admission is running a fraud.\n\nPrepare strong programme-specific motivation letters, prepare seriously for March–May Hungarian faculty mathematics/biology/oral exams, and confirm post-award **Hungarian Type D residence-permit** steps via official consular channels.',
        bullets: [
          'Application on DreamApply and MoE/UGC nomination are 100% free of application fees',
          'Selection combines MoE/UGC nomination + Hungarian university exam scores + bilateral quota allocation',
          'Verify every rule directly on stipendiumhungaricum.hu, ugc.gov.in, and eoibudapest.gov.in',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can Indian citizens apply for Stipendium Hungaricum directly without going through UGC / Ministry of Education?',
        answerEn:
          'No — under bilateral rules (the Sending Partners list on apply.stipendiumhungaricum.hu), Tempus Public Foundation evaluates only Indian applications formally nominated on the Sending Partner list submitted by India’s Ministry of Education / UGC (ugc.gov.in).',
      },
      {
        questionEn: 'How many Hungarian universities and courses can I select in one Stipendium Hungaricum cycle?',
        answerEn:
          'Applicants may list up to two study programmes (in strict Priority 1 and Priority 2 order, at the same or two different Hungarian universities) inside the DreamApply portal on stipendiumhungaricum.hu.',
      },
      {
        questionEn: 'What is a "One-Tier Master’s (OTM)" in Stipendium Hungaricum?',
        answerEn:
          'One-Tier Master’s (OTM) refers to Hungary’s 5-to-6-year undivided single-cycle professional degrees entered after Class 12 (such as General Medicine, Dentistry, Pharmacy, Veterinary Medicine, and Architecture) — check India’s partner annex first to see which study fields are open.',
      },
      {
        questionEn: 'Does the Stipendium Hungaricum monthly HUF stipend cover 100% of private apartment rent in Budapest?',
        answerEn:
          'Tempus Public Foundation explicitly cautions applicants on stipendiumhungaricum.hu that the monthly HUF stipend and HUF housing allowance contribute toward, rather than fully cover, private living expenses in Hungary, so personal top-up savings are needed if not living in a student dormitory.',
      },
      {
        questionEn: 'When does the annual Stipendium Hungaricum application window open and close?',
        answerEn:
          'For 2027/2028, Tempus opened the application system in December 2026 and extended the deadline to 1 February 2027 at 14:00 CET. In earlier years it usually opened in November and closed in mid-January, with India’s MoE/UGC public notice running in parallel — confirm exact annual dates on stipendiumhungaricum.hu and ugc.gov.in.',
      },
      {
        questionEn: 'Do Hungarian universities charge Stipendium Hungaricum applicants an entrance-exam fee?',
        answerEn:
          'No — Stipendium Hungaricum Calls exempt nominated scholarship applicants from university application and entrance-exam fees; never pay any third party claiming to process your scholarship.',
      },
    ],
  },

  'student-guide-to-living-in-saint-petersburg': {
    descriptionEn:
      'Practical student life in Saint Petersburg, Russia (studyinrussia.ru & itmo.ru): 5-line metro & student Podorozhnik / BSK card, Vasilievsky Island / Petrogradsky / Moskovsky campus districts, Baltic 60°N winters & White Nights, and 7-day migration rules.',
    sections: [
      {
        headingEn: 'Navigating Saint Petersburg: deep metro lines, trams & student BSK / Podorozhnik cards',
        bodyEn:
          'Built across Neva River islands and canals on the Gulf of Finland, **Saint Petersburg** moves students year-round via its five-line deep underground **Metro** paired with dense surface trams, trolleybuses, and municipal buses.\n\nFull-time enrolled university students (including foreign degree students registered in the city database via campuses such as **itmo.ru/en/**) apply for a **personalized student contactless smart card (BSK — unified student monthly pass)** alongside the city’s rechargeable **Podorozhnik** wallet — confirm current student-concession eligibility and RUB monthly pass tariffs with your university’s student office.',
      },
      {
        headingEn: 'Campus geography: Vasilievsky Island, Petrogradsky, Vyborgsky & Peterhof',
        bodyEn:
          'Unlike single-ring campus towns, Saint Petersburg’s faculties and student dormitories (obshchezhitiya) span distinct historic and residential districts — for example **Petrogradsky and Central Districts** (ITMO Kronverksky & Lomonosova clusters, medical/arts academies), **Vasilievsky Island & suburban Peterhof** (SPbU faculties), **Vyborgsky / Kalininsky** (Peter the Great Polytechnic University campus park), and **Moskovsky / Primorsky** dormitory corridors.\n\nCheck **where your actual classes meet versus where your assigned dormitory sits** — a cheap suburban room 55 minutes away by suburban elektrichka rail reads very differently in January snow than a dormitory two metro stops from your lab.',
        bullets: [
          'Map exact faculty building addresses (e.g. Petrogradsky, Vasilievsky Island, Polytechnicheskaya, or Peterhof) before signing housing',
          'University dormitories (obshchezhitiya) automatically handle local migration address registration, whereas private landlords must sign migration forms',
          'Verify dormitory allocation rules directly with your university’s housing office (e.g. itmo.ru/en/)',
        ],
      },
      {
        headingEn: '60°N Baltic latitude: damp November–March dark days vs May–July White Nights',
        bodyEn:
          'Sitting near **60° North latitude** on the Baltic coast, Saint Petersburg experiences two dramatic light swings: from **late May through early July**, twilight merges into dawn during the celebrated **White Nights (Belye Nochi)** (with Neva drawbridges raising nightly on summer shipping schedules — plan late-night island crossings accordingly!), whereas **November through February** brings short six-hour daylight windows, coastal wind, slush, freeze-thaw ice, and snow.\n\nCentral district heating keeps lecture halls and dormitories warm indoors, so dress in **layered thermal base layers, wind/waterproof winter parkas, and non-slip insulated boots** bought locally if arriving from tropical climates.',
      },
      {
        headingEn: 'Budgeting in RUB: dormitory vs flat-share, student canteens (stolovaya) & DMS insurance',
        bodyEn:
          'Monthly RUB living outlays in Russia’s second-largest city hinge overwhelmingly on **accommodation choice**: subsidised university dormitory beds sit far below private one-bedroom apartments near Nevsky Prospekt or Petrogradskaya, while campus canteens (stolovaya), student museum concessions, and BSK transit passes keep day-to-day student expenses predictable.\n\nBecause RUB dormitory tariffs, compulsory annual **DMS medical insurance**, and grocery costs shift over time, build your budget directly from the living-cost breakdown published on your admitting Saint Petersburg university’s website (**studyinrussia.ru/en/**, **itmo.ru/en/**).',
      },
      {
        headingEn: 'First-week Saint Petersburg checklist: 7-day migration slip, 90-day biometrics & Cyrillic basics',
        bodyEn:
          'Report to your university’s **International Student Support / Passport-Visa Office** immediately after landing at Pulkovo Airport (LED) so **7-business-day migration registration** (always carry your passport + detachable migration card migratsionnaya karta + registration slip) and **90-day federal medical & biometric fingerprinting** are completed strictly on schedule. Rules change frequently — this is general information, not immigration advice; verify current MVD rules with your university and official Russian portals.\n\nLearning the **Cyrillic alphabet** before flying lets you read metro station signs, pharmacy labels, and supermarket prices from Day 1, even if your Master’s or Bachelor’s lectures at ITMO or a peer university run in English.',
        bullets: [
          'Safeguard the white Migration Card issued at border control and submit passport scans to your university visa desk on Day 1',
          'Never move to a private flat or hostel in another city over a weekend without checking re-registration rules with your visa desk first',
          'Join campus buddy networks (such as ITMO Buddy System on itmo.ru/en/) for SIM card, MIR bank card & clinic onboarding',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are Saint Petersburg’s White Nights (Belye Nochi) — and why do Neva bridges matter?',
        answerEn:
          'Between late May and early July at 60°N latitude, skies over Saint Petersburg stay bright through midnight; note also that historic bridges across the Neva River open overnight during navigation season, temporarily separating island districts until morning.',
      },
      {
        questionEn: 'How does Saint Petersburg’s winter differ from continental Siberian or Central Asian winters?',
        answerEn:
          'Maritime Baltic air makes Saint Petersburg winters damp, windy, and slushy with short December daylight rather than dry extreme cold, so waterproof insulated boots, layered thermals, and blackout curtains for summer White Nights all help.',
      },
      {
        questionEn: 'Why is living in a university dormitory simpler for migration registration than renting privately?',
        answerEn:
          'Russian law requires registering every foreign student at their exact sleeping address; university dormitories complete MVD address registration routinely, whereas private rentals require a landlord willing to execute official migration registration.',
      },
      {
        questionEn: 'Can international students get discounted metro and tram passes in Saint Petersburg?',
        answerEn:
          'Full-time enrolled higher-education students in Saint Petersburg generally qualify for the discounted student BSK contactless monthly metro/surface pass once their university uploads enrolment data — confirm current RUB rates with your campus student office.',
      },
    ],
  },

  'study-medicine-in-europe-in-english': {
    descriptionEn:
      'English-taught 6-year MD / Single-Cycle Medicine & Surgery degrees across Europe (education.ec.europa.eu & universitaly.it): 360 ECTS structure, Italy IMAT vs Central/Eastern science entrance tests, clinical host-language rules, and licensing disclaimers.',
    sections: [
      {
        headingEn: 'Scope of this guide: 6-year English-taught European medical degrees (not licensing advice)',
        bodyEn:
          'Across the European Union and wider EHEA (**education.ec.europa.eu/study-in-europe**), public and accredited private medical faculties in **Italy** (**studyinitaly.esteri.it**, **universitaly.it**), Hungary, Poland, the Czech Republic, Romania, Bulgaria, Latvia, Lithuania, Croatia, Slovakia, and Cyprus offer **English-taught primary medical programmes** designed for international cohorts.\n\nEssential disclaimer: this guide explains **academic admission and 6-year curriculum mechanics only** — it is **not** clinical, legal, or medical-licensing advice, and earning a European medical diploma does **not** automatically license you to practise in the UK, USA, India, Australia, or across EU borders without clearing that destination’s statutory medical regulator.',
      },
      {
        headingEn: 'Six-year undivided 360 ECTS single-cycle architecture (pre-clinical + clinical)',
        bodyEn:
          'Unlike North America’s 4+4 post-bachelor MD model, continental European medicine runs as an **undivided six-year single-cycle degree (typically 360 ECTS / CFU)** entered directly after 12–13 years of upper-secondary science schooling (conferring titles such as Laurea Magistrale a Ciclo Unico in Medicine and Surgery in Italy, Doctor Medicinae Universae — dr. med. in Hungary/Czechia, or Lekarz / MD equivalents).\n\nYears 1–2 cover anatomy, histology, embryology, biochemistry, physiology, and biophysics; Year 3 bridges pathology, microbiology, pharmacology, and clinical propaedeutics; and **Years 4–6 move onto hospital wards** — which is why every English-taught European medical school builds **compulsory Italian, Hungarian, Polish, Czech, or Romanian classes** into Years 1–3 so students can speak with local hospital patients.',
      },
      {
        headingEn: 'Country-specific entrance exams: Italy’s national IMAT vs university Biology/Chemistry tests',
        bodyEn:
          'European English-taught medical faculties do **not** share one pan-European test — admission gates split sharply by country:\n\nIn **Italy**, state English-taught medical schools allocate seats via one national multiple-choice paper — the **International Medical Admissions Test (IMAT)** coordinated through **universitaly.it** (testing Biology, Chemistry, Physics & Mathematics, and Reading/Logical Reasoning, with strict single-choice non-EU visa quotas alongside EU scrolling lists), while Italian private medical universities hold separate online/test-centre exams earlier in the year. Across **Hungary, Czechia, Poland, Slovakia, and the Baltics**, individual medical faculties administer **their own written Biology, Chemistry, and Physics/Mathematics entrance papers + oral faculty interviews**.',
        bullets: [
          'Italy (state universities): national IMAT paper + mandatory Universitaly pre-enrolment for non-EU visa applicants (universitaly.it)',
          'Italy (private universities): separate institution-specific computer tests held in winter/spring',
          'Central & Eastern EU (Hungary, Czechia, Poland, Romania, Baltics): university-specific Biology + Chemistry (+ Physics/Maths) exams & oral interviews',
          'Verify annual seat quotas, non-EU deadlines, and official syllabus blueprints directly on the university / ministry portal',
        ],
      },
      {
        headingEn: '12-year science schooling floors, CIMEA/recognition & English proficiency',
        bodyEn:
          'Check **schooling-duration laws** before booking any entrance test: Italy (**studyinitaly.esteri.it**) strictly requires **at least 12 years of prior schooling** (blocking 11-year certificates unless topped up), and Central/Eastern EU medical faculties require legalized/apostilled secondary diplomas showing senior **Biology and Chemistry** (plus Physics or Mathematics).\n\nDepending on the university, English readiness is tested either inside the entrance exam/oral interview itself or via **IELTS Academic / TOEFL iBT / Cambridge C1** certificates.',
        bullets: [
          '12-year secondary completion + Biology & Chemistry (and often Physics/Maths) on high-school transcripts',
          'Cleared national (IMAT) or university-run science entrance test + oral interview where applicable',
          'IELTS Academic / TOEFL iBT where required outside entrance-exam screening, plus B1/B2 local clinical language during study',
        ],
      },
      {
        headingEn: 'Auditing onward medical-regulator rules (NMC India, GMC UK, ECFMG USA) BEFORE Year 1',
        bodyEn:
          'Before paying European medical tuition, check the **exact onward medical council where you hope to work after graduation**: EU Professional Qualifications Directive 2005/36/EC rules depend on citizenship/qualification + **C1 local language** in each EU member state; **UK GMC** (UKMLA/PLAB), **US ECFMG** (WFME accreditation rules), and **India NMC (nmc.org.in — mandatory pre-admission NEET-UG + 54-month course + 12-month same-institution internship + host-country licence-to-practise eligibility, where several EU countries’ integrated tirocinio abilitante vs post-graduation local-language state exams require careful clause-by-clause checking)** all differ.\n\nNo university or agent can promise onward medical registration — verify every rule directly with your target country’s statutory medical council before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do English-taught medical degrees in Europe still teach the local European language in Years 1–3?',
        answerEn:
          'While lectures and written exams run in English, Years 4–6 take place inside public teaching hospitals where ward patients speak Italian, Hungarian, Polish, Czech, or Romanian — so passing basic clinical local-language modules is required before bedside rotations.',
      },
      {
        questionEn: 'Does the IMAT cover all European English-taught medical schools or only Italy?',
        answerEn:
          'IMAT (universitaly.it) is specifically the national entrance exam for public English-taught Medicine & Surgery (and English Dentistry where offered) at state universities in Italy; Central and Eastern European medical faculties set their own science entrance tests and interviews.',
      },
      {
        questionEn: 'How long is an English-taught European MD / Medicine and Surgery programme?',
        answerEn:
          'Standard European primary medical degrees run six full-time academic years (360 ECTS / CFU) directly from secondary school (with rare 4-year graduate-entry tracks at a small handful of Central European/Irish institutions — check official pages).',
      },
      {
        questionEn: 'If I earn an English-taught medical degree in an EU country, can I automatically practise in India, the UK, or another EU state?',
        answerEn:
          'No — licensing is separate from graduation in every jurisdiction (e.g. EU member states enforce C1 language + national medical chamber rules; UK GMC requires UKMLA/licensing checks; India NMC requires pre-admission NEET-UG + full FMGL 2021 compliance + FMGE/NExT + Indian CRMI). Verify directly with the relevant medical regulator before enrolling.',
      },
    ],
  },

  'studying-architecture-in-the-gulf': {
    descriptionEn:
      '5-year B.Arch, 4-year BSc Architectural Engineering & M.Arch degrees across the 6 GCC states: AUS CAAD (NAAB), Qatar University, SQU, Saudi & UAE CAA studio accreditation, portfolio rules, and municipal registration checks.',
    sections: [
      {
        headingEn: 'Distinguishing 5-year B.Arch studio degrees from Architectural Engineering in the Gulf',
        bodyEn:
          'Across the United Arab Emirates (**mohesr.gov.ae**), Saudi Arabia (**studyinsaudi.sa**), Qatar (**qu.edu.qa**), Oman, Bahrain, and Kuwait, universities offer **two distinct built-environment undergraduate tracks** that applicants must not confuse:\n\nA **five-year professional Bachelor of Architecture (B.Arch)** centres every semester around **vertical design studios, architectural history/theory, urbanism, arid-climate passive cooling, and digital fabrication**, whereas a **four-or-five-year B.Sc. in Architectural Engineering** sits inside an Engineering college focusing heavier coursework on **structural mechanics, HVAC/MEP building systems, acoustics, lighting, and construction engineering** (alongside postgraduate **Master of Architecture — M.Arch** tracks at selected campuses). Verify exact degree title, credit hours, and studio sequence on the university’s official website.',
        bullets: [
          'Five-year professional Bachelor of Architecture (B.Arch): design-studio core + building technology, urbanism & history/theory',
          'Four/five-year B.Sc. Architectural Engineering: structural, HVAC/MEP, building physics & construction-systems focus',
          'Postgraduate Master of Architecture (M.Arch) / Urban Design tracks offered at designated research & design schools',
          'Confirm nominal 5-year vs 4-year studio credit totals before comparing tuition across universities',
        ],
      },
      {
        headingEn: 'Dual accreditation checks: CAA / KHDA / ETEC / MoEHE + NAAB / RIBA validation',
        bodyEn:
          'Because "Architect" and "Architectural Engineer" are regulated municipal/society titles across Gulf construction jurisdictions and worldwide, check **two layers of accreditation** prior to enrolling:\n\nFirst, confirm **statutory host-country degree accreditation** — federal **MoHESR / CAA** (**mohesr.gov.ae**) and/or Dubai **KHDA** in the UAE, **NCAAA/ETEC** via **studyinsaudi.sa** in Saudi Arabia, **MoEHE** in Qatar, and national ministries in Oman, Bahrain, and Kuwait. Second, inspect **international professional architecture validation** where offered — for example **US NAAB International Certification** (held by **American University of Sharjah’s B.Arch** on **aus.edu**, and check **qu.edu.qa** / Saudi campuses for NAAB Substantial Equivalence / International Certification) or **UK RIBA Part 1 / Part 2 validation** at UK-linked campuses — and verify onward registration rules with your home country’s statutory body (such as India’s Council of Architecture — CoA — or UK ARB).',
        bullets: [
          'Layer 1 (Statutory): UAE MoHESR/CAA, Saudi ETEC, Qatar MoEHE, Oman MOHERI, Bahrain HEC, or Kuwait MOHE',
          'Layer 2 (Professional): check NAAB International Certification (e.g. AUS on aus.edu) or RIBA Part 1/2 validation directly on NAAB/RIBA registers',
          'Layer 3 (Home/Onward Practice): verify UAE Society of Engineers / Dubai Municipality, Saudi SCE, Qatar MME UPDA, or home-country CoA/ARB/NCARB rules separately',
        ],
      },
      {
        headingEn: 'Grade 12 Maths/Physics prerequisites, Foundation Design years & creative portfolios',
        bodyEn:
          'International applicants apply directly through each Gulf university’s online admissions portal, submitting 12-year secondary transcripts (note that UAE MoE Equivalency and Engineering-housed Architecture faculties commonly require **Grade 12 Mathematics and Physics**, whereas art/design-housed B.Arch schools weigh overall averages + visual aptitude) alongside **IELTS Academic or TOEFL iBT**.\n\nSelection split: some schools screen an **applicant creative portfolio or timed drawing test** prior to Year 1, whereas others (such as **AUS CAAD** on **aus.edu**) admit qualified freshmen into a competitive **First-Year Design Foundations year** and gate progression into Year-2 B.Arch by Foundation studio GPA/pin-up review — confirm which gate applies!',
        bullets: [
          'Check whether Grade 12 Physics + Mathematics are mandatory (especially where Architecture sits inside an Engineering college or UAE MoE Equivalency)',
          'Submit IELTS Academic or TOEFL iBT for English-medium studios',
          'Verify pre-admission portfolio vs end-of-Year-1 Design Foundation pin-up gate on the official programme page',
        ],
      },
      {
        headingEn: 'Comparing English-medium design schools vs national university faculties across the GCC',
        bodyEn:
          'English-taught architecture degrees span independent design leaders such as **American University of Sharjah (CAAD, aus.edu)**, UK/international branch campuses in Dubai, Ras Al Khaimah, and Doha, and public national universities including **Qatar University (qu.edu.qa)**, UAE University / Khalifa / Sharjah campuses, Sultan Qaboos University in Oman, the University of Bahrain, Kuwait University, and public architectural faculties listed on **studyinsaudi.sa** (checking male/female studio tracks and English vs Arabic theory modules per public campus).\n\nLook beyond brochures at **laser-cutter/CNC fabrication workshops, studio desk ratios, Rhino/BIM/Revit software licences, and summer architectural-office internships**.',
      },
      {
        headingEn: 'University-sponsored student residence visas & studio materials budgeting',
        bodyEn:
          'Alongside 5-year credit tuition, budget for physical model-making materials, high-GPU CAD laptops, and architectural site trips; once admitted, international students coordinate **university-sponsored Gulf student residence visas** through official government channels.\n\nRules change frequently — this is general information, not immigration or professional-licensing advice; verify current student-visa procedures on official GCC government portals before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is a professional B.Arch in the Gulf usually five years instead of three or four?',
        answerEn:
          'Professional Bachelor of Architecture curricula (including NAAB-certified 5-year B.Arch degrees such as at AUS on aus.edu) integrate ten semesters of vertical design studios, structural/environmental systems, professional practice, and a comprehensive thesis studio (whereas 3-to-4-year BA/BSc Architectural Studies tracks typically require a subsequent 2-year M.Arch for full professional depth).',
      },
      {
        questionEn: 'What is the difference between NAAB International Certification at AUS and RIBA validation?',
        answerEn:
          'NAAB International Certification aligns a 5-year B.Arch with U.S. National Architectural Accrediting Board standards (check NCARB rules for US licensure steps), whereas RIBA Part 1/Part 2 validation aligns with Royal Institute of British Architects educational stages — verify live status directly on aus.edu, naab.org, and riba.org.',
      },
      {
        questionEn: 'What is a "First-Year Design Foundations gate" in Gulf architecture schools?',
        answerEn:
          'Instead of requiring a polished high-school art portfolio before admission, schools like AUS CAAD place incoming freshmen into common Design Foundations studios and select students into Year-2 Architecture based on first-year studio performance — confirm your school’s exact rule.',
      },
      {
        questionEn: 'Does graduating with a Gulf B.Arch automatically register me with India’s CoA, Saudi SCE, or UK ARB?',
        answerEn:
          'No — professional registration as an Architect or Engineer in each jurisdiction (Saudi Council of Engineers, UAE municipal/SOE registers, Qatar UPDA, India Council of Architecture, UK ARB, US NCARB) requires separate post-graduation credential verification, experience logbooks, or exams.',
      },
      {
        questionEn: 'Do I need Grade 12 Physics and Mathematics to apply for Architecture in the UAE or Saudi Arabia?',
        answerEn:
          'Many Gulf universities (especially Architectural Engineering departments and UAE MoE Equivalency science-track rules on mohesr.gov.ae) require Grade 12 Mathematics and Physics — verify your specific board’s subject prerequisites before dropping senior sciences.',
      },
    ],
  },

  'studying-music-and-conservatoire-in-russia-cis': {
    descriptionEn:
      'Classical music conservatoire admissions across Russia & the CIS (education-in-russia.com & studyinrussia.ru): 5-year Specialist performance/conducting/composition vs 4-year Bachelor’s, creative auditions, solfège/harmony tests & Russian podfak.',
    sections: [
      {
        headingEn: 'Dedicated state conservatoires (konservatoriya) & 5-year Specialist vs 4-year tracks',
        bodyEn:
          'Professional classical music training in Russia (**studyinrussia.ru/en/**, **education-in-russia.com**) and across CIS capitals (such as Kurmangazy Kazakh National Conservatory, Komitas Yerevan State Conservatory, State Conservatory of Uzbekistan, alongside arts faculties at comprehensive universities like **farabi.university**) takes place primarily inside specialized **State Conservatoires (Gosudarstvennaya Konservatoriya)** and Academies of Music.\n\nUnlike general liberal-arts music majors, Russian conservatoires award **five-year continuous Specialist (spetsialitet) diplomas** in Concert Performance (Piano, Strings, Wind/Brass/Percussion), Opera/Vocal Art, Symphony & Choral Conducting, Composition, and Musicology — alongside separate four-year Bachelor’s / pedagogical music tracks — where you apply directly to **one exact instrument, voice type, or composition chair**.',
        bullets: [
          'Concert Instrumental Performance (5-year Specialist by exact instrument chair — piano, violin, cello, wind/brass)',
          'Art of Opera Singing / Academic Vocal Performance',
          'Opera-Symphonic & Academic Choral Conducting',
          'Musical Composition, Electroacoustic Composition & Orchestration',
          'Musicology (Muzykovedenie) & Music Pedagogy Bachelor’s/Master’s tracks',
        ],
      },
      {
        headingEn: 'Self-funded contract auditions vs Rossotrudnichestvo Creative Quota (education-in-russia.com)',
        bodyEn:
          'Foreign musicians apply via two channels: (1) **direct fee-paying contract admission** through the conservatoire’s Foreign Students Dean’s Office, or (2) the **Russian Government Scholarship (Quota)** on **education-in-russia.com** — note a crucial creative-arts rule on Quota files: even after clearing Stage 1 Rossotrudnichestvo screening in your home country, **creative conservatoire codes (53.05.XX / 53.03.XX) still require passing the conservatoire’s own Stage 2 Creative Entrance Auditions (tvorcheskie ispytaniya)** in June–July.\n\nVerify early spring pre-screening video upload deadlines directly on your target conservatoire’s official website.',
        bullets: [
          'Check whether your conservatoire requires a Round-1 unedited video pre-screening link before inviting candidates to final auditions',
          'Rossotrudnichestvo Quota creative codes (53.XX.XX) still require clearing the conservatoire’s artistic & theory exams',
          'Prepare notarised Russian translations of music-college / secondary diplomas + passport early',
          'Sit both the Solo Recital Audition and the Written/Oral Music Theory & Solfège Colloquium',
        ],
      },
      {
        headingEn: 'Inside the conservatoire entrance exam: polyphony, sonata-allegro, études, harmony & solfège',
        bodyEn:
          'Russian conservatoire entrance specifications are famously prescriptive rather than "play two contrasting pieces of your choice": piano and string chairs typically demand **from memory** a multi-voice **polyphonic work** (e.g. Bach Prelude & Fugue), a **classical large-form sonata/concerto movement**, **virtuoso concert études**, and **Romantic/Russian/contemporary repertoire**; vocal chairs specify aria, romance, and folk-song categories; composition chairs examine **original score portfolios + timed fugue/piano-piece writing + piano proficiency**; and conducting chairs test live two-piano/ensemble conducting + score reading.\n\nIn parallel, **every performance applicant sits strict Russian-tradition ear-training (solfedzhio) and four-part chromatic harmony (garmoniya) exams** — melodic/harmonic dictation, sight-singing with modulation, chord resolution at the keyboard, and a musical-literature colloquium.',
        bullets: [
          'Memorised multi-genre recital programme matching the exact chair’s published repertoire list',
          'Keyboard/score-reading & piano-proficiency checks (mandatory even for non-pianist orchestral, vocal & composition candidates)',
          'Written four-part chromatic harmony & voice-leading paper',
          'Oral solfedzhio: multi-voice harmonic/melodic dictation + sight-singing',
        ],
      },
      {
        headingEn: 'Russian-medium one-to-one studio lessons & the Conservatory Preparatory Course',
        bodyEn:
          'Individual master-professor studio lessons, chamber-music rehearsals, music-history lectures, and Russian harmony terminology run **almost universally in Russian** (even where a visiting guest professor speaks English or German).\n\nInternational musicians who already play at pre-conservatoire technical standard but speak beginner Russian routinely enrol first in the **1-year Conservatory Preparatory Course (podgotovitelnoe otdelenie)**, combining **one-to-one instrument/voice lessons and Russian-terminology solfège/harmony** with intensive Russian language before sitting the July degree auditions.',
      },
      {
        headingEn: '12-month preparation timeline & avoiding paid "conservatoire seat" scams',
        bodyEn:
          'Download the exact departmental **Entrance Program (Programma vstupitelnykh ispytaniy)** PDF 9–12 months ahead so you learn Russian chord-function notation (T–S–D, brigadny uchebnik harmony conventions) alongside your recital pieces, check instrument-carrying airline rules, and arrange MVD visa invitations only through the conservatoire’s international office.\n\nArtistic juries grade auditions openly on 100-point scales — no intermediary can buy a pass in front of a conservatoire faculty panel.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does a 1-year Conservatory Preparatory Course differ from a general university Russian podfak?',
        answerEn:
          'A conservatoire’s own podgotovitelnoe otdelenie pairs daily Russian language with weekly one-to-one instrument/vocal lessons under conservatoire faculty plus Russian-style solfedzhio and harmony coaching — far stronger preparation for July auditions than a generic humanities language course.',
      },
      {
        questionEn: 'Do Russian and CIS conservatoires allow online video auditions for international candidates?',
        answerEn:
          'Policies vary each cycle by institution: several conservatoires run Round-1 video pre-screening or remote zoom/recorded auditions for visa-requiring foreign candidates, while others require in-person July performance in Moscow, Saint Petersburg, Almaty, or Yerevan — confirm directly with the Foreign Dean’s Office.',
      },
      {
        questionEn: 'Why do Western-trained musicians need extra preparation for Russian conservatoire theory exams?',
        answerEn:
          'Russian solfedzhio and garmoniya exams expect chromatic modulation dictation, sight-singing, and four-part harmonic realization using Russian functional-harmony notation alongside solo recital mastery — request sample theory papers early.',
      },
      {
        questionEn: 'Do non-pianists (violinists, singers, wind players, composers) get tested on piano at entry?',
        answerEn:
          'At several Russian conservatoires, orchestral, vocal, conducting, musicology, and composition entrants sit a compulsory general-piano (obshchee fortepiano) or keyboard-harmony check — verify your exact chair’s entrance PDF.',
      },
      {
        questionEn: 'Can I win a Russian Government Quota scholarship for a 5-year Specialist conservatoire degree?',
        answerEn:
          'Yes — 53.05.XX Specialist and 53.03.XX/53.04.XX music codes appear on education-in-russia.com, provided you pass both Stage 1 country nomination and the conservatoire’s own Stage 2 creative audition and theory exams.',
      },
    ],
  },

  'toefl-and-pte-for-uk-and-ireland-universities': {
    descriptionEn:
      'Using ETS TOEFL iBT (ets.org/toefl) and Pearson PTE Academic / PTE Academic UKVI (pearsonpte.com) for UK & Ireland universities: degree-level CAS assessment vs UKVI SELT list (gov.uk/student-visa), Home Edition bans, and Ireland Stamp 2 rules.',
    sections: [
      {
        headingEn: 'How UK & Irish universities benchmark ETS TOEFL iBT (0–120) and Pearson PTE (10–90)',
        bodyEn:
          'Beyond IELTS Academic, almost every university across the United Kingdom and the Republic of Ireland maps admission English bands (often called Band A–E or Standard/Higher/Advanced) onto **ETS TOEFL iBT** (**ets.org/toefl**, scored 0–120 across Reading, Listening, Speaking, Writing) and **Pearson PTE Academic** (**pearsonpte.com**, scored 10–90 on the Global Scale of English).\n\nBecause each university senate constructs its own concordance table — setting **both an overall minimum AND strict minimum scores in all four individual skills** — never convert an IELTS 6.5 using a generic internet chart; read the exact TOEFL iBT and PTE Academic rows on your target course page.',
      },
      {
        headingEn: 'ETS TOEFL iBT (ets.org/toefl): test-centre sittings vs Home Edition & MyBest pitfalls',
        bodyEn:
          '**TOEFL iBT** (**ets.org/toefl**) delivers integrated academic reading-listening-speaking-writing tasks via computer and transmits verified reports electronically using the university’s **4-digit ETS Destination Institution code**.\n\nCheck **two frequent UK/Irish refusal traps** before booking on ets.org/toefl: first, many UK and Irish universities (and Irish immigration rules) **reject TOEFL iBT Home Edition** or **reject ETS MyBest superscores** (demanding all four skill minimums from **one single test-centre sitting**); second, standard TOEFL iBT is **not** on the UK Home Office’s UKVI SELT list for below-degree visas (though UK Higher Education Providers with a track record of compliance can assess standard test-centre TOEFL iBT themselves for **degree-level RQF Level 6+ CAS** where listed on their website!).',
      },
      {
        headingEn: 'Pearson PTE Academic vs PTE Academic UKVI (pearsonpte.com)',
        bodyEn:
          '**PTE Academic** (**pearsonpte.com**) is an AI-scored, computer-delivered academic English exam administered in Pearson VUE centres with rapid score turnaround and free unlimited electronic score-sending through your myPTE portal.\n\nNotice Pearson offers **two distinct registration options** at test centres: standard **PTE Academic** (widely accepted for direct RQF Level 6+ bachelor’s/master’s admission at UK track-record universities and across Irish universities) and **PTE Academic UKVI** — an identical academic test taken under UK Home Office **Secure English Language Test (SELT)** protocols generating a **Unique Reference Number (URN)** required for UK **pre-sessional English, International Foundation (below RQF Level 6), or non-track-record UKVI Student visas**.',
      },
      {
        headingEn: 'Checking course-specific exceptions (Medicine, Nursing, Law) & 2-year validity',
        bodyEn:
          'Even at universities that welcome TOEFL iBT and PTE Academic across engineering, computing, and business, **clinical Medicine, Nursing/Midwifery (NMC UK / NMBI Ireland), Speech Therapy, Pharmacy, Teaching, and Law** frequently enforce narrower test lists (for example accepting IELTS Academic or OET only for professional regulator alignment) or sharply higher Writing/Speaking minimums, and enforce strict **two-year validity up to the course start date**.\n\nConfirm the exact course-level English tab on the .ac.uk or .ie website before booking.',
      },
      {
        headingEn: 'Separating University Admission English from UKVI (gov.uk/student-visa) & Irish Study Visa rules',
        bodyEn:
          'Keep **university offer conditions** and **government visa rules** strictly distinct:\n\nFor the **United Kingdom** (**gov.uk/student-visa**), if you enter a **degree-level (RQF Level 6 Bachelor’s, Level 7 Master’s, Level 8 PhD) course at a Higher Education Provider with a track record of compliance**, the university states on your **CAS** that it has assessed your CEFR B2 English itself (letting you use any test the university accepts, such as test-centre TOEFL iBT or PTE Academic); if you enter **below degree level** (e.g. standalone Foundation or pre-sessional English at CEFR B1), **UKVI strictly mandates an approved SELT** (such as **PTE Academic UKVI** or IELTS for UKVI — standard TOEFL iBT cannot be used as a UKVI SELT). For **Ireland**, check **both** your Irish university’s table AND Irish Immigration Service (**irishimmigration.ie**) recognised English-test/minimum-score rules for Study Visas. Rules change frequently — this is general information, not immigration advice; verify active visa rules on **gov.uk/student-visa** and official Irish immigration portals before booking.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why can standard TOEFL iBT work for a UK Master’s degree but NOT for a UK Foundation Year visa?',
        answerEn:
          'Under gov.uk/student-visa rules, UK universities holding a track record of compliance can assess CEFR B2 English themselves for degree-level (RQF 6+) courses (accepting test-centre TOEFL iBT where listed), whereas below-degree courses (RQF 3–5 Foundation / pre-sessional) require a Home Office-approved UKVI SELT (such as PTE Academic UKVI or IELTS for UKVI).',
      },
      {
        questionEn: 'What is the difference between PTE Academic and PTE Academic UKVI on pearsonpte.com?',
        answerEn:
          'Test content, timing, and difficulty are identical, but PTE Academic UKVI is sat at UKVI-approved Pearson SELT centres and prints a Home Office Unique Reference Number (URN) valid for UKVI SELT visa routes as well as university admission.',
      },
      {
        questionEn: 'Do UK and Irish universities accept TOEFL MyBest superscores or Online/Home Editions?',
        answerEn:
          'Many UK and Irish universities (plus immigration authorities) reject remote Home/Online editions and require meeting overall and all four component minimums in a single test-centre sitting rather than MyBest superscores — verify the exact footnotes on your course page.',
      },
      {
        questionEn: 'How far before my September intake can I sit TOEFL iBT or PTE Academic?',
        answerEn:
          'Both ETS and Pearson report scores for two years, and UK/Irish universities commonly require your test date to fall within 2 years of your course start date (or CAS/visa date) — check the exact validity rule on your .ac.uk or .ie offer.',
      },
    ],
  },

  'torfl-levels-explained-a1-to-c2': {
    descriptionEn:
      'Complete breakdown of Russia’s 6 state TORFL (TRKI) proficiency certificates (TEU/A1, TBU/A2, TRKI-1/B1, TRKI-2/B2, TRKI-3/C1, TRKI-4/C2): 5 mandatory subtests, CEFR alignment, and university admission bands (studyinrussia.ru).',
    sections: [
      {
        headingEn: 'Structure of Russia’s state TRKI / TORFL system: 6 standalone certificate exams + 5 subtests',
        bodyEn:
          'Administered by state-authorised Russian testing universities (**studyinrussia.ru/en/**, **education-in-russia.com**), the **Test of Russian as a Foreign Language — TORFL** (known in Russian as **TRKI**, Testirovanie po russkomu yazyku kak inostrannomu) is **not** a single unified placement test like IELTS or TOEFL where everyone sits the same paper and receives a band.\n\nInstead, TORFL consists of **six separate level-specific certification exams** — you register directly for the exact certificate level you target, and every TORFL exam evaluates **five distinct subtests**: **Vocabulary & Grammar**, **Reading**, **Listening**, **Writing**, and **Speaking** (check required per-subtest pass marks, delivery mode, and re-sit policies directly with the authorised Russian testing centre and on studyinrussia.ru/en/).',
      },
      {
        headingEn: 'Mapping all six Russian state levels (TEU, TBU, TRKI-1 to TRKI-4) onto CEFR A1–C2',
        bodyEn:
          'Russia’s state TORFL ladder aligns directly with the six **Common European Framework of Reference for Languages (CEFR)** tiers (**studyinrussia.ru/en/**): note how Russian naming calls **B1 "First Certificate Level (TRKI-1)"** — a frequent source of confusion for students who mistakenly assume "Level 1" means beginner A1!',
        bullets: [
          'TEU (Elementarny uroven) — CEFR A1: minimal survival Russian (simple greetings, transport & everyday signs)',
          'TBU (Bazovy uroven) — CEFR A2: basic everyday Russian (routine errands, clinics & simple dialogues)',
          'TORFL-1 / TRKI-1 (Pervy sertifikatsionny uroven) — CEFR B1: intermediate threshold (+ profile scientific style; baseline entry certificate after many podfak foundation years)',
          'TORFL-2 / TRKI-2 (Vtoroy sertifikatsionny uroven) — CEFR B2: independent academic/professional Russian (standard graduation/advanced Russian-medium benchmark across engineering, sciences & social fields)',
          'TORFL-3 / TRKI-3 (Tretiy sertifikatsionny uroven) — CEFR C1: advanced academic proficiency (required for Russian philology, linguistics, journalism, diplomacy & translation degrees)',
          'TORFL-4 / TRKI-4 (Chetverty sertifikatsionny uroven) — CEFR C2: near-educated-native mastery (required to qualify to teach Russian as a Foreign Language — RKI — at master’s/professional level)',
        ],
      },
      {
        headingEn: 'Survival & foundation milestones: TEU (A1), TBU (A2) & the pivotal TRKI-1 (B1) gate',
        bodyEn:
          '**TEU (A1)** and **TBU (A2)** measure early classroom progress during Semester 1 of a Preparatory Faculty (podfak) — covering Cyrillic reading, basic six-case noun/adjective declensions, verbal aspect pairs, and everyday Moscow/campus errands — and **do not** suffice for Russian-medium university lectures.\n\n**TORFL-1 / TRKI-1 (CEFR B1)** is the decisive undergraduate gate: Russian state regulations historically establish **TRKI-1** (often paired with a profile module in scientific Russian for engineering, medicine, or humanities) as the **minimum state certificate unlocking admission into Year 1 of a Russian-medium Bachelor’s or Specialist programme**.',
      },
      {
        headingEn: 'Full academic & philological mastery: TRKI-2 (B2), TRKI-3 (C1) & TRKI-4 (C2)',
        bodyEn:
          'At **TORFL-2 / TRKI-2 (CEFR B2)**, candidates comprehend full-speed university lectures, summarize academic monographs, write structured analytical essays, and debate seminar topics in Russian — making **TRKI-2** a common requirement either at **Master’s/Aspirantura entry** or prior to **conferral of a Russian-taught Bachelor’s/Master’s diploma** in non-philological fields.\n\n**TORFL-3 / TRKI-3 (C1)** and **TORFL-4 / TRKI-4 (C2)** test nuanced stylistic registers, idioms, literary/publicistic analysis, and grammatical precision expected of **philologists, conference interpreters, editors, and RKI teachers**.',
      },
      {
        headingEn: 'Verifying state-authorised TORFL centres & university-internal Russian exams',
        bodyEn:
          'Before paying to sit a commercial certificate, check **two facts** on your target university’s official .ru admissions rules (**studyinrussia.ru/en/**, **education-in-russia.com**): first, which exact level (**TRKI-1 vs TRKI-2 vs TRKI-3**) your degree code specifies; second, whether the university requires an **official state TRKI certificate** issued by a Ministry-authorised head testing university (such as MSU, SPbU, RUDN, Pushkin Institute, or partner Russian Houses abroad) OR administers **its own internal Russian entrance test** during summer admissions.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is TORFL-1 (TRKI-1) equivalent to CEFR B1 instead of beginner A1?',
        answerEn:
          'In Russia’s six-level nomenclature (studyinrussia.ru), beginner A1 and A2 are named Elementary (TEU) and Basic (TBU), so the numbered "First Certificate Level" — TORFL-1 / TRKI-1 — starts at intermediate CEFR B1.',
      },
      {
        questionEn: 'What are the five subtests inside every TORFL / TRKI exam?',
        answerEn:
          'Every TORFL level tests five separate components — Vocabulary & Grammar, Reading, Listening, Writing, and Speaking — requiring candidates to clear the minimum passing percentage across each subtest.',
      },
      {
        questionEn: 'Is TORFL-1 (B1) or TORFL-2 (B2) needed to study a Russian-taught degree?',
        answerEn:
          'Many Russian universities admit Preparatory-Faculty graduates into Year-1 Bachelor’s/Specialist courses at TORFL-1 (B1, often with profile scientific Russian) while expecting TORFL-2 (B2) for Master’s entry or degree graduation (and TORFL-3/C1 for Philology/Linguistics) — verify your exact university’s Pravila Priema.',
      },
      {
        questionEn: 'Does a state TORFL certificate carry a fixed universal expiry window like IELTS or TOEFL?',
        answerEn:
          'Published Russian TORFL overviews do not state a single universal certificate expiry date across all levels, and individual universities or employers set their own certificate-recency and admission rules — confirm acceptable test dates directly in your target university’s Pravila Priema and with the authorised testing centre.',
      },
    ],
  },

  'uk-evisa-and-share-code-for-students-explained': {
    descriptionEn:
      'UK digital eVisa & View-and-Prove Share Codes for international students (gov.uk/evisa): free UKVI account setup, linking new passports before flying, 9-character time-limited right-to-study/work/rent codes, and enrollment checks.',
    sections: [
      {
        headingEn: 'Replacement of physical BRP plastic cards with your online UKVI eVisa (gov.uk/evisa)',
        bodyEn:
          'UK Visas and Immigration (UKVI) has retired physical **Biometric Residence Permit (BRP)** plastic cards (and is progressively phasing out short-stay entry vignettes across visa routes) in favour of a purely digital immigration record: the **UK eVisa** (**gov.uk/evisa**).\n\nYour eVisa displays your immigration category (**Student**), exact permission start and expiry dates, sponsor licence link, and attached statutory conditions — such as maximum weekly term-time work hours (commonly 20 hours/week on full-time degree-level study, or 10 hours/week below degree level) and prohibitions on self-employment or professional sport. Moving to an eVisa does **not** alter your underlying visa conditions — verify active Home Office roll-out rules on **gov.uk/evisa**.',
      },
      {
        headingEn: 'Creating your free UKVI account (gov.uk/get-access-evisa) & linking your travel passport',
        bodyEn:
          'Students who verified identity via the **UK Immigration: ID Check** smartphone app during visa filing already hold a UKVI account; students who attended a Visa Application Centre biometric appointment follow their decision email instructions on **gov.uk/get-access-evisa** to create a **100% free UKVI account** and link their eVisa.\n\n**Critical travel rule**: airlines and UK Border Force eGates look up your digital eVisa **by scanning the passport/identity document chip number linked inside your UKVI account** — if you renew or replace a lost passport and turn up at the airport before updating your UKVI account, carrier checks will fail to locate your permission to board.',
        bullets: [
          'Setting up a UKVI account and viewing your eVisa on gov.uk/get-access-evisa is completely free — ignore paid clone sites',
          'Link your current valid travel passport inside your UKVI account before travelling to the UK',
          'Keep your personal mobile number and non-expiring personal email updated for two-factor UKVI login codes',
          'Use "Update your UKVI account details" on GOV.UK immediately whenever you obtain a new passport or change legal name/nationality',
        ],
      },
      {
        headingEn: 'Generating purpose-specific Share Codes on gov.uk/view-prove-immigration-status',
        bodyEn:
          'Instead of handing over screenshots (which universities, employers, and landlords are instructed **not** to accept on their own), you log into **gov.uk/view-prove-immigration-status** and generate a **9-character alphanumeric Share Code** valid for a fixed statutory window (commonly **90 days**).\n\nNotice that Share Codes are **purpose-restricted by prefix**: you select **"prove my right to work"** (for a part-time employer), **"prove my right to rent in England"** (for a private landlord/PBSA provider in England), OR **"something else" — including proving your right to study to your university** — and hand the generated 9-character code **plus your date of birth** to the verifier.',
        bullets: [
          'Sign in at gov.uk/view-prove-immigration-status using your linked passport/ID details + SMS/email OTP',
          'Pick the exact legal purpose: Right to Work, Right to Rent (England), or Right to Study / Other',
          'Share ONLY the 9-character Share Code + your Date of Birth (never share your UKVI account login)',
          'Generate a fresh code whenever the 90-day clock expires or you deal with a different category of checker',
        ],
      },
      {
        headingEn: 'Checking eVisa accuracy before campus registration & international flights',
        bodyEn:
          'Log into **gov.uk/view-prove-immigration-status** as soon as your visa grant email arrives — before flying or queuing at university international registration — and inspect every line: spelling of your name, date of birth, Student route title, expiry date (course end + statutory wrap-up months), and weekly work-hour text. If a Home Office data error appears (such as wrong work hours or wrong end date), file a free **"Report an error with your eVisa"** request on GOV.UK immediately.\n\nRules change frequently — this is general information, not immigration advice; verify current eVisa, travel-carrier check, and Share Code rules solely on **gov.uk/evisa**.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why are UK universities no longer asking international arrivals to collect a BRP card at a Post Office?',
        answerEn:
          'UKVI phased out physical Biometric Residence Permit (BRP) cards at the end of 2024 and replaced them with the digital UK eVisa accessed via your online UKVI account on gov.uk/evisa — verify current entry/vignette instructions in your visa decision letter.',
      },
      {
        questionEn: 'Why did my part-time employer reject the Share Code I generated for my university?',
        answerEn:
          'Share Codes on gov.uk/view-prove-immigration-status are purpose-coded (e.g. W-prefix for Right to Work, R-prefix for Right to Rent in England, S-prefix for Study/Other), so a Right-to-Study code will not open inside an employer’s Right-to-Work checker; generate a separate code for each purpose.',
      },
      {
        questionEn: 'Does it cost money to open a UKVI account or generate a Share Code?',
        answerEn:
          'Zero cost — creating a UKVI account (gov.uk/get-access-evisa) and generating unlimited Share Codes (gov.uk/view-prove-immigration-status) are completely free UK Government services.',
      },
      {
        questionEn: 'What must I do before flying if I get a brand-new passport mid-degree?',
        answerEn:
          'Sign in to your UKVI account on GOV.UK and add your new passport details BEFORE heading to the airport (and carry your old passport too while the update processes), because airlines verify your digital permission to travel against the passport number linked to your UKVI account.',
      },
    ],
  },

  'uk-vs-ireland-which-to-choose-for-study': {
    descriptionEn:
      'Side-by-side comparison of studying in the United Kingdom vs the Republic of Ireland: GBP vs Eurozone EUR, UCAS vs CAO/PAC, 3-yr England/4-yr Scotland vs 3–4 yr NFQ Level 8, and UK Student/Graduate visas vs Ireland Stamp 2 / Stamp 1G.',
    sections: [
      {
        headingEn: 'Comparing two separate jurisdictions: United Kingdom (GBP) vs EU Republic of Ireland (EUR)',
        bodyEn:
          'First, clear up geography and constitutional status: **England, Scotland, Wales, and Northern Ireland** belong to the **United Kingdom** (currency: **GBP**, immigration: **GOV.UK / UKVI**, outside the European Union), whereas the **Republic of Ireland** (Dublin, Cork, Galway, Limerick, Maynooth, Waterford — currency: **EUR**, immigration: **Irish Immigration Service**, full **European Union** member state, though outside the Schengen passport zone) is an independent sovereign republic.\n\nBoth teach in English, yet their admissions clearinghouses, qualification frameworks, currencies, and post-study visas operate independently — verify every live figure on **ucas.com**, **cao.ie**, **gov.uk**, and **irishimmigration.ie**.',
      },
      {
        headingEn: 'Application portals compared: UK UCAS (5 choices) vs Ireland CAO, PAC & direct non-EU portals',
        bodyEn:
          'In the **United Kingdom**, nearly all full-time undergraduate applicants — domestic and international alike — apply through **UCAS (ucas.com/applying)**, selecting up to **five course codes** accompanied by one shared personal statement (with early mid-October deadlines for Oxford, Cambridge, Medicine, Dentistry, and Veterinary Medicine, and a late-January equal-consideration deadline for most other degrees).\n\nIn the **Republic of Ireland**, **EU/EEA/UK/Swiss** undergraduate applicants apply through the **Central Applications Office (cao.ie)** (up to 10 Level-8 Honours + 10 Level-7/6 choices), whereas **non-EU international undergraduate applicants** at most Irish universities **bypass CAO and apply directly via each Irish university’s international portal** (and postgraduate Master’s applicants apply directly or via Ireland’s Postgraduate Applications Centre — PAC — per university rules).',
        bullets: [
          'UK undergraduate (domestic & non-UK): UCAS (ucas.com) — up to 5 choices',
          'Ireland undergraduate: CAO (cao.ie) for EU/EEA/UK applicants; direct university portals for most non-EU international applicants',
          'Taught Master’s (MSc/MA/MBA): direct university online portals in the UK; direct or PAC portals in Ireland',
        ],
      },
      {
        headingEn: 'Qualification frameworks & nominal years: RQF/SCQF vs Ireland’s 10-level NFQ',
        bodyEn:
          'Within the **UK**, honours bachelor’s degrees (**RQF Level 6** in England, Wales & Northern Ireland) typically run **three years full-time** (four years with an industrial placement year), whereas **Scottish honours degrees (SCQF Level 10)** typically run **four years**, and taught Master’s (**RQF Level 7 / SCQF Level 11**) commonly run **12 months full-time**.\n\nWithin **Ireland’s 10-level National Framework of Qualifications (NFQ)**, **Ordinary Bachelor’s (NFQ Level 7)** commonly span three years, **Honours Bachelor’s (NFQ Level 8)** commonly span **three to four years**, and **Taught Master’s (NFQ Level 9)** commonly span **12 months** (check NFQ Level 8 vs Level 9 carefully, as post-study Stamp 1G durations differ by NFQ level!).',
      },
      {
        headingEn: 'GBP vs EUR total cost: tuition + IHS & UKVI 28-day funds vs Irish private insurance & Stamp 2 funds',
        bodyEn:
          'Compare total outlays across **currency + statutory extras** rather than tuition alone: in the **UK**, non-UK students pay **GBP international tuition**, an upfront per-year **Immigration Health Surcharge (IHS)** granting NHS access, and prove **9 months of UKVI maintenance funds** (higher inside London than outside London, held for 28 consecutive days per **gov.uk/student-visa**).\n\nIn **Ireland**, non-EEA students pay **EUR non-EU tuition**, purchase **private medical insurance** meeting **irishimmigration.ie** rules, and demonstrate access to **Ireland’s statutory annual living-cost floor** (commonly via approved education-bond services or verifiable bank documentation per **irishimmigration.ie/coming-to-study-in-ireland/**) — plus factor acute **Dublin/Cork/Galway vs London/regional UK student accommodation markets** into your real monthly budget.',
      },
      {
        headingEn: 'Visas, term-time hours & UK Graduate Route vs Ireland Third Level Graduate Programme (Stamp 1G)',
        bodyEn:
          'In the **UK** (**gov.uk/student-visa**), degree-level Student eVisa holders typically receive up to **20 hours/week** of permitted term-time work (full-time in official vacations), and eligible graduates apply onshore for the unsponsored **UK Graduate visa**.\n\nIn **Ireland** (**irishimmigration.ie/coming-to-study-in-ireland/**), non-EEA full-time ILEP-listed degree students register onshore for an **Irish Residence Permit (IRP) carrying Stamp 2** — permitting up to **20 hours/week** of casual work in term time and up to **40 hours/week** only during statutory summer/winter holiday months defined by Irish Immigration — and eligible NFQ Level 8 / Level 9 / Level 10 graduates apply for **Stamp 1G under Ireland’s Third Level Graduate Programme** (for instance 12 months at NFQ Level 8 vs renewable 12+12 months at NFQ Level 9/10, subject to active rules). Rules change frequently — this is general information, not immigration advice; verify active terms on **gov.uk** and **irishimmigration.ie** before acting.',
        bullets: [
          'UK: Student eVisa → UK Graduate Route (gov.uk/student-visa)',
          'Ireland: Study Visa (if visa-required nationality) + onshore IRP Stamp 2 → Third Level Graduate Programme Stamp 1G (irishimmigration.ie)',
          'Verify current dependant-visa restrictions, financial floors & post-study durations on both official government sites',
        ],
      },
      {
        headingEn: 'Building a side-by-side course comparison without "better country" myths',
        bodyEn:
          'Compare actual offers on five concrete columns: **(1) exact syllabus & professional accreditation, (2) total GBP vs EUR outlay (including 3-yr vs 4-yr bachelor’s length + IHS/insurance + real city rent), (3) non-EU vs UCAS deadline calendar, (4) campus placement/internship links, and (5) verified Graduate Route vs Stamp 1G conditions** — never trust any agent claiming assured post-study sponsorship in either country.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do non-EU international undergraduates apply to Irish universities through CAO or directly?',
        answerEn:
          'While EU/EEA/UK/Swiss school-leavers apply via cao.ie, most Irish universities instruct non-EU international undergraduate applicants to apply directly through the university’s own international admissions portal (unlike the UK, where non-UK undergraduates normally use ucas.com).',
      },
      {
        questionEn: 'Is Northern Ireland (Belfast, Coleraine) under UK UCAS/UKVI rules or Republic of Ireland CAO/Stamp 2 rules?',
        answerEn:
          'Northern Ireland is part of the United Kingdom — universities in Belfast and Coleraine charge in GBP, recruit undergraduates via UCAS, and sponsor UK Student visas under gov.uk/student-visa rather than Republic of Ireland Stamp 2/1G rules.',
      },
      {
        questionEn: 'How do UK Graduate Route and Irish Stamp 1G post-study permissions differ?',
        answerEn:
          'Both allow eligible degree graduates to remain and work/seek employment without upfront employer sponsorship for a defined statutory period, but UK Graduate visas follow gov.uk rules whereas Ireland’s Stamp 1G durations scale by NFQ Level 8 vs NFQ Level 9/10 on irishimmigration.ie (general information, not immigration advice).',
      },
      {
        questionEn: 'Why can a 1-year Taught Master’s in the UK or Ireland accelerate total budget compared with 2-year systems?',
        answerEn:
          'Both the UK (RQF Level 7) and Ireland (NFQ Level 9) award accredited full-time Taught Master’s degrees in 12 months rather than 24 months, cutting living-cost duration in half — confirm exact 12-month vs placement-extended course lengths officially.',
      },
    ],
  },

  'uzbekistan-admission-system-and-branch-campus-applications': {
    descriptionEn:
      'Applying to universities in Uzbekistan (gov.uz/en): Uzbek national state universities (Uzbek/Russian/English tracks) vs Tashkent international branch campuses (UK, US, Korean, Italian, Russian partners), IELTS rules & study visas.',
    sections: [
      {
        headingEn: 'Tashkent & regional Uzbekistan’s dual sector: state universities vs foreign branch campuses',
        bodyEn:
          'Higher education across the **Republic of Uzbekistan** (**gov.uz/en** — overseen by the Ministry of Higher Education, Science and Innovations across Tashkent, Samarkand, Bukhara, Fergana, Urgench, and Nukus) operates **two structurally distinct university tracks** for international applicants:\n\nTrack 1 comprises **Uzbek national state and medical/technical universities** chartered directly under Uzbek state educational standards; Track 2 comprises Uzbekistan’s unusually dense ecosystem of **licensed foreign branch campuses and transnational joint universities in Tashkent** (partnered with UK, US, South Korean, Singaporean, Italian, Indian, and Russian parent universities) conferring parent-university or dual degrees.',
      },
      {
        headingEn: 'Track 1 — Uzbek national state & medical universities: direct foreign-citizen admission',
        bodyEn:
          'At Uzbek public state universities (such as classical, polytechnic, economics, and state medical institutes in Tashkent, Samarkand, and Bukhara), **foreign citizens are generally exempted from Uzbekistan’s domestic UZBMB state multiple-choice entrance test** sat by Uzbek school-leavers — instead, international applicants apply via the university’s **International Students Department / online foreign-applicant portal**, undergoing **oral admission interviews** (plus chemistry/biology screening at medical institutes) and credential checks.\n\nCheck classroom medium carefully: standard national faculties teach in **Uzbek or Russian**, whereas state medical institutes and selected economics/IT faculties run dedicated **English-medium international groups**.',
      },
      {
        headingEn: 'Track 2 — Tashkent foreign branch campuses: parent-senate criteria & IELTS Academic',
        bodyEn:
          'Tashkent’s transnational branch campuses (spanning UK-validated business/law/IT campuses, Italian engineering campuses, South Korean IT/engineering campuses, US business/technology campuses, and Russian technical/nuclear/medical branches) run **completely standalone online admission portals** aligned with their **overseas parent university’s senate**.\n\nAt English-medium Tashkent branch campuses, entry typically combines **official IELTS Academic (ielts.org) or TOEFL iBT** scores with **campus-proctored Mathematics / Physics / Logic entrance exams** (or SAT/IB/A-Level exemptions) — beginning either in an **International Foundation Studies year (CIFs)** or directly in Year 1.',
        bullets: [
          'English-medium Tashkent branch campuses typically mandate official IELTS Academic (ielts.org) or TOEFL iBT reports',
          'Applications submit on each branch campus’s own portal — never through a single state clearinghouse',
          'Expect campus-run Mathematics / Physics / English entrance tests (with published SAT/A-Level waiver tiers)',
          'Verify whether the graduating parchment is issued solely by the overseas parent university or as a dual Uzbek + partner diploma',
        ],
      },
      {
        headingEn: 'September autumn calendar, translated transcripts & Uzbek student entry visas (gov.uz)',
        bodyEn:
          'Uzbekistan’s academic year opens in **September** (with spring-to-August international admission rounds, plus occasional winter intakes at selected medical/private institutes). Prepare passport scans, secondary/bachelor’s diplomas and transcripts with **notarised Russian/Uzbek or certified English translations** (matching Track 1 vs Track 2 instructions), and language/NEET-UG documents where applicable (Indian medical applicants must verify **NMC FMGL 2021 54-month + 12-month same-institution internship & Uzbek practice licensing** on nmc.org.in first).\n\nOnce admitted and contracted, your Uzbek host institution initiates Ministry of Foreign Affairs **student entry visa support** (**gov.uz/en**), followed within days of arrival in Tashkent/Samarkand by mandatory **temporary place-of-stay registration**. Rules change frequently — this is general information, not immigration advice; verify active visa and registration procedures on **gov.uz/en** before travelling.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do admissions differ between an Uzbek state university and a foreign branch campus in Tashkent?',
        answerEn:
          'Uzbek national state universities admit foreign citizens primarily via international-office interviews and credential review (often in Uzbek, Russian, or designated English medical/IT groups), whereas foreign branch campuses in Tashkent enforce their overseas parent university’s IELTS/TOEFL + Math/Physics entrance exams on standalone portals.',
      },
      {
        questionEn: 'Do international students take Uzbekistan’s domestic UZBMB / DTM entrance test?',
        answerEn:
          'Foreign nationals applying under international contract seats at Uzbek state universities generally undergo institutional interviews rather than the domestic Uzbek school-leaving test, whereas Tashkent branch campuses administer their own parent-university entrance exams — confirm on your target institution’s official site.',
      },
      {
        questionEn: 'Which English exam is most widely required across Tashkent’s international branch campuses?',
        answerEn:
          'Official IELTS Academic (ielts.org) — alongside TOEFL iBT where listed — is the standard language gate across UK, Korean, Singaporean, US, and Italian branch campuses in Tashkent.',
      },
      {
        questionEn: 'When do Uzbek universities start classes, and how is the student visa arranged?',
        answerEn:
          'The main intake starts in September (applications typically run March–August); after admission, the university arranges MFA student-visa support (gov.uz/en) and guides mandatory post-arrival temporary registration.',
      },
    ],
  },
};
