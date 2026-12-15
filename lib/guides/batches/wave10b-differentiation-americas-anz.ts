import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 10B Batch 3 (2026-12-06) — Institution- and jurisdiction-specific differentiation
 * for 26 untouched Americas & Australia/NZ guides (`usa` 10, `australia-nz` 10, `canada` 6)
 * resolving all same-region full-body Jaccard overlap pairs in the 0.39–0.41 band.
 *
 * Strictly preserves every verified fact, `sources[]`, section/FAQ `sourceUrls[]`,
 * `lastVerified`, exact section counts, `#anchor` IDs, and `audience` tags
 * (`contentUpdated: '2026-12-06'`).
 */
export const WAVE10B_AMERICAS_ANZ_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── USA (10 untouched guides) ──────────────────────────────────────────────
  'boise-state-university-admission-guide': {
    descriptionEn:
      'Boise State University admissions in Idaho’s capital: Micron Materials & Engineering, COBE Business, WUE/Treasure/Gem non-resident awards, Graduate College, and Bronco F-1 steps.',
    sections: [
      {
        headingEn: 'Boise River Academic Colleges, Micron Materials & Test-Optional Review',
        bodyEn:
          'Set along the greenbelt of the Boise River in downtown Boise, Idaho, Boise State University houses the College of Engineering (including the Micron School of Materials Science and Engineering plus Computer Science; boisestate.edu/coen/), the College of Business and Economics (boisestate.edu/cobe/), the College of Arts and Sciences (boisestate.edu/coas/), the College of Health Sciences, and the College of Education and Public Service.\n\nFirst-year Bronco applicants file either Boise State’s direct online form or the Common App on boisestate.edu/admissions/. SAT and ACT scores remain optional for undergraduate admission, while non-resident tuition-scholarship contenders must deliver both their application and transcripts before Boise State’s winter scholarship cutoff.',
      },
      {
        headingEn: 'Idaho Resident Rates, WUE / Treasure / Gem Discounts & Federal Aid',
        bodyEn:
          'Boise State’s Cost and Aid office (boisestate.edu/admissions/cost-aid/) separates Idaho resident tuition from out-of-state charges and screens timely non-resident freshmen automatically for Western Undergraduate Exchange (WUE), Treasure, and Gem non-resident fee reductions.\n\nIdaho residents combine the FAFSA (usa.gov/fafsa) with state Idaho Opportunity Scholarship applications, while eligible domestic students nationwide use the FAFSA for Pell Grants, federal Direct Loans, and Bronco institutional aid.',
      },
      {
        headingEn: 'Graduate College Doctoral, Master’s & Certificate Admissions',
        bodyEn:
          'Postgraduate study — spanning computing, materials science, biomedical engineering, geophysics, business, and the Doctor of Nursing Practice — runs through the Boise State Graduate College portal (boisestate.edu/graduatecollege/), where individual departments set transcript, reference, and graduate-assistantship deadlines.',
      },
      {
        headingEn: 'International Bronco Admissions: Five Accepted English Exams & SEVIS I-20',
        bodyEn:
          'Non-U.S. freshman and transfer candidates apply via International Admissions (boisestate.edu/global-international/apply/ia-international-first-year-admission/), providing official secondary/post-secondary transcripts alongside English proficiency from TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nOnce admitted, Broncos upload passport bio-pages and one-year non-resident financial proof for SEVIS Form I-20 issuance ahead of F-1 visa interviews. This summary is general educational guidance, not immigration advice — confirm active Boise State dates and federal F-1 rules on boisestate.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which five English exams satisfy Boise State’s international freshman requirement?',
        answerEn:
          'Boise State’s international first-year page (boisestate.edu/global-international/apply/ia-international-first-year-admission/) accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
      },
      {
        questionEn: 'Must first-year applicants submit SAT or ACT scores to Boise State?',
        answerEn:
          'No — Boise State evaluates freshman admission test-optionally, though applicants should check boisestate.edu/admissions/cost-aid/ for winter non-resident scholarship submission dates.',
      },
    ],
  },

  'mississippi-state-university-admission-guide': {
    descriptionEn:
      'Mississippi State University (MSU) admissions in Starkville & Meridian: Bagley Engineering, Forest Resources, Architecture, VMCAS Vet Med (DVM), Bulldog merit timelines, and F-1 I-20 steps.',
    sections: [
      {
        headingEn: 'Starkville Land-Grant Faculties, Bagley Engineering & Mississippi IHL Entry',
        bodyEn:
          'Anchored at Starkville / Mississippi State (with MSU-Meridian and Gulf Coast research centres; msstate.edu/academics), Mississippi State University (MSU) comprises the James Worth Bagley College of Engineering, Agriculture and Life Sciences, Forest Resources, Architecture, Art and Design, Arts & Sciences, Business, Education, the School of Nursing, and the College of Veterinary Medicine.\n\nIncoming freshmen submit MSU’s institutional application or the Common App (admissions.msstate.edu/apply/admission-process/freshman-admissions). Under Mississippi IHL college-preparatory GPA standards, general freshman admission does not mandate ACT/SAT scores, whereas competitive non-resident tuition waivers and freshman merit awards strongly weigh submitted ACT or SAT results.',
      },
      {
        headingEn: 'Mississippi In-State vs Out-of-State Cost Tables & General Scholarship Portal',
        bodyEn:
          'MSU’s Office of Student Financial Aid (sfa.msstate.edu/cost) publishes separate resident and non-resident cost-of-attendance budgets; admitted freshmen unlock competitive academic and non-resident tuition scholarships by filing MSU’s General Scholarship Application ahead of the autumn priority window.\n\nEligible U.S. students file the FAFSA (usa.gov/fafsa) for federal Pell/Direct aid and — for qualifying state residents — Mississippi Office of Student Financial Aid state grants.',
      },
      {
        headingEn: 'MSU Graduate School Research Degrees vs VMCAS Veterinary Medicine (DVM)',
        bodyEn:
          'Master’s, educational specialist, and PhD applicants across engineering, forestry, agriculture, computing, and sciences apply via the MSU Graduate School under departmental assistantship calendars, whereas Doctor of Veterinary Medicine (DVM) applicants file through the national VMCAS service and MSU’s College of Veterinary Medicine.',
      },
      {
        headingEn: 'International Bulldog Admissions: Three English Tests & International Services I-20',
        bodyEn:
          'Overseas undergraduate candidates apply through MSU International Admissions (admissions.msstate.edu/apply/admission-process/international), supplying evaluated secondary/university records plus English proficiency from TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted Bulldogs clear financial-sponsorship verification with MSU’s International Services Office to obtain SEVIS Form I-20 for consular F-1 appointments. General educational guidance only, not immigration advice — verify active Bulldog deadlines and SEVIS rules on admissions.msstate.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do ACT/SAT scores affect admission versus scholarships at Mississippi State?',
        answerEn:
          'Freshmen meeting Mississippi IHL college-preparatory GPA criteria can be admitted without test scores, but submitting ACT or SAT scores remains key for many MSU freshman and non-resident tuition scholarships (admissions.msstate.edu).',
      },
      {
        questionEn: 'Which English exams are listed on MSU’s international undergraduate page?',
        answerEn:
          'MSU’s international undergraduate checklist (admissions.msstate.edu/apply/admission-process/international) accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
      },
    ],
  },

  'north-dakota-state-university-admission-guide': {
    descriptionEn:
      'North Dakota State University (NDSU) Fargo admissions: NDUS rolling test-optional entry, Engineering/Ag/PharmD, Minnesota reciprocity + WUE/MSEP tuition tiers, Graduate School, and Bison F-1 steps.',
    sections: [
      {
        headingEn: 'Fargo Land-Grant Colleges, Architecture/Engineering & Rolling NDUS Entry',
        bodyEn:
          'Situated in Fargo on the North Dakota–Minnesota border, North Dakota State University (NDSU, ndsu.edu/academics) delivers programmes through the College of Engineering (housing Architecture, Construction, and Computer Science), Agriculture, Food Systems, and Natural Resources, Arts and Sciences, Business, and Health and Human Sciences (spanning Pharmacy, Nursing, and Public Health).\n\nFreshmen apply on a rolling, test-optional basis via ndsu.edu/admission/first-year, evaluated on high-school GPA and North Dakota University System (NDUS) core subject completion without mandatory ACT or SAT scores.',
      },
      {
        headingEn: 'Four-Tier Tuition Matrix: ND Resident, Minnesota Reciprocity, WUE/MSEP & Non-Resident',
        bodyEn:
          'NDSU’s tuition schedule (ndsu.edu/admission/cost-aid) is unusually structured across North Dakota resident rates, statutory Minnesota reciprocity rates, Western Undergraduate Exchange (WUE) and Midwest Student Exchange Program (MSEP) partner rates, and standard U.S. non-resident tuition.\n\nDomestic undergraduates file the FAFSA (usa.gov/fafsa) alongside NDSU’s scholarship deadlines to combine federal aid and North Dakota state grants with NDSU’s published GPA-tier and competitive freshman awards.',
      },
      {
        headingEn: 'NDSU Graduate School PhDs vs Professional PharmD & DNP Tracks',
        bodyEn:
          'Research master’s and PhD applicants in agricultural sciences, polymers/coatings, engineering, and computing apply through the NDSU Graduate School (ndsu.edu/graduate-school), while Doctor of Pharmacy (PharmD) and Doctor of Nursing Practice (DNP) applicants follow professional health-science progression criteria.',
      },
      {
        headingEn: 'International Bison Checklist: Four English Tests, NACES Rules & Form I-20',
        bodyEn:
          'Foreign undergraduate and graduate applicants submit files via ndsu.edu/international/apply, providing official academic records (or NACES credential evaluations where specified) and English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nVerified first-year bank statements support SEVIS Form I-20 issuance for F-1 student visa interviews. General orientation only, not immigration advice — confirm current NDSU document cutoffs and federal F-1 rules on ndsu.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does North Dakota State University require ACT or SAT scores for freshmen?',
        answerEn:
          'No — NDSU evaluates rolling first-year applications test-optionally on secondary GPA and NDUS core coursework (ndsu.edu/admission/first-year).',
      },
      {
        questionEn: 'Which four English tests are accepted for international admission at NDSU?',
        answerEn:
          'NDSU’s international application page (ndsu.edu/international/apply) accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
      },
    ],
  },

  'arkansas-state-university-admission-guide': {
    descriptionEn:
      'Arkansas State University (A-State) Jonesboro admissions: Associate-to-Doctoral ladders, Neil Griffin Business & Beck Sciences, Arkansas Academic Challenge & FAFSA aid, and Red Wolves F-1 steps.',
    sections: [
      {
        headingEn: 'Jonesboro Faculties, Neil Griffin Business, Beck Sciences & Associate/BS Entry',
        bodyEn:
          'Based in Jonesboro in northeastern Arkansas (astate.edu/academics/), Arkansas State University (A-State) confers associate, bachelor’s, and graduate credentials across the Neil Griffin College of Business, the Beck College of Sciences & Mathematics, Engineering & Computer Science, Agriculture, Nursing & Health Professions, Education & Behavioral Science, and Liberal Arts & Communication.\n\nIncoming freshmen and associate-degree entrants apply via A-State Undergraduate Admissions (astate.edu/admissions-and-aid/undergraduate-admissions/), submitting high-school transcripts and checking entry-term ACT/SAT placement and merit-tier rules.',
      },
      {
        headingEn: 'Arkansas Resident vs Out-of-State Schedules & Academic Challenge Aid',
        bodyEn:
          'A-State’s Tuition and Fees schedule (astate.edu/admissions-and-aid/tuition-and-fees/) distinguishes Arkansas in-state rates from out-of-state charges and pairs GPA/test-linked institutional scholarships with federal student aid.\n\nEligible domestic undergraduates complete the FAFSA (usa.gov/fafsa) for federal Pell Grants, Direct Loans, and — for qualifying state residents — lottery-funded Arkansas Academic Challenge Scholarships.',
      },
      {
        headingEn: 'A-State Graduate School, Specialist Degrees & Clinical Health Licensure Tracks',
        bodyEn:
          'Candidates pursuing master’s, Specialist in Education, research-doctorate, or clinical health degrees submit official collegiate transcripts, programme-specific entrance scores, and any nursing/therapy licensure prerequisites through A-State’s graduate admissions workflow.',
      },
      {
        headingEn: 'International Red Wolves: Four Language Tests, Financial Proof & Form I-20',
        bodyEn:
          'Non-U.S. undergraduate and postgraduate candidates apply through International Student Admission (astate.edu/admissions-and-aid/international-student-admission/) with official transcripts, passport ID, and scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, or PTE Academic.\n\nBank verification matching A-State’s published international budget precedes SEVIS Form I-20 release for F-1 visa interviews. This overview is general information, not immigration advice — verify current A-State checklists and federal F-1 rules on astate.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted by A-State International Student Admission?',
        answerEn:
          'Arkansas State University’s international admission page (astate.edu/admissions-and-aid/international-student-admission/) accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic.',
      },
      {
        questionEn: 'Does A-State award two-year associate degrees alongside four-year bachelor’s degrees?',
        answerEn:
          'Yes — A-State’s Jonesboro colleges confer associate, bachelor’s, master’s, specialist, research-doctorate, and professional degrees (astate.edu/academics/).',
      },
    ],
  },

  'new-mexico-state-university-admission-guide': {
    descriptionEn:
      'New Mexico State University (NMSU) Las Cruces admissions: HEST & Engineering colleges, NM Opportunity/Lottery & WUE/Texas 135-mile tuition waivers, 2-year branch articulation, Graduate School, and Aggie F-1 steps.',
    sections: [
      {
        headingEn: 'Las Cruces Flagship Colleges, HEST & Aggie GPA / ACT-SAT Entry',
        bodyEn:
          'Anchored in Las Cruces in southern New Mexico alongside two-year community campuses in Doña Ana, Alamogordo, and Grants (nmsu.edu/academics/index.html), New Mexico State University (NMSU) spans Engineering, Agricultural, Consumer and Environmental Sciences, Arts and Sciences, Business, and Health, Education and Social Transformation (HEST).\n\nFirst-time freshmen file on NMSU’s Aggie admissions portal (admissions.nmsu.edu/how-to-apply/first-time-freshmen/index.html), qualifying either via unweighted secondary GPA alone or via ACT/SAT thresholds.',
      },
      {
        headingEn: 'NM Opportunity & Lottery Tuition Coverage, WUE / Texas 135-Mile & Scholar Dollar$',
        bodyEn:
          'Under NMSU’s Pay for School framework (admissions.nmsu.edu/pay-for-school/), qualifying New Mexico residents meeting credit-hour rules access state-funded New Mexico Opportunity and Legislative Lottery Scholarships toward resident tuition, while out-of-state students compete for Western Undergraduate Exchange (WUE), Texas 135-mile radius, and non-resident tuition discounts.\n\nDomestic students submit both the FAFSA (usa.gov/fafsa) and NMSU’s Scholar Dollar$ application for federal and institutional awards.',
      },
      {
        headingEn: 'Two-Year Branch Articulation & NMSU Graduate School (gradschool.nmsu.edu)',
        bodyEn:
          'NMSU’s Doña Ana, Alamogordo, and Grants branch colleges offer open-access associate degrees and career certificates designed to transfer cleanly into Las Cruces bachelor’s majors, whereas master’s, MFA, EdD, DNP, and PhD candidates apply directly through the NMSU Graduate School (gradschool.nmsu.edu).',
      },
      {
        headingEn: 'International Aggies: Three English Exams, Original-Language Records & Form I-20',
        bodyEn:
          'Overseas undergraduate and graduate applicants upload original-language transcripts with certified English translations and English scores from TOEFL iBT, IELTS Academic, or the Duolingo English Test via admissions.nmsu.edu/how-to-apply/international/index.html.\n\nNMSU International Student & Scholar Services issues SEVIS Form I-20 once financial support is verified. General educational information only, not immigration advice — verify active Las Cruces deadlines and federal F-1 rules on admissions.nmsu.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which three English proficiency exams are listed on NMSU’s international page?',
        answerEn:
          'NMSU’s international admissions checklist (admissions.nmsu.edu/how-to-apply/international/index.html) accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
      },
      {
        questionEn: 'Which New Mexico state tuition programmes apply to eligible residents at NMSU?',
        answerEn:
          'Qualifying New Mexico residents verify credit-load and GPA continuation rules for the New Mexico Opportunity Scholarship and Legislative Lottery Scholarship on admissions.nmsu.edu/pay-for-school/.',
      },
    ],
  },

  'university-of-southern-maine-admission-guide': {
    descriptionEn:
      'University of Southern Maine (USM) admissions across Portland, Gorham & Lewiston-Auburn: Nursing/STEM & School of Music, fee-free UMS/Common App entry, NERSP tuition, graduate tracks, and Husky F-1 steps.',
    sections: [
      {
        headingEn: 'Tri-Campus Portland, Gorham & Lewiston-Auburn Colleges & Fee-Free Entry',
        bodyEn:
          'Spanning urban Portland, residential Gorham, and Lewiston-Auburn in southern Maine (catalog.usm.maine.edu, usm.maine.edu/academics/), the University of Southern Maine (USM) organises study across the College of Science, Technology, and Health (including Nursing and engineering/computer science), the College of Management and Human Service, and the College of Arts, Humanities, and Social Sciences (housing the Osher School of Music and teacher education).\n\nFreshmen and transfers apply with no application fee via the Common App or the University of Maine System portal (usm.maine.edu/office-of-admissions/) under test-optional review — noting extra prerequisites for Nursing and Music auditions.',
      },
      {
        headingEn: 'Maine Per-Credit Tuition, New England Regional Rates & Maine State Grant',
        bodyEn:
          'USM’s Costs and Financial Aid schedules (usm.maine.edu/prospective-students/costs-and-financial-aid/) price coursework per credit hour across Maine resident, New England Regional Student Program (NERSP), and out-of-state tiers, pairing freshman admission with automatic merit review.\n\nDomestic applicants file the FAFSA (usa.gov/fafsa) to unlock federal Pell/Direct aid, Maine State Grant support for eligible residents, and USM institutional scholarships.',
      },
      {
        headingEn: 'USM Graduate Masters, Certificates of Advanced Study & Doctoral Tracks',
        bodyEn:
          'Graduate applicants in MBA, Public Policy, Social Work, Counseling, Cybersecurity, Nursing, Certificates of Advanced Study, and doctoral programmes apply via USM Graduate Admissions (usm.maine.edu/academics/), checking individual catalog entries for GRE/GMAT waivers and clinical prerequisites.',
      },
      {
        headingEn: 'International Huskies: NACES Transcripts, Finances Declaration & SEVIS I-20',
        bodyEn:
          'International undergraduate and postgraduate candidates follow usm.maine.edu/prospective-students/international-students/, submitting official transcripts (with NACES course evaluations where requested), English-proficiency scores, passport ID, and USM’s declaration-of-finances packet.\n\nFinancially cleared admits receive SEVIS Form I-20 for F-1 visa processing. General orientation only, not immigration advice — verify live USM deadlines and SEVIS guidance on usm.maine.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which three Maine campuses host University of Southern Maine programmes?',
        answerEn:
          'USM delivers classes across urban Portland, residential Gorham, and Lewiston-Auburn alongside online offerings (usm.maine.edu/office-of-admissions/).',
      },
      {
        questionEn: 'Is there an undergraduate application fee at the University of Southern Maine?',
        answerEn:
          'USM accepts both the Common App and the University of Maine System application and publishes its no-application-fee / waiver terms on usm.maine.edu/office-of-admissions/.',
      },
    ],
  },

  'bowdoin-college-admission-guide': {
    descriptionEn:
      'Bowdoin College admissions in Brunswick, Maine: 1969 test-optional heritage, AB-only liberal arts + Schiller Coastal station, ED I/II & RD, need-blind no-loan aid for domestic & international Polar Bears, and F-1 steps.',
    sections: [
      {
        headingEn: 'Brunswick Residential Liberal Arts, Coastal Field Stations & 1969 Test-Optional Policy',
        bodyEn:
          'Set in coastal Brunswick, Maine — complemented by marine and ecological field stations at the Schiller Coastal Studies Center and Kent Island (bowdoin.edu/academics/index.html) — Bowdoin College teaches an exclusively undergraduate Bachelor of Arts curriculum across natural sciences, computer science (bowdoin.edu/computer-science/index.html), mathematics, Arctic and environmental studies, social sciences, humanities, and visual/performing arts.\n\nFirst-year candidates apply via the Common App, Coalition Application, or QuestBridge across Early Decision I, Early Decision II, and Regular Decision (bowdoin.edu/admissions/apply/index.html). A test-optional pioneer since 1969, Bowdoin considers SAT or ACT scores only when applicants elect to submit them.',
      },
      {
        headingEn: 'Unified Comprehensive Fee & No-Loan Need-Based Institutional Grants',
        bodyEn:
          'Bowdoin charges one residential comprehensive fee (tuition, housing, and dining; bowdoin.edu/admissions/costs-and-aid/index.html) regardless of state residency and meets 100% of calculated financial need with institutional grants and campus work — packaging zero student loans.\n\nDomestic aid applicants submit both the FAFSA (usa.gov/fafsa) and the CSS Profile with tax returns by their round’s financial-aid date.',
      },
      {
        headingEn: 'Bachelor of Arts-Only Mission, 3-2 / Dual-Degree Engineering & Spring Transfer Review',
        bodyEn:
          'Because Bowdoin operates no graduate schools and confers only the A.B. degree, undergraduates work directly with faculty in labs and coastal field stations; engineering-minded students can pair Bowdoin majors with partner dual-degree engineering pathways, while a small transfer cohort enters via spring review.',
      },
      {
        headingEn: 'International Polar Bears: Need-Blind Full-Need Aid, Four English Exams & I-20',
        bodyEn:
          'Distinctively among U.S. colleges, Bowdoin practises need-blind admission and meets full calculated need without loans for international first-year citizens on the same basis as U.S. citizens via the CSS Profile (bowdoin.edu/admissions/apply/international-students/index.html). Applicants educated outside English-medium secondary schools submit TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced.\n\nEnrolling Polar Bears work with Bowdoin’s International Student Advisor on SEVIS Form I-20 issuance for F-1 visas. General information only, not immigration advice — verify active deadlines on bowdoin.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Bowdoin College run master’s or doctoral degree programmes?',
        answerEn:
          'No — Bowdoin is an exclusively undergraduate residential college conferring the Bachelor of Arts degree (bowdoin.edu/academics/index.html).',
      },
      {
        questionEn: 'Which English exams are accepted by Bowdoin for applicants from non-English-medium schools?',
        answerEn:
          'Bowdoin’s international freshman page (bowdoin.edu/admissions/apply/international-students/index.html) accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced.',
      },
    ],
  },

  'delaware-state-university-admission-guide': {
    descriptionEn:
      'Delaware State University (DSU) Dover admissions: Aviation/Business, Agriculture/STEM & downtown Wesley Health campus, Delaware INSPIRE scholarship, Graduate/Extended Studies, and Hornet F-1 steps.',
    sections: [
      {
        headingEn: 'Dover HBCU Land-Grant Colleges, Aviation, Wesley Health & Coalition/DSU Entry',
        bodyEn:
          'Anchored on its main campus in Dover, Delaware — plus the downtown Dover Wesley health-sciences campus and Wilmington site (desu.edu/academics) — Delaware State University (DSU) organises degrees across Agriculture, Science & Technology, the College of Business (housing fleet-equipped Aviation programmes), Humanities, Education & Social Sciences, the Wesley College of Health & Behavioral Sciences, and the School of Graduate, Adult and Extended Studies.\n\nFreshmen and associate/transfer entrants apply via DSU’s undergraduate portal, the Common Black College Application, or the Coalition Application (desu.edu/admissions/undergraduate-students), checking DSU’s test-optional SAT/ACT placement and scholarship rules.',
      },
      {
        headingEn: 'Delaware In-State vs Out-of-State Schedules, INSPIRE Scholarship & FAFSA',
        bodyEn:
          'DSU’s Financial Aid office (desu.edu/admissions/financial-aid) sets separate Delaware resident and out-of-state tuition schedules, evaluating qualifying Delaware high-school graduates for state-supported INSPIRE scholarship terms.\n\nEligible U.S. citizens and permanent residents file the FAFSA (usa.gov/fafsa) by DSU priority dates for federal Pell Grants, Direct Loans, federal work-study, and Hornet institutional aid.',
      },
      {
        headingEn: 'School of Graduate, Adult & Extended Studies: Optics, Neuroscience & EdD/PhD',
        bodyEn:
          'Postgraduate candidates targeting master’s or doctoral degrees — including optics, neuroscience, applied chemistry, interdisciplinary applied mathematics, social work, business, and educational leadership — apply through DSU’s School of Graduate, Adult and Extended Studies with collegiate transcripts and faculty recommendations.',
      },
      {
        headingEn: 'International Hornets: Course-by-Course Evaluations, TOEFL/IELTS & SEVIS I-20',
        bodyEn:
          'International undergraduate candidates follow desu.edu/admissions/other-admissions-types/international-students, supplying course-by-course credential evaluations of non-U.S. transcripts and TOEFL iBT or IELTS Academic scores where required.\n\nAdmitted Hornets submit notarised affidavits of support and bank verification to obtain SEVIS Form I-20 for F-1 visa interviews. General educational orientation only, not immigration advice — verify current DSU requirements and federal F-1 rules on desu.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which English proficiency tests are listed on Delaware State University’s international page?',
        answerEn:
          'DSU’s international undergraduate checklist (desu.edu/admissions/other-admissions-types/international-students) lists TOEFL iBT and IELTS Academic where proof of English proficiency is required.',
      },
      {
        questionEn: 'Which academic division oversees master’s and PhD admissions at DSU?',
        answerEn:
          'Master’s and doctoral programmes at Delaware State University run through the School of Graduate, Adult and Extended Studies (desu.edu/academics).',
      },
    ],
  },

  'iowa-state-university-admission-guide': {
    descriptionEn:
      'Iowa State University (Ames) admissions: Iowa Regent Admission Index (RAI) vs test-optional review, Engineering/Ag/Design, upper-division differential tuition, VMCAS Vet Med (DVM), and Cyclone F-1 steps.',
    sections: [
      {
        headingEn: 'Ames Science & Technology Colleges & the Iowa Regent Admission Index (RAI)',
        bodyEn:
          'Based in Ames, Iowa (iastate.edu/academics), Iowa State University of Science and Technology spans Engineering, Agriculture and Life Sciences, Business, Design, Human Sciences, Liberal Arts and Sciences, the College of Veterinary Medicine, and the Graduate College.\n\nFirst-year candidates self-report high-school core coursework and grades on Iowa State’s direct application or the Common App (iastate.edu/admission-and-aid/admissions/first-year-students), qualifying either via the statutory Iowa Regent Admission Index (RAI) formula when submitting ACT/SAT scores or via Iowa State’s test-optional GPA-and-core-course review.',
      },
      {
        headingEn: 'Iowa Resident vs Non-Resident Rates, Upper-Division Differentials & OneApp',
        bodyEn:
          'Iowa State’s Tuition and Fees tables (iastate.edu/admission-and-aid/tuition-and-fees) distinguish Iowa resident and out-of-state base tuition and apply upper-division differential tuition in resource-intensive majors such as engineering, architecture, business, and computer science.\n\nDomestic undergraduates pair the FAFSA (usa.gov/fafsa) with Iowa State’s OneApp scholarship portal for federal aid, Iowa state grants, and Cyclone merit awards.',
      },
      {
        headingEn: 'Graduate College Research Degrees vs VMCAS Doctor of Veterinary Medicine (DVM)',
        bodyEn:
          'MS, MFA, and PhD applicants in engineering, agronomy, statistics, chemistry, and computing apply via the Iowa State Graduate College (iastate.edu/academics/graduate-college) by major-specific deadlines, whereas Doctor of Veterinary Medicine (DVM) applicants apply through VMCAS and Iowa State’s College of Veterinary Medicine.',
      },
      {
        headingEn: 'International Cyclones: Original-Language Academic Records, English Proof & I-20',
        bodyEn:
          'Non-U.S. undergraduate and graduate candidates follow iastate.edu/admission-and-aid/admissions/international-students, uploading official original-language academic records with English translations and satisfying Iowa State’s English-proficiency requirement.\n\nAdmitted F-1 Cyclones upload financial bank statements matching Iowa State’s international cost sheet to receive SEVIS Form I-20. General educational guidance only, not immigration advice — verify current Ames deadlines and SEVIS rules on iastate.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Iowa State’s Regent Admission Index (RAI) interact with test-optional entry?',
        answerEn:
          'First-year applicants may submit ACT/SAT scores for automatic Regent Admission Index (RAI) formula calculation or apply test-optionally for GPA and core-course review (iastate.edu/admission-and-aid/admissions/first-year-students).',
      },
      {
        questionEn: 'Do DVM and PhD applicants use the same application portal at Iowa State?',
        answerEn:
          'No — MS and PhD candidates apply through the Iowa State Graduate College (iastate.edu/academics/graduate-college), whereas Doctor of Veterinary Medicine (DVM) candidates apply via VMCAS.',
      },
    ],
  },

  'clemson-university-admission-guide': {
    descriptionEn:
      'Clemson University admissions beside Lake Hartwell, South Carolina: CECAS Engineering, Powers Business & Peeler Vet Med, SRAR + EA/RD via Clemson/Common App/Coalition, Palmetto/LIFE/HOPE aid, and Tiger F-1 steps.',
    sections: [
      {
        headingEn: 'Lake Hartwell Colleges, CECAS Engineering, SRAR & EA / RD Rounds',
        bodyEn:
          'Set on Lake Hartwell in Clemson, South Carolina — with automotive and graduate innovation campuses in Greenville and Charleston (clemson.edu/academics/) — Clemson University spans the College of Engineering, Computing and Applied Sciences (CECAS), the Wilbur O. and Ann Powers College of Business, Science, Agriculture/Forestry/Life Sciences, Architecture/Art/Construction, Behavioral/Social/Health Sciences (including Nursing), Arts & Humanities, Education, and the Harvey S. Peeler Jr. College of Veterinary Medicine.\n\nFreshmen apply across Early Action and Regular Decision via the Clemson application, Common App, or Coalition Application (clemson.edu/admissions/undergraduate-admissions/apply/first-year.html), completing the Self-Reported Academic Record (SRAR) and electing whether to submit SAT/ACT scores under Clemson’s test-optional policy.',
      },
      {
        headingEn: 'South Carolina Palmetto Fellows / LIFE / HOPE Grants & Out-of-State Aid',
        bodyEn:
          'Clemson’s Financial Aid office (clemson.edu/financial-aid/types-of-aid/) separates South Carolina in-state tuition from non-resident charges: qualifying South Carolina high-school graduates layer statutory Palmetto Fellows, LIFE, or HOPE state scholarships (with STEM enhancements where eligible), while out-of-state admits are reviewed for competitive recruiting scholarships.\n\nDomestic applicants submit the FAFSA (usa.gov/fafsa) by Clemson’s priority date.',
      },
      {
        headingEn: 'Clemson Graduate School (CU-ICAR / Bioengineering) & Peeler Veterinary Medicine',
        bodyEn:
          'MS, MArch, MBA, and PhD candidates across automotive engineering, bioengineering, computing, sciences, and architecture apply through the Clemson Graduate School (clemson.edu/graduate/), while veterinary candidates track the Harvey S. Peeler Jr. College of Veterinary Medicine admissions schedule.',
      },
      {
        headingEn: 'International Tigers: Three Accepted English Exams, Global Engagement & I-20',
        bodyEn:
          'International freshmen submit evaluated secondary/post-secondary credentials and prove English proficiency through TOEFL iBT, IELTS Academic, or the Duolingo English Test (clemson.edu/admissions/undergraduate-admissions/apply/international.html).\n\nAdmitted Tigers complete financial verification with Clemson’s Office of Global Engagement / International Services to receive SEVIS Form I-20 for F-1 interviews. General information only, not immigration advice — verify current Clemson dates and federal F-1 rules on clemson.edu and studyinthestates.dhs.gov.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which three undergraduate application portals does Clemson University accept?',
        answerEn:
          'First-year applicants can submit Clemson’s own online application, the Common App, or the Coalition Application alongside the SRAR (clemson.edu/admissions/undergraduate-admissions/apply/first-year.html).',
      },
      {
        questionEn: 'Which English proficiency tests are accepted for international freshmen at Clemson?',
        answerEn:
          'Clemson’s international undergraduate page (clemson.edu/admissions/undergraduate-admissions/apply/international.html) accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
      },
    ],
  },

  // ── Australia & New Zealand (10 untouched guides) ──────────────────────────
  'medical-imaging-and-radiography-degrees-in-australia-and-new-zealand': {
    descriptionEn:
      'Studying Diagnostic Radiography, Radiation Therapy & Nuclear Medicine in Australia and New Zealand: four-year clinical degrees, AHPRA MRPBA national exam vs NZMRTB registration, and intakes.',
    sections: [
      {
        headingEn: 'Three Statutory Divisions of Medical Radiation Practice',
        bodyEn:
          'Unlike physiotherapy, paramedicine, or speech pathology, medical radiation practice operates under radiation-licensing and national health-practitioner boards split into three distinct clinical divisions: diagnostic radiography (X-ray, CT, MRI, ultrasound/angiography imaging), radiation therapy (linear-accelerator oncology treatment planning and delivery), and nuclear medicine technology (radiopharmaceutical PET/SPECT imaging and radionuclide therapy).\n\nThis guide covers university education and practitioner registration only — never clinical advice — and earning the degree is legally distinct from gaining board registration.',
      },
      {
        headingEn: 'Four-Year Honours / Bachelor’s Entry & Early Division Selection',
        bodyEn:
          'Students normally enrol in an accredited four-year Bachelor of Medical Radiation Science / Medical Imaging / Radiation Therapy / Nuclear Medicine (or a two-year graduate-entry master’s where offered for science graduates). Because each division maps to a separate protected register division, you must pick diagnostic radiography, radiation therapy, or nuclear medicine upfront and verify division-specific board approval.\n\nClinical hospital console capacity caps international and domestic seats tightly, making early Semester-1 applications essential.',
        bullets: [
          'Three distinct protected divisions: Diagnostic Radiography, Radiation Therapy, and Nuclear Medicine Technology',
          'Standard route: 4-year accredited Honours/Bachelor’s named for that exact division (plus select graduate-entry master’s)',
          'Capped hospital imaging/oncology clinical seats — verify division accreditation before applying',
        ],
      },
      {
        headingEn: 'Radiation Physics, Cross-Sectional Anatomy & Hospital Console Placements',
        bodyEn:
          'Curricula blend radiation physics, dosimetry and radiation-protection law, cross-sectional CT/MRI anatomy, pathology, cannulation/patient care, and multi-block supervised clinical placements inside public/private hospital radiology, radiation-oncology, and nuclear-medicine suites.\n\nGraduates enter hospital imaging departments, private diagnostic networks, cancer centres, or vendor applications roles. While medical radiation roles appear on skilled-occupation schedules, no degree guarantees employment or migration.',
      },
      {
        headingEn: 'Australian Registration via AHPRA’s Medical Radiation Practice Board (MRPBA)',
        bodyEn:
          'Practising anywhere in Australia requires division-specific registration with the Medical Radiation Practice Board of Australia (medicalradiationpracticeboard.gov.au/Registration.aspx) via AHPRA. The Board maintains the approved-program list and administers the National Medical Radiation Practice Examination (medicalradiationpracticeboard.gov.au/Registration/National-MRP-exam.aspx) benchmarked against division capabilities.\n\nCompleting an MRPBA-approved Australian degree qualifies you to apply for registration subject to AHPRA English-language, criminal-history, recency, and insurance standards — check medicalradiationpracticeboard.gov.au directly.',
        bullets: [
          'Statutory Australian regulator: Medical Radiation Practice Board of Australia (MRPBA) under AHPRA',
          'Division-specific registration + National MRP Examination capabilities framework',
          'Separate post-graduation AHPRA application covering English, criminal-history, and insurance standards',
        ],
      },
      {
        headingEn: 'New Zealand Registration & APC via the NZ MRT Board (mrtboard.org.nz)',
        bodyEn:
          'Under New Zealand’s Health Practitioners Competence Assurance Act, practitioners register in their scope of practice with the New Zealand Medical Radiation Technologists Board (mrtboard.org.nz) and maintain a current Annual Practising Certificate (APC).\n\nGraduates of NZMRTB-accredited New Zealand qualifications apply directly upon completion, overseas-qualified applicants undergo individual NZMRTB Equivalence assessment, and registered Australian/NZ practitioners may use Trans-Tasman Mutual Recognition subject to scope alignment.',
      },
      {
        headingEn: 'Verifying Approved Course Lists & Separate Skilled-Migration Rules',
        bodyEn:
          'Cross-check your exact campus and division title on medicalradiationpracticeboard.gov.au or mrtboard.org.nz before accepting any offer, and compare simulation suites, clinical placement travel costs, and immunisation clearances.\n\nAny skilled-occupation or post-study visa planning sits entirely under the Australian Department of Home Affairs or Immigration New Zealand rather than universities. This is general information, not immigration advice — verify live visa rules officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'How do Diagnostic Radiography, Radiation Therapy, and Nuclear Medicine differ?',
        answerEn:
          'Diagnostic radiographers acquire X-ray/CT/MRI images for diagnosis, radiation therapists plan and deliver external-beam cancer therapy, and nuclear medicine technologists administer radiopharmaceuticals for PET/SPECT scans; each requires its own accredited degree track.',
      },
      {
        questionEn: 'Which statutory boards register radiography graduates in Australia and New Zealand?',
        answerEn:
          'In Australia, the Medical Radiation Practice Board of Australia (medicalradiationpracticeboard.gov.au) via AHPRA; in New Zealand, the New Zealand Medical Radiation Technologists Board (mrtboard.org.nz) with an Annual Practising Certificate.',
      },
      {
        questionEn: 'Are graduates registered automatically upon finishing their university degree?',
        answerEn:
          'No — after completing an approved qualification, graduates lodge a separate registration application meeting board English, fitness-to-practise, and (where applicable under MRPBA rules) national-exam standards.',
      },
      {
        questionEn: 'Why do radiography courses close earlier than general science degrees?',
        answerEn:
          'Accredited medical radiation cohorts are capped by supervised hospital radiology and oncology placement capacity; check university deadlines and board approved-program lists early.',
      },
      {
        questionEn: 'Does studying medical imaging guarantee post-study work or permanent residence?',
        answerEn:
          'No. Although medical radiation occupations feature on skilled lists, visa and migration rules change under government authority. General information only, not immigration advice — verify on official Home Affairs or Immigration New Zealand sites.',
      },
    ],
  },

  'approved-english-tests-list-subclass-500-and-nz-student-visa': {
    descriptionEn:
      'Immigration-approved English tests for Australia’s Subclass 500 Student visa vs New Zealand’s NZQA-recognised tertiary table: secure test-centre rules, TOEFL iBT Australia option, and pre-booking checks.',
    sections: [
      {
        headingEn: 'Immigration Test Instruments Override University Admission Lists',
        bodyEn:
          'Winning an unconditional university offer with an alternative language test does not guarantee visa acceptance if that test or sitting mode is absent from the immigration authority’s legislative instrument.\n\nThis guide separates Australia’s Home Affairs Subclass 500 approved-test schedule from New Zealand’s NZQA/INZ tertiary outcomes — strictly as general factual information, not immigration advice. Re-check the live government pages linked below before paying any test fee.',
      },
      {
        headingEn: 'Australia Subclass 500: Eight Approved Tests & Secure-Centre Mandates',
        bodyEn:
          'Australia’s Department of Home Affairs and Study Australia (immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language, studyaustralia.gov.au/en/plan-your-move/language-testing-organisations) publish the approved tests for Student visa (subclass 500) evidence — covering IELTS Academic and General Training (including eligible One Skill Retake rules), PTE Academic, TOEFL iBT, Cambridge C1 Advanced, OET, plus LANGUAGECERT Academic, CELPIP General, and Michigan English Test (MET) from the dates specified by Home Affairs.\n\nCritically, Home Affairs rejects every online/at-home remote-proctored edition (such as IELTS Online, TOEFL Home Edition, PTE Online, OET@Home) and requires selecting the dedicated Australia TOEFL iBT option at a secure test centre.',
        bullets: [
          'IELTS Academic & IELTS General Training (in-centre)',
          'PTE Academic (in-centre)',
          'TOEFL iBT — must book the dedicated Australia test-centre option within valid Home Affairs date windows',
          'Cambridge C1 Advanced & Occupational English Test (OET, in-centre)',
          'LANGUAGECERT Academic, CELPIP General & Michigan English Test (MET) — check Home Affairs effective test-date rules',
          'Zero remote/at-home sittings accepted for Australian visa purposes — verify live scores on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'New Zealand Student Visas: NZQA Table Outcomes & Provider Confirmation',
        bodyEn:
          'Rather than enforcing a separate blanket immigration cut-off on every degree applicant, Immigration New Zealand (immigration.govt.nz) largely relies on your NZQA Category 1/approved tertiary provider verifying English readiness against New Zealand Qualifications Authority Rule 18 internationally recognised tests (www2.nzqa.govt.nz/tertiary/english-language-entry-requirements-for-international-students/).\n\nEstablished NZQA-listed benchmarks include IELTS Academic, TOEFL iBT, PTE Academic, and Cambridge qualifications — though NZQA periodically suspends or amends specific test editions when test-makers change formats, so verify both NZQA’s active table and your provider’s offer conditions.',
      },
      {
        headingEn: 'Why University Offer Pages List Tests That Fail Visa Checks',
        bodyEn:
          'Several Australian and New Zealand institutions accept Duolingo English Test, remote at-home sittings, or internal institutional placement tests to satisfy academic admission for passport holders who are exempt from submitting separate visa English evidence.\n\nIf Home Affairs’ Document Checklist Tool (or INZ/NZQA rules for your nationality and provider category) requires visa-stage English evidence, an admission-only test cannot be used for the visa.',
      },
      {
        headingEn: 'Five-Point Pre-Booking Verification Routine',
        bodyEn:
          'Run five checks on official government pages before paying an exam fee:',
        bullets: [
          'Confirm the test brand AND effective sitting-date window on immi.homeaffairs.gov.au or www2.nzqa.govt.nz',
          'Book an in-person proctored test centre (never an at-home/online edition for Subclass 500) and select TOEFL’s Australia option if applicable',
          'Take the higher of the visa threshold and your university course’s overall/sub-band requirement',
          'Check Home Affairs / NZQA score-validity recency windows relative to visa lodgement',
          'Re-confirm right before booking, as legislative English-test instruments are updated periodically',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'If my Australian university accepts an online or Duolingo test, will Home Affairs accept it for Subclass 500?',
        answerEn:
          'Not if Home Affairs asks you for English-test evidence: Home Affairs rejects all at-home/online English tests and accepts only tests listed in its legislative instrument (immi.homeaffairs.gov.au).',
      },
      {
        questionEn: 'What special rule applies when booking TOEFL iBT for Australia?',
        answerEn:
          'Applicants using TOEFL iBT for Australian visa purposes must sit the test in an approved test centre within valid Home Affairs date windows and select the dedicated TOEFL iBT for Australia option; confirm current rules on studyaustralia.gov.au and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'How do Immigration New Zealand and NZQA coordinate English test rules?',
        answerEn:
          'For tertiary study, providers verify applicant English against NZQA’s internationally recognised English proficiency outcomes table (www2.nzqa.govt.nz) alongside Immigration New Zealand rules (immigration.govt.nz).',
      },
      {
        questionEn: 'Are remote-proctored English exams accepted for Australian student visas?',
        answerEn:
          'No — Home Affairs explicitly excludes completely online/at-home English tests for visa purposes; verify NZQA’s current delivery-mode rules separately before booking for New Zealand.',
      },
    ],
  },

  'pte-academic-for-australia-and-new-zealand-guide': {
    descriptionEn:
      'Pearson PTE Academic guide for Australia & New Zealand university admission and visas: single-sitting computer-based headset delivery, GSE 10–90 scoring, Home Affairs vs PTE Online distinction, and booking.',
    sections: [
      {
        headingEn: 'Single-Sitting Computer-Based Format & GSE 10–90 Scoring',
        bodyEn:
          'Pearson Test of English Academic (PTE Academic, pearsonpte.com) evaluates Speaking & Writing (combined), Reading, and Listening in one continuous computer session at an authorised Pearson VUE/PTE test centre — using headset microphone capture and Pearson’s automated scoring engine calibrated with human quality oversight rather than a live speaking room.\n\nScore reports display an overall Global Scale of English (10–90) score alongside individual communicative skill scores for Listening, Reading, Speaking, and Writing.',
        bullets: [
          'Delivered in one continuous computer-based sitting at a secure Pearson test centre',
          'Integrated tasks (such as Read Aloud, Repeat Sentence, Describe Image, Summarize Spoken Text) score multiple skills simultaneously',
          'Reported on Pearson’s 10–90 Global Scale of English across all four communicative skills',
        ],
      },
      {
        headingEn: 'Acceptance Across Australian & New Zealand Universities and Visa Streams',
        bodyEn:
          'PTE Academic (in-centre) is widely accepted across Australian universities, TAFE/CRICOS colleges, New Zealand’s eight universities plus Institutes of Technology and Polytechnics (ITPs) and Private Training Establishments (PTEs), Australia’s Department of Home Affairs (immi.homeaffairs.gov.au), and New Zealand’s NZQA tertiary English table (adjacent to Immigration New Zealand, immigration.govt.nz).\n\nCritically, distinguish secure test-centre **PTE Academic** from **PTE Academic Online** (remote-proctored at home, which is NOT valid for Australian visas) and check whether health-registration boards impose single-sitting or two-sitting combining rules.',
      },
      {
        headingEn: 'Course-Level Communicative Sub-Scores vs Visa Thresholds',
        bodyEn:
          'Required PTE Academic scores split across three independent gatekeepers: standard bachelor’s/master’s admission (commonly an overall score plus a floor in every communicative skill), accredited health/teaching/law degrees (which enforce noticeably higher Speaking/Listening/Writing floors), and Department of Home Affairs Subclass 500 or 485 minimums.\n\nBecause both university faculties and Home Affairs revise PTE concordances over time, verify live overall and per-skill numbers directly on your target .edu.au / .ac.nz course page and immi.homeaffairs.gov.au.',
        bullets: [
          'Check both the overall 10–90 score AND minimum floor in all four communicative skills',
          'Nursing, medicine, teaching, and allied-health boards often mandate higher PTE sub-scores than general admission',
          'Verify current Home Affairs Subclass 500 / 485 PTE minimums directly on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Test-Centre Booking, Passport Match & Digital Score Sending on pearsonpte.com',
        bodyEn:
          'Create a myPTE account on pearsonpte.com using the exact name and passport details you will present at biometric check-in, book an authorised in-person test centre, and assign score-report access digitally to your target universities and Home Affairs / INZ.\n\nWhile PTE Academic typically releases digital scorecards within days, technical or security reviews can extend turnaround — leave buffer weeks before Confirmation of Enrolment (CoE) or visa deadlines.',
      },
      {
        headingEn: 'Deciding Between PTE Academic, IELTS Academic & TOEFL iBT',
        bodyEn:
          'Test-takers who prefer typing essays and speaking into a headset with integrated cross-skill tasks often favour PTE Academic, whereas others prefer IELTS’s human examiner interview or non-integrated item types.\n\nConfirm that your target faculty, any professional accrediting board, and your visa stream all accept in-centre PTE Academic before booking on pearsonpte.com.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do Australian and New Zealand universities accept PTE Academic?',
        answerEn:
          'Yes — in-centre PTE Academic (pearsonpte.com) is widely accepted across Australian and New Zealand universities, though applicants must check course-specific overall and sub-skill minimums on official admissions pages.',
      },
      {
        questionEn: 'Why are fixed PTE Academic cut-off numbers not hard-coded in this guide?',
        answerEn:
          'Universities, health/teaching regulators, and Australia’s Department of Home Affairs adjust PTE score concordances periodically; always check live figures on your university course page and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Does PTE Academic Online count for the Australian Student visa (subclass 500)?',
        answerEn:
          'No. Only in-person test-centre PTE Academic is accepted by Australia’s Department of Home Affairs (immi.homeaffairs.gov.au); remote at-home PTE Academic Online is excluded. General information only, not immigration advice.',
      },
      {
        questionEn: 'What is the main format difference between PTE Academic and IELTS Academic?',
        answerEn:
          'PTE Academic records spoken responses via headset in a single computer session using automated + human-calibrated GSE 10–90 scoring (with integrated multi-skill items), whereas IELTS pairs separate skill papers with a live human Speaking examiner.',
      },
    ],
  },

  'subclass-485-post-higher-education-work-stream-guide': {
    descriptionEn:
      'Australia’s Temporary Graduate visa (subclass 485) Post-Higher Education Work stream: CRICOS bachelor’s/master’s/PhD Australian Study Requirement, age & English settings, and Home Affairs verification. Not immigration advice.',
    sections: [
      {
        headingEn: 'Purpose of the Post-Higher Education Work Stream (Subclass 485)',
        bodyEn:
          'Inside Australia’s Temporary Graduate visa (subclass 485), the Post-Higher Education Work stream (formerly the Post-Study Work stream; immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work) grants eligible recent graduates of Australian Bachelor’s, Master’s (Coursework or Research), and Doctoral (PhD) degrees temporary full-time work and stay rights — distinct from the trade/diploma-linked Post-Vocational Education Work stream.\n\nBecause stream titles, age ceilings, and stay lengths have been amended by the Australian Government, verify every live setting on immi.homeaffairs.gov.au.',
        bullets: [
          'Built specifically for graduates of eligible Australian Bachelor’s, Master’s, and PhD degrees (not standalone VET diplomas)',
          'Grants temporary post-graduation stay and work rights — never automatic permanent residence',
          'Replaces the former Post-Study Work label under updated Home Affairs stream rules',
        ],
      },
      {
        headingEn: 'CRICOS Registration (cricos.education.gov.au) & the Australian Study Requirement',
        bodyEn:
          'Qualifying degrees must be registered on the Commonwealth Register of Institutions and Courses for Overseas Students (CRICOS, cricos.education.gov.au) and satisfy Home Affairs’ Australian Study Requirement — including minimum registered CRICOS weeks, onshore study duration in English while holding an eligible Student visa, and excludes standalone Graduate Certificates/Graduate Diplomas except under narrow transitional/regional rules.\n\nVerify your exact CRICOS course code and credit-exemption (RPL) impact before shortening a degree below the minimum study threshold.',
      },
      {
        headingEn: 'Age Caps, Raised 485 English Threshold, Six-Month Filing Clock & AFP Checks',
        bodyEn:
          'Home Affairs enforces strict lodgement gates on the Post-Higher Education Work stream: an upper age limit at application (with distinct settings for Research Master’s/PhD or specified passport groups), valid Subclass 485 English-test scores within Home Affairs’ shortened recency window, lodging within the strict post-completion timeframe (measured from your official completion letter date, not graduation ceremony), Australian Federal Police check evidence, and OVHC health insurance.\n\nBecause exact age numbers and test thresholds change by ministerial instrument, read the live Eligibility tab on immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work.',
        bullets: [
          'Eligible CRICOS-registered Bachelor’s, Master’s, or PhD meeting the Australian Study Requirement',
          'Within Home Affairs’ current maximum age cap for your degree level / passport category',
          'Valid in-centre English test meeting Subclass 485’s specific score and validity-window rule',
          'Lodged strictly within Home Affairs’ post-course-completion deadline while holding an eligible visa',
          'Evidence of AFP national police check application and Overseas Visitor Health Cover (OVHC)',
        ],
      },
      {
        headingEn: 'Qualification-Tiered Stay Lengths, Regional Second-Stream Rules & Next Steps',
        bodyEn:
          'Grant length scales by degree level (Bachelor’s/Honours vs Master’s by Coursework vs Master’s by Research vs PhD, plus bilateral treaty settings), and graduates who studied and lived in a designated regional area may investigate the separate Second Post-Higher Education Work stream on Study Australia (studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/temporary-graduate-visa-subclass-485).\n\nSubclass 485 is strictly temporary; skilled migration is an independent points/employer-sponsored process. This page provides general information, not immigration advice — verify everything on immi.homeaffairs.gov.au.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which qualifications fit the Post-Higher Education Work stream vs Post-Vocational?',
        answerEn:
          'The Post-Higher Education Work stream covers eligible CRICOS-registered Australian Bachelor’s, Master’s, and PhD degrees, whereas trade/diploma qualifications aligned to the MLTSSL fall under the Post-Vocational Education Work stream; check immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Can Recognition of Prior Learning (credit exemptions) affect Subclass 485 eligibility?',
        answerEn:
          'Yes — credit exemptions that reduce your onshore CRICOS study below Home Affairs’ Australian Study Requirement minimum duration can affect eligibility; verify CRICOS weeks on cricos.education.gov.au and immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Why should I check the Subclass 485 age cap and completion-letter date carefully?',
        answerEn:
          'Home Affairs applies strict maximum age limits (varying by degree level/category) and counts the filing window from the official course-completion date rather than your graduation ceremony; verify live rules on immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'Does holding a Subclass 485 visa lead automatically to Australian permanent residency?',
        answerEn:
          'No. Subclass 485 is a temporary post-study visa; permanent skilled visas have separate occupation, skills-assessment, and points/sponsorship rules. General information only, not immigration advice.',
      },
    ],
  },

  'studying-in-canberra-student-guide': {
    descriptionEn:
      'Studying in Canberra (Australian Capital Territory): ANU & University of Canberra, UAC vs direct CoE entry, ACT designated-regional migration status, campus accommodation, and light-rail student life.',
    sections: [
      {
        headingEn: 'Australia’s Bush Capital & Planned University City in the ACT',
        bodyEn:
          'Set around Lake Burley Griffin inside the Australian Capital Territory (ACT; studyaustralia.gov.au/en/life-in-australia/locations-in-australia/australian-capital-territory-canberra), Canberra is Australia’s planned national capital — pairing federal research agencies, national museums/archives, and embassies with a compact, cycle-friendly layout quite unlike Auckland or sprawling coastal metros.\n\nVerify live course catalogues, prerequisites, and tuition directly on each Canberra institution’s official .edu.au pages.',
      },
      {
        headingEn: 'ANU, University of Canberra (UC) & ACT Registered Providers',
        bodyEn:
          'Higher education in the ACT is anchored by two public universities with complementary missions: the Australian National University (ANU, study.anu.edu.au/apply/international-applications), a Group of Eight research-intensive national university in Acton, and the University of Canberra (UC, canberra.edu.au/future-students/apply-to-uc/international-student-applications), an applied, work-integrated-learning university in Bruce — alongside Canberra vocational and pathway providers listed on studyaustralia.gov.au.',
        bullets: [
          'Australian National University (ANU, Acton) — research-intensive national university',
          'University of Canberra (UC, Bruce) — career-focused degrees with embedded placements',
          'CRICOS-registered vocational and pathway colleges across the ACT (studyaustralia.gov.au)',
        ],
      },
      {
        headingEn: 'Academic Ranks, English Benchmarks & UC College Pathway Diplomas',
        bodyEn:
          'Direct bachelor’s and master’s admission weighs senior-secondary ranks or undergraduate GPAs alongside approved English test scores (and subject prerequisites, portfolios, or research supervision where applicable); meeting minimum published scores does not assure selection in capped cohorts.\n\nApplicants needing academic or English bridging can examine pathway diplomas, foundation studies, or ELICOS blocks such as University of Canberra College (UCC) — check progression GPA rules on study.anu.edu.au and canberra.edu.au.',
        bullets: [
          'Direct entry via senior-secondary / bachelor’s equivalence + approved English proficiency scores',
          'Foundation and diploma-to-degree bridges (including University of Canberra College, UCC)',
          'Verify course-specific maths/science prerequisites and intake caps on ANU and UC pages',
        ],
      },
      {
        headingEn: 'Direct University Portals vs UAC & Confirmation of Enrolment (CoE)',
        bodyEn:
          'Most international applicants file directly on ANU’s or UC’s international portal, though certain onshore/IB school-leaver categories apply through the NSW/ACT Universities Admissions Centre (UAC) as specified on study.anu.edu.au.\n\nAccepting a full offer and paying the initial deposit + OSHC triggers your electronic Confirmation of Enrolment (CoE) for Student visa (subclass 500) lodgement.',
        bullets: [
          'Check study.anu.edu.au and canberra.edu.au for direct international portal vs UAC routing',
          'Electronic Confirmation of Enrolment (CoE) issued upon offer acceptance and deposit clearance',
          'Confirm Semester 1 (February) and Semester 2 (July) closing dates per faculty',
        ],
      },
      {
        headingEn: 'How the ACT’s Designated Regional Area Classification Works',
        bodyEn:
          'Under Department of Home Affairs regional migration schedules (immi.homeaffairs.gov.au/visas/working-in-australia/regional-migration/eligible-regional-areas), the entire Australian Capital Territory — including Canberra — sits inside the "Cities and Major Regional Centres" designated regional category, which can affect eligibility for regional Second Subclass 485 study extensions and regional points/state nomination tracks.\n\nPostcode classifications and migration settings change by federal/ACT instrument. This is general information, not immigration advice — verify live rules on immi.homeaffairs.gov.au before making study decisions.',
        bullets: [
          'All ACT postcodes currently fall within Home Affairs’ designated regional area schedule',
          'Relevant to regional post-study work extensions and ACT regional skilled-migration settings',
          'Subject to government amendment — verify directly on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Acton / Bruce Campus Residences, Purpose-Built Housing & Share Rentals',
        bodyEn:
          'Study Australia notes Canberra’s high per-capita supply of on-campus halls, residential colleges, and purpose-built student accommodation across Acton, Civic, Belconnen, and Bruce — check ANU and UC accommodation pages early for application cut-offs and any first-year room-offer policy.\n\nWhen budgeting private share-houses, factor Canberra’s crisp winter heating costs, four-week rental bonds, and Study Australia cost-of-living benchmarks.',
      },
      {
        headingEn: 'Transport Canberra Light Rail/Buses, Campus Support & Visa Work Conditions',
        bodyEn:
          'Transport Canberra connects Gungahlin, Civic (ANU), and suburban hubs via light rail, rapid bus corridors, and extensive bike paths (check tertiary MyWay+ student concession rules on arrival), while ANU and UC run dedicated international orientation, wellbeing, and careers teams.\n\nRespect Subclass 500 attendance and fortnightly work-hour conditions set by the Department of Home Affairs — verify live rules officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which public universities are headquartered in Canberra?',
        answerEn:
          'Canberra’s primary public universities are the Australian National University (study.anu.edu.au) in Acton and the University of Canberra (canberra.edu.au) in Bruce, alongside ACT vocational/pathway providers on studyaustralia.gov.au.',
      },
      {
        questionEn: 'Does Canberra count as a designated regional area for Australian visas?',
        answerEn:
          'Yes — the Department of Home Affairs lists the ACT under its designated regional areas (immi.homeaffairs.gov.au/visas/working-in-australia/regional-migration/eligible-regional-areas). Rules change; verify officially — not immigration advice.',
      },
      {
        questionEn: 'Do international students apply to ANU and UC directly or via UAC?',
        answerEn:
          'Most offshore international applicants apply directly via study.anu.edu.au or canberra.edu.au, while specific onshore Year-12 / IB cohorts use UAC; check your qualification’s exact route before applying.',
      },
      {
        questionEn: 'Where do I check ANU and University of Canberra English score minimums?',
        answerEn:
          'Both universities publish course-grouped English policies (and pathway options such as UC College) on their official websites; check live scores directly as bands vary by degree.',
      },
      {
        questionEn: 'What upfront housing costs should Canberra students budget for?',
        answerEn:
          'Alongside semester tuition and OSHC, budget for residence deposits or private rental bonds, advance rent, and winter utilities using Study Australia and ANU/UC cost guides.',
      },
      {
        questionEn: 'Where are Canberra student-visa work-hour rules published?',
        answerEn:
          'Fortnightly term-time work caps and break entitlements for Subclass 500 holders are governed federally by the Department of Home Affairs (immi.homeaffairs.gov.au) — verify current limits there.',
      },
    ],
  },

  'entry-requirements-for-new-zealand-universities': {
    descriptionEn:
      'Admission requirements across New Zealand’s eight public universities: University Entrance (UE) international equivalence, IELTS/TOEFL/PTE course bands, competitive vs open-entry programmes, and Otago/Study with NZ checks.',
    sections: [
      {
        headingEn: 'Decentralised Autonomy Across New Zealand’s Eight Universities',
        bodyEn:
          'New Zealand’s eight public universities — introduced on studywithnewzealand.govt.nz (and exemplified by institutional portals such as otago.ac.nz/international) — set admission standards independently rather than operating a single national UCAS/CAO clearinghouse.\n\nEvery application rests on three pillars: equivalent academic standing, programme-level English proficiency, and verified identity/academic records — all confirmed on the specific .ac.nz degree page.',
      },
      {
        headingEn: 'Overseas University Entrance (UE) Equivalence & Competitive Selection Majors',
        bodyEn:
          'At bachelor’s level, each New Zealand university publishes country-by-country equivalence tables mapping overseas senior-secondary credentials (such as IB, A-Levels, CBSE/ISC, US high school + SAT/AP, or foundation certificates) against New Zealand University Entrance (UE), plus calculus/physics/chemistry prerequisites for engineering, health sciences, or commerce.\n\nAt postgraduate level (Graduate Diploma, Honours, PGDip, Master’s, PhD), departments assess your recognised bachelor’s GPA (often a B / B+ equivalent) and cognate major depth.',
        bullets: [
          'Bachelor’s entry: country-specific secondary equivalence to NZ University Entrance + subject prerequisites',
          'Limited-entry health, engineering, architecture, and law years rank applicants above minimum UE',
          'Postgraduate entry: recognised bachelor’s/honours GPA, cognate coursework, and PhD supervisor fit',
        ],
      },
      {
        headingEn: 'Undergraduate vs Postgraduate English-Proficiency Thresholds',
        bodyEn:
          'Applicants educated outside recognised English-medium pathways submit official scores from accepted tests — typically IELTS Academic, TOEFL iBT, PTE Academic, or Cambridge C1/C2 — where postgraduate degrees, teacher education, nursing, and health sciences enforce higher overall and sub-band floors than standard bachelor’s entry.\n\nUniversities also operate English-for-Academic-Purposes pathway certificates that bridge directly into degree study without re-sitting external exams; check each .ac.nz English policy.',
      },
      {
        headingEn: 'Certified Transcripts, Grading Scales & Research / Portfolio Supplements',
        bodyEn:
          'Unlike a generic visa document checklist, university admissions portals focus on certified original-language academic transcripts and completion certificates (with official English translations and grading-scale legends), passport bio-pages, and — only where a specialist degree asks — design/music portfolios, clinical declarations, CVs, or PhD research proposals.',
      },
      {
        headingEn: 'Confirming Semester 1 (Feb) & Semester 2 (Jul) Rules on Official .ac.nz Pages',
        bodyEn:
          'Use studywithnewzealand.govt.nz to compare New Zealand’s eight universities across Auckland, Hamilton, Palmerston North, Wellington, Christchurch, Lincoln, and Dunedin (such as otago.ac.nz/international), then read the binding entry tab on each target .ac.nz programme page before lodging your free or low-fee direct online application.',
      },
    ],
    faqs: [
      {
        questionEn: 'Do all eight New Zealand universities use identical international grade cut-offs?',
        answerEn:
          'No — while all eight benchmark bachelor’s readiness against New Zealand University Entrance equivalence, each university publishes its own country-by-country score table and competitive-major rank thresholds.',
      },
      {
        questionEn: 'Which English tests are accepted for New Zealand university admission?',
        answerEn:
          'IELTS Academic, TOEFL iBT, PTE Academic, and Cambridge English qualifications are widely accepted alongside university pathway certificates, with exact overall and sub-band minimums set per .ac.nz course.',
      },
      {
        questionEn: 'Do I need an external NZQA International Qualification Assessment (IQA) to apply to a New Zealand university?',
        answerEn:
          'Most New Zealand universities assess overseas school and bachelor’s transcripts in-house using their own country tables (though teacher-registration or select regulated courses may specify NZQA assessment); confirm on your university’s admissions page.',
      },
      {
        questionEn: 'Are recommendation letters or essays required for New Zealand bachelor’s degrees?',
        answerEn:
          'Standard undergraduate BA/BSc/BCom degrees generally decide on academic transcripts and English scores alone, whereas fine arts, clinical health, coursework/research master’s, and PhDs add portfolios, references, or proposals.',
      },
    ],
  },

  'student-visa-working-hours-australia-and-new-zealand': {
    descriptionEn:
      'Comparing student-visa work-hour rules in Australia (Subclass 500 fortnightly cap) and New Zealand (INZ weekly cap & eligible study rules): term time vs scheduled breaks, Masters by Research/PhD distinctions, and official checks.',
    sections: [
      {
        headingEn: 'Separate Statutory Frameworks: Home Affairs (AU) vs Immigration New Zealand (NZ)',
        bodyEn:
          'Although Australia and New Zealand sit side by side, part-time work rights on a student visa are governed by two unrelated immigration laws — Visa Condition 8105 under Australia’s Department of Home Affairs (immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500) versus visa-label work conditions issued by Immigration New Zealand (immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/).\n\nThis comparison explains structural differences as general educational information, never immigration advice — verify your exact visa grant letter and live government rules before starting any job.',
      },
      {
        headingEn: 'Australia (Subclass 500): Rolling Fortnightly Cap & Research-Degree Distinction',
        bodyEn:
          'Under Australian Student visa (subclass 500) work conditions, work cannot begin until your registered course has officially commenced in Australia, and in-session work is measured across a rolling 14-day **fortnight** rather than a single 7-day week — with uncapped hours during officially scheduled course breaks (and distinct work settings for Master’s by Research and Doctoral students once commenced).\n\nBecause the Australian Government has adjusted the fortnightly hour cap across recent policy cycles, verify the exact live fortnightly number on immi.homeaffairs.gov.au.',
        bullets: [
          'Visa stream: Australian Student visa (subclass 500) — no work before course commencement',
          'Unit of measurement: rolling 14-day fortnightly hour limit while your course is in session',
          'Scheduled course breaks (and commenced Master’s by Research / PhD streams) follow distinct Home Affairs rules',
          'Check the exact current fortnightly hour cap on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'New Zealand Student Visas: Weekly Cap, Eligible Full-Time Courses & Self-Employment Ban',
        bodyEn:
          'In New Zealand, part-time work rights are not automatic on every short course: Immigration New Zealand grants in-study work rights only to eligible full-time tertiary/pathway categories, measures term-time work **per week** (with full-time holiday work rights restricted to qualifying multi-semester/credit durations, and unlimited hours for Master’s by Research and PhD students), and prohibits self-employment / independent contracting on a student visa.\n\nRead the exact work clause printed on your New Zealand eVisa alongside immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/.',
        bullets: [
          'Regulator: Immigration New Zealand (INZ) — granted only on qualifying full-time study programmes',
          'Unit of measurement: weekly hour cap during term (distinct holiday rules by course length/credits)',
          'Important restriction: INZ student-visa work rules prohibit self-employment / running a business',
          'Read your personal eVisa conditions and verify live caps on immigration.govt.nz',
        ],
      },
      {
        headingEn: 'Why Fortnightly vs Weekly Counting Traps Unwary Students',
        bodyEn:
          'Working uneven shifts across two consecutive weeks behaves differently under a 14-day rolling fortnight (Australia) than under a strict 7-day week (New Zealand), and contractor/gig-delivery apps that classify workers as self-employed ABN/sole-trader contractors trigger specific compliance issues in New Zealand.\n\nNever budget tuition or rent around part-time wages — breaching visa work conditions risks visa cancellation in either country.',
      },
      {
        headingEn: 'Compliance Checklist Before Accepting Any Shift',
        bodyEn:
          'Before clocking your first hour, confirm that your course has officially started, inspect your visa grant notice (VEVO in Australia; eVisa in New Zealand), track every roster shift in writing, and verify current caps on immi.homeaffairs.gov.au or immigration.govt.nz. General information only, not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does Australia measure student-visa working hours on Subclass 500?',
        answerEn:
          'Australia measures in-session student work across a rolling 14-day fortnight (starting only after course commencement), with unrestricted hours during scheduled breaks; confirm the current fortnightly cap on immi.homeaffairs.gov.au.',
      },
      {
        questionEn: 'How does New Zealand measure student-visa working hours — and is self-employment allowed?',
        answerEn:
          'Eligible New Zealand student-visa holders have a weekly hour limit during term (with holiday rights tied to course length/credits, and unlimited hours for research master’s/PhDs), and cannot work as self-employed contractors; verify on immigration.govt.nz.',
      },
      {
        questionEn: 'Why can’t I apply Australia’s fortnightly rule to a New Zealand student visa?',
        answerEn:
          'Australia counts rolling two-week fortnights under Home Affairs rules whereas New Zealand counts individual weeks and restricts self-employment under INZ rules — treat the two systems completely separately.',
      },
      {
        questionEn: 'Does every short English or pathway student visa include work rights?',
        answerEn:
          'Not automatically, especially in New Zealand where INZ ties work rights to course level, full-time credit load, and provider category; always read your own visa grant letter. General information, not immigration advice.',
      },
    ],
  },

  'environmental-science-and-sustainability-courses-australia-new-zealand': {
    descriptionEn:
      'Studying Environmental Science, Ecology & Sustainability in Australia (AQF) and New Zealand (NZQF): Reef/bushfire/alpine field labs, GIS & EIA skills, science vs policy streams, and career paths.',
    sections: [
      {
        headingEn: 'Biophysical Ecology, Earth Systems & Sustainability Policy Scope',
        bodyEn:
          'Distinct from commercial forestry, commercial fisheries, or agribusiness production degrees, Environmental Science and Sustainability programmes investigate terrestrial, marine, atmospheric, and freshwater ecosystems alongside anthropogenic pollution, climate adaptation, and decarbonisation governance.\n\nAcross Australian and New Zealand campuses, lectures pair wet-chemistry/soil labs with multi-day coastal, reef, arid-zone, temperate-rainforest, or alpine field camps.',
        bullets: [
          'Biophysical core: ecosystem ecology, hydrology, soil/water chemistry, climatology, and spatial GIS',
          'Sustainability & governance strand: environmental law, ESG/carbon accounting, circular economy, and planning',
          'Mandatory residential field camps, catchment monitoring, and lab instrumentation',
          'Compare major tracks directly on official .edu.au and .ac.nz course handbooks',
        ],
      },
      {
        headingEn: 'AQF (aqf.edu.au) vs NZQF (nzqa.govt.nz) Bachelor’s, Honours & Master’s Formats',
        bodyEn:
          'In Australia (under the Australian Qualifications Framework, aqf.edu.au, searchable via studyaustralia.gov.au), students choose three-year Bachelor of Environmental Science / BSc degrees, optional fourth-year research Honours, or four-year Bachelor of Environmental Management / Engineering combinations.\n\nIn New Zealand (under the NZQF via nzqa.govt.nz and studywithnewzealand.govt.nz), three-year BSc or Bachelor of Environmental Planning/Management degrees progress into BSc (Hons) or 120–180-point Master of Environmental Science / Management programmes — often incorporating Mātauranga Māori and Resource Management frameworks.',
      },
      {
        headingEn: 'Technical Toolkit: ArcGIS/QGIS, Remote Sensing, R Biometrics & EIA',
        bodyEn:
          'Employers and research agencies look for concrete analytical tools inside your transcript: satellite remote sensing and GIS spatial modelling, R/Python ecological statistics, water/soil contaminant sampling, flora/fauna biodiversity surveying, statutory Environmental Impact Assessment (EIA), and life-cycle greenhouse-gas accounting.',
        bullets: [
          'GIS spatial mapping, LiDAR/satellite remote sensing, and R statistical modelling',
          'Water, air, soil, and ecological field-sampling protocols',
          'Statutory Environmental Impact Assessment (EIA) and contaminated-site auditing',
          'Corporate ESG reporting, carbon accounting, and stakeholder consultation',
        ],
      },
      {
        headingEn: 'Consulting, Catchment Agencies, Conservation & Corporate Climate Roles',
        bodyEn:
          'Graduates enter environmental and engineering consultancies (EIA, mine-site rehabilitation, ecology surveys), state/regional catchment and EPA regulators, Department of Conservation / national-parks science, renewable-energy permitting, and corporate sustainability teams.\n\nNo university course guarantees a job or salary band; check whether professional bodies (such as EIANZ Certified Environmental Practitioner pathways) align with your chosen major.',
      },
      {
        headingEn: 'Matching Campus Ecosystems & Quantitative vs Policy Depth',
        bodyEn:
          'Decide first whether you want chemistry/hydrology/quantitative ecology (which favours BSc tracks with stronger chemistry and statistics) or planning/policy/ESG management, and inspect each university’s field-station geography — tropical marine/reef in Queensland, bushfire/urban catchments in south-eastern Australia, or alpine/coastal/geothermal landscapes across Aotearoa New Zealand.',
      },
    ],
    faqs: [
      {
        questionEn: 'How does a Bachelor of Environmental Science differ from Environmental Management?',
        answerEn:
          'Environmental Science leans heavier into chemistry, hydrology, ecology, and quantitative field/lab measurement, while Environmental Management and Sustainability lean deeper into planning law, EIA policy, and corporate/catchment governance.',
      },
      {
        questionEn: 'Do Australian and New Zealand environmental degrees include residential fieldwork?',
        answerEn:
          'Yes — most accredited AQF and NZQF programmes build multi-day coastal, catchment, forest, or arid-zone field intensives and GIS labs directly into core units; check any extra field-trip levies on the course page.',
      },
      {
        questionEn: 'Are senior-school Chemistry or Mathematics required for entry?',
        answerEn:
          'Quantitative BSc Environmental Science majors frequently require or assume senior Mathematics and Chemistry/Biology, whereas sustainability/policy majors may have broader prerequisites; confirm on each .edu.au or .ac.nz page.',
      },
      {
        questionEn: 'Do environmental science roles appear on Australian or New Zealand skilled-migration lists?',
        answerEn:
          'Certain environmental scientist/consultant classifications have appeared on government occupation lists, but migration settings change frequently. General information only, not immigration advice — verify live lists on immi.homeaffairs.gov.au and immigration.govt.nz.',
      },
    ],
  },

  'best-courses-to-study-in-australia': {
    descriptionEn:
      'Evaluating popular CRICOS study fields in Australia (studyaustralia.gov.au): engineering, computing, AHPRA health, CPA/CA business, sciences, and teaching — accreditation checks and Subclass 500 basics.',
    sections: [
      {
        headingEn: 'Why "Top Australian Course" Blogs Go Stale — and How to Evaluate Fields Properly',
        bodyEn:
          'No single Australian degree suits every student: state labour markets (NSW, Victoria, Queensland, WA, SA, ACT, Tasmania, NT), professional accreditation rules, and migration occupation lists shift continuously — distinct from New Zealand’s smaller unitary system.\n\nThis guide maps high-enrolment Australian study clusters on studyaustralia.gov.au and highlights the Australian statutory accreditation checks that actually matter, without making salary, job, or PR promises.',
      },
      {
        headingEn: 'Six High-Enrolment Study Clusters Across Australian Universities',
        bodyEn:
          'Across Australia’s 40+ universities (searchable on studyaustralia.gov.au), international bachelor’s and master’s enrolments concentrate in six broad academic clusters — several tied to Australian professional accrediting bodies:',
        bullets: [
          'Engineering & Infrastructure (civil, mining, electrical, renewable, mechanical — check Engineers Australia Washington/Sydney Accord status)',
          'Computing, Cybersecurity, Data Science & AI (check Australian Computer Society, ACS, accreditation)',
          'Nursing, Medicine & Allied Health (check AHPRA National Board / ANMAC / AMC approved-program lists)',
          'Accounting, Finance, Business Analytics & Management (check CPA Australia / CA ANZ foundational unit coverage)',
          'Biological, Agricultural, Marine & Environmental Sciences',
          'Initial Teacher Education, Architecture, Design & Social Work (check AITSL state teacher / AASW accreditation)',
        ],
      },
      {
        headingEn: 'Four-Step Australian Shortlisting Filter: Accreditation, CRICOS Weeks & City Costs',
        bodyEn:
          'Evaluate specific CRICOS course codes backwards from your professional goal: confirm statutory Australian accreditation if the profession is regulated, verify registered CRICOS weeks (critical if a 2-year Australian Study Requirement matters later), compare Work-Integrated Learning (WIL) clinical/industry placements, and weigh Sydney/Melbourne living budgets against Adelaide, Perth, Brisbane, Gold Coast, Canberra, Hobart, or regional campuses.',
        bullets: [
          'Verify Australian professional-body accreditation (EA, ACS, AHPRA, CPA/CA ANZ, AITSL, AASW) before enrolling',
          'Check full-time CRICOS duration, Semester 1/2/Trimester intakes, and clinical/industry placement hours',
          'Compare total multi-year tuition + OSHC + city rent across capital and regional Australian campuses',
          'Match senior-school Mathematics/Science prerequisites or cognate bachelor’s rules',
        ],
      },
      {
        headingEn: 'Academic Equivalence & Australian Course / Visa English Thresholds',
        bodyEn:
          'Australian .edu.au course pages publish country-specific secondary-school or bachelor’s GPA thresholds alongside accepted in-centre English exams (IELTS Academic, PTE Academic, TOEFL iBT Australia option, C1 Advanced, OET for health).\n\nNote that nursing, initial teacher education, social work, and clinical degrees enforce substantially stricter overall and per-band English scores than standard commerce or IT courses — verify on the official .edu.au page.',
      },
      {
        headingEn: 'Study Australia Search, CoE / OSHC & Subclass 500 Student Visa Verification',
        bodyEn:
          'Cross-check every provider and course on the Australian Government’s Study Australia portal (studyaustralia.gov.au) rather than commercial ranking aggregators. Enrolling onshore requires an electronic Confirmation of Enrolment (CoE), Overseas Student Health Cover (OSHC), and a Department of Home Affairs Student visa (subclass 500; immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500).\n\nThis overview is general educational guidance, not immigration advice — verify financial-capacity, Genuine Student, and English rules on immi.homeaffairs.gov.au.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does any Australian university degree guarantee high pay or immediate employment?',
        answerEn:
          'No — graduate employment depends on Australian accreditation, communication skills, work rights, state economic cycles, and individual performance; verify graduate-support resources directly on .edu.au sites.',
      },
      {
        questionEn: 'Should I pick an Australian course solely from a skilled-migration list?',
        answerEn:
          'Caution is essential: Australian skilled-occupation lists and points thresholds can change while you are mid-degree, and study never guarantees permanent residence. Verify migration policy on immi.homeaffairs.gov.au — not immigration advice.',
      },
      {
        questionEn: 'Which Australian accreditation bodies should I check for Engineering, IT, or Nursing?',
        answerEn:
          'Check Engineers Australia for engineering degrees, the Australian Computer Society (ACS) for ICT degrees, and the relevant AHPRA National Board (such as NMBA/ANMAC for nursing) before accepting an offer.',
      },
      {
        questionEn: 'Which official Australian Government portals list registered courses and student visas?',
        answerEn:
          'Use studyaustralia.gov.au (and individual .edu.au university websites) for registered courses and immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500 for Student visa rules.',
      },
    ],
  },

  'subclass-491-skilled-work-regional-visa-guide': {
    descriptionEn:
      'Australia’s Skilled Work Regional (Provisional) visa (subclass 491) explained: SkillSelect points + state/territory or regional-family sponsorship, regional residence conditions, and Subclass 191 PR pathway. Not immigration advice.',
    sections: [
      {
        headingEn: 'Role of the Points-Tested Provisional Subclass 491 Visa',
        bodyEn:
          'Unlike direct permanent skilled visas (subclasses 189/190) or temporary graduate visas (subclass 485), the Skilled Work Regional (Provisional) visa (subclass 491; immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491) is a points-tested provisional skilled visa requiring holders to live, work, and study exclusively in designated regional areas of Australia before qualifying to apply for permanent residence.\n\nThis guide summarises the statutory Home Affairs structure as general information only — never immigration advice.',
      },
      {
        headingEn: 'Two Nomination Streams: State / Territory Government vs Regional Family Sponsor',
        bodyEn:
          'Before lodging a Subclass 491 visa application, candidates submit a SkillSelect Expression of Interest (EOI) backed by a valid skills assessment for an eligible skilled occupation and secure an invitation under one of two sponsorship tracks: nomination by an Australian state or territory government agency (each running its own regional occupation list, onshore residency/employment rules, and ROI matrix) OR sponsorship by an eligible relative usually resident in a designated regional area.',
        bullets: [
          'Stream 1: Nomination by an Australian state or territory government (state-specific regional criteria apply)',
          'Stream 2: Sponsorship by an eligible relative residing in a designated regional postcode',
          'Both streams require a positive skills assessment, age/English eligibility, and a formal SkillSelect invitation',
        ],
      },
      {
        headingEn: 'Designated Regional Postcode Conditions & Compliance Reporting',
        bodyEn:
          'Subclass 491 is granted for a provisional multi-year term (verify the current validity period on immi.homeaffairs.gov.au) subject to mandatory regional visa conditions: primary and secondary visa holders must live, work, and study only inside postcodes classified by the Department of Home Affairs as designated regional areas (which currently exclude Sydney, Melbourne, and Brisbane, while covering other capitals/regions per federal instrument) and report address/employer changes when required.',
        bullets: [
          'Provisional (non-permanent) grant subject to strict regional residence, work, and study conditions',
          'Designated regional postcodes are defined exclusively by Home Affairs legislative instrument',
          'Compliance checks apply when later transitioning to permanent residence — verify conditions officially',
        ],
      },
      {
        headingEn: 'Transitioning from Subclass 491 to Permanent Residence (Subclass 191)',
        bodyEn:
          'Permanent residence from a Subclass 491 runs through the dedicated Permanent Residence (Skilled Regional) visa (subclass 191; immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191).\n\nApplicants must have held their eligible regional provisional visa for the statutory qualifying years, complied strictly with all regional residence/work/study conditions, and submitted Australian Taxation Office (ATO) Notices of Assessment meeting Subclass 191 rules — holding a 491 never guarantees PR automatically.',
        bullets: [
          'Dedicated PR transition route: Permanent Residence (Skilled Regional) visa (subclass 191)',
          'Requires holding the 491 for the statutory qualifying period, regional condition compliance, and ATO tax-assessment evidence',
          'Verify current Subclass 191 tax-year and income/assessment clauses directly on immi.homeaffairs.gov.au',
        ],
      },
      {
        headingEn: 'Checking SkillSelect Points, State Portals & Official Home Affairs Rules',
        bodyEn:
          'Graduating from an Australian university — even on a regional campus — does not automatically generate a state nomination or SkillSelect invitation.\n\nConsult immi.homeaffairs.gov.au for the Subclass 491 points table, eligible occupation lists, and Subclass 191 rules, alongside individual state/territory migration portals (and consider a MARA-registered migration agent for personal advice). This page is general information, not immigration advice.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does a Subclass 491 grant give immediate Australian permanent residency?',
        answerEn:
          'No — Subclass 491 is a provisional (temporary) regional skilled visa; holders apply separately for permanent residence via Subclass 191 after satisfying the qualifying residence period, regional compliance, and ATO assessment rules (immi.homeaffairs.gov.au).',
      },
      {
        questionEn: 'How do state nomination and family sponsorship differ on Subclass 491?',
        answerEn:
          'State/territory nomination follows each jurisdiction’s own regional occupation list and residency/work rules, whereas family sponsorship requires an eligible relative living in a designated regional area under Home Affairs’ occupation list; both require a SkillSelect invitation.',
      },
      {
        questionEn: 'Which permanent visa follows Subclass 491?',
        answerEn:
          'Eligible Subclass 491 holders transition via the Permanent Residence (Skilled Regional) visa (subclass 191; immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191) once all statutory conditions are met.',
      },
      {
        questionEn: 'Does meeting the minimum SkillSelect points floor guarantee a Subclass 491 invitation?',
        answerEn:
          'No. SkillSelect invitation rounds and state-nomination selections are competitive and vary by occupation ceiling and points rank. General information only, not immigration advice — verify on immi.homeaffairs.gov.au.',
      },
    ],
  },

  // ── Canada (6 untouched guides) ────────────────────────────────────────────
  'computer-science-in-canada': {
    descriptionEn:
      'Studying undergraduate Computer Science (BSc / BCS) in Canada: algorithms & systems core, Waterloo/U of T/UBC models, April 2026 IRCC co-op work-placement rule, direct vs gateway admission, and Job Bank checks.',
    sections: [
      {
        headingEn: 'Algorithms, Systems & Specialisations in Canadian BSc / BCS Degrees',
        bodyEn:
          'Canadian undergraduate Computer Science programmes — conferred as a Bachelor of Computer Science (BCS / BCompSc), Bachelor of Science (BSc), or Waterloo’s Bachelor of Mathematics / BCS — build from discrete mathematics, linear algebra, data structures, algorithms, operating systems, compilers, and databases into upper-year tracks in artificial intelligence, cybersecurity, graphics, distributed systems, and human-computer interaction (distinct from post-bachelor data-science master’s or MBA degrees).\n\nInspect credit structures directly in each university’s academic calendar.',
      },
      {
        headingEn: 'Waterloo Co-op, Toronto / UBC Research & Nationwide CS Faculties',
        bodyEn:
          'While strong accredited CS departments operate across every Canadian province, applicants frequently examine the University of Waterloo (uwaterloo.ca) for its alternating multi-term co-op Computing ecosystem alongside research-intensive faculties at the University of Toronto and the University of British Columbia (UBC).\n\nTreat external subject league tables from QS or Times Higher Education (THE) as attributed methodology snapshots rather than substitutes for comparing co-op sequences, class sizes, and tuition.',
        bullets: [
          'University of Waterloo (uwaterloo.ca) — alternating study-and-paid-work co-op computing structure',
          'University of Toronto & UBC — large research-led computer science departments with second-year/stream gates',
          'Public universities coast to coast offer strong CS degrees with lower admission cut-offs or tuition',
        ],
      },
      {
        headingEn: 'Alternating Co-op Work Terms & IRCC’s April 1, 2026 Work-Placement Rule',
        bodyEn:
          'Paid 4-, 8-, 12-, or 16-month co-operative education (co-op) or internship streams are a hallmark of Canadian CS education, extending a four-year honours degree toward five years while funding living costs and building production engineering experience.\n\nUnder Immigration, Refugees and Citizenship Canada updates effective April 1, 2026 (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html), post-secondary international students holding a valid study permit no longer need a separate co-op/intern work permit for mandatory program work placements provided they meet IRCC’s stated conditions (secondary-school students still need one). This is general information, not immigration advice — verify current IRCC rules on canada.ca.',
      },
      {
        headingEn: 'Senior Calculus Prerequisites, Direct vs Post-Year-1 Entry & English Proof',
        bodyEn:
          'Competitive CS faculties weigh Grade 12 Calculus / Advanced Functions heavily (plus supplemental profiles or math contests at select schools) and admit either **directly from high school** into the CS major or into a **first-year science/math gateway** where Year-2 CS declaration depends on hitting strict first-year university CS/calculus GPAs.\n\nNon-exempt international applicants submit IELTS Academic, TOEFL iBT, Duolingo English Test, or PTE Academic scores per university rules.',
      },
      {
        headingEn: 'Software, Systems & Security Careers — Verifying Context on Job Bank',
        bodyEn:
          'Graduates enter software engineering, cloud/systems infrastructure, cybersecurity, machine-learning engineering, product engineering, or MSc/PhD research across Canadian and global employers — though hiring cycles fluctuate and no CS degree or co-op stream guarantees employment or compensation.\n\nConsult the Government of Canada’s Job Bank (jobbank.gc.ca) for neutral regional labour-market data.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does co-op extend the duration of a four-year Canadian Computer Science degree?',
        answerEn:
          'Typically yes — alternating four to six paid co-op work terms with academic semesters commonly extends a four-year Honours CS degree to roughly four-and-a-half or five years; check your university’s co-op sequence chart.',
      },
      {
        questionEn: 'Why check direct-entry vs second-year CS declaration before accepting an offer?',
        answerEn:
          'Some Canadian universities admit freshmen directly into Computer Science, while others admit into general first-year Science/Math and filter entry into the CS major on competitive Year-1 university grades — confirm which model applies on the official admissions page.',
      },
      {
        questionEn: 'Do post-secondary international CS co-op students still need a separate co-op work permit?',
        answerEn:
          'As of April 1, 2026, IRCC states on canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/intern.html that post-secondary study-permit holders no longer require a separate co-op/intern work permit for required program placements when meeting IRCC’s conditions. General information only, not immigration advice — verify on canada.ca.',
      },
      {
        questionEn: 'Does graduating with a Canadian CS degree guarantee a software job?',
        answerEn:
          'No — tech hiring depends on coding depth, co-op/project experience, interview performance, and economic conditions; review neutral occupational profiles on jobbank.gc.ca.',
      },
    ],
  },

  'studying-economics-in-canada': {
    descriptionEn:
      'Studying undergraduate Economics in Canada (BA / BSc): General vs Honours/Specialist quantitative tracks, calculus & econometrics rigour, Math/CS/Finance joint majors, and Job Bank / IRCC checks.',
    sections: [
      {
        headingEn: 'BA vs BSc Economics & General Major vs Honours / Specialist Streams',
        bodyEn:
          'Unlike qualitative political-science or international-relations degrees, Canadian university Economics departments (across Universities Canada members, univcan.ca/about-universities-canada/our-members/) structure undergraduate pathways by mathematical intensity — offering three- or four-year Major BA tracks alongside rigorous four-year Honours or "Specialist" BA/BSc tracks and optional paid co-op streams.\n\nCompleting the Honours/Specialist mathematical micro, macro, and econometrics sequence is the standard prerequisite for Canadian MA Economics admissions.',
        bullets: [
          'General / Major BA Economics — applied policy, intermediate micro/macro theory, and broad electives',
          'Honours / Specialist BA or BSc Economics — calculus-heavy advanced micro/macro and econometrics for MA entry',
          'Co-op Economics — alternating academic semesters with paid government, bank, or consulting work terms',
          'Verify stream titles and Year-2 progression GPAs in each university’s official calendar',
        ],
      },
      {
        headingEn: 'Calculus, Linear Algebra & Econometrics Demands Across Upper Years',
        bodyEn:
          'First-year principles courses use graphs and algebra, but second- through fourth-year Canadian Economics pivots sharply into multivariable calculus, constrained optimisation, matrix linear algebra, probability theory, and statistical econometrics (using R, Stata, or Python).\n\nCheck Grade 12 Calculus prerequisites before applying, and see whether the department separates applied-policy math tracks from mathematical-economics honours.',
        bullets: [
          'Year 1–2 gateway: differential/integral calculus and introductory probability & statistics',
          'Years 3–4 core: mathematical micro/macro modelling and regression/time-series econometrics',
          'Honours/Specialist tracks demand substantially stronger math preparation than general BA tracks',
          'Confirm exact Grade 12 math course codes in the target faculty’s admissions calendar',
        ],
      },
      {
        headingEn: 'High-Value Joint Honours: Economics + Mathematics, CS, Statistics or Finance',
        bodyEn:
          'Canadian Arts & Science faculties widely permit combined honours degrees: pairing Economics with Mathematics or Statistics builds top-tier preparation for doctoral/MA theory and central-bank modelling; Economics with Computer Science/Data Science targets algorithmic pricing and tech analytics; and Economics with Finance/Commerce or Political Science targets capital markets or fiscal/trade policy.',
      },
      {
        headingEn: 'MA Economics Gateways, Public Policy, Banking & Consulting Roles',
        bodyEn:
          'Graduates enter commercial and central banking, economic/competition consulting, provincial and federal fiscal ministries, market/data analytics, and corporate strategy — though specialized "Economist" postings in Canada (profiled on jobbank.gc.ca/career-planning/search-job-profile) frequently expect a one-year Canadian Master’s (MA/MFE) on top of an Honours BA.\n\nNo degree guarantees employment or compensation.',
      },
      {
        headingEn: 'DLI Enrolment & IRCC Work-While-Studying Verification',
        bodyEn:
          'International undergraduates study Economics at a Designated Learning Institution (DLI) on a Canadian study permit, checking IRCC’s official student-work pages (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html) for current off-campus and co-op work conditions.\n\nThis overview is general educational information, not immigration advice — verify live study-permit and work rules directly on canada.ca.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why is Senior Calculus so important for Canadian Economics degrees?',
        answerEn:
          'Upper-year Canadian Economics relies on calculus, linear algebra, and statistical econometrics — especially in Honours/Specialist streams aimed at MA Economics entry; check exact math prerequisites in the university calendar.',
      },
      {
        questionEn: 'Why choose an Honours or Specialist Economics stream over a regular Major?',
        answerEn:
          'Canadian MA Economics departments normally require a four-year Honours/Specialist degree containing advanced microeconomic theory, macroeconomic theory, and econometrics.',
      },
      {
        questionEn: 'Which joint majors pair well with Economics at Canadian universities?',
        answerEn:
          'Common Canadian joint honours pairings include Economics & Mathematics, Economics & Statistics, Economics & Computer Science, Economics & Finance, and Economics & Political Science.',
      },
      {
        questionEn: 'Where do international students verify work rules for Economics co-op terms?',
        answerEn:
          'Check Immigration, Refugees and Citizenship Canada’s official student work page (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work.html). General information only, not immigration advice.',
      },
    ],
  },

  'mcgill-university-admission-guide': {
    descriptionEn:
      'McGill University undergraduate admissions in Montreal, Quebec: direct McGill application (not OUAC), grade-driven selection by school system, English instruction vs French clinical/Montreal context, and CAQ + IRCC study permit.',
    sections: [
      {
        headingEn: 'Montreal’s English-Medium Research University & Grade-Driven Selection',
        bodyEn:
          'Located across its downtown Mount Royal campus and Macdonald Campus in Montreal, Quebec, McGill University (mcgill.ca) is one of Canada’s oldest English-medium public research universities — distinct from Ontario universities like Waterloo that use OUAC and heavy supplemental profiles.\n\nFor the vast majority of undergraduate faculties on mcgill.ca/undergraduate-admissions/, selection rests primarily on your academic transcript and prerequisite subject grades evaluated against McGill’s curriculum-specific international minimums (CBSE/ISC, IB, A-Levels, US high school, French Baccalauréat) rather than general personal essays.',
      },
      {
        headingEn: 'Direct McGill Application Workflow (Outside Provincial Portals)',
        bodyEn:
          'Because Quebec has no equivalent to Ontario’s OUAC, domestic and international applicants apply directly on McGill’s own online admissions portal (mcgill.ca/undergraduate-admissions/), able to select up to two undergraduate degree programmes per intake:',
        bullets: [
          'Match your school system (e.g. Indian boards, IB, A-Levels) to faculty prerequisites on mcgill.ca/undergraduate-admissions/',
          'Submit your direct McGill online application and application fee before your applicant-category deadline',
          'Upload unofficial interim/predicted and final mark sheets in McGill’s applicant portal when prompted',
          'Arrange direct electronic test-provider transmission of IELTS/TOEFL/DET scores if non-exempt',
          'Monitor portal checklists for architecture portfolios, music auditions, or education/health items where applicable',
        ],
      },
      {
        headingEn: 'Curriculum-Specific Minimums & Prior-Year Competitive Cut-Offs',
        bodyEn:
          'McGill publishes faculty-by-faculty prior-year admission cut-offs alongside compulsory prerequisite subjects (such as senior calculus, physics, chemistry, or biology for Engineering, Desautels Management, Science, and Bioresource Engineering).\n\nTreat prior-year cut-offs on mcgill.ca/undergraduate-admissions/ as historical benchmarks rather than guaranteed entry bars, as competitive thresholds move with each applicant pool.',
      },
      {
        headingEn: 'English Instruction Rules Inside Francophone Montreal',
        bodyEn:
          'Classroom lectures, labs, and exams in McGill’s standard faculties are conducted in English, requiring non-exempt international applicants to submit official English proficiency scores (such as IELTS Academic or TOEFL, per McGill’s accepted-test page).\n\nBecause Montreal sits in Quebec — where French is the official language — certain patient-facing health/clinical placements and off-campus part-time roles require French proficiency even when first-year lectures are in English; check faculty-specific language notes on mcgill.ca.',
        bullets: [
          'English proficiency verified via McGill’s accepted test/exemption list on mcgill.ca/undergraduate-admissions/',
          'Standard McGill lectures and written exams may be completed in English (with essay/exam language rights noted in policy)',
          'Check French clinical-placement rules closely if applying to patient-facing health or education degrees in Quebec',
        ],
      },
      {
        headingEn: 'Dual-Layer Immigration for Quebec: MIFI CAQ Plus Federal IRCC Study Permit',
        bodyEn:
          'International tuition at McGill varies sharply by faculty and Quebec deregulation rules — check current per-credit rates on mcgill.ca.\n\nCrucially, studying in Montreal adds a two-tier immigration sequence absent in other provinces: admitted international students normally obtain a Quebec Acceptance Certificate (Certificat d’acceptation du Québec, CAQ — which also serves as Quebec’s provincial attestation) from Quebec’s immigration ministry before or alongside applying to IRCC (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html) for a federal Canadian study permit. General information only, not immigration advice — verify both Quebec CAQ and IRCC rules officially.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I add McGill University to an Ontario OUAC application?',
        answerEn:
          'No — OUAC covers Ontario universities only. McGill is in Quebec and processes applications directly on mcgill.ca/undergraduate-admissions/.',
      },
      {
        questionEn: 'Is French proficiency required to enrol in McGill’s English-taught degrees?',
        answerEn:
          'Most undergraduate programmes at McGill teach in English and do not require French for admission, though regulated clinical health placements in Quebec and daily work in Montreal often involve French; verify your specific degree page on mcgill.ca.',
      },
      {
        questionEn: 'Does McGill require a personal statement for standard BA, BSc, or BEng entry?',
        answerEn:
          'For most undergraduate programmes, McGill evaluates academic grades and prerequisite courses rather than a general personal essay (with exceptions for Music, Architecture, Social Work, Education, or extenuating circumstances); confirm on mcgill.ca/undergraduate-admissions/.',
      },
      {
        questionEn: 'Why do McGill international students need both a CAQ and a Study Permit?',
        answerEn:
          'Studying in Quebec requires provincial approval via a Certificat d’acceptation du Québec (CAQ) in addition to a federal study permit from IRCC (canada.ca). General information only, not immigration advice — verify live rules officially.',
      },
    ],
  },

  'how-to-apply-to-canadian-universities': {
    descriptionEn:
      'Step-by-step architecture of Canadian university applications: provincial portals (Ontario OUAC, BC, Alberta) vs direct university systems, transcripts & language proof, EduCanada checks, and IRCC study permits.',
    sections: [
      {
        headingEn: 'Why Canada Has Provincial & Direct Portals Instead of One National UCAS',
        bodyEn:
          'Because education in Canada falls under provincial jurisdiction (mapped nationally on educanada.ca), there is no nationwide UCAS-style portal covering all ten provinces.\n\nInstead, your application mechanics depend on which province hosts each target campus: Ontario universities route undergraduate choices through the Ontario Universities’ Application Centre (ouac.on.ca), Alberta and British Columbia operate provincial hubs alongside institutional portals, and universities in Quebec, Atlantic Canada, Manitoba, and Saskatchewan take direct institutional applications.',
      },
      {
        headingEn: 'Direct University Portals Across Quebec, Atlantic & Prairie Provinces',
        bodyEn:
          'When applying to universities outside centralised provincial clearinghouses (and for virtually all Canadian master’s and PhD programmes nationwide), you open a separate applicant account on each university’s own domain:',
        bullets: [
          'Register on the target university’s official admissions portal and select intake + faculty',
          'Upload unofficial predicted/interim transcripts first, followed by official board/registrar finals',
          'Transmit official English (IELTS/TOEFL/PTE/DET) or French test scores directly from the testing agency',
          'Complete any faculty-specific video interview, portfolio, or supplemental form inside that university’s portal',
          'Pay each institution’s standalone evaluation fee',
        ],
      },
      {
        headingEn: 'Centralised Provincial Routing in Ontario via OUAC (ouac.on.ca)',
        bodyEn:
          'Undergraduate applicants targeting Ontario universities file one unified base form on ouac.on.ca (which updated its legacy 101/105 labels into current Ontario high-school vs out-of-province/international applicant pathways), paying OUAC’s base choice fee plus per-university international evaluation supplements.\n\nCritically, OUAC only transmits your initial biographical and choice data: each selected Ontario university still emails you login credentials for its own campus portal to upload transcripts, English scores, and supplemental essays.',
      },
      {
        headingEn: 'Predicted Marks, Official Final Transcripts & Supplemental Profiles',
        bodyEn:
          'Across Fall-intake cycles (whose competitive deadlines often cluster between January and March), international high-school seniors submit Grade 9–11 finals plus Grade 12 mid-year or board-predicted marks, with conditional offers later verified against official board/IB/A-Level finals.\n\nEngineering, business, computer science, architecture, and health programmes frequently add timed video responses, extracurricular summaries, or portfolios — confirm every item on the university’s official checklist.',
      },
      {
        headingEn: 'Post-Offer Transition: DLI Verification, PAL/CAQ & IRCC Study Permits',
        bodyEn:
          'Accepting a Canadian university’s Letter of Acceptance triggers a completely separate federal immigration filing with Immigration, Refugees and Citizenship Canada (canada.ca/en/immigration-refugees-citizenship/services/study-canada.html) for programs longer than six months — supported by an active DLI number and, where required under IRCC rules, a Provincial Attestation Letter (PAL) or Quebec CAQ.\n\nThis guide is general educational orientation, not immigration advice — verify live IRCC study-permit rules on canada.ca.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does submitting an OUAC form cover UBC, McGill, or University of Alberta?',
        answerEn:
          'No — OUAC (ouac.on.ca) routes applications exclusively to Ontario universities; universities in British Columbia, Quebec, Alberta, and other provinces use their own provincial or direct institutional portals (educanada.ca).',
      },
      {
        questionEn: 'Is there a national cap on how many Canadian universities I can apply to?',
        answerEn:
          'Canada imposes no nationwide limit across provinces (though individual universities or faculties cap how many choices you may hold at that single institution, and each choice carries fees).',
      },
      {
        questionEn: 'After submitting on OUAC, where do I upload my transcripts and IELTS score?',
        answerEn:
          'Each Ontario university you pick on ouac.on.ca emails you credentials for its own institutional applicant portal, where you upload transcripts, language scores, and any supplemental forms.',
      },
      {
        questionEn: 'Does a Canadian university offer automatically grant entry to Canada?',
        answerEn:
          'No. After accepting an offer from a Designated Learning Institution, international students complete a separate federal study-permit application via IRCC (canada.ca). General information only, not immigration advice.',
      },
    ],
  },

  'canadian-college-credentials-explained': {
    descriptionEn:
      'Comparing Canadian public-college credentials (collegesinstitutes.ca): 1-year Certificate, 2-year Diploma, 3-year Advanced Diploma & Post-Graduate Certificate — entry baselines, laddering, and IRCC PGWP checks.',
    sections: [
      {
        headingEn: 'Decoding the Four Applied Credential Tiers at Canadian Colleges',
        bodyEn:
          'Across Colleges and Institutes Canada member polytechnics and public colleges (collegesinstitutes.ca), credential titles reflect statutory provincial duration, entry prerequisites, and curriculum depth rather than marketing labels:',
        bullets: [
          'Ontario/College Certificate (~1 academic year / 2 semesters) — foundational vocational or pre-health/trades entry',
          'College Diploma (~2 academic years / 4 semesters) — standard high-school-entry applied technician/business credential',
          'Advanced Diploma (~3 academic years / 6 semesters) — extended technologist/applied specialisation, often with co-op',
          'Post-Graduate / Graduate Certificate (~1–2 years) — post-degree/post-diploma specialisation for prior graduates',
        ],
      },
      {
        headingEn: 'Secondary-Entry Ladder: Certificate vs 2-Year Diploma vs 3-Year Advanced Diploma',
        bodyEn:
          'School-leavers entering from Grade 12 compare the first three rungs: a one-year Certificate builds targeted entry skills or prepares students for competitive health/design diplomas; a two-year Diploma trains job-ready technicians, hospitality/business coordinators, and allied-health assistants; and a three-year Advanced Diploma adds engineering-technologist labs, capstone studios, or co-op work terms (and in some provinces colleges also confer four-year Honours Bachelor’s degrees).\n\nVerify exact semester counts and co-op options on each college’s official program page.',
      },
      {
        headingEn: 'How Post-Graduate Certificates Differ From Both Diplomas and Master’s Degrees',
        bodyEn:
          'Unlike two- or three-year secondary-entry diplomas, a Canadian college Graduate Certificate (or Post-Degree Diploma in BC/western provinces) requires an existing bachelor’s degree or college diploma for admission — compressing intensive industry training in areas like regulatory affairs, cloud cybersecurity, accounting, or supply chain into two to four semesters.\n\nIt remains an applied college credential rather than an academic university Master’s degree (which carries distinct research/PGWP treatment).',
      },
      {
        headingEn: 'Program Length, Field-of-Study CIP Codes & Updated IRCC PGWP Rules',
        bodyEn:
          'Under recent Immigration, Refugees and Citizenship Canada reforms (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html), non-degree college credentials face strict Post-Graduation Work Permit (PGWP) rules — including eligible DLI status, minimum program duration, language-test CLB thresholds at PGWP application, and labour-market **field-of-study (CIP)** restrictions that treat college diplomas/graduate certificates differently from university bachelor’s/master’s degrees.\n\nThis is general information, not immigration advice — verify both PAL rules and CIP-level PGWP eligibility directly on canada.ca before selecting any college credential.',
      },
      {
        headingEn: 'Matching Your Starting Qualification to the Right College Tier',
        bodyEn:
          'Pick the rung built for your current academic standing and verify credit-transfer pathways upfront:',
        bullets: [
          'Finishing Grade 12, seeking technician/applied depth -> 2-year Diploma or 3-year Advanced Diploma (or 4-year applied Bachelor’s)',
          'Already hold a Bachelor’s degree, seeking practical Canadian industry tools -> Post-Graduate Certificate / Post-Degree Diploma',
          'Building pre-health/art portfolio readiness or a short trade foundation -> 1-year Certificate',
          'Seeking research, academic theory, or non-CIP-restricted degree pathways -> compare accredited university Bachelor’s/Master’s degrees',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is an Ontario College Advanced Diploma equivalent to a Bachelor’s degree?',
        answerEn:
          'No — an Advanced Diploma is a three-year applied college credential (distinct from a four-year Bachelor’s degree, though some public colleges and polytechnics also award accredited four-year Honours Bachelor’s degrees, and articulation agreements can bridge diplomas into degrees).',
      },
      {
        questionEn: 'Why shouldn’t a bachelor’s graduate apply to a 1-year pre-college Certificate by mistake?',
        answerEn:
          'Entry-level 1-year Certificates are built for high-school leavers; prior university graduates seeking applied upskilling normally examine Post-Graduate Certificates (or university Master’s degrees) so study aligns with academic progression.',
      },
      {
        questionEn: 'Do all Canadian college diplomas and graduate certificates qualify for a PGWP now?',
        answerEn:
          'No — recent IRCC changes (canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html) tie non-degree college PGWP eligibility to approved DLI status, language-test scores, and eligible field-of-study CIP codes. Verify on canada.ca; this is not immigration advice.',
      },
      {
        questionEn: 'Can credits from a 2- or 3-year Canadian college diploma transfer into a university degree?',
        answerEn:
          'Many public colleges hold formal block-transfer ("2+2" or "3+1/2") articulation agreements with Canadian universities; verify published transfer tables on both institutions’ official websites before enrolling.',
      },
    ],
  },

  'college-vs-university-in-canada': {
    descriptionEn:
      'How "college" and "university" differ in Canada: degree-granting research universities vs diploma/polytechnic public colleges & Quebec CEGEPs, 2+2 transfer articulation, and IRCC DLI checks.',
    sections: [
      {
        headingEn: 'Canadian Terminology: Why "College" Does Not Mean Undergraduate University',
        bodyEn:
          'Unlike American English — where "going to college" means attending a four-year bachelor’s university — Canadian post-secondary usage separates **universities** (degree-granting academic and research institutions) from **colleges, polytechnics, and institutes of technology** (applied career-training institutions awarding certificates, diplomas, post-graduate certificates, and select applied bachelor’s degrees).\n\nUnderstanding that statutory distinction prevents international applicants from enrolling in a two-year diploma when they intended a four-year degree, or vice versa.',
      },
      {
        headingEn: 'Canadian Universities: Bachelor’s, Master’s, PhDs & Regulated Professions',
        bodyEn:
          'Chartered Canadian universities educate students through lecture-and-seminar theory, scientific laboratories, and independent research — and hold exclusive authority to award Master’s and Doctoral (PhD) degrees alongside professional degrees in medicine (MD), law (JD/LLB), dentistry (DDS/DMD), pharmacy (PharmD), and accredited P.Eng. engineering.',
        bullets: [
          'Qualifications: 3- and 4-year Bachelor’s, Master’s, PhD, and statutory professional degrees (MD, JD, DDS, BEng)',
          'Pedagogy: disciplinary theory, quantitative/research methods, and faculty-supervised labs',
          'Required route if your goal is graduate research or a degree-mandated regulated profession',
        ],
      },
      {
        headingEn: 'Public Colleges, Polytechnics & Quebec CEGEPs: Hands-On Industry Training',
        bodyEn:
          'Public colleges, institutes of technology, and polytechnics teach smaller, workshop- and lab-intensive cohorts designed around employer advisory boards, clinical/field placements, apprenticeships, and rapid workforce entry (while in Quebec, two-year pre-university and three-year technical **CEGEPs** sit between secondary school and university).',
        bullets: [
          'Qualifications: 1-year Certificates, 2-year Diplomas, 3-year Advanced Diplomas, Graduate Certificates, and select applied Bachelor’s',
          'Pedagogy: studio/workshop labs, industry software/equipment, and mandatory field placements',
          'Distinct from private career colleges — check public vs private provincial status carefully',
        ],
      },
      {
        headingEn: 'Articulation & Block-Transfer Bridges (BC, Alberta, Ontario & Beyond)',
        bodyEn:
          'Provincial credit-transfer systems (most famously in British Columbia and Alberta, plus bilateral "2+2" college-to-university agreements in Ontario and Atlantic Canada) let students complete two years at a public college at smaller class sizes and transfer block credits into Year 3 of a partner university bachelor’s degree.\n\nNever assume transferability — verify the exact course-to-course or block-transfer agreement on both institutions’ official websites.',
      },
      {
        headingEn: 'Checking IRCC’s Designated Learning Institution (DLI) Directory & PGWP Column',
        bodyEn:
          'For federal immigration purposes (canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html), any Canadian university or college hosting study-permit holders must hold an active Designated Learning Institution (DLI) number — and IRCC’s DLI table separately flags whether that institution (and public vs private college type or CIP field) offers PGWP-eligible programs.\n\nThis is general information, not immigration advice — verify DLI status, PAL rules, and PGWP eligibility on canada.ca before applying.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do people in the US say "college" for a bachelor’s degree while Canadians separate "college" and "university"?',
        answerEn:
          'In Canada, universities award academic Bachelor’s, Master’s, and PhD degrees, while colleges and polytechnics focus on applied diplomas, certificates, graduate certificates, and select applied degrees.',
      },
      {
        questionEn: 'Can I start at a Canadian public college and finish with a university Bachelor’s degree?',
        answerEn:
          'Yes, where formal provincial transfer guides or bilateral "2+2" articulation agreements exist between that college program and the receiving university; confirm minimum transfer GPAs on both official sites.',
      },
      {
        questionEn: 'Can Canadian polytechnics and public colleges award four-year Bachelor’s degrees?',
        answerEn:
          'In several provinces (such as Ontario, BC, and Alberta), accredited public colleges and polytechnics confer applied four-year Honours Bachelor’s degrees alongside diplomas — check the exact credential title on the official program page.',
      },
      {
        questionEn: 'Do public and private Canadian colleges have the same post-study work rules?',
        answerEn:
          'No — IRCC’s Designated Learning Institutions list (canada.ca) distinguishes public vs private institutions and applies strict PGWP and field-of-study rules. General information only, not immigration advice — verify every DLI entry on canada.ca.',
      },
    ],
  },
};
