import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 7B Batch 3 (2026-12-06) — Subject- and statutory-body differentiation
 * for 21 Peer-Destination guides (Australia & NZ [2], Canada [5], Europe [4],
 * Middle East [2], Russia & CIS [5], UK & Ireland [3]) resolving all remaining
 * same-region full-body Jaccard overlap pairs in the 0.45–0.47 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`), and remediates legacy "guaranteed progression"
 * phrasing in `macquarie-university-admission-guide` (§4.5).
 */
export const WAVE7B_PEERS_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Australia & New Zealand (2) ───────────────────────────────────────────
  'australian-national-university-anu-admission-guide': {
    descriptionEn:
      'Applying to the Australian National University (ANU) at Acton in Canberra (ACT): domestic ASA/UAC vs direct international study.anu.edu.au pathways, PhB/coursework/HDR levels, ANU English policy, OSHC, and Subclass 500 visas.',
    sections: [
      {
        headingEn: 'Canberra’s National Research University at Acton (ACT)',
        bodyEn:
          'Chartered by the Parliament of Australia in Canberra inside the Australian Capital Territory (ACT) and a member of the Group of Eight, the Australian National University (ANU, study.anu.edu.au) delivers single and flexible double bachelor’s degrees, Master’s coursework, and Doctor of Philosophy / Master of Philosophy research degrees across its Acton campus colleges.\n\nBecause selection ranks, international round cut-offs, and scholarship rules shift across Semester 1 and Semester 2 intakes, treat this guide as a structural map and confirm every requirement on study.anu.edu.au/apply.',
      },
      {
        headingEn: 'Navigating study.anu.edu.au by Applicant Type & Degree Level',
        bodyEn:
          'ANU’s official Apply workflow branches on three parameters: residency status (domestic Australian/NZ citizen or PR vs international student), study level (undergraduate, postgraduate coursework, or Higher Degree by Research — including joint/dual PhD awards), and exact degree code in Programs and Courses.\n\nDomestic school-leavers frequently encounter ANU’s direct early/co-curricular admission or Universities Admissions Centre (UAC) routes depending on cycle rules, whereas international applicants lodge direct online applications with certified transcripts and grading-scale keys on study.anu.edu.au/apply.',
        bullets: [
          'Branch 1: Select Domestic (Australian/NZ/PR) vs International applicant rules on study.anu.edu.au/apply',
          'Branch 2: Choose Undergraduate (single or Flexible Double Degree), Postgraduate Coursework, or HDR (MPhil/PhD)',
          'Branch 3: Inspect your exact ANU degree code for prerequisite subjects, rounds, and supervisor steps',
        ],
      },
      {
        headingEn: 'Qualification Equivalence & ANU’s English Language Policy',
        bodyEn:
          'Academic assessment converts Australian ATAR or overseas secondary/tertiary grades into ANU selection ranks or GPA equivalents per degree code.\n\nEvery applicant must also satisfy ANU’s English Language Admission Policy — either via recognised citizenship/prior English-medium study rules or valid IELTS Academic, TOEFL iBT, PTE Academic, or Cambridge C1/C2 scores, where clinical, law, and graduate research programmes set higher band thresholds than standard degrees.',
      },
      {
        headingEn: 'Non-Award Study, Tertiary Transfers & Adult/Experience Pathways',
        bodyEn:
          'Applicants outside standard school-leaver entry can review ANU’s published alternative pathways on study.anu.edu.au/apply — including transferring credit from at least one year of recognised university study, enrolling in single non-award ANU courses, or applying under ANU’s mature-age / work-and-life-experience provisions where eligible.\n\nVerify credit-transfer limits and prerequisite maths/science rules for your target ANU college before lodging a pathway application.',
      },
      {
        headingEn: 'CoE Acceptance, OSHC Coverage & Subclass 500 Genuine Student Visa',
        bodyEn:
          'International applicants who accept an unconditional ANU offer pay the acceptance deposit, arrange Overseas Student Health Cover (OSHC) for the full visa length, receive their Confirmation of Enrolment (CoE), and lodge an Australian Student visa (Subclass 500) addressing the Department of Home Affairs Genuine Student (GS) criterion.\n\nThis is general information, not immigration advice — rules change frequently, so verify current Subclass 500 financial, English, and GS requirements on immi.homeaffairs.gov.au before acting.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where is the Australian National University’s main campus situated?',
        answerEn:
          'ANU’s main Acton campus sits in central Canberra within the Australian Capital Territory (ACT), where ANU operates as Australia’s federal research university inside the Group of Eight.',
      },
      {
        questionEn: 'Do domestic and international students use the same ANU application portal?',
        answerEn:
          'No — study.anu.edu.au/apply separates domestic routes (direct ANU / UAC rules depending on degree and year) from direct international online portals and HDR supervisor-led research applications.',
      },
      {
        questionEn: 'What alternative entry options exist if my school rank misses direct ANU entry?',
        answerEn:
          'ANU’s Apply portal details tertiary transfer from another recognised university, non-award coursework, and mature-age / work-and-life-experience assessment routes for qualifying candidates.',
      },
      {
        questionEn: 'Does one single IELTS or ATAR cut-off apply across every ANU degree?',
        answerEn:
          'No — both academic selection ranks/GPAs and English-policy tiers vary by ANU college and degree code; verify your exact programme page on study.anu.edu.au before applying.',
      },
    ],
  },

  'macquarie-university-admission-guide': {
    descriptionEn:
      'Macquarie University international admissions (mq.edu.au): Wallumattagal (Macquarie Park) & Sydney City campuses, AQF equivalence & actuarial/IT prerequisites, tiered English bands, Macquarie University College diplomas, UAC vs direct/agent routes, and Subclass 500 visas.',
    sections: [
      {
        headingEn: 'Wallumattagal Innovation Precinct & Sydney City Campuses',
        bodyEn:
          'Macquarie University (mq.edu.au) is an Australian public research university in Sydney, New South Wales, operating across its primary Wallumattagal Campus in the Macquarie Park high-tech corridor (connected by Sydney Metro) and its Sydney City Campus in the central business district.\n\nAlways check your degree’s Course Finder entry on mq.edu.au/study/find-a-course to confirm which Sydney campus teaches your specialisation and which Session 1 (February) or Session 2 (July) intakes are open.',
      },
      {
        headingEn: 'Country-Specific Year-12 / AQF Bachelor Equivalence & Maths Prerequisites',
        bodyEn:
          'Macquarie assesses international undergraduate applicants against Australian Year-12 selection-rank equivalence using published country-by-country qualification tables (mapping GCE A-Levels, IB, US SAT/ACT + AP, Canadian provincial diplomas, Indian CBSE/ISC/State Class 12, and dozens of national certificates), while postgraduate coursework master’s tracks evaluate recognised bachelor’s degrees against Australian Qualifications Framework (AQF) Level 7 equivalence, Weighted Average Marks (WAM), and relevant discipline or work-experience durations.\n\nSignature quantitative degrees — such as Actuarial Studies, Applied Finance, Cyber Security, and Engineering — enforce specific secondary mathematics or prior computing prerequisites; inspect your exact course code on mq.edu.au.',
        bullets: [
          'Undergraduate: country-by-country senior-secondary score tables mapped to Australian Year-12 standards',
          'Postgraduate coursework: AQF Level 7-equivalent bachelor’s degree + course-specific WAM, Cognate Degree, or work-experience volume',
          'Specialist quantitative degrees (e.g. Actuarial Studies) stipulate higher mathematics prerequisites',
        ],
      },
      {
        headingEn: 'Standard vs Higher-Tier English Proficiency & ELC Packaged Offers',
        bodyEn:
          'All Macquarie degrees run in English, with programmes grouped into standard vs higher professional English bands (for example in Teacher Education, Law, Psychology, Speech & Hearing, and Clinical Medicine/Physiotherapy) across IELTS Academic, PTE Academic, TOEFL iBT, and Cambridge C1/C2 within Macquarie’s test-validity window.\n\nApplicants who satisfy academic entry but sit just below their target degree’s English band can often receive a packaged Confirmation of Enrolment combining direct-entry Academic English at Macquarie University College’s English Language Centre (ELC) with their main Macquarie degree.',
        bullets: [
          'Course-specific overall and sub-band minimums across standard vs clinical/accreditation English tiers',
          'Accepted test providers (IELTS Academic, PTE Academic, TOEFL iBT, Cambridge) verified on mq.edu.au',
          'Packaged Macquarie ELC Academic English + main degree offers available where eligible',
        ],
      },
      {
        headingEn: 'On-Campus Foundation & Diploma Articulation at Macquarie University College',
        bodyEn:
          'Delivered directly on the Wallumattagal campus, Macquarie University College offers Standard and Intensive Foundation Programs (leading into first-year bachelor’s study) alongside four-term Diploma programmes in areas such as Business, IT, Engineering, Media, and Marketing.\n\nCompleting an aligned Macquarie University College Diploma and meeting its published progression unit grades transfers first-year credit into Year 2 of the corresponding Macquarie bachelor’s degree — verify exact articulation pairings on mq.edu.au/study/find-a-course/pathway-programs.',
        bullets: [
          'Standard and Intensive Foundation programmes bridging secondary schooling into Year 1 at Macquarie',
          'On-campus Macquarie University College Diplomas articulating with unit credit into Year 2 of paired bachelor’s degrees upon meeting required grades',
          'Full access to Wallumattagal campus libraries, metro station, and student services from term one',
        ],
      },
      {
        headingEn: 'Session Intakes, Course Finder Deadlines & Genuine Student Preparation',
        bodyEn:
          'Review closing dates for your target Session on mq.edu.au/study/find-a-course well ahead of travel so certified transcripts, syllabus descriptions (for credit-recognition / RPL), English test reports, and financial documents are ready in time for Australian Student visa (Subclass 500) processing on immi.homeaffairs.gov.au.',
      },
      {
        headingEn: 'UAC (School-Leavers in AU/IB/NCEA) vs Macquarie Online / Authorised Agents',
        bodyEn:
          'International school students currently completing an Australian Year-12 curriculum (in Australia or offshore), an IB Diploma in Australia, or New Zealand NCEA Level 3 apply for Macquarie bachelor’s degrees through the Universities Admissions Centre (UAC).\n\nAll other international undergraduate, pathway, and postgraduate coursework applicants submit via Macquarie’s International Online Application portal or — where required by Macquarie’s country-specific admissions policy — through a registered Macquarie Authorised Representative. Verify visa rules separately on immi.homeaffairs.gov.au.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Sydney campuses does Macquarie University operate?',
        answerEn:
          'Macquarie teaches across its main Wallumattagal Campus in Macquarie Park (northern Sydney) and its Sydney City Campus; verify campus delivery for your degree on mq.edu.au/study/find-a-course.',
      },
      {
        questionEn: 'How are overseas secondary diplomas assessed for Macquarie bachelor’s degrees?',
        answerEn:
          'Macquarie maps overseas secondary qualifications (such as A-Levels, IB, SAT/AP, CBSE/ISC, and national boards) against Australian Year-12 standards on its International Academic Requirements tables, alongside checking mathematics or science prerequisites.',
      },
      {
        questionEn: 'Does every English test accepted by Macquarie also satisfy Australian Student visa rules?',
        answerEn:
          'University admission English lists and Department of Home Affairs Subclass 500 visa English lists are governed separately — confirm your test type and validity on both mq.edu.au and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'How do Macquarie University College Diplomas connect to bachelor’s degrees?',
        answerEn:
          'Taught on the Wallumattagal campus, Macquarie University College Foundation courses lead into Year 1, while completed Diplomas transfer credit into Year 2 of an aligned Macquarie bachelor’s degree subject to published unit-progression grades.',
      },
      {
        questionEn: 'When must an international applicant apply through UAC instead of directly to Macquarie?',
        answerEn:
          'Apply via UAC if you are currently completing Australian Year 12 (in Australia or overseas), the IB Diploma in Australia, or New Zealand NCEA Level 3; other international candidates use Macquarie’s direct portal or an authorised agent where specified.',
      },
      {
        questionEn: 'Is Subclass 500 visa approval handled inside Macquarie’s admission portal?',
        answerEn:
          'No — after accepting your Macquarie offer and receiving a Confirmation of Enrolment (CoE) with OSHC, you lodge a separate Subclass 500 Student visa application with Australia’s Department of Home Affairs (immi.homeaffairs.gov.au).',
      },
    ],
  },

  // ── Canada (5) ────────────────────────────────────────────────────────────
  'complete-guide-to-studying-in-canada': {
    descriptionEn:
      'End-to-end roadmap to studying in Canada via canada.ca: verifying IRCC Designated Learning Institutions (DLI numbers), provincial portals vs direct entry, PAL/TAL & CAQ rules, IRCC proof-of-funds, and post-study options.',
    sections: [
      {
        headingEn: 'Six-Stage Roadmap From DLI Selection to Arrival in Canada',
        bodyEn:
          'Planning degree or diploma study in Canada follows six sequential milestones: (1) verifying an institution’s IRCC Designated Learning Institution (DLI) number and PGWP status, (2) matching provincial/institutional prerequisite courses and English or French test bands, (3) securing an official Letter of Acceptance (LOA), (4) obtaining a Provincial/Territorial Attestation Letter (PAL/TAL) — or Certificat d’acceptation du Québec (CAQ) in Quebec — where required and filing an IRCC Study Permit, (5) assembling tuition plus IRCC cost-of-living proof, and (6) completing Port-of-Entry permit issuance.\n\nThis overview maps how those federal and provincial pieces connect; it is general information, not immigration, legal, or financial advice — verify every rule on canada.ca and your institution’s website before acting.',
      },
      {
        headingEn: 'Stage 1 — Verify DLI Numbers, Credential Types & Provincial Systems',
        bodyEn:
          'Under Canadian immigration law, higher education is regulated by Canada’s ten provinces and three territories, while only schools carrying an active Designated Learning Institution number (starting with O followed by digits on IRCC’s official DLI register at canada.ca) may host Study Permit holders.\n\nCompare research universities (bachelor’s, master’s, PhD), polytechnics, and public colleges/CEGEPs (certificates, two-/three-year diplomas, applied degrees, graduate certificates), checking on the IRCC DLI list both that the school is designated and whether your exact programme meets current PGWP rules. Where external rankings are consulted, attribute them explicitly to QS, Times Higher Education, or Maclean’s.',
        bullets: [
          'Look up the exact school and campus DLI number on IRCC’s Designated Learning Institutions list (canada.ca)',
          'Check provincial portals (e.g. OUAC/OCAS in Ontario, EducationPlannerBC, ApplyAlberta) vs direct university portals',
          'Attribute any university ranking strictly to its publisher (QS, THE, Maclean’s) alongside programme fit',
        ],
      },
      {
        headingEn: 'Stage 2 — Subject Prerequisites & English / French Test Verification',
        bodyEn:
          'Canadian faculties evaluate upper-secondary or undergraduate transcripts at the subject level (for instance Grade 12 Calculus & Vectors, Chemistry, and Physics for Engineering, rather than an overall average alone) alongside official language proficiency in English (IELTS Academic, TOEFL iBT, CAEL, PTE Academic, or Duolingo where accepted) or French (TEF, TCF, DALF/DELF for Francophone institutions in Quebec, Ontario, New Brunswick, or Manitoba).\n\nBecause minimum sub-scores and at-home test exclusions differ between admissions offices and IRCC visa streams, verify both on the institution’s official admissions page.',
      },
      {
        headingEn: 'Stage 3 — LOA Verification, PAL/TAL (or Quebec CAQ) & IRCC Study Permit',
        bodyEn:
          'Once an institution issues a Letter of Acceptance (which DLIs now validate directly with IRCC’s LOA verification system), most overseas applicants subject to Canada’s annual study-permit intake cap must also receive a Provincial or Territorial Attestation Letter (PAL/TAL) — or in Quebec, a Certificat d’acceptation du Québec (CAQ) from MIFI — unless exempt (check current IRCC exemptions for specific graduate levels on canada.ca).\n\nSubmit your online IRCC Study Permit application with biometrics, upfront medical exam where applicable, identity/travel records, and study plan. Rules change frequently — confirm current PAL/TAL exemptions and document checklists on canada.ca before applying.',
      },
      {
        headingEn: 'Stage 4 — Budgeting Tuition, IRCC Cost-of-Living Thresholds & Aid',
        bodyEn:
          'IRCC requires Study Permit applicants to demonstrate first-year tuition plus IRCC’s updated minimum annual living-expense threshold (indexed higher than historical baselines, with separate MIFI financial scales in Quebec and increments per accompanying family member), evidenced via accepted bank, GIC, scholarship, or education-loan proofs listed on canada.ca.\n\nBecause international CAD tuition differs sharply between provinces (such as Newfoundland/Manitoba/Saskatchewan vs Ontario/BC) and between humanities and engineering/business, build your budget directly from the DLI’s current fee table; entrance awards, graduate TA/RAships, and authorised part-time work help offset expenses without ever being guaranteed.',
      },
      {
        headingEn: 'Stage 5 — Post-Graduation Work Permit (PGWP) & Federal/Provincial PR Context',
        bodyEn:
          'After completing an eligible full-time programme at a PGWP-eligible DLI and meeting IRCC’s language-test (CLB/NCLC) and CIP field-of-study rules where applicable, graduates may apply for a Post-Graduation Work Permit (PGWP), and skilled Canadian work experience can later intersect with federal Express Entry (Canadian Experience Class, Federal Skilled Worker, category-based draws) or Provincial Nominee Programs (PNPs).\n\nEnrolling in Canada never guarantees a PGWP or permanent residence; verify live IRCC criteria on canada.ca before selecting a programme around post-study plans.',
      },
    ],
    faqs: [
      {
        questionEn: 'When is a Canadian Study Permit required versus short-term visitor study?',
        answerEn:
          'Academic, vocational, or professional programmes lasting longer than six months require an IRCC Study Permit (and short-course students who may progress into a longer programme often apply upfront as well); verify exemptions on canada.ca.',
      },
      {
        questionEn: 'How do I check an institution’s DLI number and PGWP status?',
        answerEn:
          'Search the province and school name on IRCC’s official Designated Learning Institutions list on canada.ca, which displays both the DLI number and whether graduates of eligible programmes can apply for a PGWP.',
      },
      {
        questionEn: 'Why do Canadian study budgets differ so much across provinces and faculties?',
        answerEn:
          'Each Canadian university or public college sets international tuition by faculty and province, while rent and transit vary between major metros (Toronto, Vancouver, Montreal) and mid-sized cities, and IRCC updates visa proof-of-funds thresholds periodically on canada.ca.',
      },
      {
        questionEn: 'Does a Canadian degree or diploma automatically grant Permanent Residence?',
        answerEn:
          'No — post-study work (PGWP) and economic-immigration pathways (Express Entry / CEC / PNPs) are separate, competitive applications governed by IRCC and provincial rules that change over time; verify current criteria on canada.ca.',
      },
    ],
  },

  'hospitality-and-tourism-management-in-canada': {
    descriptionEn:
      'Canadian college & university hospitality, culinary, baking, event, and tourism management programmes: Red Seal/teaching-kitchen labs, IRCC co-op work-permit rules, PGWP CIP field-of-study checks, and Job Bank regional outlooks.',
    sections: [
      {
        headingEn: 'Culinary Kitchens, Teaching Hotels, Events & Destination Management',
        bodyEn:
          'Across Canada’s public polytechnics, community colleges (represented nationally by Colleges and Institutes Canada, collegesinstitutes.ca), and applied-degree universities, hospitality and tourism education spans front-of-house hotel/resort operations, professional culinary arts, artisan baking & pastry, food-and-beverage cost control, conference/festival management, and sustainable destination tourism.\n\nCampus learning revolves around public-facing teaching restaurants, demonstration patisseries, wine/sommelier labs, and property-management software (PMS) simulations designed around operational shift readiness.',
        bullets: [
          'Hotel, resort, revenue & accommodation operations management',
          'Culinary management, professional cookery, baking & pastry arts',
          'Special event, convention, festival & catering coordination',
          'Destination marketing, eco-tourism & travel-services administration',
        ],
      },
      {
        headingEn: 'Choosing Between 1-Year Certificates, 2–3 Year Diplomas, Honours Degrees & Grad Certs',
        bodyEn:
          'Canadian institutions structure hospitality credentials at four distinct lengths: one-year certificates (foundational kitchen or front-desk skills), two-year diplomas and three-year Ontario/provincial advanced diplomas, four-year Bachelor of Commerce / Bachelor of Hospitality & Tourism Management honours degrees, and one-to-two-year postgraduate certificates for applicants who already hold a degree.\n\nPrerequisite maths/English grades, knife-kit/uniform ancillary fees, and food-handler/smart-serve certifications differ by credential — verify exact breakdowns on the public college’s or university’s official course page.',
      },
      {
        headingEn: 'Mandatory Co-op Work Terms & IRCC Co-op Work Permit Rules (canada.ca)',
        bodyEn:
          'Most two-year diplomas and four-year hospitality degrees integrate paid or salaried co-operative (co-op) semesters, externships, or field placements inside hotels, resorts, convention centres, or restaurant groups.\n\nUnder Immigration, Refugees and Citizenship Canada rules (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html), when a work placement or internship is a mandatory curriculum requirement certified in your Letter of Acceptance, international Study Permit holders must also hold a valid IRCC Co-op / Intern Work Permit before starting the placement (and the placement cannot exceed 50% of the total study programme). This is general information, not immigration advice — verify current co-op permit rules on canada.ca.',
      },
      {
        headingEn: 'Critical Check for International Applicants: DLI, PAL & PGWP Field-of-Study Rules',
        bodyEn:
          'Before applying as an international student, run three statutory IRCC checks on canada.ca: (1) confirm the school is a public Designated Learning Institution (avoiding private-college programmes ineligible for post-study work), (2) check Provincial Attestation Letter (PAL) allocation requirements, and (3) verify whether your exact credential level and Classification of Instructional Programs (CIP) code satisfy IRCC’s current Post-Graduation Work Permit (PGWP) field-of-study and CLB/NCLC language requirements — which treat non-degree college diplomas differently from bachelor’s degrees.\n\nRules change frequently — confirm PGWP CIP eligibility on canada.ca and the college’s international page before paying a tuition deposit.',
        bullets: [
          'Verify public DLI status on IRCC’s Designated Learning Institutions register',
          'Confirm PAL/CAQ requirements for your province and study level',
          'Check IRCC’s current PGWP eligible CIP-code list and language benchmarks if applying to a non-degree college diploma (canada.ca)',
        ],
      },
      {
        headingEn: 'Seasonal & Regional Labour-Market Research on Canada’s Job Bank',
        bodyEn:
          'Hospitality hiring across Canada follows distinct regional and seasonal patterns — urban convention hotels and airport hubs in Toronto, Vancouver, Montreal, and Calgary operate year-round, whereas Rocky Mountain resorts (Banff, Jasper, Whistler), Niagara, and Atlantic coastal destinations surge sharply in peak summer or ski seasons.\n\nLook up NOC occupation profiles (such as Accommodation Service Managers, Food Service Supervisors, Cooks, and Conference & Event Planners) on the Government of Canada’s Job Bank (jobbank.gc.ca) to compare provincial wage medians and 3-year outlooks before picking a campus city.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do international hospitality students need a separate permit for a mandatory co-op term?',
        answerEn:
          'Yes — when an internship or co-op placement is required to graduate from your DLI programme, IRCC requires an international student to hold a Co-op / Intern Work Permit alongside their Study Permit; confirm current rules at canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html.',
      },
      {
        questionEn: 'Should I study hospitality as a two-year college diploma or a four-year bachelor’s degree?',
        answerEn:
          'Diplomas emphasize rapid kitchen/hotel operational training, whereas four-year bachelor’s degrees add deeper finance, revenue-management, and strategic coursework — and carry different IRCC PGWP field-of-study rules for international students; compare both on official college/university and canada.ca pages.',
      },
      {
        questionEn: 'How can I compare hospitality demand across Canadian cities before applying?',
        answerEn:
          'Search specific hospitality and culinary occupational titles by economic region on the Government of Canada’s Job Bank (jobbank.gc.ca) to review verified wage ranges and regional outlook ratings.',
      },
      {
        questionEn: 'Does every Canadian hospitality college diploma qualify for a Post-Graduation Work Permit (PGWP)?',
        answerEn:
          'No — for non-degree college programmes, PGWP eligibility depends on attending a PGWP-eligible DLI, meeting IRCC’s language benchmark, and holding an eligible CIP field-of-study code under current IRCC rules; verify your exact programme CIP code on canada.ca before enrolling.',
      },
    ],
  },

  'omsas-ontario-medical-school-application-explained': {
    descriptionEn:
      'Ontario Medical School Application Service (OMSAS, ouac.on.ca/guide/omsas-guide): participating Ontario MD faculties, OMSAS 4.0 GPA conversion table, 32-item Autobiographical Sketch (ABS) & verifiers, CAFs, and MCAT/Casper release steps.',
    sections: [
      {
        headingEn: 'Centralized Processing Role of OMSAS Inside OUAC',
        bodyEn:
          'Administered by the Ontario Universities’ Application Centre (OUAC, ouac.on.ca/guide-application/omsas/), the Ontario Medical School Application Service (OMSAS) is the single shared intake platform through which candidates submit undergraduate Doctor of Medicine (MD) applications across Ontario.\n\nOMSAS acts purely as the standardized clearinghouse — collecting transcripts, converting grades onto the OMSAS 4.00 scale, gathering Autobiographical Sketch (ABS) entries, verifier contacts, and Confidential Assessment Forms (CAFs), and transmitting complete files to each Ontario medical faculty you designate — while interview invitations and MD offers are decided independently by each medical school.',
      },
      {
        headingEn: 'Participating Ontario MD Faculties & Regional/Stream Quotas',
        bodyEn:
          'Through one OMSAS login, applicants select among Ontario’s participating MD faculties — historically McMaster University (Michael G. DeGroote), NOSM University, University of Ottawa (English & French streams), Queen’s University, University of Toronto (Temerty), and Western University (Schulich), alongside newer accredited Ontario medical schools such as Toronto Metropolitan University (TMU) as listed inside the live OMSAS Guide.\n\nSeveral Ontario faculties enforce regional connection/stream rules, bilingual tracks, or Canadian citizen / permanent resident restrictions (with very few Ontario MD seats open to international visa students), so read each school’s section of ouac.on.ca/guide/omsas-guide/ before paying per-school fees.',
        bullets: [
          'Single OUAC OMSAS dossier transmitted simultaneously to every Ontario MD faculty you select',
          'Each Ontario medical school sets independent citizenship/PR rules, regional streams, prerequisites & GPA cut-offs',
          'Inspect the live participating-school roster on ouac.on.ca/guide/omsas-guide/ each July when OMSAS opens',
        ],
      },
      {
        headingEn: 'The Standardized OMSAS 4.00 GPA Conversion Table & WES Evaluations',
        bodyEn:
          'Because Canadian universities grade variously on percentages, 4.0/4.3/9.0/12.0 letter scales, or bilingual scales, OMSAS maps every individual course grade from your undergraduate institution’s grading scale onto its published OMSAS Undergraduate Grading System Conversion Table (0.00 to 4.00).\n\nApplicants order official transcripts for every post-secondary course ever taken (via OMSAS automated Ontario transcript requests where applicable, or direct institutional dispatch elsewhere), while coursework completed outside Canada or the United States generally requires a course-by-course World Education Services (WES) ICAP evaluation delivered to OMSAS by the October cutoff; individual medical schools then apply their own cumulative, weighted, or best/most-recent-years GPA formulas.',
        bullets: [
          'OMSAS converts each course grade using its published institutional scale-to-4.00 conversion chart',
          'Mandatory disclosure and official transcripts required for every post-secondary institution attended',
          'Coursework outside Canada/USA typically requires a WES course-by-course ICAP evaluation sent to OMSAS',
          'School-specific GPA drops, full-course-load rules, and graduate-degree bonuses are applied by each faculty',
        ],
      },
      {
        headingEn: 'Structuring the Autobiographical Sketch (ABS) & Naming Verifiers',
        bodyEn:
          'Instead of one generic personal essay, OMSAS anchors non-academic review in the structured Autobiographical Sketch (ABS) — a categorized inventory (up to the portal’s item cap across Employment, Volunteer Activities, Extracurricular Activities, Awards & Accomplishments, Research, and Other, covering experiences since age 16) recording exact start/end dates, total hours, responsibilities, and geographic context, supplemented by school-specific essays where requested (such as Toronto or Western).\n\nNearly every ABS entry must link to a numbered Verifier with current phone/email details who can factually attest to your hours and role if audited by an Ontario medical school; verifiers confirm facts only and should be briefed in advance.',
        bullets: [
          'Structured post-age-16 activity log across Employment, Volunteering, Extracurriculars, Research & Awards',
          'Each entry links to a reachable Verifier (distinct from writing a recommendation letter) for random/targeted school audits',
          'Maintain accurate hour totals and current verifier emails/phone numbers — falsification voids applications across OMSAS',
        ],
      },
      {
        headingEn: 'Confidential Assessment Forms (CAFs), AAMC MCAT Release & Acuity Casper',
        bodyEn:
          'Rather than free-form letters uploaded by the student, OMSAS emails secure links to your nominated referees (commonly three referees: one academic/employment, one non-academic, and one of your choice, per current OMSAS instructions) to complete standardized Confidential Assessment Forms (CAFs) directly online.\n\nSeparately, applicants release official AAMC MCAT scores to OMSAS via the AAMC MCAT Score Reporting System (remembering that schools weight MCAT differently — e.g., CARS-only at McMaster vs multi-section cut-offs at U of T/Western, or MCAT-exempt at NOSM/Ottawa per cycle rules) and book Acuity Insights Casper sittings for Ontario faculties that require situational-judgement scores.',
        bullets: [
          'Referees submit standardized online Confidential Assessment Forms (CAFs) directly into OMSAS',
          'Applicants must actively release AAMC MCAT scores to OMSAS inside the AAMC portal before the autumn deadline',
          'Register separately on Acuity Insights (Casper) for the specific Ontario MD faculties requiring it that cycle',
        ],
      },
      {
        headingEn: 'July-to-October OMSAS Timeline, Service Fees & Hard Submission Cut-Offs',
        bodyEn:
          'OMSAS typically opens in early July and enforces a strict early-October closing timestamp (Eastern Time) for online submission, OMSAS base service + per-school institutional fees, CAF referee receipt, and transcript arrangements (confirm the exact MCAT score-release and WES deadlines on ouac.on.ca/guide/omsas-how-to-apply/).\n\nLate applications or missing CAFs are not forwarded to committees — verify the active cycle’s exact dates and fee table inside ouac.on.ca/guide/omsas-guide/ before starting.',
        bullets: [
          'Portal opens in July and closes on a hard early-October deadline — send referee CAF invites weeks early',
          'Pay the non-refundable OMSAS processing fee plus each selected medical school’s institutional assessment fee',
          'Confirm exact October/November transcript, WES, MCAT release, and interview dates on ouac.on.ca/guide/omsas-guide/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does OMSAS make admission decisions or rank applicants for Ontario medical schools?',
        answerEn:
          'No — OMSAS (ouac.on.ca/guide-application/omsas/) standardizes your 4.00 GPA conversion, transcripts, ABS, and CAFs and transmits the file to your chosen Ontario MD programmes, each of which runs its own independent review and interviews.',
      },
      {
        questionEn: 'How does the OMSAS 4.00 GPA scale handle percentage vs letter-grade universities?',
        answerEn:
          'OMSAS publishes an Undergraduate Grading System Conversion Table matching each Canadian university’s grading scale (percentages, 9-point, 12-point, or letter grades) to its corresponding OMSAS 4.00 value course by course.',
      },
      {
        questionEn: 'Can the same person act as an ABS Verifier and a CAF Referee on OMSAS?',
        answerEn:
          'An ABS Verifier only confirms the dates, hours, and duties of a listed activity if contacted, whereas a CAF Referee completes OMSAS’s formal Confidential Assessment Form evaluating your personal attributes; check current OMSAS referee-exclusivity rules in ouac.on.ca/guide/omsas-guide/.',
      },
      {
        questionEn: 'Do every Ontario medical school on OMSAS require both the MCAT and Casper?',
        answerEn:
          'No — MCAT and Casper policies differ sharply across Ontario faculties (for example CARS-only vs section cut-offs vs MCAT-exempt schools); check every target school’s current page inside the OMSAS Application Guide.',
      },
      {
        questionEn: 'How are non-Canadian / non-US undergraduate transcripts submitted to OMSAS?',
        answerEn:
          'Studies completed outside Canada or the United States generally require a course-by-course World Education Services (WES) evaluation sent directly to OMSAS alongside confirming which Ontario MD programmes accept international or foreign-degree applicants on ouac.on.ca/guide/omsas-guide/.',
      },
      {
        questionEn: 'What is the annual OMSAS application window?',
        answerEn:
          'OMSAS opens in July and closes in early October on a strict Eastern Time cutoff; confirm exact dates for submission, CAF receipt, transcripts, and MCAT score release on ouac.on.ca/guide/omsas-how-to-apply/.',
      },
    ],
  },

  'staying-in-canada-after-graduation': {
    descriptionEn:
      'Official IRCC post-graduation options in Canada (canada.ca): PGWP 180-day filing, CLB/NCLC & CIP rules, Maintained Status, Express Entry (CEC, FSW & category-based draws), and Provincial Nominee Programs (PNPs).',
    sections: [
      {
        headingEn: 'Two Distinct Legal Steps: Temporary Work Authorization vs Permanent Residence',
        bodyEn:
          'Graduating from a Canadian university or public college does not automatically extend your right to live or work in Canada. Post-study options administered by Immigration, Refugees and Citizenship Canada (IRCC, canada.ca) separate into two distinct legal stages: (1) applying for temporary post-study work authorization — chiefly the Post-Graduation Work Permit (PGWP) — and (2) later competing, if eligible and invited, inside a federal or provincial Permanent Residence (PR) economic stream.\n\nThis guide summarises official IRCC frameworks for general orientation only; it is not immigration or legal advice, and rules change frequently — verify every criterion directly on canada.ca before acting.',
      },
      {
        headingEn: 'Stage 1 — Post-Graduation Work Permit (PGWP): 180-Day Window, Language & CIP Rules',
        bodyEn:
          'An open Post-Graduation Work Permit (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html) allows eligible graduates of PGWP-designated Canadian institutions who maintained full-time student status during each academic session (except a permitted final part-time term) to work for most Canadian employers for a validity period tied to programme length (up to three years).\n\nGraduates must apply within 180 days of receiving written confirmation of programme completion, and current IRCC rules require proof of official English or French language test results (CLB/NCLC benchmarks by credential level) plus — for non-degree programmes where applicable — graduation in an eligible CIP field of study.',
        bullets: [
          'Once-in-a-lifetime open work permit; apply within 180 days of official completion letter/transcript',
          'Requires full-time status in every scheduled academic term + IRCC CLB/NCLC language score proof',
          'Non-degree college/vocational programmes must also satisfy IRCC’s PGWP field-of-study (CIP) rules where applicable',
        ],
      },
      {
        headingEn: 'Stage 2 — Economic Permanent Residence: Express Entry (CEC) & Provincial Nominees (PNPs)',
        bodyEn:
          'Skilled TEER 0, 1, 2, or 3 Canadian work experience earned on a valid PGWP can build Comprehensive Ranking System (CRS) points inside IRCC’s federal Express Entry pool (canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html) — particularly under the Canadian Experience Class (CEC), Federal Skilled Worker Program, French-language proficiency draws, or targeted occupational categories (such as Healthcare, STEM, or Trades).\n\nIn parallel, provinces and territories operate Provincial Nominee Programs (PNPs, canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html — plus Quebec’s separate MIFI skilled-worker/graduate programmes) offering International Graduate and employer-backed streams. Invitations to Apply (ITAs) depend on live CRS cut-offs and annual immigration levels plans; no pathway guarantees PR.',
        bullets: [
          'Express Entry CRS pool: governs Canadian Experience Class (CEC), FSW, French-proficiency & category draws',
          'Canadian Experience Class (CEC): requires qualifying skilled TEER 0–3 Canadian work hours earned with valid authorization',
          'Provincial Nominee Programs (PNPs): province-specific graduate and job-offer streams (separate MIFI rules in Quebec)',
        ],
      },
      {
        headingEn: 'Stopping Work on Completion Letter Receipt & Maintaining Legal Status',
        bodyEn:
          'A critical compliance rule on canada.ca governs the transition day between student and worker status: once you receive written confirmation from your DLI that you have completed your programme requirements, you must immediately stop working under off-campus Study Permit rules.\n\nYou may only begin working full-time while awaiting a PGWP decision if your Study Permit was still valid when you submitted the PGWP application inside Canada and you met IRCC’s off-campus work conditions (Maintained Status); if your Study Permit expires before you apply, check IRCC’s 90-day restoration or out-of-Canada filing rules immediately.',
      },
      {
        headingEn: 'Checking Official IRCC Pages & Licensed CICC/Law-Society Representation',
        bodyEn:
          'Draw cut-offs, PGWP-eligible CIP lists, spousal open-work-permit restrictions, and Study Permit expiry rules (recall a Study Permit automatically becomes invalid 90 days after programme completion even if the printed date is later) are updated directly by IRCC.\n\nVerify every step on canada.ca, and if you choose paid immigration advice, confirm the practitioner is a Canadian lawyer/notary in good standing or a Regulated Canadian Immigration Consultant (RCIC) licensed by the College of Immigration and Citizenship Consultants.',
      },
    ],
    faqs: [
      {
        questionEn: 'When does my Canadian Study Permit expire after I finish my final exams?',
        answerEn:
          'Under IRCC rules on canada.ca, a Study Permit becomes invalid 90 days after the day your DLI first notifies you in writing that you have completed your programme, or on the permit’s printed expiry date — whichever comes first.',
      },
      {
        questionEn: 'Do PGWP applicants now have to submit an English or French language test?',
        answerEn:
          'Current IRCC PGWP rules require eligible applicants to submit valid approved English or French test results meeting the CLB/NCLC level set for university vs college graduates (plus CIP field-of-study eligibility where applicable); verify current thresholds on canada.ca.',
      },
      {
        questionEn: 'Does holding a 3-year PGWP guarantee an Express Entry Invitation to Apply?',
        answerEn:
          'No — Express Entry and PNP selections depend on competitive CRS cut-offs, TEER skilled work hours, language bands, and annual federal/provincial quotas on canada.ca.',
      },
      {
        questionEn: 'Can I keep working off campus right after receiving my graduation completion letter?',
        answerEn:
          'IRCC requires students to stop working as soon as they receive written confirmation of programme completion, resuming work only once they submit an eligible PGWP application before Study Permit expiry (or once a work permit is approved); verify exact Maintained Status conditions on canada.ca.',
      },
    ],
  },

  'study-medicine-in-canada': {
    descriptionEn:
      'Doctor of Medicine (MD) pathway across Canada: post-bachelor’s / 3-year UG entry, AAMC MCAT & MMI/Casper variations by province, international seat scarcity, CaRMS residency matching, and provincial CPSO/CFPC/RCPSC licensing.',
    sections: [
      {
        headingEn: 'Second-Entry (Post-Undergraduate) Structure of Canadian MD Degrees',
        bodyEn:
          'Across Canada’s 17+ accredited faculties of medicine, the Doctor of Medicine (MD / MDCM) is a second-entry professional degree rather than a direct high-school intake (with the sole exception of Quebec’s CEGEP Med-P preparatory route for eligible Quebec residents).\n\nOutside Quebec, applicants complete either a four-year bachelor’s degree or at least three full-time undergraduate years (90–120 credits, depending on the faculty — for example applymd.utoronto.ca specifies minimum course-load and prerequisite rules), in any major provided school-specific life-science, humanities, or biochemistry prerequisites are met.',
        bullets: [
          'Second-entry MD/MDCM model: entered after 3–4 years of university bachelor’s coursework (outside Quebec Med-P)',
          'No single mandatory “pre-med” major — sciences, engineering, humanities, or social sciences qualify if prerequisites match',
          'Three-year year-round MD (e.g. McMaster, Calgary) vs traditional four-year MD curricula vary by university',
        ],
      },
      {
        headingEn: 'AAMC MCAT, Casper, Autobiographical Sketches & Multiple Mini Interviews (MMI)',
        bodyEn:
          'Most English-language Canadian medical schools require the Medical College Admission Test (MCAT, students-residents.aamc.org) — either enforcing balanced threshold scores across BBFL, CPBS, PSBB, and CARS or weighting Critical Analysis and Reasoning Skills (CARS) heavily — while Francophone Quebec faculties, University of Ottawa, and NOSM University have operated without the MCAT.\n\nShortlisted files combine high undergraduate GPAs, structured extracurricular/research inventories (such as Ontario’s OMSAS ABS), Acuity Casper situational-judgement scores where required, references, and Multiple Mini Interviews (MMI) or panel interviews.',
        bullets: [
          'AAMC MCAT: required by most Anglophone faculties (some use cut-offs only; others weight CARS heavily; a few exempt it)',
          'Competitive undergraduate GPA evaluated under each school’s or OMSAS’s published conversion rules',
          'Non-academic dossiers (activities, verifiers, Casper, essays) leading to MMI or panel interviews',
          'Regional in-province seat preferences enforced heavily outside Ontario',
        ],
      },
      {
        headingEn: 'Severe Seat Scarcity & Citizenship/PR Restrictions for International Students',
        bodyEn:
          'Prospective international students must check citizenship eligibility before taking Canadian pre-med degrees: the overwhelming majority of Canadian medical schools restrict MD applications strictly to Canadian Citizens and Permanent Residents (plus select Protected Persons).\n\nOnly a tiny handful of Canadian faculties (for example the University of Toronto’s Temerty Faculty of Medicine — see applymd.utoronto.ca/admission-requirements — or McGill under specific supernumerary/international caps) accept a small single-digit or low-double-digit number of international visa MD students at full unsubsidised international fees, with zero guarantee of admission or postgraduate residency eligibility.',
      },
      {
        headingEn: 'Post-MD Residency Matching via CaRMS & Provincial Medical Licensure',
        bodyEn:
          'Earning an MD degree does not itself license a graduate to practise medicine independently in Canada. Graduates must match into an accredited Family Medicine (CFPC) or Royal College (RCPSC) postgraduate residency training programme through the Canadian Resident Matching Service (CaRMS, carms.ca) — note that CaRMS R-1 Main Residency Match streams enforce strict Canadian citizen / permanent resident eligibility rules — and complete MCCQE / Royal College / CFPC examinations and provincial College of Physicians and Surgeons registration.\n\nThis is general educational information, not medical, career, or licensing advice — verify CaRMS citizenship and provincial licensing rules on carms.ca before planning.',
        bullets: [
          'Post-MD clinical training matched nationally via CaRMS (carms.ca), which enforces citizenship/PR stream rules',
          'Independent practice license issued by each province’s or territory’s College of Physicians and Surgeons',
          'Holding a Canadian MD never automatically guarantees a CaRMS match or independent licence',
        ],
      },
      {
        headingEn: 'IRCC Study Permit & Co-op/Clinical Medical Surveillance Rules',
        bodyEn:
          'Any non-Canadian admitted to an eligible Canadian undergraduate pre-medical degree or one of the rare international-eligible MD seats requires an IRCC Study Permit — and healthcare/clinical students must also complete an upfront IRCC Immigration Medical Exam (IME) by a panel physician so clinical hospital-placement restrictions are lifted on their permit.\n\nThis is general information, not immigration advice — verify Study Permit and healthcare IME rules on canada.ca.',
      },
      {
        headingEn: 'Comparing Provincial Quotas & School Policies Before Enrolling',
        bodyEn:
          'Because provinces such as British Columbia, Alberta, Saskatchewan, Manitoba, Quebec, and the Maritime/Atlantic provinces reserve 85%–100% of public MD seats for in-province residents (whereas Ontario historically pooled most applicants without a general Ontario-residency wall, subject to evolving Ontario provincial rules), inspect residency definitions, international seat counts, and MCAT rules directly on each faculty’s official admissions website.',
        bullets: [
          'Verify Canadian Citizen / PR vs International student eligibility on each school’s official MD page first',
          'Compare provincial in-province residency quotas across BC, Prairie, Quebec, Atlantic, and Ontario schools',
          'Confirm course-load minimums, prerequisite labs, MCAT validity windows, and CaRMS citizenship rules early',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can high-school graduates enter an MD programme directly in Canada?',
        answerEn:
          'Outside Quebec’s CEGEP Med-P stream for eligible Quebec residents, Canadian MD programmes are graduate/second-entry degrees requiring 3 to 4 years of prior university bachelor’s study.',
      },
      {
        questionEn: 'Which Canadian medical schools do or do not require the AAMC MCAT?',
        answerEn:
          'Most English-language faculties require the MCAT (with varying section cut-offs or CARS focus), whereas Francophone Quebec schools, University of Ottawa, and NOSM University have not required it; verify each school’s live policy before booking.',
      },
      {
        questionEn: 'Can international students on a Study Permit apply to Canadian medical schools?',
        answerEn:
          'Most Canadian MD programmes accept only Canadian Citizens and Permanent Residents; a very small number (such as the University of Toronto on applymd.utoronto.ca) allocate a few supernumerary international seats, and CaRMS residency matching separately restricts R-1 entry to Canadian Citizens and PRs.',
      },
      {
        questionEn: 'What steps follow the four-year MD to become a licensed doctor in Canada?',
        answerEn:
          'Graduates must match to postgraduate residency via CaRMS (carms.ca), complete accredited CFPC or RCPSC residency training and licensing exams, and register with a provincial or territorial medical regulatory authority.',
      },
    ],
  },

  // ── Europe (4) ────────────────────────────────────────────────────────────
  'engineering-courses-in-europe-for-international-students': {
    descriptionEn:
      'Studying engineering across the European Higher Education Area (EHEA): 180-ECTS Bachelor’s + 120-ECTS Master’s Bologna cycles, TU9/IDEA League technical universities, EUR-ACE accreditation, and country-by-country portals.',
    sections: [
      {
        headingEn: 'Dedicated Technical Universities (TU / Politecnico / Grandes Écoles) vs Comprehensive Faculties',
        bodyEn:
          'Across the European Higher Education Area (ehea.info / education.ec.europa.eu/study-in-europe), engineering is taught both at specialised institutes of technology — such as Germany’s TU9 universities, the Netherlands’ 4TU federation, Italy’s Politecnici, Nordic technical universities (KTH, Chalmers, DTU, Aalto, NTNU), ETH Zurich/EPFL, and French Grandes Écoles d’Ingénieurs — and inside engineering faculties of comprehensive public universities.\n\nCore branches span mechanical, electrical/power, microelectronics & semiconductors, civil/structural, chemical/process, aerospace, robotics, sustainable energy, and biomedical engineering.',
      },
      {
        headingEn: 'Bologna Three-Cycle ECTS Architecture (180 + 120 ECTS) & Integrated Diplomas',
        bodyEn:
          'Under the Bologna Process (ehea.info), European engineering qualifications standardise workload in European Credit Transfer and Accumulation System (ECTS) credits (typically 60 ECTS per full-time academic year): a three-year First-Cycle Bachelor of Science (180 ECTS, or 210–240 ECTS in four-year applied/Spanish/Scottish variants) followed by a two-year Second-Cycle Master of Science (120 ECTS, including a 30-ECTS research/industry thesis) and a three-to-four-year PhD.\n\nFrance additionally awards the state-regulated Diplôme d’Ingénieur (Master’s grade, 300 ECTS total), and many European engineering employers treat the Second-Cycle MSc as the standard professional qualification.',
        bullets: [
          'First Cycle: 180–240 ECTS Bachelor’s (B.Sc. / B.Eng.) across theoretical vs University of Applied Sciences (FH/UAS) tracks',
          'Second Cycle: 120 ECTS Master of Science (M.Sc.) — the primary English-taught entry point for international graduates',
          'Third Cycle: salaried or funded doctoral research positions (PhD / Dr.-Ing.) advertised as research posts in many EU states',
        ],
      },
      {
        headingEn: 'English-Medium Master’s Growth vs Local-Language Undergraduate Tracks',
        bodyEn:
          'At Master’s (120 ECTS) level, hundreds of engineering tracks across Germany, the Netherlands, Sweden, Finland, Denmark, Italy, Belgium, Austria, Poland, and France run 100% in English.\n\nFirst-cycle Bachelor’s engineering degrees remain predominantly in German, French, Italian, Dutch, Spanish, or Nordic languages — though English-taught B.Sc. engineering tracks have expanded at institutions in the Netherlands, Finland, Italy, Sweden, Poland, and select German universities of applied sciences/TUs. Verify medium of instruction and language certificates (IELTS/TOEFL vs TestDaF/DSH/DELF) per course code.',
      },
      {
        headingEn: 'Subject-Credit Audits (ECTS Mapping), Aptitude Reviews & National Portals',
        bodyEn:
          'Unlike holistic essay-heavy admissions, continental European engineering Master’s committees audit your undergraduate transcript credit-by-credit against required ECTS minimums in multivariable calculus, linear algebra, differential equations, classical physics, thermodynamics, mechanics, or programming — alongside checking IELTS/TOEFL and, at select schools (such as ETH Zurich, EPFL, TU Munich, or RWTH Aachen non-EU tracks), GRE General Test scores.\n\nApplication portals vary by country: Studielink in the Netherlands, universityadmissions.se in Sweden, Studyinfo.fi in Finland, uni-assist or university portals in Germany, Études en France / Campus France, and direct pre-selection in Italy.',
        bullets: [
          'Prepare detailed module/syllabus descriptions converting home-university credits into ECTS equivalents',
          'Submit IELTS Academic or TOEFL iBT (or local-language B2/C1 proof for non-English bachelor’s tracks)',
          'Check early whether your target technical university mandates GRE Quantitative/Analytical Writing scores',
          'Note non-EU winter deadlines — Nordic and Dutch portals often close in mid-January for August/September entry',
        ],
      },
      {
        headingEn: 'EUR-ACE Quality Labels, Tuition Diversity & Realistic Career Planning',
        bodyEn:
          'When comparing programmes on education.ec.europa.eu/study-in-europe, check national accreditation and whether the degree carries the European EUR-ACE engineering quality label, compare public tuition rules (ranging from low semester-contribution models at most public German/Austrian universities outside specific non-EU state exceptions such as Baden-Württemberg/TUM to statutory non-EU tuition in the Nordics, Netherlands, and Ireland), and budget local language classes if you hope to seek post-study engineering roles in Europe.',
      },
    ],
    faqs: [
      {
        questionEn: 'Are English-taught engineering degrees widely available in Europe?',
        answerEn:
          'At the two-year Master’s (120 ECTS) level, English-taught engineering programmes are widespread across Northern, Western, Central, and Southern Europe; English-taught Bachelor’s options also exist in countries such as the Netherlands, Italy, Finland, Poland, and select German institutions.',
      },
      {
        questionEn: 'Which European engineering universities ask for GRE scores?',
        answerEn:
          'Most European universities do not require the GRE, but specific non-EU Master’s tracks at institutions such as ETH Zurich, TU Munich, RWTH Aachen, or Politecnico/Bocconi tracks may require or recommend it — check each official course page.',
      },
      {
        questionEn: 'What is the difference between a Research University (TU) and a University of Applied Sciences (UAS/FH)?',
        answerEn:
          'Technical research universities (TU) emphasize mathematical theory, research laboratories, and direct PhD eligibility, whereas Universities of Applied Sciences (Hochschulen / Hogescholen / AMK) emphasize hands-on industrial projects and mandatory company internships.',
      },
      {
        questionEn: 'Does graduating from an English-taught engineering MSc guarantee employment in Europe?',
        answerEn:
          'No degree guarantees employment; while several EU states offer post-study job-seeker residence permits, engineering hiring depends on your specialization, internship record, labour-market demand, and often workplace proficiency in the local language.',
      },
    ],
  },

  'how-to-get-admission-in-karolinska-institute': {
    descriptionEn:
      'Admission to Karolinska Institutet (KI, education.ki.se) in Stockholm & Flemingsberg, Sweden: Global Master’s & English Bachelor’s in Biomedicine, universityadmissions.se Jan 15 round, KI CV forms, SEK fees, and scholarships.',
    sections: [
      {
        headingEn: 'Sweden’s Single-Faculty Public Medical University in Solna & Flemingsberg',
        bodyEn:
          'Karolinska Institutet (KI, education.ki.se) is a single-faculty public medical research university in Greater Stockholm — operating across Campus Solna and Campus Flemingsberg adjacent to Karolinska University Hospital — dedicated exclusively to medicine, biomedicine, dentistry, toxicology, bioentrepreneurship, health informatics, nutrition, and public/global health.\n\nThis guide covers academic admission steps only (never clinical or medical advice); confirm current intakes and syllabi directly on education.ki.se.',
      },
      {
        headingEn: 'English-Taught Global Master’s & BSc Biomedicine vs Swedish Clinical Tracks',
        bodyEn:
          'International non-Swedish-speaking applicants focus on KI’s English-taught catalogue on education.ki.se: the three-year Bachelor’s Programme in Biomedicine (180 ECTS) and KI’s Global Master’s Programmes (60 or 120 ECTS across Biomedicine, Public Health Sciences, Global Health, Toxicology, Molecular Techniques in Life Science, Bioentrepreneurship, Health Economics/Policy/Management, Translational Physiology & Pharmacology, Nutrition Science, and Biostatistics & Data Science).\n\nProfessional patient-facing degrees leading directly to Swedish clinical licensure (such as the six-year Medical Programme, Dentistry, Nursing, or Physiotherapy) are taught in Swedish and require certified Swedish 3 proficiency alongside science prerequisites.',
      },
      {
        headingEn: 'Submitting via Sweden’s Central Portal (universityadmissions.se)',
        bodyEn:
          'All KI bachelor’s and Global Master’s degree applications run through Sweden’s central national service, University Admissions in Sweden (universityadmissions.se): in the international Autumn intake round (opening mid-October and closing mid-January, with supporting documents and the SEK 900 application fee or EU/EEA exemption proof due in early February), applicants rank up to four Master’s programmes (or eight Bachelor’s choices) nationwide.\n\nCountry-specific transcript rules on universityadmissions.se dictate whether transcripts are uploaded as scans or sent directly by the issuing university — check your country’s exact instructions early.',
        bullets: [
          'Shortlist KI’s English-taught BSc Biomedicine or Global Master’s tracks on education.ki.se',
          'Create one national account on universityadmissions.se and rank your Autumn choices before the mid-January deadline',
          'Upload country-compliant transcripts, English proof, KI-specific CV form, and SEK application fee by early February',
        ],
      },
      {
        headingEn: 'Programme-Specific Prerequisite Credits & Mandatory KI CV Form Scoring',
        bodyEn:
          'Each KI Global Master’s programme defines both Specific Entry Requirements (for instance minimum ECTS in cell/molecular biology, chemistry, statistics, or healthcare sciences) and a holistic academic merit score.\n\nCrucially, most KI Global Master’s programmes require applicants to download, fill out, and upload Karolinska Institutet’s own structured Programme CV Form (with supporting certificates for research experience, publications, relevant work, and statement of intent) onto universityadmissions.se — omitting KI’s required CV form sharply reduces or invalidates selection scoring.',
      },
      {
        headingEn: 'Swedish English 6 Equivalence, SEK Tuition & Strict Central Deadlines',
        bodyEn:
          'English-taught KI programmes require English proficiency equivalent to Swedish upper-secondary course English 6 — satisfied via IELTS Academic, TOEFL iBT, Cambridge C1/C2, PTE Academic, or country-of-degree exemptions published on universityadmissions.se.\n\nCitizens of EU/EEA countries and Switzerland (plus qualifying Swedish residence-permit categories) are exempt from application and tuition fees, whereas non-EU/EEA students pay per-instalment SEK tuition published on each KI programme page. Late fees or documents move applications out of the international round.',
      },
      {
        headingEn: 'KI Global Master’s Scholarships, Swedish Institute (SI) & Residence Permits',
        bodyEn:
          'Fee-paying non-EU/EEA Master’s candidates can apply during the February scholarship window for Karolinska Institutet Global Master’s Scholarships (covering tuition fees only, not living costs) and — if from an eligible country with required leadership/work hours — Swedish Institute (SI) Scholarships for Global Professionals.\n\nAdmitted non-EU/EEA students who pay their first tuition instalment (or hold full tuition waiver proof) apply to the Swedish Migration Agency for a Residence Permit for Higher Education. Rules change frequently — verify dates, SEK amounts, and permit rules on education.ki.se and universityadmissions.se.',
      },
    ],
    faqs: [
      {
        questionEn: 'Where do international students submit degree applications to Karolinska Institutet?',
        answerEn:
          'All KI bachelor’s and Global Master’s applications are submitted online through Sweden’s national portal, universityadmissions.se, during the October–January international Autumn round.',
      },
      {
        questionEn: 'Can I study the six-year clinical Medicine (MD) degree in English at Karolinska Institutet?',
        answerEn:
          'No — KI’s clinical Medical Programme is taught in Swedish (requiring Swedish 3 plus English 6 and science prerequisites), whereas KI offers its Bachelor’s in Biomedicine and Global Master’s degrees entirely in English on education.ki.se.',
      },
      {
        questionEn: 'What extra document do KI Global Master’s programmes require beyond transcripts?',
        answerEn:
          'Most KI Global Master’s tracks require uploading KI’s standardized Programme CV Form (with documentary proof of research/work experience and motivation) onto universityadmissions.se by the February document deadline.',
      },
      {
        questionEn: 'What English level is required for English-taught degrees at KI?',
        answerEn:
          'Applicants must demonstrate equivalence to Swedish upper-secondary course English 6 via IELTS Academic, TOEFL iBT, PTE Academic, Cambridge English, or country-specific degree exemptions listed on universityadmissions.se.',
      },
      {
        questionEn: 'Do Karolinska Institutet Global Master’s Scholarships cover living expenses in Stockholm?',
        answerEn:
          'KI’s own Global Master’s Scholarships cover tuition fees only (requiring separate proof of living funds for the Swedish Migration Agency residence permit), whereas Swedish Institute (SI) scholarships cover both tuition and a monthly stipend for eligible nationalities.',
      },
    ],
  },

  'how-to-get-admission-in-tu-munich': {
    descriptionEn:
      'Technical University of Munich (TUM, tum.de/en/studies/application) admissions: Munich/Garching/Weihenstephan/Heilbronn campuses, TUMonline portal, uni-assist VPD, two-stage Master’s Eignungsverfahren, semester tuition rules, and German student visas.',
    sections: [
      {
        headingEn: 'TUM’s Multi-Campus Bavaria Ecosystem & Degree Scope',
        bodyEn:
          'The Technical University of Munich (TUM, tum.de) is a German public University of Excellence operating across its historic downtown Munich site, the Garching research campus (engineering, computing, physics, chemistry, mathematics), Freising-Weihenstephan (life sciences), Klinikum rechts der Isar (medicine), Straubing (biotechnology & sustainability), and TUM Campus Heilbronn (management & digital technologies).\n\nTUM does not publish US-style overall admit rates; admission turns on statutory qualification checks and each school’s published points-based aptitude procedure (Eignungsverfahren).',
      },
      {
        headingEn: 'Step 1 — Check TUM Degree Finder, Curricular Analysis & Aptitude Rules',
        bodyEn:
          'Open TUM’s official Degree Programs finder (tum.de/en/studies/application) to inspect your exact B.Sc. or M.Sc. academic and examination regulations (FPSO).\n\nMost TUM Master’s programmes evaluate candidates on a two-stage points scale (Stage 1 scoring undergraduate curricular overlap in specific ECTS subject groups, GPA, essay/research work, and GRE/GATE where required — admitting high scorers directly, rejecting low scorers, and inviting middle-band candidates to a Stage 2 technical interview or test).',
        bullets: [
          'Inspect your exact course’s Curricular Analysis sheet and two-stage aptitude (Eignungsverfahren) rubric on tum.de',
          'Verify campus location (Munich, Garching, Freising-Weihenstephan, Straubing, or Heilbronn) and winter/summer intake availability',
          'Check whether your non-EU Master’s track mandates GRE General Test (or GATE for applicants from India)',
        ],
      },
      {
        headingEn: 'Step 2 — HZB / Studienkolleg, uni-assist VPD & German/English Certificates',
        bodyEn:
          'Applicants holding secondary diplomas or bachelor’s degrees earned outside Germany generally must request Preliminary Review Documentation (Vorprüfungsdokumentation — VPD) from uni-assist, which converts foreign grades to the German scale for TUMonline; undergraduate applicants whose school diploma lacks direct German Hochschulzugangsberechtigung (HZB) qualify via Studienkolleg + Feststellungsprüfung or recognised international exams (check anabin / tum.de).\n\nLanguage proof matches teaching medium: German-taught degrees require DSH, TestDaF, Goethe C2, or telc C1 Hochschule, whereas English-taught Master’s/Bachelor’s tracks require TOEFL iBT, IELTS Academic, Cambridge C1/C2, or approved medium-of-instruction proof.',
        bullets: [
          'Order your uni-assist VPD weeks early if your qualifying school diploma or bachelor’s degree was earned outside Germany',
          'Check direct HZB vs Studienkolleg requirements (and TestAS rules where applicable) for Bachelor’s entry',
          'Match exact German (TestDaF/DSH/Goethe/telc) or English (IELTS/TOEFL/CAE) certificates listed on the TUM course page',
        ],
      },
      {
        headingEn: 'Step 3 — Submit Online in TUMonline & Check TUM Non-EU Tuition Waivers',
        bodyEn:
          'All applications are created and submitted digitally inside TUM’s own portal, TUMonline (campus.tum.de), before the programme’s winter-semester (commonly 31 May for Master’s / 15 July for Bachelor’s, though several tracks close earlier) or summer-semester cutoff.\n\nImportant fee check on tum.de: under Bavarian Higher Education Innovation Act rules, TUM charges programme-banded semester tuition fees for newly enrolling international students from third countries (non-EU/EEA, unless exempt by German HZB, long-term residence, or nationality waivers), alongside merit/need tuition scholarships and the semester student-union fee — verify the exact EUR rate and scholarship waivers for your degree on tum.de before budgeting.',
        bullets: [
          'Register on TUMonline, upload PDFs + uni-assist VPD (or confirmation receipt where permitted by deadline rules)',
          'Verify your exact programme’s winter (often 31 May for MSc / 15 July for BSc) or summer cutoff on tum.de',
          'Confirm whether TUM’s non-EU/EEA semester tuition fee or a statutory waiver/scholarship applies to your status',
        ],
      },
      {
        headingEn: 'Step 4 — Enrolment Documents, German Health Insurance & Blocked-Account Visa',
        bodyEn:
          'Upon receiving a TUMonline admission offer, accept your study place, submit certified enrolment documents and statutory German student health-insurance confirmation, and remit semester fees.\n\nNon-EU/EEA nationals requiring entry clearance apply via the German Embassy/Consulate (and APS Academic Evaluation Centre certificate prior to visa/VPD where required — notably for qualifications from China, India, or Vietnam) with proof of living funds (such as a German Sperrkonto blocked account). This is general information, not immigration advice — verify current rules on study-in-germany.com and your German mission.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does TUM’s two-stage Master’s aptitude assessment (Eignungsverfahren) work?',
        answerEn:
          'Stage 1 awards points for undergraduate subject-credit (ECTS) match, converted German grade, and required GRE/GATE/essay items — granting direct admission above the upper threshold and inviting borderline candidates to a Stage 2 technical interview or test.',
      },
      {
        questionEn: 'What is a uni-assist VPD and when do TUM applicants need it?',
        answerEn:
          'Vorprüfungsdokumentation (VPD) is uni-assist’s official credential and grade-conversion certificate required by TUM for applicants whose secondary-school HZB (for Bachelor’s) or undergraduate degree (for Master’s) was earned outside Germany/specified conventions; check tum.de/en/studies/application.',
      },
      {
        questionEn: 'Does TU Munich charge tuition fees to non-EU international students?',
        answerEn:
          'TUM introduced programme-tiered semester tuition fees for newly enrolling non-EU/EEA international students alongside statutory exemptions and merit/need waivers, while EU/EEA and German-HZB students pay only the semester contribution; confirm current rates on tum.de.',
      },
      {
        questionEn: 'Do applicants from India, China, or Vietnam need an APS certificate for TUM?',
        answerEn:
          'German admissions and visa procedures require an Academic Evaluation Centre (APS) certificate for degrees/diplomas earned in China, Vietnam, or India — check current TUM VPD and German embassy rules early so APS processing does not miss your TUMonline deadline.',
      },
    ],
  },

  'studying-dentistry-in-europe-for-international-students': {
    descriptionEn:
      'English-taught Dentistry (BDS / DMD / DDS / Odontologia / Med. Dent.) across Europe: 5-to-6-year integrated pre-clinical & phantom-head clinical curricula, Italian IMAT vs university Biology-Chemistry exams, EU Directive 2005/36/EC vs non-EU home-board licensing.',
    sections: [
      {
        headingEn: 'Single-Cycle Integrated English-Medium Dental Degrees Across Europe',
        bodyEn:
          'Public and accredited private medical/dental universities across Italy (universitaly.it), Spain, Portugal, Hungary, Poland, Czechia, Romania, Bulgaria, Slovakia, Latvia, Lithuania, and Ireland deliver English-taught undergraduate dental programmes awarding first-professional degrees (such as Laurea Magistrale a Ciclo Unico in Dentistry and Dental Prosthodontics in Italy, Lekarz-Dentysta, Dr. Med. Dent., DMD, or BDS).\n\nUnlike North American post-bachelor’s DDS/DMD entry, European dentistry is entered directly after senior-secondary school. This guide covers academic pathways only and never offers clinical advice.',
      },
      {
        headingEn: 'Five-to-Six-Year Structure: Pre-Clinical Sciences, Phantom-Head Simulators & Patient Clinics',
        bodyEn:
          'European dental degrees follow a long single-cycle integrated curriculum of five years (300 ECTS, common in Poland, Hungary, Czechia, Spain, and UK/Ireland) or six years (360 ECTS, notably in Italy under Ministerial reforms incorporating qualifying clinical practical training — tirocinio pratico-valutativo — and in Romania/Bulgaria).\n\nYears 1–2 cover anatomy, histology, physiology, biochemistry, and dental materials; Years 2–3 transition through pre-clinical phantom-head manikin simulation labs; and Years 4–5/6 require chairside conservative dentistry, endodontics, periodontics, prosthodontics, orthodontics, and oral surgery on local patients — making conversational host-country language training compulsory before clinical years.',
      },
      {
        headingEn: 'Selection Routes: Italy’s Public IMAT vs Central/Eastern European Science Exams',
        bodyEn:
          'Every English-taught European dental faculty enforces secondary Biology and Chemistry (plus Physics/Mathematics) prerequisites alongside competitive screening.\n\nAt Italian state universities offering Dentistry and Dental Prosthodontics in English (such as Siena or Sapienza Rome), candidates pre-enrol on Universitaly (universitaly.it) and compete on the single national International Medical Admissions Test (IMAT). In Hungary, Poland, Czechia, Romania, and Spain, universities administer their own written Biology/Chemistry MCQ tests and oral interviews alongside IELTS/TOEFL checks.',
        bullets: [
          'Upper-secondary diploma (12+ years of schooling) with strong Biology and Chemistry grades',
          'Italy public English Dentistry: ranked via Italy’s national IMAT exam + Universitaly pre-enrolment for visa applicants',
          'Central & Eastern Europe / Spain: university-administered Biology & Chemistry written tests + faculty oral interviews',
          'Host-country language modules taught in Years 1–3 to communicate with local dental clinic patients',
        ],
      },
      {
        headingEn: 'EU Automatic Recognition (Directive 2005/36/EC) vs Home-Country Dental Board Exams',
        bodyEn:
          'Graduating with a dental degree from an EU/EEA member state falls under EU Professional Qualifications Directive 2005/36/EC rules when moving within EU/EEA borders (subject to citizenship/qualification rules and C1 local language checks by national dental chambers), whereas practising outside the EU — in the UK (GDC ORE), USA/Canada (INBDE / NDEB equivalency or advanced-standing DDS), Gulf authorities, Australia (ADC), or India (Dental Council of India / National Dental Commission screening regulations) — requires clearing that jurisdiction’s independent credential verification and statutory licensing exams.\n\nCheck ENIC-NARIC (enic-naric.net) and your target country’s statutory dental council in writing before paying first-year tuition.',
        bullets: [
          'Separate academic degree recognition (ENIC-NARIC) from clinical dental-council licensing',
          'Non-EU/home-country practice typically requires passing statutory written + clinical manikin/OSCE exams (e.g. GDC ORE, NDEB, ADC, or DCI/NDC screening)',
          'Verify minimum required programme years (5-year vs 6-year + internship rules) set by your home dental regulator before enrolling',
          'Reject any agent claiming “automatic global dental licensing” without board exams',
        ],
      },
      {
        headingEn: 'Auditing Clinical Chair Hours, Patient Volume & Student Visas',
        bodyEn:
          'When comparing European dental schools on education.ec.europa.eu/study-in-europe and university domains, inspect supervised clinical patient-treatment quotas in Years 4–6 (crown/bridge, root-canal, extraction, and periodontal procedures logged per student), phantom-head simulation ratios, and whether the final year integrates the statutory practical state exam.\n\nAllow early lead time for diploma apostille/legalisation, Universitaly or ministry recognition certificates, and national Type D student visas — verify current immigration rules on official consular websites.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Dentistry in Europe studied right after high school or after a bachelor’s degree?',
        answerEn:
          'European dental degrees are 5-year (300 ECTS) or 6-year (360 ECTS) single-cycle integrated programmes entered directly after completing upper-secondary school with Biology and Chemistry.',
      },
      {
        questionEn: 'Which entrance test selects students for English-taught Dentistry at Italian public universities?',
        answerEn:
          'Public Italian universities teaching Dentistry and Dental Prosthodontics in English select candidates through the national International Medical Admissions Test (IMAT), coordinated alongside Universitaly (universitaly.it) pre-enrolment.',
      },
      {
        questionEn: 'Do I still need to learn the local language in an English-taught European dental programme?',
        answerEn:
          'Yes — while lectures and exams run in English, universities include compulsory host-language classes in the early years so students can take medical histories and obtain consent from local dental clinic patients in Years 3–6.',
      },
      {
        questionEn: 'Can I practise dentistry in my home country immediately with a European DMD/BDS?',
        answerEn:
          'No — clinical dental licensure is regulated independently by each country’s statutory dental authority (such as UK GDC, Canadian NDEB, Australian ADC, or India’s DCI/NDC), which typically requires credential verification plus written and practical licensing exams.',
      },
    ],
  },

  // ── Middle East (2) ───────────────────────────────────────────────────────
  'fine-and-applied-arts-degrees-in-the-gulf': {
    descriptionEn:
      'Bachelor of Fine Arts (BFA) and Applied Arts degrees across the GCC (UAE, Qatar, Saudi Arabia, Oman, Bahrain, Kuwait): painting/sculpture/print/ceramics studios vs commercial design, portfolio reviews, and CAA/KHDA/ministry accreditation.',
    sections: [
      {
        headingEn: 'Studio Fine Arts & Material Craft vs Commercial Design Across the GCC',
        bodyEn:
          'Universities and specialist art institutes across the six Gulf Cooperation Council states — the UAE, Qatar, Saudi Arabia, Oman, Bahrain, and Kuwait — award four-year Bachelor of Fine Arts (BFA) and Bachelor of Arts degrees rooted in studio authorship, visual culture, and material craft.\n\nUnlike brief-driven Graphic Design, Interior Design, or NAAB/RIBA Architecture tracks, Fine Arts centres on self-directed conceptual and visual inquiry while Applied Arts explores functional material traditions such as ceramics, textiles, glass, print, and illustration.',
      },
      {
        headingEn: 'Studio Concentrations, Material Workshops & Art History Seminars',
        bodyEn:
          'GCC fine- and applied-art faculties (such as studio/multimedia arts tracks within regional institutions like Sharjah/UAE art academies, VCUarts Qatar in Doha’s Education City, or public arts colleges at Qatar University and Sultan Qaboos / Kuwait / Saudi universities) pair first-year observational drawing, 2D/3D form, and colour foundations with upper-year studio concentrations and Arab/regional & global art-history seminars.',
        bullets: [
          'Two- and three-dimensional fine arts: drawing, oil/acrylic painting, sculpture & installation',
          'Lens, print & time-based media: relief/intaglio/screen printmaking, photography, video & sound art',
          'Applied & material arts: wheel/kiln ceramics, weaving/textiles, metalwork & book/editorial illustration',
          'Critical art history, curatorial studies, museum internships & gallery critique seminars',
          'Common first-year studio foundation year prior to declaring a BFA major at several campuses',
        ],
      },
      {
        headingEn: 'Open-Studio Critiques, Fabrication Safety & Senior BFA Thesis Exhibitions',
        bodyEn:
          'Assessment in a BFA differs fundamentally from lecture-exam degrees: students spend extended weekly hours inside assigned studio bays, wood/metal/foundry shops, darkrooms, kilns, and digital print labs, presenting work-in-progress at mid-term and final jury critiques (“crits”) with faculty and visiting artists.\n\nThe final year culminates in a cohesive solo or group Senior Thesis Exhibition accompanied by an artist statement and research thesis.',
      },
      {
        headingEn: 'Evaluating Workshop Equipment, English vs Arabic Medium & Ministry/KHDA Licensing',
        bodyEn:
          'Compare physical fabrication infrastructure (kiln capacity, print presses, 3D/laser shops, individual studio space in Years 3–4, and museum/biennale links in hubs such as Sharjah, Dubai, Abu Dhabi, Doha, or Riyadh) alongside language of instruction — international and American-model campuses teach in English, whereas several public national faculties teach in Arabic or bilingual streams.\n\nCritically, verify statutory accreditation: in the UAE, check federal Commission for Academic Accreditation (CAA) licensure under the Ministry of Higher Education and Scientific Research (mohesr.gov.ae) as well as emirate regulators such as Dubai’s KHDA (khda.gov.ae), because federal/public-sector equivalency rules distinguish federally CAA-accredited degrees from free-zone-only permits.',
        bullets: [
          'Inspect physical workshops (printmaking presses, ceramic kilns, wood/metal shops, darkrooms & senior studio bays)',
          'Confirm English vs Arabic instruction and art-history seminar language per programme',
          'Verify federal ministry accreditation (e.g. UAE MOHESR/CAA on mohesr.gov.ae alongside Dubai KHDA on khda.gov.ae)',
          'Check gallery, museum, residency, and cultural-foundation internship partnerships',
        ],
      },
      {
        headingEn: 'Curating Your Admissions Portfolio, Secondary Equivalency & GCC Student Visas',
        bodyEn:
          'Alongside attested secondary-school transcripts (plus host-ministry Grade 12 equivalency where required) and IELTS Academic or TOEFL iBT scores for English-medium campuses, selective BFA programmes require a curated 10–20 piece digital portfolio (showing observational drawings, process sketchbooks, and finished 2D/3D/lens works rather than copied fan art) and/or a faculty portfolio interview.\n\nUniversity-sponsored GCC student entry permits and medical/Emirates-ID/QID residence steps are coordinated after offer acceptance. This is general information, not immigration advice — verify current tuition, studio-material fees, and visa rules on official university and government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Fine Arts and Applied Arts differ inside Gulf university catalogues?',
        answerEn:
          'Fine Arts (painting, sculpture, printmaking, installation, time-based media) focuses on independent artistic inquiry and exhibition, whereas Applied Arts channels studio craftsmanship into functional or tactile forms such as ceramics, textiles, jewellery, and illustration.',
      },
      {
        questionEn: 'Should I pick a BFA in Fine Arts or a BDes in Graphic/Interior Design?',
        answerEn:
          'Pick Fine/Applied Arts if you want studio-based material authorship, curatorial/gallery practice, or art education; pick Graphic or Interior Design if you want client-brief visual communication, UX/UI, or spatial/commercial interior specification.',
      },
      {
        questionEn: 'Are BFA degrees in the UAE, Qatar, and Saudi Arabia taught in English or Arabic?',
        answerEn:
          'American-style and international campuses (such as AUS in Sharjah or Education City campuses in Doha) teach in English, whereas several public national university arts colleges teach in Arabic or bilingual tracks — confirm on the official university website.',
      },
      {
        questionEn: 'What do Gulf BFA admission committees look for in an applicant portfolio?',
        answerEn:
          'Committees typically value original observational drawing, experimentation across media, and process sketchbook pages showing how ideas develop; check exact piece counts, file formats, or foundation-year portfolio waivers on the school’s page.',
      },
      {
        questionEn: 'Why should UAE arts applicants check both MOHESR (CAA) and KHDA status?',
        answerEn:
          'In Dubai, KHDA (khda.gov.ae) licenses free-zone campuses while the federal Ministry of Higher Education and Scientific Research (mohesr.gov.ae) grants federal CAA accreditation — verifying both clarifies UAE public-sector recognition and postgraduate progression.',
      },
    ],
  },

  'internationally-trained-nurses-licensing-gulf': {
    descriptionEn:
      'GCC nursing licensure for internationally educated nurses: UAE DHA (Sheryan), DOH & MOHAP vs Saudi SCFHS (Mumaris+ & SNLE/Prometric), Qatar DHP, Oman OMSB & Bahrain NHRA, DataFlow PSV, RN vs Assistant Nurse tiers, Good Standing, and BLS.',
    sections: [
      {
        headingEn: 'Mandatory Jurisdiction-Specific Nursing Licensure Across the Six GCC States',
        bodyEn:
          'Holding a B.Sc. Nursing or Diploma in Nursing and an active nursing-council pin in your home country does not permit clinical bedside practice in the Gulf until you secure professional classification/eligibility from the health regulator governing your workplace.\n\nEvery GCC jurisdiction follows a five-part sequence: (1) mapping your degree/diploma + post-registration hospital experience against the regulator’s Unified Healthcare Professional Qualification Requirements (PQR), (2) Primary Source Verification (DataFlow PSV), (3) Computer-Based Prometric nursing licensure examination (unless exempt under Tier-1 national lists), (4) Eligibility Letter / Professional Registration issuance, and (5) employer-linked licence activation.',
      },
      {
        headingEn: 'Mapping the Correct Regulator: Three UAE Authorities vs National GCC Boards',
        bodyEn:
          'In the United Arab Emirates, nursing regulation splits geographically across three authorities (with inter-authority licence transfer/endorsement mechanisms once licensed): Dubai Health Authority via the Sheryan portal (services.dha.gov.ae) for Dubai facilities, Department of Health — Abu Dhabi (DOH) for Abu Dhabi and Al Ain, and Ministry of Health and Prevention (mohap.gov.ae) for Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah.\n\nEach other GCC state operates a single national portal: Saudi Commission for Health Specialties (scfhs.org.sa via Mumaris+), Qatar’s Department of Healthcare Professions (dhp.moph.gov.qa), Oman Medical Specialty Board (OMSB), Bahrain’s National Health Regulatory Authority (NHRA), and Kuwait’s Ministry of Health.',
        bullets: [
          'UAE (by emirate of employer): DHA Sheryan (Dubai), DOH (Abu Dhabi/Al Ain), MOHAP (Sharjah & Northern Emirates)',
          'Saudi Arabia: Saudi Commission for Health Specialties (SCFHS) via the Mumaris+ portal (scfhs.org.sa)',
          'Qatar: Ministry of Public Health — Department of Healthcare Professions (dhp.moph.gov.qa)',
          'Oman & Bahrain: Oman Medical Specialty Board (OMSB) and Bahrain National Health Regulatory Authority (NHRA)',
        ],
      },
      {
        headingEn: 'Registered Nurse (RN), Specialty Nurse & Practical/Assistant Nurse PQR Tiers',
        bodyEn:
          'Under the UAE Unified PQR and parallel SCFHS/DHP/NHRA classification manuals, regulators separate nursing titles by qualification length and continuous post-licensure clinical experience (excluding student internships and scrutinising clinical practice gaps exceeding two years).\n\nTypically, a recognized three-to-four-year Bachelor of Science in Nursing (BSN / B.Sc. Nursing) plus required post-registration hospital experience qualifies for Registered Nurse (RN), postgraduate clinical degrees/certificates + ICU/ER/Midwifery experience map to Specialty Nurse or Registered Midwife, and nursing diplomas map according to each regulator’s Assistant/Practical Nurse or transitional PQR rules — check the live PQR PDF on your target regulator’s site.',
        bullets: [
          'Registered Nurse (RN) vs Practical/Assistant Nurse vs Registered Midwife / Specialty Nurse have distinct degree + clinical-year floors',
          'Student clinical rotations/internships prior to home-country nursing registration generally do not count as post-licensure experience',
          'Clinical practice gaps (commonly >2 years out of bedside nursing) trigger additional CME, clinical training, or re-entry rules',
          'Confirm exact PQR tables directly on mohap.gov.ae, services.dha.gov.ae, scfhs.org.sa, or dhp.moph.gov.qa',
        ],
      },
      {
        headingEn: 'DataFlow Primary Source Verification (PSV) & Prometric Nursing CBT Exams',
        bodyEn:
          'Applicants upload their nursing degree/diploma, academic transcript, home-country Nursing Council registration, and employer experience certificates (on official hospital letterhead stating exact dates and nursing title) for DataFlow Primary Source Verification, where DataFlow contacts issuing universities, councils, and HR departments directly.\n\nIn parallel (or post-PSV depending on regulator rules, such as SCFHS Mumaris+ eligibility before booking), candidates sit the regulator’s computer-based nursing MCQ exam via Pearson VUE / Prometric covering medical-surgical, maternal-newborn, paediatric, mental-health, pharmacology, and patient-safety nursing (exemptions apply only to specific recognised Western/national licenses listed in the regulator’s PQR).',
      },
      {
        headingEn: 'Six-Month Good Standing Certificates (GSC), AHA-Aligned BLS & Logbooks',
        bodyEn:
          'Every GCC nursing regulator requires a Certificate of Good Standing (GSC) issued by the nursing council where you held your most recent clinical registration, confirming active registration and zero disciplinary sanctions — note that most regulators reject a GSC older than six months at submission (and often require council-to-regulator verification or DataFlow check).\n\nKeep an active Basic Life Support (BLS — plus ACLS/PALS/NRP where applying for critical-care or specialty nursing roles) card, valid passport, colour photographs, and medical fitness/malpractice insurance ready for final activation.',
        bullets: [
          'Good Standing Certificate (GSC) from your current/last nursing council — normally valid only within 6 months of issue',
          'Current Basic Life Support (BLS) certification (plus ACLS/NRP where required for ICU/Emergency/Midwifery)',
          'DataFlow-verified nursing degree, transcripts, active home nursing licence, and stamped hospital experience letters',
          'Strict attempt limits (often 3 exam attempts) enforced across GCC Prometric nursing exams',
        ],
      },
      {
        headingEn: 'Eligibility Letter Validity, Facility Sponsorship & Scam Precautions',
        bodyEn:
          'Clearing PSV and the Prometric nursing exam yields an Eligibility Letter (UAE DHA/MOHAP) or SCFHS Professional Classification — valid for a defined window — which converts into an active clinical Nursing Licence only once a licensed Gulf hospital, clinic, or home-care provider links your profile and sponsors your work residence visa.\n\nThis is general regulatory orientation, not legal or immigration advice — never pay recruitment agents promising “exam-exempt Gulf RN licences” or guaranteed hospital visas, and verify all fees on official .gov.ae, .org.sa, or .gov.qa portals.',
        bullets: [
          'Passing Prometric + DataFlow grants Eligibility/Classification; a licensed healthcare employer activates the practicing licence',
          'UAE DHA, DOH, and MOHAP licences support official inter-emirate endorsement/transfer rules',
          'Employer-sponsored work residence visas and occupational medicals follow official Gulf labour/immigration portals',
          'Zero guaranteed pass or job placement — apply only via Sheryan, MOHAP, Mumaris+, DHP, OMSB, or NHRA',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I work as a nurse in Dubai or Riyadh using my home-country nursing council registration alone?',
        answerEn:
          'No — your home-country nursing registration is a mandatory prerequisite for DataFlow verification and Good Standing checks, after which you must obtain local DHA/DOH/MOHAP, SCFHS, DHP, OMSB, or NHRA licensure before bedside practice.',
      },
      {
        questionEn: 'Who qualifies for a Prometric nursing exam waiver in the Gulf?',
        answerEn:
          'Only nurses holding active qualifying registrations/examinations from specific countries explicitly listed in the target regulator’s current PQR manual (plus qualifying host-country nationals); all other internationally trained nurses sit the CBT exam.',
      },
      {
        questionEn: 'Why should I wait until the right stage to request my Nursing Council Good Standing Certificate?',
        answerEn:
          'Because GCC health regulators typically treat a Good Standing Certificate as valid for only six months from its issue date, requesting it too early before DataFlow/application submission can force a repeat request.',
      },
      {
        questionEn: 'Does a three-year General Nursing & Midwifery (GNM) diploma qualify as a Registered Nurse across all GCC regulators?',
        answerEn:
          'PQR rules differ across regulators and update periodically — several authorities require a Bachelor of Science in Nursing for new Registered Nurse applicants while mapping diplomas to Practical/Assistant Nurse or specific experience-bridged categories; verify the live PQR PDF on your regulator’s website.',
      },
      {
        questionEn: 'Which step takes longest in Gulf nursing licensure?',
        answerEn:
          'Primary Source Verification (DataFlow) — which waits on direct responses from your nursing school, nursing council, and past hospital HR offices — commonly takes several weeks, so initiate DataFlow with accurate institutional contact details early.',
      },
    ],
  },

  // ── Russia & CIS (5) ──────────────────────────────────────────────────────
  'chemical-and-materials-engineering-degrees-in-russia-cis': {
    descriptionEn:
      'Civilian Chemical Engineering, Chemical Technology & Materials Science degrees in Russia and Kazakhstan: unit operations/reactors vs metallurgy/polymers/nanomaterials, analytical synthesis labs, podfak Russian prep, and studyinrussia.ru / gov.kz checks.',
    sections: [
      {
        headingEn: 'Industrial Chemical Technology & Solid-State Materials Traditions in Russia and the CIS',
        bodyEn:
          'Public research universities and specialised technological institutes across the Russian Federation (studyinrussia.ru, msu.ru) and Kazakhstan (gov.kz) maintain long-standing civilian faculties in chemical process engineering, petrochemicals, polymer technology, metallurgy, ceramics, and functional nanomaterials.\n\nProgrammes separate into process-scale chemical technology (designing reactors, distillation columns, catalysis, and mass/heat-transfer plants) and structure-property materials science (crystallography, alloys, composites, semiconductors, and corrosion protection). Check exact Russian Federal State Educational Standard (FGOS) or Kazakh degree codes on each university’s official catalogue.',
      },
      {
        headingEn: 'Specialisation Tracks: Process Engineering, Petrochemicals, Polymers & Metallurgy',
        bodyEn:
          'After foundational general, inorganic, organic, analytical, and physical/colloid chemistry alongside calculus and continuum physics, departments branch into targeted industrial specialisations.',
        bullets: [
          'Chemical process engineering, reaction kinetics, heterogeneous catalysis & plant unit operations',
          'Structural & functional materials science, electronic/optical materials, ceramics & composites',
          'Macromolecular chemistry, elastomers, plastics processing & polymer coatings',
          'Ferrous/non-ferrous extractive metallurgy, physical metallurgy, foundry & surface engineering',
        ],
      },
      {
        headingEn: 'Wet-Bench Synthesis, Pilot-Scale Unit Operations & Instrumental Characterization Labs',
        bodyEn:
          'Unlike lecture-only degrees, chemical technology and materials curricula dedicate heavy weekly contact hours to wet-chemistry synthesis benches, pilot-scale mass-transfer/distillation rigs, mechanical tensile/hardness testing, and instrumental characterization (XRD, SEM/TEM microscopy, FTIR/NMR spectroscopy, and thermal analysis), alongside compulsory industrial-plant summer practicums (praktika) and a defended graduation qualification thesis (VKR).',
      },
      {
        headingEn: 'Checking Rosobrnadzor / Ministry Accreditation, Teaching Language & Lab Infrastructure',
        bodyEn:
          'Before applying, confirm whether instruction runs in Russian (entered via a one-year preparatory faculty — podfak — teaching technical Russian, chemistry, mathematics, and physics), Kazakh, or English (most common in two-year Master’s tracks at leading Russian research universities and Kazakhstani English-medium universities).\n\nCross-check state accreditation on Russia’s Ministry / Study in Russia portal (studyinrussia.ru) or Kazakhstan’s official education registry (gov.kz), and attribute any global subject ranking strictly to QS or Times Higher Education.',
        bullets: [
          'Inspect analytical-instrument labs (XRD, electron microscopy, chromatography) and pilot unit-operation halls',
          'Check industrial enterprise practicum partnerships and undergraduate thesis research groups',
          'Verify state programme accreditation on studyinrussia.ru / gov.kz and confirm Russian vs English instruction',
          'Confirm annual contract tuition, laboratory consumables coverage, and dormitory fees on the official university domain',
        ],
      },
      {
        headingEn: 'Industrial R&D Pathways, Chartered/PE Equivalence & Visa/Safety Caution',
        bodyEn:
          'Graduates pursue roles in chemical manufacturing, polymer formulation, pharmaceutical process scale-up, metallurgical quality control, battery/energy materials R&D, or doctoral study; if you intend to register as a Chartered/Professional Chemical Engineer abroad, check ENIC-NARIC / Washington Accord equivalence rules in your target country early.\n\nNo university or recruiter can guarantee post-study industrial employment — verify all admission, tuition, and student-visa rules directly on official institutional and government portals.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Chemical Technology and Materials Science degrees differ at Russian and CIS universities?',
        answerEn:
          'Chemical Technology centres on scaling chemical reactions, thermodynamics, catalysis, and separation unit operations for industrial plants, whereas Materials Science investigates atomic/microstructural design and testing of metals, polymers, ceramics, and electronic materials.',
      },
      {
        questionEn: 'Can I study Chemical or Materials Engineering in English in Russia or Kazakhstan?',
        answerEn:
          'English-taught programmes are concentrated at the two-year Master’s level in Russian research universities (plus English-medium bachelor’s/master’s faculties in Kazakhstan), while most four-year Russian bachelor’s tracks teach in Russian after an optional one-year podfak preparatory course.',
      },
      {
        questionEn: 'What practical components are built into a Russian chemical-engineering bachelor’s degree?',
        answerEn:
          'Students complete multi-semester wet-chemistry and unit-operations laboratories, summer technological/industrial practicums, coursework design calculations, and a defended final graduation thesis (VKR).',
      },
      {
        questionEn: 'Where do I confirm official contract tuition fees or Russian Government Quota seats?',
        answerEn:
          'Check current annual contract tuition on each university’s official website and state-funded quota applications on Russia’s official portals (studyinrussia.ru) or Kazakhstan’s gov.kz education pages.',
      },
    ],
  },

  'energy-and-power-engineering-degrees-in-russia-cis': {
    descriptionEn:
      'Civilian Electrical Power, High-Voltage Grids, Thermal/Turbine, Hydropower & Renewable Energy Engineering degrees in Russia and the CIS: bachelor’s/specialist/master’s tracks, grid & turbomachinery labs, and studyinrussia.ru / mipt.ru / gov.kz checks.',
    sections: [
      {
        headingEn: 'Civilian Power Generation, High-Voltage Transmission & Thermal Systems',
        bodyEn:
          'Dedicated power-engineering universities, polytechnics, and physics-engineering institutes across Russia (studyinrussia.ru, mipt.ru/english) and CIS states such as Kazakhstan (gov.kz) train engineers for large-scale civilian electricity generation, ultra-high-voltage AC/DC transmission grids, district combined-heat-and-power (CHP) networks, hydroelectric stations, and solar/wind/hydrogen integration.\n\nThis guide covers strictly civilian electrical, thermal, hydro, and renewable power degrees; inspect exact curriculum tracks on each university’s official English portal.',
      },
      {
        headingEn: 'Core Power-Sector Specialisations: Grids, Turbomachinery, Hydro & Renewables',
        bodyEn:
          'Power faculties divide into electrical-side (Elektroenergetika) and thermal-side (Teploenergetika) departments alongside hydro and clean-energy systems.',
        bullets: [
          'Electrical power systems, high-voltage substations, smart-grid relay protection & power electronics',
          'Thermal power plants, steam/gas turbines, boilers, thermodynamics & industrial heat transfer',
          'Hydroelectric engineering, hydraulic turbines, dam/penstock fluid mechanics & pumped storage',
          'Solar photovoltaics, wind-turbine aerodynamics, energy-storage batteries & grid microgrids',
        ],
      },
      {
        headingEn: 'Bachelor’s, Five-Year Specialist & Master’s Tracks With High-Voltage/Thermal Labs',
        bodyEn:
          'Across Russia and the CIS, power disciplines offer four-year Bachelor’s degrees (240 ECTS equivalent), five-to-five-and-a-half-year Russian Specialist diplomas in specialised power-station design/operation, two-year Master’s degrees, and doctoral tracks (PhD or Russian Aspirantura / Candidate of Technical Sciences).\n\nCoursework pairs multivariable calculus, electromagnetism, circuit theory, and fluid/thermal physics with high-voltage insulation labs, relay-protection test benches, power-system load-flow simulation, and utility-substation summer internships.',
        bullets: [
          'Four-year Bachelor’s and 5–5.5 year Russian Specialist engineering diplomas',
          'Two-year Master’s and doctoral (PhD / Candidate of Technical Sciences) research tracks',
          'Heavy foundation in Maxwell’s electromagnetism, thermodynamics, fluid mechanics & numerical methods',
          'High-voltage, turbomachinery, and grid-dispatch laboratory benches plus utility practicums',
        ],
      },
      {
        headingEn: 'Verifying Language Medium, Podfak Prep & State Accreditation',
        bodyEn:
          'Confirm whether your chosen power-engineering track runs in English (widely available in two-year Master’s programmes on studyinrussia.ru and at English-medium universities in Kazakhstan) or in Russian/Kazakh (where international undergraduates commonly complete a one-year preparatory faculty — podfak — in Russian, physics, and mathematics first).\n\nVerify state accreditation on studyinrussia.ru or gov.kz, attribute any QS/THE engineering subject ranking to its publisher, and check current laboratory/tuition schedules directly on the university’s official website.',
        bullets: [
          'Confirm English-taught Master’s vs Russian-medium Bachelor’s (+ 1-year podfak physics/maths prep)',
          'Check state educational licensing and programme accreditation on studyinrussia.ru or gov.kz',
          'Inspect power-electronics, relay-protection, or thermal-turbine laboratory facilities per faculty',
          'Verify current annual tuition, dormitory availability, and visa-invitation steps officially',
        ],
      },
      {
        headingEn: 'Grid-Utility Careers, Electrical Licensing & Realistic Expectations',
        bodyEn:
          'Graduates work across power-generation utilities, transmission system operators (TSOs), industrial switchgear/transformer manufacturers, renewable-project EPC contractors, and energy research institutes.\n\nBecause electrical sign-off authority and high-voltage safety clearances are regulated nationally in every country, check your home or target country’s engineering council recognition rules before enrolling — and reject any third-party guarantee of post-graduation utility placement.',
      },
    ],
    faqs: [
      {
        questionEn: 'How are Electrical Power (Elektroenergetika) and Thermal Power (Teploenergetika) split?',
        answerEn:
          'Elektroenergetika focuses on generators, transformers, high-voltage transmission grids, power electronics, and relay protection, whereas Teploenergetika focuses on thermodynamics, boilers, steam/gas turbines, and combined heat-and-power plants.',
      },
      {
        questionEn: 'Are civilian renewable-energy and smart-grid Master’s degrees taught in English?',
        answerEn:
          'Several Russian polytechnics/technical universities listed on studyinrussia.ru and universities in Kazakhstan offer two-year English-taught Master’s tracks in smart grids, power electronics, and renewable energy, while most undergraduate tracks require Russian.',
      },
      {
        questionEn: 'What kind of laboratory training do power-engineering students complete?',
        answerEn:
          'Typical curricula include electrical machines, power electronics, relay-protection, high-voltage testing, or heat-transfer benches alongside power-grid simulation software and summer utility/industrial practicums.',
      },
      {
        questionEn: 'How long do power-engineering degrees take in Russia and Kazakhstan?',
        answerEn:
          'Bachelor’s degrees typically span four years, Russian Specialist diplomas five to five and a half years, and Master’s degrees two years (plus an optional one-year language preparatory faculty if studying in Russian); confirm exact duration and fees on the university site.',
      },
    ],
  },

  'russian-language-requirements-for-universities': {
    descriptionEn:
      'Russian-language requirements for universities in Russia (studyinrussia.ru & education-in-russia.com): TORFL / TRKI levels (A1–C2, especially TORFL-I/B1 & TORFL-II/B2), Podfak preparatory faculties, English-medium clinical bed-side Russian, and exemptions.',
    sections: [
      {
        headingEn: 'Matching Language Rules to Russian-Medium vs English-Medium Degree Tracks',
        bodyEn:
          'At Russian state and national research universities (studyinrussia.ru), language admission rules follow the official medium of instruction of your chosen degree code: Russian-taught Bachelor’s, Specialist, Master’s, and Aspirantura programmes require documented academic Russian proficiency to follow lectures, seminars, and oral examinations, whereas fully English-taught programmes waive pre-admission Russian testing and assess English instead.\n\nNote an important clinical nuance: even inside English-medium General Medicine or Dentistry programmes in Russia, universities teach compulsory Russian-language modules during Years 1–3 so students can interview hospital patients during senior clinical rotations.',
      },
      {
        headingEn: 'TORFL (TRKI) Levels, University Russian Entrance Exams & Quota Certificates',
        bodyEn:
          'Russia’s state-standardised proficiency framework is the Test of Russian as a Foreign Language — TORFL (TRKI), aligned with CEFR bands from Elementary (TEU/A1) and Basic (TBU/A2) to First Certification Level (TORFL-I / TRKI-1 = B1, the baseline commonly cited for undergraduate entry into Russian-medium study) and Second Certification Level (TORFL-II / TRKI-2 = B2, widely required for Master’s, humanities, or graduation).\n\nAlongside official TORFL certificates, many Russian universities administer their own online or on-campus Russian-as-a-Foreign-Language entrance exam or accept Preparatory Faculty graduation certificates — verify which exact option your university requires.',
        bullets: [
          'TORFL / TRKI framework: Elementary (A1), Basic (A2), TORFL-I / B1 (common UG entry baseline), TORFL-II / B2 (common PG/specialist standard)',
          'Many Russian universities also conduct internal online Russian entrance tests during summer admissions',
          'Check exact TORFL band or internal exam score required by your specific faculty and degree level',
        ],
      },
      {
        headingEn: 'How the One-Year Preparatory Faculty (Podgotovitelny Fakultet / Podfak) Works',
        bodyEn:
          'International applicants with zero prior Russian who want a Russian-taught degree (or hold a Russian Government Quota scholarship on education-in-russia.com without Russian proficiency) enroll first in a 7-to-10-month Preparatory Faculty (Podfak).\n\nPodfak cohorts group students by academic profile — Engineering/Technical, Natural Sciences, Medicine/Biology, Economics, or Humanities — combining 20+ weekly hours of intensive Russian with Russian-terminology classes in profile subjects (e.g. mathematics, physics, chemistry, or biology) before final Podfak certification exams.',
      },
      {
        headingEn: 'Language Evidence for English-Taught Bachelor’s & Master’s Programmes',
        bodyEn:
          'For degrees delivered 100% in English, Russian universities evaluate English proficiency via IELTS, TOEFL, institutional online English tests/interviews, or prior English-medium schooling transcripts — without requiring TORFL or Podfak.\n\nConfirm on each university’s international admissions page whether your specific major is 100% English-taught for all years or transitions to bilingual Russian instruction in later semesters.',
      },
      {
        headingEn: 'Sequencing Your Timeline: Podfak Visa Year vs Direct Degree Entry',
        bodyEn:
          'Choosing the Podfak route adds one academic year (and separate Podfak tuition/dormitory budgeting unless covered by a Russian Government Scholarship quota that explicitly includes the preparatory year on education-in-russia.com).\n\nRules change frequently — verify exact TORFL levels, internal Russian test dates, Podfak profile availability, and English-track lists on studyinrussia.ru, education-in-russia.com, and your target university’s official site before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need a TORFL certificate if I apply to an English-taught Master’s in Russia?',
        answerEn:
          'No — fully English-taught Master’s and Bachelor’s programmes assess English proficiency (via accepted certificates or university English interviews) rather than Russian at admission, though basic Russian is taught or helpful for daily life and clinical rotations.',
      },
      {
        questionEn: 'Which TORFL (TRKI) level do Russian-medium degree programmes typically expect?',
        answerEn:
          'TORFL-I (TRKI-1, equivalent to CEFR B1) is the widely referenced state baseline for entering Russian-medium undergraduate programmes, while TORFL-II (B2) or higher may be required for Master’s, linguistics/humanities, or graduation; always confirm your university’s exact rule.',
      },
      {
        questionEn: 'What subjects are taught inside a Russian university Preparatory Faculty (Podfak)?',
        answerEn:
          'Podfak combines intensive daily Russian language instruction from scratch with profile-specific foundation terminology in Engineering (Maths/Physics/Informatics), Medicine (Biology/Chemistry/Physics), Economics, or Humanities.',
      },
      {
        questionEn: 'Does the Russian Government Scholarship cover the Preparatory Faculty year?',
        answerEn:
          'On education-in-russia.com, quota applicants who indicate they need Russian-language preparation and win a quota award are placed into an assigned Preparatory Faculty for one year before progressing to their degree upon passing Podfak finals; verify current quota terms officially.',
      },
    ],
  },

  'scholarships-for-international-students-in-russia': {
    descriptionEn:
      'Official international student funding in Russia: Rossotrudnichestvo Russian Government Quota (education-in-russia.com), Global Universities Open Doors Olympiad (od.globaluni.ru), university merit/olympiad fee waivers, and zero-fee application anti-scam checks.',
    sections: [
      {
        headingEn: 'Three Legitimate Funding Pillars for International Students in Russia',
        bodyEn:
          'Funded study in the Russian Federation operates through three transparent, merit-based channels: (1) the federal Russian Government Quota administered via Rossotrudnichestvo on education-in-russia.com, (2) the international Open Doors Russian Scholarship Project olympiad on od.globaluni.ru, and (3) institutional tuition waivers and olympiads awarded directly by individual Russian universities (listed across studyinrussia.ru).\n\nBecause quota allocations, monthly state stipends, and dormitory rates are set by annual government decrees and university boards, verify every current figure directly on those official portals.',
      },
      {
        headingEn: 'Pillar 1 — The Russian Government Quota on education-in-russia.com',
        bodyEn:
          'Each year, the Government of the Russian Federation allocates thousands of state-funded (“budget”) places for foreign citizens and stateless persons across Bachelor’s, Specialist, Master’s, Aspirantura (doctoral), residency, and optional Podfak preparatory-year study.\n\nApplicants register free of charge on education-in-russia.com, upload passport, transcripts, and portfolio/achievement certificates, list up to six preferred Russian universities (observing federal caps on how many universities may sit in Moscow or St. Petersburg), and pass Stage-1 country selection (by Rossotrudnichestvo / Russian House / Embassy) followed by Stage-2 Ministry and university placement. State quota awards cover full tuition and pay a modest statutory monthly academic stipend (regardless of grades, unlike domestic stipends), while students still budget separately for dormitory rent, travel, health insurance, and living expenses.',
        bullets: [
          'Free registration on the official Rossotrudnichestvo portal: education-in-russia.com',
          'Covers 100% of degree tuition (plus 1-year Podfak Russian prep if needed) and a statutory base stipend',
          'Up to 6 universities ranked per application (subject to Moscow / St. Petersburg concentration caps)',
        ],
      },
      {
        headingEn: 'Pillar 2 — University-Level Merit Tuition Discounts & Subject Olympiads',
        bodyEn:
          'Major Russian research universities (such as HSE University, ITMO, MIPT, MEPhI, Tomsk State/Polytechnic, Ural Federal, and Kazan Federal) run independent international youth olympiads, portfolio contests, and entrance-score merit tiers that grant partial or full tuition-fee waivers on contract places (exact tiers vary by university and programme).\n\nRetention rules for partial tuition discounts often require maintaining a specified semester grade average with zero retakes — read the exact scholarship regulation PDF on your target university’s international admissions site.',
      },
      {
        headingEn: 'Pillar 3 — Open Doors International Olympiad (od.globaluni.ru)',
        bodyEn:
          'Organised by the Global Universities Association alongside the Ministry of Science and Higher Education, the Open Doors Olympiad (od.globaluni.ru) runs entirely online in English and Russian across 14+ interdisciplinary subject tracks.\n\nWinners and prize-winners earn early tuition-free quota admission (without additional entrance exams) into Master’s and Doctoral (plus expanded Bachelor’s tracks in recent editions — verify active levels on od.globaluni.ru) programmes at participating leading Russian research universities, including research-supervisor matching for doctoral candidates.',
      },
      {
        headingEn: 'Zero Application Fees on Official Portals & Avoiding Quota Scams',
        bodyEn:
          'Participation in both education-in-russia.com and od.globaluni.ru is 100% free of charge, and selection is strictly academic and secular.\n\nNever pay private agents or social-media intermediaries claiming “paid Russian Government Quota seats” or “guaranteed scholarships”. This is general information, not legal or immigration advice — verify active deadlines, medical certificate rules, and visa steps directly on education-in-russia.com, od.globaluni.ru, and studyinrussia.ru.',
      },
    ],
    faqs: [
      {
        questionEn: 'What costs are covered — and not covered — by the Russian Government Scholarship quota?',
        answerEn:
          'The Government Quota (education-in-russia.com) covers full tuition (plus Podfak preparatory tuition where needed), provides a basic monthly state stipend, and grants access to subsidised university dormitories, while international students still fund flights, visa/medical insurance, food, and personal living costs.',
      },
      {
        questionEn: 'How do university tuition waivers differ from the federal Government Quota?',
        answerEn:
          'Federal Quota places are state-budget seats allocated centrally via education-in-russia.com (or Open Doors), whereas university merit waivers discount annual contract fees at one specific university and often carry semester GPA retention conditions.',
      },
      {
        questionEn: 'How does the Open Doors Olympiad (od.globaluni.ru) work?',
        answerEn:
          'Open Doors conducts free online portfolio screening and proctored subject tasks (plus supervisor interviews for doctoral tracks) in English or Russian; winners secure tuition-free admission at participating Global Universities member institutions.',
      },
      {
        questionEn: 'Do I have to pay an application fee to apply for the Russian Government Quota or Open Doors?',
        answerEn:
          'No — both education-in-russia.com and od.globaluni.ru are completely free to enter; any third party demanding money to “reserve” a Russian scholarship is operating a scam.',
      },
    ],
  },

  'universities-in-kyrgyzstan-for-international-students': {
    descriptionEn:
      'Studying in the Kyrgyz Republic (Bishkek & Osh): Ministry of Education licensing checks (edu.gov.kg), Russian/Kyrgyz/English & bilingual universities, 5-vs-6 year MD medical-council rules (NMC FMGL), and e-Visa/registration steps.',
    sections: [
      {
        headingEn: 'Higher Education Landscape in Bishkek & Regional Kyrgyz Cities',
        bodyEn:
          'Centred in its capital Bishkek alongside Osh and regional towns, the Kyrgyz Republic hosts state national universities, inter-governmental bilateral universities, American-model liberal-arts institutions, and private specialist medical schools regulated under the Ministry of Education and Science of the Kyrgyz Republic (edu.gov.kg).\n\nTeaching languages span Kyrgyz, Russian, English, and Turkish depending on institutional charter — verify the approved language of instruction for every semester of your chosen degree before applying.',
      },
      {
        headingEn: 'Institutional Categories & Crucial Medical-Council Checks (MD / MBBS-Equivalent)',
        bodyEn:
          'International students encounter three distinct institutional profiles in Kyrgyzstan: (1) liberal-arts, social-science, and IT campuses (such as American University of Central Asia in Bishkek teaching in English, or Kyrgyz-Turkish Manas University and Kyrgyz National University), (2) state polytechnic/medical universities, and (3) private English-medium medical schools (such as International Higher School of Medicine) enrolling overseas General Medicine (MD) cohorts.\n\nCritical regulatory warning for medical applicants: before applying to any General Medicine programme in Kyrgyzstan, verify your home medical regulator’s statutory licensing rules — for Indian citizens specifically, check NEET-UG qualification plus every clause of India’s National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations (minimum 54-month academic duration + 12-month internship in the same institution, English medium, and local registration eligibility in Kyrgyzstan).',
      },
      {
        headingEn: 'Direct Institutional Admissions, Transcripts & Language/Entrance Checks',
        bodyEn:
          'Outside Kyrgyzstan’s domestic ORT (National Scholarship Test) used for Kyrgyz citizens’ state grants, international candidates apply directly through each university’s foreign-admissions office across autumn (and, at select schools, spring) intakes, submitting apostilled/consular-legalised secondary or bachelor’s certificates with notarised Russian translations, medical certificates, and passport copies.\n\nAdmission screening combines secondary Biology/Chemistry/Maths grades with institutional online entrance tests or English interviews (or a one-year Russian/Kyrgyz preparatory course for non-English faculties).',
        bullets: [
          'Verify Ministry of Education and Science (edu.gov.kg) institutional licence and programme accreditation first',
          'Prepare apostilled/legalised school diplomas with notarised Russian translations + subject entrance/interview checks',
          'One-year Russian/language preparatory tracks available where entering Russian-medium faculties',
        ],
      },
      {
        headingEn: 'Student Visa Support (e-Visa), Address Registration & Medical Checks',
        bodyEn:
          'Once a licensed Kyrgyz university registers an admitted foreign student’s invitation with Kyrgyz authorities, international students obtain study entry clearance (commonly via Kyrgyzstan’s official e-Visa system or diplomatic mission) and must complete mandatory post-arrival address registration and medical screening within the statutory business-day deadline after landing in Bishkek or Osh.\n\nThis is general information, not immigration advice — verify current student-visa categories, registration windows, and work prohibitions on official Kyrgyz Republic government portals and with your university’s visa department before travel.',
      },
      {
        headingEn: 'Paying Tuition Directly to University Accounts & Avoiding Sub-Agent Fraud',
        bodyEn:
          'Cross-check every institution’s active state licence and independent accreditation status via edu.gov.kg, demand a direct official university fee schedule showing tuition separate from hostel, mess, visa-extension, and agent charges, and remit tuition only to the university’s official corporate bank account.\n\nNever rely on verbal agent promises of “guaranteed FMGE/NExT pass” or “5-year fast-track medical validity” — verify every rule directly with the university and your home-country regulator.',
      },
    ],
    faqs: [
      {
        questionEn: 'In which languages do universities in Kyrgyzstan teach?',
        answerEn:
          'Depending on the university, programmes run in Russian, Kyrgyz, English (notably at AUCA and designated international medical tracks), or Turkish/Russian (at Kyrgyz-Turkish Manas University); confirm whether upper-year clinical or lab modules require Russian.',
      },
      {
        questionEn: 'What must international students check before enrolling in General Medicine (MD) in Kyrgyzstan?',
        answerEn:
          'Confirm the school’s active Kyrgyz Ministry licence (edu.gov.kg), attached teaching-hospital bed capacity, whether the track is 5 years vs 6 years, and — for Indian citizens — strict compliance with NEET-UG and NMC FMGL Regulations (54 months + 12-month internship + local Kyrgyz practice eligibility).',
      },
      {
        questionEn: 'How can I verify genuine tuition vs hidden hostel/agent fees in Kyrgyzstan?',
        answerEn:
          'Read the semester-by-semester USD or KGS fee schedule published directly on the university’s official website and pay tuition only to the university’s official bank account rather than private consultancy accounts.',
      },
      {
        questionEn: 'What post-arrival registration is required after landing in Bishkek on a student visa?',
        answerEn:
          'International students must complete local address registration and required medical checks through their university’s international/visa office within the strict post-arrival day count set by Kyrgyz Republic migration law.',
      },
    ],
  },

  // ── United Kingdom & Ireland (3) ──────────────────────────────────────────
  'cost-of-studying-in-the-uk-for-international-students': {
    descriptionEn:
      'Budgeting for UK study as an international student (gov.uk & ucas.com): Classroom vs Lab vs Clinical GBP Overseas tuition bands, Inner/Outer London vs Non-London UKVI 9-month maintenance proof, IHS & CAS visa fees, and 28-day bank rules.',
    sections: [
      {
        headingEn: 'Separating University Overseas Tuition From UKVI Living-Cost Proof',
        bodyEn:
          'An accurate UK international study budget in pounds sterling (GBP) rests on three distinct pillars: (1) annual Overseas tuition set by your university for your exact UCAS/postgraduate course code, (2) real day-to-day living expenses in your campus city alongside the statutory UK Visas and Immigration (UKVI) maintenance threshold on gov.uk/student-visa/money, and (3) upfront visa, Immigration Health Surcharge (IHS), and travel costs.\n\nRemember also course length: undergraduate honours degrees typically span three years in England, Wales, and Northern Ireland (four years in Scotland or with a Year in Industry), while most UK taught Master’s degrees compress into 12 intensive months.',
      },
      {
        headingEn: 'How UK Universities Band Overseas Tuition: Classroom, Lab & Clinical Tiers',
        bodyEn:
          'Unlike regulated UK Home tuition caps (ucas.com), UK universities set unregulated Overseas fee schedules divided into cost bands reflecting laboratory, studio, and hospital-placement intensity — and note whether fees are fixed for your cohort or subject to annual inflationary uplifts.',
        bullets: [
          'Band 1 — Lecture/seminar humanities, law & social sciences: lowest Overseas GBP band at a given university',
          'Band 2 — Computing, engineering, laboratory sciences, architecture & business schools: mid-to-upper Overseas band',
          'Band 3 — Pre-clinical & clinical Medicine (MBBS/MBChB), Dentistry, and Veterinary Medicine: highest annual GBP tier',
          '12-month Postgraduate Taught (MSc/MA/LLM) & MBA fees are priced per programme (often requiring an upfront tuition deposit set by the university before CAS issuance — verify the exact amount on your offer letter)',
        ],
      },
      {
        headingEn: 'London vs Rest-of-UK Rent & Statutory UKVI 9-Month Maintenance Rules',
        bodyEn:
          'Accommodation (university halls vs private PBSA/shared houses, billed over 39–51 week contracts) drives the sharp cost divide between Greater London (London Boroughs + City of London) and cities across the North, Midlands, Wales, Scotland, and Northern Ireland.\n\nMirroring that gap, UKVI’s statutory Student visa financial requirement (gov.uk/student-visa/money) mandates showing any unpaid first-year course fees on your CAS plus a higher monthly living-cost rate for up to 9 months if more than 50% of your study time is in London versus a lower 9-month monthly rate outside London — held continuously for at least 28 consecutive days before your online Student visa application date.',
      },
      {
        headingEn: 'Mandatory Upfront Costs Outside Tuition & Monthly Rent',
        bodyEn:
          'Before boarding your flight, factor in statutory visa and arrival outlays that cannot be paid out of future part-time earnings.',
        bullets: [
          'UK Student visa application fee (outside-UK vs inside-UK rate published on gov.uk/student-visa)',
          'Immigration Health Surcharge (IHS): paid upfront per visa year granted for NHS access (gov.uk)',
          'TB screening certificate (at UKVI-approved clinics where required by country of residence) & ATAS (is free, if applicable)',
          'CAS tuition deposit, hall/tenancy deposit, UK winter clothing, bedding & course bench/fieldwork fees',
          'Currency-conversion buffer and international wire/Flywire bank spreads against GBP fluctuations',
        ],
      },
      {
        headingEn: 'Assembling a Verified GBP Budget Without Relying on Part-Time Wages',
        bodyEn:
          'Build your spreadsheet solely from primary figures: copy the exact Overseas fee for your entry year from your university’s course page, add the university’s own city accommodation/living breakdown, check whether your budget clears UKVI’s 9-month London or Outside-London maintenance sum on gov.uk/student-visa/money under the 28-day bank rule, and add the Student visa + full-duration IHS totals.\n\nTreat permitted term-time part-time work (capped on Student visas — commonly up to 20 hours/week for degree-level study at track-record sponsors, never self-employment) purely as pocket-money support rather than core tuition funding. This guide is general budgeting information, not financial or immigration advice — rules change frequently, so verify current GBP thresholds directly on gov.uk/student-visa/money before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do UK Master’s degrees often cost less in total than two-year Master’s elsewhere?',
        answerEn:
          'Most UK taught Master’s (MSc, MA, LLM) run for 12 full calendar months rather than 24 months, requiring one year of tuition, IHS, and living costs instead of two — though verify exact 12- vs 24-month length on your course page.',
      },
      {
        questionEn: 'How does UKVI define “in London” for the Student visa financial requirement?',
        answerEn:
          'GOV.UK defines London as the City of London and the 32 London Boroughs; courses taught there require showing UKVI’s higher monthly maintenance rate for up to 9 months, held for 28 consecutive days (confirm current GBP rates on gov.uk/student-visa/money).',
      },
      {
        questionEn: 'Why do Medicine and Dentistry charge much higher Overseas fees in the UK?',
        answerEn:
          'Five-to-six-year clinical degrees combine laboratory anatomy/pathology teaching with NHS hospital/dental clinical placements in Years 3–5/6, placing clinical years at the top of UK Overseas fee tables.',
      },
      {
        questionEn: 'Do UK universities freeze international tuition across all years of a bachelor’s degree?',
        answerEn:
          'Policies differ by university: some fix your Overseas tuition rate at Year-1 entry, while many reserve annual inflationary increases in Years 2–4 — read the fee-uplift clause in your university’s Student Terms & Conditions.',
      },
    ],
  },

  'english-language-tests-for-uk-and-ireland-universities': {
    descriptionEn:
      'English proficiency tests for UK and Irish universities (ielts.org, ets.org/toefl, pearsonpte.com, gov.uk/student-visa): IELTS Academic vs IELTS for UKVI (SELT), TOEFL iBT, PTE Academic & Duolingo, HEP self-assessment for CAS, and Irish IRP rules.',
    sections: [
      {
        headingEn: 'How University Band Profiles Work Across the UK and Ireland',
        bodyEn:
          'Universities in the United Kingdom and Ireland evaluate English proficiency across all four communicative skills — Listening, Reading, Writing, and Speaking — rather than an overall score alone, grouping their degrees into internal English Bands/Profiles (for example Band A for quantitative STEM vs higher Band C/D profiles requiring stronger Writing and Speaking sub-scores in Law, Journalism, Medicine, Nursing, or Teacher Training).\n\nMost universities also enforce a strict test-recency window — commonly requiring your test to sit within two years (or two years and five months at select UK universities) of your course start date.',
      },
      {
        headingEn: 'Core Test Providers & Important Online/Home-Edition Restrictions',
        bodyEn:
          'Four international exams dominate UK and Irish university admissions pages, supplemented by Cambridge C1 Advanced / C2 Proficiency and accepted secondary English qualifications (such as IGCSE/GCSE English, IB English, Irish Leaving Certificate, WAEC, or CBSE/ISC Class XII English where explicitly listed by the university).',
        bullets: [
          'IELTS Academic & IELTS for UKVI Academic (ielts.org — British Council, IDP, Cambridge; check One Skill Retake policy per university)',
          'TOEFL iBT (ets.org/toefl — check post-January 2026 1–6 scale vs 0–120 mapping and whether Home Edition or MyBest is accepted)',
          'PTE Academic & PTE Academic UKVI (pearsonpte.com — many universities accept test-centre sittings only, excluding PTE Online)',
          'Duolingo English Test (accepted by many Irish and select UK universities for degree entry, but NOT a UKVI SELT)',
        ],
      },
      {
        headingEn: 'Overall Score vs Four-Skill Sub-Test Cut-Offs & Pre-Sessional Bridges',
        bodyEn:
          'Missing a single sub-score by half a band (most commonly Writing) triggers a conditional offer even when your overall score exceeds the course headline.\n\nIf you hold a conditional offer and fall slightly short on English, many UK and Irish universities run summer Pre-Sessional English for Academic Purposes (EAP) courses whose successful completion satisfies the university’s degree-level language condition without re-sitting IELTS or TOEFL — verify pre-sessional progression and visa-CAS packaging rules on your university’s site.',
      },
      {
        headingEn: 'Critical Distinction: UK Higher Education Provider (HEP) Assessment vs UKVI SELT & Irish Visa Rules',
        bodyEn:
          'Separate university admission rules from government visa rules (gov.uk/student-visa): for full degree-level study (RQF Level 6 Bachelor’s or Level 7/8 Master’s/PhD) at a UK Higher Education Provider with a track record of compliance, UKVI allows the university to make its own English assessment on your CAS (meaning standard IELTS Academic, TOEFL iBT, or PTE Academic accepted by that university usually suffices).\n\nBy contrast, below-degree pathways (RQF Level 3–5 Foundation or International Year One requiring a separate visa) normally require a UKVI-approved Secure English Language Test (SELT — such as IELTS for UKVI or PTE Academic UKVI taken at a SELT centre). For Ireland, check both your Irish university’s list and Irish Immigration Service English-test minimums for visa-required nationals. This is general information, not immigration advice — verify on gov.uk and official Irish immigration portals.',
      },
      {
        headingEn: 'Choosing One Test That Covers Your Entire UCAS / Direct Shortlist',
        bodyEn:
          'Before booking an exam sitting, build a five-row comparison across your shortlisted UK and Irish courses: (1) highest overall + individual Writing/Speaking sub-scores across your list, (2) whether any foundation backup requires a UKVI SELT, (3) whether online/at-home or One Skill Retake / MyBest results are excluded, (4) test-validity cutoff relative to September/January start, and (5) local test-centre seat availability.\n\nIn almost every multi-university UK + Ireland shortlist, an in-person test-centre sitting of IELTS Academic (or IELTS for UKVI if considering a foundation backup), TOEFL iBT, or PTE Academic offers the widest cross-institution compatibility — confirm on ielts.org, ets.org/toefl, pearsonpte.com, and each course page.',
      },
    ],
    faqs: [
      {
        questionEn: 'When do I need “IELTS for UKVI” (SELT) instead of standard “IELTS Academic”?',
        answerEn:
          'Below-degree UK pathway/foundation courses (RQF Level 3–5) normally require a UKVI-approved SELT (such as IELTS for UKVI or PTE Academic UKVI at an approved SELT centre), whereas track-record UK universities can usually self-assess standard IELTS Academic, TOEFL iBT, or PTE Academic for RQF Level 6+ degrees; verify on gov.uk/student-visa and your offer letter.',
      },
      {
        questionEn: 'Are TOEFL Home Edition, IELTS Online, or PTE Online accepted everywhere in the UK and Ireland?',
        answerEn:
          'No — many UK and Irish universities (and visa authorities) reject online/at-home sittings or MyBest combined scores, so verify physical test-centre requirements on every target university’s English page before booking.',
      },
      {
        questionEn: 'Can high-school English (like IGCSE, IB, or CBSE/ISC XII English) waive IELTS or TOEFL?',
        answerEn:
          'Several UK and Irish universities publish school-qualification English waivers (with grade and recency caps), though clinical courses and visa authorities in Ireland/UK may still require a listed language test; check both university and government visa pages.',
      },
      {
        questionEn: 'Why did I receive an English condition when my overall IELTS/TOEFL score met the course headline?',
        answerEn:
          'UK and Irish courses enforce minimum scores in every individual component (Reading, Writing, Listening, Speaking) in a single sitting — falling half a band short in Writing or Speaking triggers an English condition or pre-sessional offer.',
      },
    ],
  },

  'how-to-get-admission-in-university-of-strathclyde': {
    descriptionEn:
      'University of Strathclyde international admissions in Glasgow (strath.ac.uk): John Anderson city-centre campus, 4-year Scottish Honours & Year-2 direct entry, triple-accredited Strathclyde Business School, UCAS vs Pegasus direct PG, ISC pathways, CAS & Graduate visa.',
    sections: [
      {
        headingEn: 'John Anderson Campus in Central Glasgow & “Place of Useful Learning” Heritage',
        bodyEn:
          'Tracing its origins to Andersonian Institution roots in 1796 as “the place of useful learning”, the University of Strathclyde (strath.ac.uk) operates a single walkable city-centre precinct — the John Anderson Campus (including the Technology & Innovation Centre) — in central Glasgow, Scotland.\n\nTeaching and industrial research span four faculties: Engineering, Science, Humanities & Social Sciences, and the triple-accredited Strathclyde Business School (holding AACSB, AMBA, and EQUIS accreditation). Verify live module structures and entry standards on strath.ac.uk before applying.',
        bullets: [
          'Walkable John Anderson Campus + Technology & Innovation Centre in central Glasgow',
          'Four faculties: Engineering, Science, Humanities & Social Sciences, and Strathclyde Business School',
          'Strathclyde Business School holds AACSB, AMBA, and EQUIS triple accreditation',
          'Distinct public research university from the neighbouring University of Glasgow and Glasgow Caledonian University',
        ],
      },
      {
        headingEn: 'Four-Year Scottish Honours Structure, First-Year Breadth & Direct Year-2 Entry',
        bodyEn:
          'Like peer Scottish universities, Strathclyde’s standard Bachelor’s Honours degrees (BA, BSc, BEng) run for four years (five years for integrated Master’s such as MEng, MChem, or MPharm). In many BA and BSc degrees — particularly in Humanities & Social Sciences and Business — Year 1 lets students combine classes across multiple subjects before locking their single or joint Honours pathway at the end of Year 2.\n\nApplicants presenting high GCE A-Level, IB Higher Level, or equivalent advanced secondary qualifications matching Year-1 subject syllabi may apply for Direct Second-Year Entry on eligible degrees (reducing study to three years for Honours), subject to strict department approval.',
        bullets: [
          'Standard 4-year Scottish Honours model (5-year integrated MEng/MSci/MPharm)',
          'Multi-subject first-year curriculum flexibility across Business and Humanities & Social Sciences',
          'Direct Year-2 advanced entry available on selected courses for high A-Level / IB HL qualifiers (check course page)',
          'Budget 4 years of tuition, accommodation, and IHS unless admitted explicitly to Year 2',
        ],
      },
      {
        headingEn: 'Applying via UCAS (Undergraduate & PGDE) vs Direct Pegasus Online (Postgraduate)',
        bodyEn:
          'Full-time undergraduate applicants submit via UCAS (strath.ac.uk/studywithus/undergraduate/howtoapply/, institution code S78), observing the January Equal Consideration deadline.\n\nPostgraduate Taught (MSc, LLM, MBA) and Postgraduate Research applicants apply directly free of charge through Strathclyde’s online Pegasus application portal linked from each course page (strath.ac.uk/studywithus/postgraduatetaught/howtoapply/) — except Postgraduate Diploma in Education (PGDE) teacher-training tracks, which route through UCAS.',
        bullets: [
          'Undergraduate BA/BSc/BEng/MEng/MPharm: apply via UCAS (institution code S78)',
          'Postgraduate Taught (MSc/LLM/MBA): apply directly via Strathclyde’s online Pegasus portal on each course page',
          'PGDE Primary & Secondary teacher education: apply through UCAS rather than direct',
          'Submit postgraduate applications early where rolling course caps or scholarship deadlines apply',
        ],
      },
      {
        headingEn: 'Country-Specific Grade Tables & Strathclyde Business School Selection',
        bodyEn:
          'Strathclyde’s International Entry Requirements hub (strath.ac.uk/studywithus/internationalstudents/entryrequirements/) maps country-by-country secondary diplomas and bachelor’s GPAs/percentages against UK First-Class and 2:1 / 2:2 Honours tiers.\n\nWithin Strathclyde Business School and specialist Engineering MSc programmes, admissions selectors check quantitative subject prerequisites (for example calculus/statistics for Finance, Data Analytics, or Economics) alongside professional experience (mandatory for the Strathclyde MBA), personal statements, and academic references.',
        bullets: [
          'Consult country-specific UG and PG equivalence tables on strath.ac.uk/studywithus/internationalstudents/entryrequirements/',
          'Check UK 2:1 vs 2:2 Honours equivalence and quantitative module prerequisites per MSc',
          'Strathclyde MBA and executive tracks require documented managerial/post-graduation work experience',
          'Rely solely on Strathclyde’s current-entry course page rather than informal cutoff forums',
        ],
      },
      {
        headingEn: 'English Requirements, Pre-Sessional EAP & International Study Centre (ISC) Pathways',
        bodyEn:
          'Non-majority-English applicants submit IELTS Academic (commonly 6.5 overall with no band below 5.5 on standard courses, with higher bands in Law, Pharmacy, Speech & Language, or Teaching), PTE Academic, TOEFL iBT, or approved equivalents, or join Strathclyde’s summer Pre-Sessional English courses.\n\nApplicants whose secondary diploma (e.g. a 12-year school certificate without A-Levels/IB) or bachelor’s GPA requires an academic bridge can apply to the on-campus University of Strathclyde International Study Centre (isc.strath.ac.uk/how-to-apply) for Undergraduate Foundation, International Year One (BBA), or Pre-Masters programmes.',
        bullets: [
          'Check course-specific IELTS, TOEFL iBT, or PTE Academic overall and sub-band minimums on strath.ac.uk',
          'Undergraduate Foundation, International Year One & Pre-Masters pathways run at isc.strath.ac.uk (UKVI SELT rules may apply below degree level)',
          'Progression into the target Strathclyde degree requires meeting published ISC pass grades',
          'Account for additional ISC tuition and visa duration when comparing direct vs pathway routes',
        ],
      },
      {
        headingEn: 'CAS Deposit, ATAS (Where Applicable), UK Student Visa & Graduate Route',
        bodyEn:
          'International Postgraduate Taught offer-holders accept their unconditional offer, pay the required tuition deposit (and obtain a free UK Foreign, Commonwealth & Development Office ATAS certificate if studying a sensitive STEM/research CAH3 subject code listed on the offer), and complete CAS readiness checks to apply for a UK Student visa.\n\nUpon completing an eligible Strathclyde degree in the UK under Student visa compliance, graduates may examine the UK Graduate visa (gov.uk/graduate-visa). This is general information, not immigration advice — rules change frequently, so verify current Student visa and Graduate visa terms on gov.uk before acting.',
        bullets: [
          'Fulfil academic/English conditions, obtain ATAS if flagged on your STEM offer, and pay the CAS deposit to trigger CAS issuance',
          'Prepare UKVI Outside-London maintenance funds (Glasgow uses the Outside-London rate) + IHS on gov.uk',
          'Check current UK Graduate visa eligibility and post-study duration directly on gov.uk/graduate-visa',
          'Rules change frequently — verify immigration policy on official GOV.UK pages prior to applying',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does the University of Strathclyde differ from the University of Glasgow?',
        answerEn:
          'Strathclyde (strath.ac.uk) is a public technological research university on the John Anderson Campus in Glasgow’s city centre — home to large Engineering/Science faculties and the triple-accredited Strathclyde Business School — distinct from the ancient University of Glasgow in the city’s West End.',
      },
      {
        questionEn: 'Which Strathclyde courses use UCAS versus Strathclyde’s direct online portal?',
        answerEn:
          'Full-time undergraduate degrees and PGDE teacher-training courses apply through UCAS (code S78), whereas Postgraduate Taught (MSc, LLM, MBA) and PhD degrees apply directly through the Apply link on each course page at strath.ac.uk.',
      },
      {
        questionEn: 'Can A-Level or IB students enter Year 2 directly at Strathclyde?',
        answerEn:
          'Selected four-year Scottish Honours courses at Strathclyde offer Direct Second-Year Entry to applicants holding high A-Level, IB Higher Level, or equivalent subject grades matching Year-1 prerequisites; check the Year-2 entry tab on your exact course page.',
      },
      {
        questionEn: 'What makes Strathclyde Business School Master’s applications competitive?',
        answerEn:
          'Holding AACSB, AMBA, and EQUIS triple accreditation, Strathclyde Business School evaluates honours-degree equivalence alongside quantitative background (for Finance/Analytics), work experience (mandatory for MBA), references, and focused personal statements.',
      },
      {
        questionEn: 'Who should consider the University of Strathclyde International Study Centre (isc.strath.ac.uk)?',
        answerEn:
          'International students whose national secondary certificate requires a UK Foundation year (or whose bachelor’s result sits below direct MSc entry) can take Undergraduate Foundation, International Year One, or Pre-Masters pathways on campus via isc.strath.ac.uk.',
      },
      {
        questionEn: 'Does Glasgow count under London or Outside-London UK Student visa maintenance rules?',
        answerEn:
          'Glasgow sits in Scotland, so UKVI’s Outside-London 9-month monthly maintenance rate applies alongside UK Student visa and Graduate visa rules verified on gov.uk.',
      },
    ],
  },
};
