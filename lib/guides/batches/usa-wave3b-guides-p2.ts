import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 3B — Dedicated University Admission Guides for USA (Part 2: 27 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_WAVE3B_GUIDES_P2: Guide[] = [
  {
    slug: 'umass-boston-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UMass Boston Admission Guide: Beacon Gateway & Six Colleges',
    descriptionEn:
      'Admission guide to the University of Massachusetts Boston on Columbia Point: Beacon Gateway vs Common App, test-optional SAT/ACT review, Manning Nursing, Management, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Boston Harbor setting', value: 'Public R1 research university in Boston, Massachusetts' },
      { label: 'Freshman entry forms', value: 'UMass Boston Beacon Gateway Application or Common App' },
      { label: 'Six academic divisions', value: 'Science & Math, Management, Manning Nursing, Liberal Arts, Ed & Env' },
      { label: 'Score & English rules', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, or Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Columbia Point six-college structure & Beacon Gateway portal',
        bodyEn:
          'Overlooking Boston Harbor in Massachusetts, the University of Massachusetts Boston organises bachelor’s, master’s, and doctoral education across six academic units: the College of Science and Mathematics, the College of Management, the Manning College of Nursing and Health Sciences, the College of Liberal Arts, the College of Education and Human Development, and the School for the Environment.\n\nIncoming freshmen select either the Common Application or UMass Boston’s own Beacon Gateway Application under Early Action or Regular Decision, with nursing and quantitative science majors reviewing secondary lab-science and mathematics readiness closely.',
        sourceUrls: [
          'https://www.umb.edu/about/',
          'https://www.umb.edu/academics/colleges-schools/',
          'https://www.umb.edu/admissions/first-year-students/',
        ],
      },
      {
        headingEn: 'Massachusetts tuition tiers, MassTransfer context & aid',
        audience: 'domestic',
        bodyEn:
          'High-school applicants across Massachusetts and other U.S. states may apply without SAT or ACT scores under UMass Boston’s test-optional framework, focusing instead on transcript rigour, grade trajectory, and counselor context.\n\nCommonwealth of Massachusetts domicile rules separate in-state tuition from out-of-state rates. Domestic families complete the FAFSA to unlock federal Pell support, Massachusetts state financial assistance, and Beacon merit scholarships.',
        sourceUrls: [
          'https://www.umb.edu/admissions/first-year-students/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Research master’s and PhD tracks across Boston’s public R1',
        bodyEn:
          'Postgraduate study spans environmental and marine sciences, clinical health, public policy, business management, and computer/mathematical sciences, with departmental committees reviewing university transcripts, recommendations, and research statements by term cutoffs.',
        sourceUrls: [
          'https://www.umb.edu/admissions/graduate-students/',
          'https://www.umb.edu/academics/colleges-schools/',
        ],
      },
      {
        headingEn: 'Overseas Beacon applicants: language tests & Form I-20 steps',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate and graduate applicants submit academic records alongside TOEFL iBT, IELTS Academic, or Duolingo English Test scores according to UMass Boston International Admissions guidelines.\n\nOnce offered admission, incoming F-1 students upload financial bank verification and passport records to receive Form I-20 ahead of embassy visa scheduling. Student immigration policies evolve — double-check current requirements on umb.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.umb.edu/admissions/international-students/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Beacon Gateway Application at UMass Boston?',
        answerEn:
          'Beacon Gateway is UMass Boston’s institutional online application, offered alongside the Common Application for Early Action and Regular Decision first-year candidates.',
        sourceUrls: [
          'https://www.umb.edu/admissions/first-year-students/',
        ],
      },
      {
        questionEn: 'Are SAT or ACT scores mandatory for UMass Boston undergraduate applicants?',
        answerEn:
          'No. UMass Boston conducts test-optional undergraduate admission review for SAT and ACT scores, while international candidates provide TOEFL iBT, IELTS Academic, or Duolingo English Test results when required.',
        sourceUrls: [
          'https://www.umb.edu/admissions/first-year-students/',
          'https://www.umb.edu/admissions/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'umass-boston',
      'boston-university',
      'northeastern-university',
      'tufts-university',
    ],
    relatedGuideSlugs: [
      'how-to-get-into-boston-university',
      'how-to-get-into-northeastern-university',
      'nursing-degree-guide-usa',
    ],
    sources: [
      { label: 'UMass Boston — About Boston’s Public Research University', url: 'https://www.umb.edu/about/' },
      { label: 'UMass Boston — Six Academic Colleges & Schools', url: 'https://www.umb.edu/academics/colleges-schools/' },
      { label: 'UMass Boston — First-Year Student Admissions', url: 'https://www.umb.edu/admissions/first-year-students/' },
      { label: 'UMass Boston — International Student Admissions', url: 'https://www.umb.edu/admissions/international-students/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Graduate Student Admissions — UMass Boston', url: 'https://www.umb.edu/admissions/graduate-students/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'UMass Boston admission guide',
      'Beacon Gateway Application UMass Boston',
      'Manning College of Nursing UMass Boston',
      'UMass Boston international students',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'lesley-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Lesley University Admission Guide: Cambridge Arts & Ed',
    descriptionEn:
      'Complete guide to Lesley University admissions in Cambridge, Massachusetts: studio art & design portfolios, Education, Counseling & Mental Health degrees, Common App vs Lesley portal, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Cambridge setting', value: 'Private university in Cambridge, Massachusetts' },
      { label: 'Core academic fields', value: 'Education, Counseling/Mental Health, Art & Design, Liberal Arts' },
      { label: 'Undergraduate portals', value: 'Common App or Lesley online portal (+ portfolio for studio art)' },
      { label: 'English test choices', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Cambridge neighbourhoods, human-service fields & studio portfolios',
        bodyEn:
          'Situated across Cambridge, Massachusetts, Lesley University focuses bachelor’s, master’s, and doctoral study around five interconnected areas: Education Programs, Mental Health & Well-Being Programs, Counseling & Psychology, Art & Design Programs, and Liberal Arts & Business Programs.\n\nFirst-year and transfer undergraduates file through either the Common Application or Lesley’s institutional portal. Candidates targeting studio art, animation, photography, illustration, or design majors also prepare visual portfolio work according to Lesley’s creative review specifications.',
        sourceUrls: [
          'https://lesley.edu/about-lesley',
          'https://lesley.edu/my-education-goals',
          'https://lesley.edu/admissions',
        ],
      },
      {
        headingEn: 'Domestic freshman/transfer review, adult learners & aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors, community-college transfers, and returning adult bachelor’s completers send official transcripts and optional recommendations via Lesley Admissions, receiving merit scholarship review alongside admission.\n\nSubmitting the FAFSA qualifies eligible U.S. students for federal grants, Direct Loans, work-study placements, and institutional Lesley need-based assistance.',
        sourceUrls: [
          'https://lesley.edu/admissions',
        ],
      },
      {
        headingEn: 'Graduate teacher licensure, expressive therapies & PhD tracks',
        bodyEn:
          'Master’s, certificate, and doctoral candidates in clinical mental health counseling, expressive therapies, teacher preparation, mindfulness, and creative writing apply through Lesley’s graduate portal, supplying college transcripts, professional statements, references, and interview/portfolio items where specified.',
        sourceUrls: [
          'https://lesley.edu/my-education-goals',
          'https://lesley.edu/admissions',
        ],
      },
      {
        headingEn: 'Global applicants in Cambridge: English scores & finances',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate and postgraduate applicants submit official secondary or university records, certification of finances, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores through Lesley Admissions.\n\nFollowing admission and financial clearance, Lesley issues Form I-20 for F-1 visa interviews at U.S. diplomatic posts. Visa and SEVIS rules shift — check current details on lesley.edu and studyinthestates.dhs.gov prior to applying.',
        sourceUrls: [
          'https://lesley.edu/admissions',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When is a creative portfolio required for Lesley University undergraduate admission?',
        answerEn:
          'Applicants to Lesley’s studio Art & Design majors review portfolio submission guidelines alongside their Common App or Lesley online application, whereas Liberal Arts, Business, Education, and Psychology tracks rely on academic records.',
        sourceUrls: [
          'https://lesley.edu/admissions',
        ],
      },
      {
        questionEn: 'Which English language exams does Lesley University accept?',
        answerEn:
          'Lesley accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test from international undergraduate and graduate candidates.',
        sourceUrls: [
          'https://lesley.edu/admissions',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'lesley-university',
      'tufts-university',
      'boston-university',
      'umass-boston',
    ],
    relatedGuideSlugs: [
      'art-and-design-portfolio-for-us-colleges',
      'med-msw-mpp-admissions-funding-usa',
      'psychology-major-guide-usa',
    ],
    sources: [
      { label: 'Lesley University — About Lesley (Cambridge, MA)', url: 'https://lesley.edu/about-lesley' },
      { label: 'Lesley University — Academic Fields & Degree Goals', url: 'https://lesley.edu/my-education-goals' },
      { label: 'Lesley University — Undergraduate, Graduate & International Admissions', url: 'https://lesley.edu/admissions' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Lesley University admission guide',
      'Lesley Cambridge art portfolio counseling',
      'Lesley University graduate mental health education',
      'Lesley international students I-20',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'arts-architecture-design-majors-usa'],
  },
  {
    slug: 'cal-state-los-angeles-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Cal State LA Admission Guide: Oct–Nov Cal State Apply',
    descriptionEn:
      'Eastside Los Angeles guide to Cal State LA: Oct 1–Nov 30 Cal State Apply filing, test-free A–G review, Engineering/CS & Tech (ECST), Rongxiang Xu Health, and PTE/TOEFL/IELTS/Duolingo rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'University Hills site', value: 'Public university in Los Angeles, CA (founded 1947)' },
      { label: 'Autumn filing window', value: 'October 1 – November 30 priority period on Cal State Apply' },
      { label: 'No SAT/ACT needed', value: 'CSU A–G subject preparation drives first-year admission' },
      { label: 'Four language tests', value: 'TOEFL iBT, IELTS Academic, PTE Academic, or Duolingo' },
    ],
    sections: [
      {
        headingEn: '1947 Eastside Los Angeles campus, ECST & Rongxiang Xu colleges',
        bodyEn:
          'Founded in 1947 five miles east of downtown Los Angeles, California State University, Los Angeles (Cal State LA) spans six academic colleges: the College of Engineering, Computer Science, and Technology (ECST), the College of Business and Economics, the Rongxiang Xu College of Health and Human Services, the College of Natural and Social Sciences, the College of Arts and Letters, and the College of Education.\n\nFirst-time freshmen and upper-division college transfers apply through Cal State Apply between October 1 and November 30 for autumn entry, selecting their exact Los Angeles major at submission.',
        sourceUrls: [
          'https://www.calstatela.edu/about',
          'https://www.calstatela.edu/academics',
          'https://www.calstatela.edu/admissions',
        ],
      },
      {
        headingEn: 'A–G secondary sequence, L.A. local/transfer service area & aid',
        audience: 'domestic',
        bodyEn:
          'High-school seniors qualify through their college-preparatory A–G course sequence and GPA without submitting SAT or ACT results, while junior-level transfers from Los Angeles community colleges bring upper-division transferable credit and foundational communication/quantitative courses.\n\nCalifornia resident tuition versus out-of-state per-unit fees is set under California education statutes, and domestic students submit the FAFSA or California Dream Act form for Pell Grants, Cal Grants, and Golden Eagle scholarships.',
        sourceUrls: [
          'https://www.calstatela.edu/admissions',
        ],
      },
      {
        headingEn: 'Master’s degrees & professional credentials in Los Angeles',
        bodyEn:
          'Applicants to master’s cohorts and educator/clinical professional credentials start on Cal State Apply and upload departmental statements, references, or portfolios across ECST, Business and Economics, Education, Arts and Letters, and Rongxiang Xu Health.',
        sourceUrls: [
          'https://www.calstatela.edu/academics',
          'https://www.calstatela.edu/admissions',
        ],
      },
      {
        headingEn: 'Golden Eagle overseas checklist: four English exams & affidavits',
        audience: 'international',
        bodyEn:
          'Overseas freshman, transfer, and master’s entrants submit Cal State Apply and route official foreign mark sheets, financial sponsor affidavits, and language scores — TOEFL iBT, IELTS Academic, PTE Academic, or Duolingo English Test — straight to Cal State LA (`calstatela.edu/admissions/international-applicants`).\n\nOnce admitted and financially verified, Cal State LA issues SEVIS Form I-20 for consular F-1 visa interviews. Immigration rules shift — reconfirm details on calstatela.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://www.calstatela.edu/admissions/international-applicants',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores used for freshman admission to Cal State LA?',
        answerEn:
          'No. Cal State LA follows CSU systemwide test-free undergraduate admission, evaluating A–G college-preparatory coursework and grades submitted on Cal State Apply.',
        sourceUrls: [
          'https://www.calstatela.edu/admissions',
        ],
      },
      {
        questionEn: 'Does Cal State LA accept PTE Academic and Duolingo alongside TOEFL and IELTS?',
        answerEn:
          'Yes. Cal State LA lists TOEFL iBT, IELTS Academic, PTE Academic, and the Duolingo English Test as accepted international English-proficiency options.',
        sourceUrls: [
          'https://www.calstatela.edu/admissions/international-applicants',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'pte-academic', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'cal-state-los-angeles',
      'cal-state-long-beach',
      'san-diego-state-university',
      'ucla',
    ],
    relatedGuideSlugs: [
      'california-state-university-system-and-cal-state-apply',
      'cal-state-long-beach-admission-guide',
      'san-diego-state-university-admission-guide',
    ],
    sources: [
      { label: 'Cal State LA — About the University (1947)', url: 'https://www.calstatela.edu/about' },
      { label: 'Cal State LA — Academic Colleges', url: 'https://www.calstatela.edu/academics' },
      { label: 'Cal State LA — Admissions and Recruitment', url: 'https://www.calstatela.edu/admissions' },
      { label: 'Cal State LA — International Applicants', url: 'https://www.calstatela.edu/admissions/international-applicants' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Cal State LA admission guide',
      'California State University Los Angeles Cal State Apply',
      'Rongxiang Xu College of Health ECST',
      'Cal State LA international PTE Duolingo',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'public-universities-and-systems-usa'],
  },
  {
    slug: 'occidental-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Occidental College (Oxy) Admission Guide: L.A. Liberal Arts',
    descriptionEn:
      'Undergraduate admission guide to Occidental College (Oxy) in Northeast Los Angeles: Common App ED I, ED II & Regular Decision, test-optional SAT/ACT, Diplomacy & World Affairs, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Eagle Rock setting', value: 'Residential undergraduate liberal arts college in Los Angeles, CA' },
      { label: 'Degree focus', value: 'Exclusively Bachelor of Arts liberal arts & sciences curriculum' },
      { label: 'Decision plans', value: 'Common App under Early Decision I, Early Decision II, or Regular' },
      { label: 'Testing & language', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, or Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Undergraduate-only Los Angeles liberal arts & major breadth',
        bodyEn:
          'Located in the Eagle Rock neighbourhood of Los Angeles, California, Occidental College (Oxy) is an exclusively undergraduate residential liberal arts college. Students explore interdisciplinary coursework before declaring majors across departments including Diplomacy & World Affairs, Economics, Computer Science, Biology, Chemistry, and Art & Art History.\n\nBecause Oxy has no graduate schools competing for laboratory or seminar access, undergraduate admission focuses holistically on seminar readiness, writing voice, and intellectual curiosity expressed on the Common Application.',
        sourceUrls: [
          'https://www.oxy.edu/about-oxy',
          'https://www.oxy.edu/academics',
          'https://www.oxy.edu/admission-aid',
        ],
      },
      {
        headingEn: 'ED I, ED II & Regular Decision, test-optional rule & aid',
        audience: 'domestic',
        bodyEn:
          'First-year candidates choose among binding Early Decision I, binding Early Decision II, or non-binding Regular Decision on the Common Application, while college transfer applicants file through Common App for Transfer. SAT and ACT scores are optional across Oxy’s holistic reading process, which weighs transcripts, counselor reports, and teacher evaluations.\n\nDomestic families seeking institutional grant aid submit both the FAFSA and CSS Profile alongside Occidental’s merit scholarship consideration.',
        sourceUrls: [
          'https://www.oxy.edu/admission-aid',
        ],
      },
      {
        headingEn: 'Evaluating major exploration & Los Angeles civic engagement',
        bodyEn:
          'Applicants are admitted to Occidental College as a whole rather than locked into major quotas at entry. Supplemental essays and extracurricular descriptions carry strong weight when connecting academic interests — such as global affairs, empirical sciences, or studio arts — with Oxy’s Los Angeles setting.',
        sourceUrls: [
          'https://www.oxy.edu/academics',
          'https://www.oxy.edu/admission-aid',
        ],
      },
      {
        headingEn: 'International Tigers: teacher evaluations, English scores & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer candidates submit the Common Application, official secondary or university transcripts, counselor and teacher recommendations, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores where English has not been the primary language of instruction.\n\nEnrolling international students complete financial certification with Occidental to obtain Form I-20 for F-1 visa processing. Consular and SEVIS rules change periodically — verify current guidelines on oxy.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.oxy.edu/admission-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Occidental College offer graduate or master’s degree admissions?',
        answerEn:
          'Occidental is a dedicated four-year undergraduate liberal arts college awarding bachelor’s degrees; first-year and transfer candidates apply via the Common Application.',
        sourceUrls: [
          'https://www.oxy.edu/about-oxy',
          'https://www.oxy.edu/admission-aid',
        ],
      },
      {
        questionEn: 'Are SAT or ACT scores required when applying to Occidental College?',
        answerEn:
          'No. Occidental is test-optional for SAT and ACT scores; international candidates whose schooling requires English verification may submit TOEFL iBT, IELTS Academic, or Duolingo English Test results.',
        sourceUrls: [
          'https://www.oxy.edu/admission-aid',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'occidental-college',
      'pomona-college',
      'amherst-college',
      'wesleyan-university',
    ],
    relatedGuideSlugs: [
      'liberal-arts-colleges-explained',
      'how-to-get-into-pomona-college',
      'when-early-decision-is-worth-it',
    ],
    sources: [
      { label: 'Occidental College — About Oxy (Los Angeles)', url: 'https://www.oxy.edu/about-oxy' },
      { label: 'Occidental College — Liberal Arts Academics', url: 'https://www.oxy.edu/academics' },
      { label: 'Occidental College — Admission & Financial Aid', url: 'https://www.oxy.edu/admission-aid' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Occidental College admission guide',
      'Oxy Early Decision Common App',
      'Occidental Diplomacy and World Affairs',
      'Occidental test optional international',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'choosing-and-comparing-us-colleges'],
  },
  {
    slug: 'morehouse-school-of-medicine-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Morehouse School of Medicine Admission Guide: MD, MPH & PhD',
    descriptionEn:
      'Graduate and medical admissions guide to Morehouse School of Medicine (MSM) in Atlanta: AMCAS M.D. with MCAT & CASPer, Physician Assistant, GEBS Ph.D./M.S. & GRE, MPH, and NACES evaluations.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Atlanta specialist school', value: 'Dedicated graduate & clinical health-sciences school in Atlanta, GA' },
      { label: 'Degree scope', value: 'Doctor of Medicine (M.D.), PA, GEBS Ph.D./M.S., MPH & Graduate Nursing' },
      { label: 'Clinical & grad exams', value: 'MCAT and CASPer (medical/clinical tracks); GRE (biomedical/grad)' },
      { label: 'Foreign degree rule', value: 'NACES-member course-by-course credential evaluation for non-U.S. degrees' },
    ],
    sections: [
      {
        headingEn: 'Graduate-only medical, biomedical, public health & nursing focus',
        bodyEn:
          'Located in Atlanta, Georgia, Morehouse School of Medicine (MSM) is an independent graduate and professional health-sciences institution — separate from undergraduate colleges — organised around the Doctor of Medicine (M.D.), Physician Assistant Studies, Graduate Education in Biomedical Sciences (GEBS Ph.D. and M.S.), Graduate Education in Public Health (MPH), and Graduate Education in Nursing.\n\nBecause MSM awards only master’s, doctoral, and clinical professional degrees, applicants enter after completing prerequisite baccalaureate coursework at an accredited college or university.',
        sourceUrls: [
          'https://www.msm.edu/about_us/index.php',
          'https://www.msm.edu/Education/index.php',
        ],
      },
      {
        headingEn: 'AMCAS M.D. selection with MCAT & CASPer plus domestic aid',
        audience: 'domestic',
        bodyEn:
          'Doctor of Medicine candidates initiate their primary file through the American Medical College Application Service (AMCAS), pairing pre-medical lab sciences (biology, general and organic chemistry, physics, and mathematics/English), official MCAT scores, situational judgment assessment via CASPer where specified, letters of evaluation, and MSM’s invited secondary application.\n\nEligible U.S. citizens and permanent residents complete the FAFSA alongside MSM’s financial-aid forms to arrange federal Direct Unsubsidized Loans and institutional medical scholarships.',
        sourceUrls: [
          'https://www.msm.edu/Admissions/entrancerequirements.php',
        ],
      },
      {
        headingEn: 'PA, GEBS Biomedical Ph.D./M.S., MPH & Graduate Nursing portals',
        bodyEn:
          'Non-M.D. candidates apply through MSM Admissions and designated discipline portals: Biomedical Sciences (GEBS) research master’s and Ph.D. tracks evaluate research background, academic references, and GRE policies where applicable, while Physician Assistant, MPH, and Graduate Nursing programmes maintain separate clinical-hour, prerequisite, and cycle deadlines.',
        sourceUrls: [
          'https://www.msm.edu/Education/index.php',
          'https://www.msm.edu/Admissions/entrancerequirements.php',
          'https://www.msm.edu/Admissions/publichealthadmissions.php',
        ],
      },
      {
        headingEn: 'Foreign-educated graduate applicants: NACES evaluations & visas',
        audience: 'international',
        bodyEn:
          'Applicants to MSM graduate and public-health programmes who earned university degrees outside the United States must submit a course-by-course credential evaluation from a NACES-member agency, satisfy English-proficiency requirements, and verify citizenship/residency eligibility rules for specific clinical tracks (note that U.S. M.D. tracks frequently restrict visa sponsorship, so check msm.edu per degree before applying).\n\nWhere non-immigrant sponsorship applies for eligible research or public-health degrees, SEVIS Form I-20 requires documented financial support. Immigration and clinical eligibility policies change — verify current rules on msm.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.msm.edu/Admissions/entrancerequirements.php',
          'https://www.msm.edu/Admissions/publichealthadmissions.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Doctor of Medicine (M.D.) candidates apply to Morehouse School of Medicine?',
        answerEn:
          'M.D. candidates submit a primary application via AMCAS with official MCAT scores (plus CASPer situational assessment and prerequisite sciences), followed by MSM’s secondary materials and interview selection.',
        sourceUrls: [
          'https://www.msm.edu/Admissions/entrancerequirements.php',
        ],
      },
      {
        questionEn: 'What transcript evaluation is required for non-U.S. degrees in MSM’s MPH or graduate tracks?',
        answerEn:
          'Applicants educated outside the United States provide a course-by-course credential evaluation from a NACES-member agency alongside English-proficiency and programme-specific materials.',
        sourceUrls: [
          'https://www.msm.edu/Admissions/publichealthadmissions.php',
        ],
      },
    ],
    relatedExamSlugs: ['mcat', 'gre', 'casper'],
    relatedCollegeSlugs: [
      'morehouse-school-of-medicine',
      'emory-university',
      'georgia-tech',
      'university-of-georgia',
    ],
    relatedGuideSlugs: [
      'mcat-and-amcas-medical-school-application-guide',
      'mph-admissions-and-funding-usa',
      'physician-assistant-school-admissions-usa',
    ],
    sources: [
      { label: 'Morehouse School of Medicine — About MSM (Atlanta)', url: 'https://www.msm.edu/about_us/index.php' },
      { label: 'MSM Education — M.D., PA, Biomedical Sciences, MPH & Nursing', url: 'https://www.msm.edu/Education/index.php' },
      { label: 'MSM Admissions — M.D. & Programme Entrance Requirements', url: 'https://www.msm.edu/Admissions/entrancerequirements.php' },
      { label: 'MSM Admissions — MPH & International Credential Evaluations', url: 'https://www.msm.edu/Admissions/publichealthadmissions.php' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    contentUpdated: '2026-12-24',
    keywords: [
      'Morehouse School of Medicine admission guide',
      'MSM AMCAS MCAT CASPer requirements',
      'Morehouse GEBS biomedical sciences MPH',
      'MSM NACES credential evaluation',
    ],
    tags: ['us-admissions', 'professional-school-admissions-usa', 'us-graduate-admissions-by-field'],
  },
  {
    slug: 'rhode-island-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Rhode Island College (RIC) Admission Guide: Providence',
    descriptionEn:
      'Official guide to Rhode Island College (RIC) in Providence: Common App entry, Rhode Island Hope Scholarship & Northeast Neighbors tuition, Onanian Nursing, Feinstein Ed, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Providence campus', value: 'Public comprehensive university in Providence, Rhode Island' },
      { label: 'Five academic schools', value: 'Arts & Sciences, Feinstein Ed, Business & Tech, Onanian Nursing, MSW' },
      { label: 'Undergraduate portal', value: 'Common Application for incoming freshmen and transfers' },
      { label: 'Regional tuition hooks', value: 'Rhode Island Hope Scholarship & Northeast Neighbors programme' },
    ],
    sections: [
      {
        headingEn: 'Five Providence schools & Common App undergraduate filing',
        bodyEn:
          'Located in Providence, Rhode Island, Rhode Island College (RIC) delivers bachelor’s, master’s, and professional credentials across five academic units: the Faculty of Arts and Sciences, the Feinstein School of Education and Human Development, the School of Business & Technology, the Zvart Onanian School of Nursing, and the School of Social Work.\n\nFirst-year high-school seniors and post-secondary transfer students submit undergraduate applications through the Common Application, checking clinical progression criteria early if intending to enter Zvart Onanian Nursing.',
        sourceUrls: [
          'https://www.ric.edu/about',
          'https://www.ric.edu/academics/our-schools',
          'https://www.ric.edu/admissions-financial-aid',
        ],
      },
      {
        headingEn: 'RI Hope Scholarship, Northeast Neighbors tuition & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduates examine two distinctive affordability tracks on ric.edu: eligible Rhode Island residents check qualification rules for the Rhode Island Hope Scholarship covering upper-division tuition phases, while residents of qualifying neighbouring states review the Northeast Neighbors reduced-tuition schedule.\n\nSubmitting the FAFSA unlocks federal Pell Grants, Rhode Island state grants, and institutional RIC awards.',
        sourceUrls: [
          'https://www.ric.edu/admissions-financial-aid',
        ],
      },
      {
        headingEn: 'Master’s, MSW, nursing & educator certificates at RIC',
        bodyEn:
          'Graduate candidates in Social Work (MSW), Feinstein education leadership/counseling, nursing practice, business, and arts and sciences apply directly via RIC’s graduate admissions portal, matching departmental GPA, fieldwork/licensure, and reference expectations.',
        sourceUrls: [
          'https://www.ric.edu/academics/our-schools',
          'https://www.ric.edu/admissions-financial-aid',
        ],
      },
      {
        headingEn: 'International Anchormen: evaluated transcripts, English & I-20',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate (Common App) and graduate applicants provide evaluated foreign academic transcripts, financial support documentation, and TOEFL iBT, IELTS Academic, or Duolingo English Test scores as outlined on RIC Admissions & Financial Aid.\n\nAfter admission and financial clearance, RIC issues Form I-20 for F-1 visa interviews. Federal student-visa rules evolve — confirm current policies on ric.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.ric.edu/admissions-financial-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What tuition initiatives are highlighted for domestic undergraduates at Rhode Island College?',
        answerEn:
          'RIC’s Admissions & Financial Aid guidance highlights Rhode Island Hope Scholarship eligibility for qualifying in-state students alongside Northeast Neighbors tuition rates for eligible regional out-of-state students.',
        sourceUrls: [
          'https://www.ric.edu/admissions-financial-aid',
        ],
      },
      {
        questionEn: 'Which English proficiency exams does Rhode Island College accept?',
        answerEn:
          'International applicants to RIC may submit TOEFL iBT, IELTS Academic, or Duolingo English Test scores alongside evaluated transcripts.',
        sourceUrls: [
          'https://www.ric.edu/admissions-financial-aid',
        ],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'rhode-island-college',
      'university-of-rhode-island',
      'rhode-island-school-of-design',
      'umass-boston',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'nursing-degree-guide-usa',
      'med-msw-mpp-admissions-funding-usa',
    ],
    sources: [
      { label: 'Rhode Island College — About RIC (Providence)', url: 'https://www.ric.edu/about' },
      { label: 'Rhode Island College — Our Five Academic Schools', url: 'https://www.ric.edu/academics/our-schools' },
      { label: 'Rhode Island College — Admissions & Financial Aid', url: 'https://www.ric.edu/admissions-financial-aid' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Rhode Island College admission guide',
      'RIC Hope Scholarship Northeast Neighbors',
      'Zvart Onanian School of Nursing Feinstein Education',
      'RIC Providence Common App',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'financial-aid-usa'],
  },
  {
    slug: 'lsu-new-orleans-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'LSU New Orleans Admission Guide: Savoie & Bernstein',
    descriptionEn:
      'Complete admission guide to LSU New Orleans (formerly University of New Orleans) on Lake Pontchartrain: online first-year, transfer & adult entry, Savoie Engineering, Bernstein Business, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Lakefront campus', value: 'Public research university in New Orleans (formerly UNO)' },
      { label: 'Named colleges', value: 'Savoie Engineering, Bernstein Business, Sciences, Liberal Arts & Ed' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, and doctoral research programmes' },
      { label: 'Testing & language', value: 'ACT/SAT undergraduate policy; TOEFL iBT, IELTS, or Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Lakefront New Orleans transition (formerly UNO) & five divisions',
        bodyEn:
          'Operating on its Lake Pontchartrain campus in New Orleans, Louisiana, LSU New Orleans (formerly the University of New Orleans) is a public urban research university structured around the Dr. Robert A. Savoie College of Engineering, the Henry Bernstein College of Business Administration, the College of Sciences, the College of Liberal Arts & Education, and the School of Interdisciplinary Studies.\n\nFirst-year high-school seniors, post-secondary transfers, and returning adult learners apply online directly through LSU New Orleans Admissions (`lsuneworleans.edu/admissions`).',
        sourceUrls: [
          'https://www.lsuneworleans.edu/about',
          'https://www.lsuneworleans.edu/academics',
          'https://www.lsuneworleans.edu/admissions',
        ],
      },
      {
        headingEn: 'Louisiana core curriculum, ACT/SAT placement & TOPS/FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic first-year candidates arrange official high-school transcripts and ACT or SAT scores according to Louisiana public university placement and admission criteria, while transfer and adult applicants submit prior college transcripts for credit evaluation.\n\nLouisiana residency governs in-state tuition and state TOPS scholarship eligibility, paired with federal Pell Grants and campus awards via the FAFSA.',
        sourceUrls: [
          'https://www.lsuneworleans.edu/admissions',
        ],
      },
      {
        headingEn: 'Master’s and PhD programmes across Savoie, Bernstein & Sciences',
        bodyEn:
          'Graduate applicants pursuing master’s or doctoral degrees in engineering, marine/coastal sciences, business administration, urban planning, or liberal arts submit online graduate applications, official university transcripts, and departmental materials through LSU New Orleans Admissions.',
        sourceUrls: [
          'https://www.lsuneworleans.edu/academics',
          'https://www.lsuneworleans.edu/admissions',
        ],
      },
      {
        headingEn: 'International Privateers: credential evaluations, English & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates apply through LSU New Orleans Admissions, furnishing credential evaluations of non-U.S. coursework, TOEFL iBT, IELTS Academic, or Duolingo English Test scores, and I-20 financial backing documents.\n\nOnce admitted, F-1 students receive Form I-20 to book U.S. embassy visa appointments. Visa and SEVIS rules change periodically — verify current details on lsuneworleans.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.lsuneworleans.edu/admissions',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is LSU New Orleans the institution formerly known as the University of New Orleans?',
        answerEn:
          'Yes. LSU New Orleans (formerly University of New Orleans) is the public lakefront research university housing Savoie Engineering, Bernstein Business, Sciences, Liberal Arts & Education, and Interdisciplinary Studies.',
        sourceUrls: [
          'https://www.lsuneworleans.edu/about',
          'https://www.lsuneworleans.edu/academics',
        ],
      },
      {
        questionEn: 'Which English proficiency exams does LSU New Orleans accept from international students?',
        answerEn:
          'LSU New Orleans accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test alongside foreign credential evaluations and financial documentation.',
        sourceUrls: [
          'https://www.lsuneworleans.edu/admissions',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'lsu-new-orleans',
      'louisiana-state-university',
      'tulane-university',
      'xavier-university-of-louisiana',
    ],
    relatedGuideSlugs: [
      'louisiana-state-university-admission-guide',
      'state-scholarships-and-grants-usa',
      'credential-evaluation-for-us-admission',
    ],
    sources: [
      { label: 'LSU New Orleans — About (Formerly University of New Orleans)', url: 'https://www.lsuneworleans.edu/about' },
      { label: 'LSU New Orleans — Colleges & Academic Programs', url: 'https://www.lsuneworleans.edu/academics' },
      { label: 'LSU New Orleans — Undergraduate, Graduate & International Admissions', url: 'https://www.lsuneworleans.edu/admissions' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'LSU New Orleans admission guide',
      'University of New Orleans LSU transition admissions',
      'Savoie College of Engineering Bernstein Business',
      'LSU New Orleans international I-20',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'milwaukee-school-of-engineering-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'MSOE Admission Guide: Direct-Entry STEM & Diercks Computing',
    descriptionEn:
      'Step-by-step guide to Milwaukee School of Engineering (MSOE) in downtown Milwaukee: free direct-entry application vs Common App, Diercks Advanced Computing, Rader Business, Nursing, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Downtown Milwaukee tech', value: 'Private institute of technology in Milwaukee, WI (est. 1903)' },
      { label: 'Term-one direct entry', value: 'Admitted undergraduates start major coursework in their first term' },
      { label: 'Portals & degree scope', value: 'Free MSOE online app or Common App; bachelor’s & master’s only' },
      { label: 'Testing & language', value: 'Test-optional ACT/SAT; TOEFL iBT, IELTS Academic, or Duolingo' },
    ],
    sections: [
      {
        headingEn: 'Direct-entry STEM, Nursing & Rader Business in Milwaukee since 1903',
        bodyEn:
          'Founded in 1903 in downtown Milwaukee, Wisconsin, the Milwaukee School of Engineering (MSOE) delivers laboratory-intensive bachelor’s and master’s programmes across the Dwight and Dian Diercks School of Advanced Computing, Electrical, Computer and Biomedical Engineering, Mechanical and Industrial Engineering, Civil and Architectural Engineering and Construction Management, the Rader School of Business, the School of Nursing, Mathematics, and Humanities, Social Science and Communication.\n\nUnlike universities with a secondary sophomore gate into engineering or nursing, MSOE practises direct-entry undergraduate admission: admitted students hold a seat in their chosen major and start hands-on major classes in term one.',
        sourceUrls: [
          'https://www.msoe.edu/about-msoe/',
          'https://www.msoe.edu/academics/',
          'https://www.msoe.edu/admissions-aid/',
        ],
      },
      {
        headingEn: 'Free MSOE app vs Common App, test-optional ACT/SAT & aid',
        audience: 'domestic',
        bodyEn:
          'High-school seniors and transfer candidates apply via the fee-free MSOE online application or the Common Application. ACT and SAT submission is optional, with admissions counselors reviewing high-school mathematics (pre-calculus/calculus readiness for engineering and computing), chemistry/physics lab preparation, and cumulative GPA.\n\nEvery admitted domestic undergraduate receives academic merit scholarship consideration, supplemented by federal aid and Wisconsin Tuition Grants (for state residents) via the FAFSA.',
        sourceUrls: [
          'https://www.msoe.edu/admissions-aid/',
        ],
      },
      {
        headingEn: 'Applied master’s degrees in engineering, computing & business',
        bodyEn:
          'Because MSOE focuses exclusively on bachelor’s and master’s degrees, postgraduate study centres on applied master’s cohorts in engineering, Diercks machine learning/computing, nursing, and Rader business leadership, evaluated through MSOE Graduate Admissions.',
        sourceUrls: [
          'https://www.msoe.edu/academics/',
          'https://www.msoe.edu/admissions-aid/',
        ],
      },
      {
        headingEn: 'International Raiders: STEM transcripts, English exams & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and master’s candidates apply through MSOE International Admissions (`msoe.edu/admissions-aid/international-admissions/`), providing secondary or university transcripts, TOEFL iBT, IELTS Academic, or Duolingo English Test scores, and financial verification.\n\nAdmitted students receive Form I-20 for F-1 student visa interviews once financial backing is approved. Immigration rules change frequently — confirm current details on msoe.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.msoe.edu/admissions-aid/international-admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does direct-entry admission mean at Milwaukee School of Engineering?',
        answerEn:
          'Direct entry at MSOE means undergraduates are admitted directly into their engineering, Diercks computing, nursing, or Rader business major upon entry and begin major coursework in their first academic term without a secondary college application.',
        sourceUrls: [
          'https://www.msoe.edu/admissions-aid/',
        ],
      },
      {
        questionEn: 'Does MSOE charge an undergraduate application fee or require ACT/SAT scores?',
        answerEn:
          'MSOE offers a free institutional online application (alongside Common App) and evaluates undergraduate applicants on a test-optional basis for ACT and SAT scores.',
        sourceUrls: [
          'https://www.msoe.edu/admissions-aid/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'milwaukee-school-of-engineering',
      'marquette-university',
      'university-of-wisconsinmilwaukee',
      'illinois-institute-of-technology',
    ],
    relatedGuideSlugs: [
      'direct-admit-and-selective-major-admission-explained',
      'illinois-institute-of-technology-admission-guide',
      'abet-accreditation-explained',
    ],
    sources: [
      { label: 'MSOE — About Milwaukee School of Engineering (1903)', url: 'https://www.msoe.edu/about-msoe/' },
      { label: 'MSOE — Undergraduate & Master’s Academics', url: 'https://www.msoe.edu/academics/' },
      { label: 'MSOE — Direct-Entry Admissions & Financial Aid', url: 'https://www.msoe.edu/admissions-aid/' },
      { label: 'MSOE — International Admissions', url: 'https://www.msoe.edu/admissions-aid/international-admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Milwaukee School of Engineering admission guide',
      'MSOE direct entry engineering nursing',
      'Diercks School of Advanced Computing MSOE',
      'MSOE free application test optional',
    ],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions', 'engineering-disciplines-usa'],
  },
  {
    slug: 'morgan-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Morgan State Admission Guide: Baltimore Research Schools',
    descriptionEn:
      'Official guide to Morgan State University in Baltimore: Common App vs Morgan portal, Mitchell Engineering, Graves Business, Architecture & Planning, doctoral study, and OISS F-1/J-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northeast Baltimore campus', value: 'Maryland’s Public Urban Research University (est. 1867)' },
      { label: 'Named schools', value: 'Mitchell Engineering, Graves Business, Gilliam Liberal Arts & SAP' },
      { label: 'Undergraduate portals', value: 'Common Application or Morgan State online application' },
      { label: 'Testing & visas', value: 'Check SAT/ACT test-optional eligibility; OISS handles F-1/J-1' },
    ],
    sections: [
      {
        headingEn: 'Maryland’s Public Urban Research University & eight named schools',
        bodyEn:
          'Founded in 1867 in Baltimore, Maryland, Morgan State University awards bachelor’s, master’s, and doctoral degrees across the Clarence M. Mitchell, Jr. School of Engineering, the Earl G. Graves School of Business and Management, the School of Architecture and Planning, the James H. Gilliam, Jr. College of Liberal Arts, the School of Computer, Mathematical and Natural Sciences, the School of Education and Urban Studies, the School of Community Health and Policy, and the School of Social Work.\n\nIncoming freshmen and transfer students apply via either the Common Application or Morgan State’s online application portal.',
        sourceUrls: [
          'https://www.morgan.edu/about',
          'https://www.morgan.edu/academics',
          'https://www.morgan.edu/admissions-aid',
        ],
      },
      {
        headingEn: 'GPA-based SAT/ACT test-optional eligibility, MD residency & aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors check Morgan State’s GPA threshold for test-optional review versus submitting SAT or ACT scores for general admission, Casa/Access orientation pathways, or Honours scholarship consideration.\n\nMaryland state residency determines in-state versus out-of-state public tuition, and domestic applicants file the FAFSA to access federal grants, Maryland Higher Education Commission state awards, and Morgan institutional scholarships.',
        sourceUrls: [
          'https://www.morgan.edu/admissions-aid',
        ],
      },
      {
        headingEn: 'School of Graduate Studies master’s & doctoral admissions',
        bodyEn:
          'Postgraduate candidates pursuing master’s or research/professional doctorates in urban engineering, architecture, public health, social work, business, or natural sciences apply through Morgan’s graduate admissions system (`morgan.edu/admissions-aid`), meeting departmental transcript, reference, and statement rules.',
        sourceUrls: [
          'https://www.morgan.edu/academics',
          'https://www.morgan.edu/admissions-aid',
        ],
      },
      {
        headingEn: 'OISS international coordination: evaluations, English & F-1/J-1',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates work alongside Morgan Admissions and the Division of International Affairs / Office of International Student & Scholar Services (OISS, `morgan.edu/internationalaffairs`) to submit evaluated foreign transcripts, TOEFL iBT, IELTS Academic, or Duolingo English Test scores, and financial affidavits.\n\nOISS issues SEVIS Form I-20 (or DS-2019 for eligible exchange/J-1 scholars) once admission and funding checks conclude. Federal immigration rules change periodically — confirm current details on morgan.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.morgan.edu/admissions-aid',
          'https://www.morgan.edu/internationalaffairs',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portals can first-year students use to apply to Morgan State University?',
        answerEn:
          'First-year and transfer undergraduates may apply through either the Common Application or Morgan State University’s online application.',
        sourceUrls: [
          'https://www.morgan.edu/admissions-aid',
        ],
      },
      {
        questionEn: 'Which office supports F-1 and J-1 documentation at Morgan State?',
        answerEn:
          'Morgan’s Division of International Affairs and Office of International Student & Scholar Services (OISS) coordinates SEVIS F-1/J-1 documentation alongside Admissions review of credential evaluations and TOEFL, IELTS, or Duolingo scores.',
        sourceUrls: [
          'https://www.morgan.edu/internationalaffairs',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'morgan-state-university',
      'university-of-maryland-baltimore-county',
      'university-of-baltimore',
      'howard-university',
    ],
    relatedGuideSlugs: [
      'university-of-maryland-baltimore-county-admission-guide',
      'howard-university-admission-guide',
      'j1-vs-f1-visa-explained',
    ],
    sources: [
      { label: 'Morgan State University — About (Founded 1867)', url: 'https://www.morgan.edu/about' },
      { label: 'Morgan State University — Schools, Colleges & Accreditation', url: 'https://www.morgan.edu/academics' },
      { label: 'Morgan State University — Admissions & Aid', url: 'https://www.morgan.edu/admissions-aid' },
      { label: 'Morgan State University — Division of International Affairs & OISS', url: 'https://www.morgan.edu/internationalaffairs' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Morgan State University admission guide',
      'Clarence M Mitchell School of Engineering Graves Business',
      'Morgan State Baltimore Common App',
      'Morgan State OISS international students',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-baltimore-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Baltimore (UBalt) Admission Guide: Law & Merrick',
    descriptionEn:
      'Official guide to The University of Baltimore (UBalt) in Midtown Baltimore: UBalt online portal for undergraduate, transfer & graduate tracks, UBalt School of Law via LSAC/LSAT, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Midtown Baltimore setting', value: 'Public University System of Maryland institution in Baltimore' },
      { label: 'Four schools & colleges', value: 'Merrick Business, UBalt Law, Public Affairs & Yale Gordon Arts/Sci' },
      { label: 'Portals by degree', value: 'UBalt online admission portal; LSAC + LSAT for Juris Doctor (J.D.)' },
      { label: 'International English exams', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Midtown Baltimore’s four career-focused schools & colleges',
        bodyEn:
          'Located in Baltimore’s Midtown corridor, The University of Baltimore (UBalt) organises bachelor’s, master’s, doctoral, and professional legal education across four divisions: the Merrick School of Business, the University of Baltimore School of Law, the College of Public Affairs, and the Yale Gordon College of Arts and Sciences.\n\nFirst-time freshmen, community-college or four-year transfers, and master’s/doctoral applicants submit applications through UBalt’s online admission portal.',
        sourceUrls: [
          'https://www.ubalt.edu/academics/',
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
        ],
      },
      {
        headingEn: 'Maryland community-college transfers, USM residency & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Alongside incoming freshmen, UBalt serves transfer and working-professional undergraduates completing business, simulation/game design, cyber/applied technology, criminal justice, and public policy degrees.\n\nUniversity System of Maryland domicile criteria set in-state versus out-of-state tuition rates, while eligible domestic students file the FAFSA for federal grants, Maryland state aid, and UBalt transfer or freshman scholarships.',
        sourceUrls: [
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
        ],
      },
      {
        headingEn: 'UBalt School of Law J.D. via LSAC/LSAT & graduate business/public affairs',
        bodyEn:
          'Juris Doctor (J.D.) candidates apply to the University of Baltimore School of Law through the Law School Admission Council (LSAC) Credential Assembly Service with official LSAT scores (or approved law-school testing alternatives), personal statements, and letters of recommendation. Master’s and doctoral candidates in Merrick Business, Public Affairs, and Yale Gordon Arts & Sciences apply via UBalt’s graduate portal.',
        sourceUrls: [
          'https://www.ubalt.edu/academics/',
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
        ],
      },
      {
        headingEn: 'F-1 applicants at UBalt: evaluated non-U.S. records & English tests',
        audience: 'international',
        bodyEn:
          'International F-1 candidates submit evaluated non-U.S. academic transcripts, TOEFL iBT, IELTS Academic, or Duolingo English Test scores, and financial sponsorship documents through UBalt International Admission (confirming full-time on-campus F-1 programme eligibility before choosing an online or hybrid track).\n\nOnce financially cleared, UBalt issues Form I-20 for consular visa processing. Federal SEVIS rules change periodically — verify current guidelines on ubalt.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Juris Doctor (J.D.) candidates apply to the University of Baltimore School of Law?',
        answerEn:
          'Whereas undergraduate and general graduate applicants use UBalt’s online admission portal, J.D. candidates apply through LSAC with LSAT scores and law-school credentials.',
        sourceUrls: [
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
        ],
      },
      {
        questionEn: 'Which English proficiency tests are accepted by UBalt International Admission?',
        answerEn:
          'UBalt accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test alongside evaluated foreign transcripts.',
        sourceUrls: [
          'https://www.ubalt.edu/admission-and-aid/index.cfm',
        ],
      },
    ],
    relatedExamSlugs: ['lsat', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'university-of-baltimore',
      'morgan-state-university',
      'university-of-maryland-baltimore-county',
      'johns-hopkins-university',
    ],
    relatedGuideSlugs: [
      'lsat-and-lsac-cas-law-school-application-guide',
      'how-to-get-into-us-law-school',
      'mpp-vs-mpa-us-public-policy-masters',
    ],
    sources: [
      { label: 'The University of Baltimore — Four Schools & Colleges', url: 'https://www.ubalt.edu/academics/' },
      { label: 'UBalt — Undergraduate, Graduate, Law & International Admission', url: 'https://www.ubalt.edu/admission-and-aid/index.cfm' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Baltimore admission guide',
      'UBalt School of Law LSAC LSAT',
      'Merrick School of Business Yale Gordon UBalt',
      'UBalt F-1 international admission',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'professional-school-admissions-usa'],
  },
  {
    slug: 'north-seattle-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'North Seattle College Admission Guide: 2+2 Transfer & BAS',
    descriptionEn:
      'Practical guide to North Seattle College in Seattle, Washington: Washington State Online Admissions Portal, Associate 2+2 University Transfer, Bachelor of Applied Science (BAS), and F-1 routes.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northgate Seattle campus', value: 'Public college in Seattle awarding Associate & BAS degrees' },
      { label: 'Academic pathways', value: 'STEM, Business & Accounting, Health, Arts/Design & Humanities' },
      { label: 'Domestic portal', value: 'Washington State Online Admissions Portal (open-access & BAS)' },
      { label: 'International tracks', value: '2+2 Transfer, High School Completion Plus, Intensive English & BAS' },
    ],
    sections: [
      {
        headingEn: 'Associate Transfer (2+2), Career Training & four-year BAS degrees',
        bodyEn:
          'Located in northern Seattle, Washington, North Seattle College awards two-year associate degrees, short-term workforce certificates, and four-year Bachelor of Applied Science (BAS) degrees — without master’s or doctoral layers — organised around five Guided Pathways: Science, Technology, Engineering, and Math (STEM), Business and Accounting, Health and Medical, Arts, Design, and Graphics, and Social Sciences, Humanities, and Language.\n\nStudents frequently complete an Associate of Arts or Associate of Science transfer degree over two years before transferring as juniors into four-year universities, or stay at North Seattle to earn an upper-division BAS credential.',
        sourceUrls: [
          'https://northseattle.edu/about',
          'https://northseattle.edu/programs',
        ],
      },
      {
        headingEn: 'Washington State Online Admissions Portal, Running Start & aid',
        audience: 'domestic',
        bodyEn:
          'Domestic students begin through the Washington State Online Admissions Portal (`northseattle.edu/enrollment-funding`), selecting University Transfer, Career Training, or a selective/cohort Bachelor of Applied Science application.\n\nWashington residency governs lower in-state per-credit tuition rates, and eligible residents pair the federal FAFSA (or WASFA state form) with the Washington College Grant and Seattle Promise / workforce funding.',
        sourceUrls: [
          'https://northseattle.edu/enrollment-funding',
        ],
      },
      {
        headingEn: 'Upper-division Bachelor of Applied Science (BAS) cohort entry',
        bodyEn:
          'Applicants to North Seattle College’s four-year Bachelor of Applied Science programmes normally complete an associate degree or equivalent lower-division college credits plus prerequisite technical/business courses before submitting the BAS programme supplement.',
        sourceUrls: [
          'https://northseattle.edu/programs',
          'https://northseattle.edu/enrollment-funding',
        ],
      },
      {
        headingEn: 'Seattle Colleges International: 2+2, High School Completion Plus & F-1',
        audience: 'international',
        bodyEn:
          'International F-1 students apply through Seattle Colleges International Programs (`northseattle.edu/programs`) for Associate Transfer (2+2), High School Completion Plus (finishing a Washington high-school diploma and associate degree concurrently), Intensive English, or eligible Bachelor of Applied Science tracks. TOEFL iBT, IELTS, or Duolingo English Test scores are optional — used when seeking direct college-level English placement without ESL coursework.\n\nAdmitted students provide bank statements to receive Form I-20 for F-1 visa interviews. Federal visa rules change periodically — verify current details on northseattle.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://northseattle.edu/programs',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are TOEFL, IELTS, or Duolingo scores mandatory to enter North Seattle College as an F-1 student?',
        answerEn:
          'TOEFL iBT, IELTS, and Duolingo English Test scores are optional for general international admission — submitting qualifying scores enables direct placement into college-level English rather than Intensive English study.',
        sourceUrls: [
          'https://northseattle.edu/programs',
        ],
      },
      {
        questionEn: 'What four-year degrees can students earn at North Seattle College?',
        answerEn:
          'Alongside two-year University Transfer associate degrees, North Seattle College awards four-year Bachelor of Applied Science (BAS) degrees.',
        sourceUrls: [
          'https://northseattle.edu/programs',
          'https://northseattle.edu/enrollment-funding',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'duolingo-english-test'],
    relatedCollegeSlugs: [
      'north-seattle-college',
      'university-of-washington',
      'washington-state-university',
      'seattle-university',
    ],
    relatedGuideSlugs: [
      '2-plus-2-transfer-programs-explained',
      'community-college-for-international-students-f1',
      'how-to-get-into-university-of-washington',
    ],
    sources: [
      { label: 'North Seattle College — About NSC', url: 'https://northseattle.edu/about' },
      { label: 'North Seattle College — Bachelor’s, Transfer & International Programs', url: 'https://northseattle.edu/programs' },
      { label: 'North Seattle College — Admissions, Enrollment & Funding', url: 'https://northseattle.edu/enrollment-funding' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'North Seattle College admission guide',
      'Seattle Colleges 2+2 Associate Transfer',
      'North Seattle Bachelor of Applied Science BAS',
      'High School Completion Plus F-1 Seattle',
    ],
    tags: ['us-admissions', 'us-transfer-and-community-college', 'international-students-usa'],
  },
  {
    slug: 'university-of-alabama-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Alabama Admission Guide: Tuscaloosa & Portals',
    descriptionEn:
      'Official guide to The University of Alabama (UA) in Tuscaloosa: UA portal vs Common App, entry-year SAT/ACT policy, Computer Science, Graduate School requirements, and F-1 student visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Tuscaloosa origin', value: 'Public research university in Tuscaloosa, AL (instruction began 1831)' },
      { label: 'Freshman filing', value: 'UA institutional undergraduate portal or the Common Application' },
      { label: 'Testing verification', value: 'Confirm entry-year SAT or ACT rule on admissions.ua.edu/freshman/' },
      { label: 'Academic scope', value: 'Bachelor’s, master’s, PhD & professional tracks (incl. Computer Science)' },
    ],
    sections: [
      {
        headingEn: 'Tuscaloosa campus since 1831, Computer Science & portal options',
        bodyEn:
          'Opening for instruction in 1831 in Tuscaloosa, The University of Alabama (UA) spans bachelor’s, master’s, doctoral, and professional education across engineering and computing (including the Department of Computer Science), business, arts and sciences, communication, nursing, education, and law.\n\nProspective freshmen submit either Alabama’s institutional online application or the Common Application, arranging for secondary-school coursework transcripts to reach Tuscaloosa.',
        sourceUrls: [
          'https://www.ua.edu/about/',
          'https://admissions.ua.edu/freshman/',
        ],
      },
      {
        headingEn: 'Entry-year SAT/ACT check, Alabama residency & merit timelines',
        audience: 'domestic',
        bodyEn:
          'High-school seniors verify UA’s current entry-year SAT and ACT policy — both for general freshman admission and for competitive automatic or holistic merit scholarship tiers — on `admissions.ua.edu/freshman/` before finalizing test-score sends.\n\nAlabama residency rules distinguish resident from out-of-state tuition charges, while domestic families submit the FAFSA for federal grants, loans, work-study, and Alabama state assistance.',
        sourceUrls: [
          'https://admissions.ua.edu/freshman/',
        ],
      },
      {
        headingEn: 'UA Graduate School master’s & doctoral requirements',
        bodyEn:
          'Graduate applicants review degree-specific GPA, statement, reference, and entrance exam expectations on the UA Graduate School portal (`graduate.ua.edu/applicants/requirements/`), whereas Juris Doctor candidates apply separately via LSAC.',
        sourceUrls: [
          'https://graduate.ua.edu/applicants/requirements/',
        ],
      },
      {
        headingEn: 'Crimson Tide international applicants: English proof & SEVIS',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate candidates select their applicant category on UA International Admissions and satisfy published secondary-record and English-proficiency requirements, while graduate candidates follow UA Graduate School language rules.\n\nEnrolling F-1 students document financial sponsorship with Capstone International Services to obtain Form I-20 ahead of consular visa appointments. U.S. immigration rules shift — verify current policies on ua.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.ua.edu/freshman/',
          'https://graduate.ua.edu/applicants/requirements/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can incoming freshmen use Common App to apply to The University of Alabama?',
        answerEn:
          'Yes. Prospective freshmen can apply through either The University of Alabama’s own online portal or the Common Application.',
        sourceUrls: [
          'https://admissions.ua.edu/freshman/',
        ],
      },
      {
        questionEn: 'Where should applicants verify UA’s current SAT/ACT testing rule?',
        answerEn:
          'Because testing rules for admission and merit scholarships are set by entry cycle, freshmen should check the current policy on admissions.ua.edu/freshman/.',
        sourceUrls: [
          'https://admissions.ua.edu/freshman/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-alabama',
      'auburn-university',
      'university-of-alabama-at-birmingham',
      'university-of-mississippi',
    ],
    relatedGuideSlugs: [
      'merit-scholarships-vs-need-based-aid',
      'sat-vs-act-which-to-take',
      'departmental-and-merit-scholarships-from-colleges',
    ],
    sources: [
      { label: 'The University of Alabama — About UA (1831)', url: 'https://www.ua.edu/about/' },
      { label: 'UA Admissions — Freshman Requirements & Testing Policy', url: 'https://admissions.ua.edu/freshman/' },
      { label: 'UA Graduate School — Applicant Requirements', url: 'https://graduate.ua.edu/applicants/requirements/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Alabama admission guide',
      'UA Tuscaloosa freshman Common App',
      'Alabama SAT ACT scholarship policy',
      'UA Graduate School requirements',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'scholarships-deep-dive-usa'],
  },
  {
    slug: 'university-of-arkansas-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Arkansas Admission Guide: Fayetteville Routes',
    descriptionEn:
      'Step-by-step guide to University of Arkansas (U of A) admissions in Fayetteville: GPA-based test-score routes, EECS computing, Graduate School portals, IELTS proficiency, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Ozark land-grant campus', value: 'Public research university in Fayetteville, Arkansas (est. 1871)' },
      { label: 'Testing nuances', value: 'Route-dependent score rules for admission, placement & fellowships' },
      { label: 'Engineering & CS', value: 'Department of Electrical Engineering and Computer Science' },
      { label: 'Language verification', value: 'IELTS accepted on Fayetteville’s international undergraduate track' },
    ],
    sections: [
      {
        headingEn: 'Fayetteville land-grant campus, EECS & GPA-linked score policy',
        bodyEn:
          'Founded in 1871 in Fayetteville in Northwest Arkansas, the University of Arkansas (U of A) offers bachelor’s, master’s, doctoral, and professional degrees, including programmes within the Department of Electrical Engineering and Computer Science.\n\nFirst-year candidates consult U of A’s dedicated `test-scores-and-applying` matrix before filing: depending on cumulative high-school GPA, test scores may be optional for general admission yet still factor into mathematics/English course placement, Honours College entry, or competitive fellowship review.',
        sourceUrls: [
          'https://publicinfo.uark.edu/institutional-data/',
          'https://admissions.uark.edu/apply/test-scores-and-applying.php',
        ],
      },
      {
        headingEn: 'Arkansas state aid, regional tuition awards & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors track priority autumn scholarship dates and verify how transcript GPA and optional exam scores interact with U of A’s surrounding-state tuition reductions or in-state Arkansas scholarship programmes.\n\nFiling the FAFSA connects U.S. students with federal grants, work-study, and institutional Fayetteville need-based packages.',
        sourceUrls: [
          'https://admissions.uark.edu/apply/test-scores-and-applying.php',
        ],
      },
      {
        headingEn: 'Graduate School & International Education postgraduate filing',
        bodyEn:
          'Master’s, educational specialist, and doctoral applicants apply through U of A’s Graduate School (`graduate-students.uark.edu/admissions/`), confirming departmental assistantship deadlines, academic transcripts, and programme-specific entrance criteria.',
        sourceUrls: [
          'https://graduate-students.uark.edu/admissions/',
        ],
      },
      {
        headingEn: 'International Razorbacks: translated transcripts, IELTS & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates follow Fayetteville’s international admissions guide (`international-students.uark.edu`) to submit official secondary transcripts, certified English translations, and English-proficiency scores such as IELTS.\n\nFollowing admission and financial sponsorship review, U of A issues Form I-20 for F-1 visa interviews. Federal SEVIS regulations change periodically — confirm current policies on uark.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://international-students.uark.edu/admissions/undergraduate-students.php',
          'https://graduate-students.uark.edu/admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do test scores work for first-year applicants at the University of Arkansas?',
        answerEn:
          'U of A publishes route-specific testing rules based on high-school GPA, distinguishing general admission eligibility from course placement, Honours, and scholarship review.',
        sourceUrls: [
          'https://admissions.uark.edu/apply/test-scores-and-applying.php',
        ],
      },
      {
        questionEn: 'Does the University of Arkansas accept IELTS from international undergraduates?',
        answerEn:
          'Yes. IELTS is an accepted undergraduate English-proficiency option on the University of Arkansas international admissions checklist.',
        sourceUrls: [
          'https://international-students.uark.edu/admissions/undergraduate-students.php',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-arkansas',
      'arkansas-state-university',
      'university-of-arkansas-at-little-rock',
      'university-of-oklahoma',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'honors-colleges-at-public-universities-guide',
      'is-test-optional-still-a-thing',
    ],
    sources: [
      { label: 'University of Arkansas — Institutional Data & History (1871)', url: 'https://publicinfo.uark.edu/institutional-data/' },
      { label: 'U of A Admissions — Test Scores and Applying by Route', url: 'https://admissions.uark.edu/apply/test-scores-and-applying.php' },
      { label: 'U of A International Admissions — Undergraduate Students', url: 'https://international-students.uark.edu/admissions/undergraduate-students.php' },
      { label: 'U of A Graduate School — Admissions', url: 'https://graduate-students.uark.edu/admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Arkansas admission guide',
      'UArk Fayetteville test scores placement',
      'University of Arkansas EECS computing',
      'UArk international IELTS admissions',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-delaware-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Delaware (UD) Admission Guide: STARS & Newark',
    descriptionEn:
      'Complete admission guide to the University of Delaware (UD) in Newark: STARS self-reported record, direct Common App vs Academic Transitions conditional entry, CIS computing, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Newark roots & charter', value: 'Institutional roots in 1743; Delaware state charter in 1833' },
      { label: 'Domestic grade entry', value: 'Self-Reported Transcript and Academic Record System (STARS)' },
      { label: 'Two international tracks', value: 'Common App (direct entry) or Academic Transitions (conditional)' },
      { label: 'Computing & degrees', value: 'Computer & Information Sciences; bachelor’s through PhD' },
    ],
    sections: [
      {
        headingEn: '1743 Newark origins, CIS computing & undergraduate pathways',
        bodyEn:
          'Tracing its academic roots to 1743 and receiving its Delaware state charter in 1833, the University of Delaware (UD) in Newark offers bachelor’s, master’s, doctoral, and professional education across engineering and computing — including the Department of Computer and Information Sciences — alongside arts, sciences, business, agriculture, earth/ocean studies, and health.\n\nUndergraduate evaluation focuses on multi-year secondary course progression, calculus/lab readiness for STEM majors, and timely autumn Early Action or Regular Decision filing.',
        sourceUrls: [
          'https://www.udel.edu/about/',
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/international-admissions/',
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/freshman-admissions/',
        ],
      },
      {
        headingEn: 'STARS grade reporting, First State residency & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors enter their courses and marks via the Self-Reported Transcript and Academic Record System (STARS) rather than mailing initial paper transcripts, sending an official final graduation transcript only upon enrolling.\n\nDelaware residency governs in-state tuition eligibility, while domestic students submit the FAFSA for federal grants, Delaware Higher Education Office state scholarships, and Blue Hen merit packages.',
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/freshman-admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UD Graduate College master’s & doctoral admissions',
        bodyEn:
          'Postgraduate candidates apply online through the UD Graduate College (`udel.edu/academics/colleges/grad`), aligning departmental research statements, faculty advisor fit, letters of recommendation, and prior university transcripts with winter/spring funding deadlines.',
        sourceUrls: [
          'https://www.udel.edu/academics/colleges/grad/prospective-students/grad-admissions/',
        ],
      },
      {
        headingEn: 'Direct Common App vs Academic Transitions conditional entry & I-20',
        audience: 'international',
        bodyEn:
          'UD distinguishes two undergraduate entry channels for international students (`udel.edu/.../international-admissions/`): applicants who already satisfy English-proficiency benchmarks (such as IELTS) apply for direct first-year admission via the Common Application, whereas academically qualified students still building English fluency submit the separate Academic Transitions conditional application through UD’s English Language Institute.\n\nOnce admitted and financially verified, students work with UD’s Office for International Students and Scholars to obtain Form I-20 for F-1 visas. Immigration rules evolve — confirm current details on udel.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/international-admissions/',
          'https://www.udel.edu/academics/colleges/grad/prospective-students/grad-admissions/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between direct admission and Academic Transitions at UD?',
        answerEn:
          'International freshmen meeting UD’s direct English requirement (including IELTS) apply via the Common Application, whereas students seeking conditional English-plus-credit entry use UD’s separate Academic Transitions application.',
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/international-admissions/',
        ],
      },
      {
        questionEn: 'How do domestic high-school seniors submit grades when applying to Delaware?',
        answerEn:
          'Domestic first-year candidates report secondary courses and grades using the Self-Reported Transcript and Academic Record System (STARS) and send an official final transcript after graduation.',
        sourceUrls: [
          'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/freshman-admissions/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-delaware',
      'delaware-state-university',
      'wilmington-university',
      'university-of-maryland-college-park',
    ],
    relatedGuideSlugs: [
      'self-reported-scores-and-srar-explained',
      'how-to-get-into-university-of-maryland',
      'english-test-requirements-for-us-universities',
    ],
    sources: [
      { label: 'University of Delaware — About UD (1743 Roots & 1833 Charter)', url: 'https://www.udel.edu/about/' },
      { label: 'UD Admissions — International Undergraduate & Academic Transitions', url: 'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/international-admissions/' },
      { label: 'UD Graduate College — Prospective Graduate Admissions', url: 'https://www.udel.edu/academics/colleges/grad/prospective-students/grad-admissions/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions & STARS — University of Delaware', url: 'https://www.udel.edu/apply/undergraduate-admissions/apply-to-ud/freshman-admissions/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Delaware admission guide',
      'UD Newark STARS self reported transcript',
      'UD Academic Transitions conditional IELTS',
      'Delaware Computer and Information Sciences',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-hawaii-at-manoa-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UH Mānoa Admission Guide: Honolulu & Self-Reported Grades',
    descriptionEn:
      'Admissions overview for the University of Hawaiʻi at Mānoa in Honolulu: self-reported high-school record workflow, Information & Computer Sciences, Graduate Division, and IELTS/F-1 rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Oʻahu valley campus', value: 'Public land-, sea-, and space-grant campus in Honolulu (est. 1907)' },
      { label: 'Computing department', value: 'Department of Information and Computer Sciences (ICS)' },
      { label: 'Freshman transcript step', value: 'Self-reported secondary grades at filing; keep official copy ready' },
      { label: 'Overseas language exam', value: 'IELTS Academic accepted for non-native English applicants' },
    ],
    sections: [
      {
        headingEn: 'Mānoa Valley research campus in Honolulu & ICS computing',
        bodyEn:
          'Founded in 1907 in Mānoa Valley above downtown Honolulu on Oʻahu, the University of Hawaiʻi at Mānoa delivers undergraduate, master’s, doctoral, and professional curricula spanning ocean and earth sciences, Pacific/Asian area studies, tropical agriculture, health, business, engineering, and the Department of Information and Computer Sciences (ICS).\n\nProspective bachelor’s entrants choose an intended Honolulu major on the undergraduate application and verify whether selective colleges impose extra math or science benchmarks.',
        sourceUrls: [
          'https://manoa.hawaii.edu/about/history/',
          'https://manoa.hawaii.edu/admissions/international/',
          'https://manoa.hawaii.edu/admissions/freshman/',
        ],
      },
      {
        headingEn: 'Self-reported freshman grades, Pacific/WUE tuition & federal aid',
        audience: 'domestic',
        bodyEn:
          'Incoming U.S. high-school seniors enter their secondary coursework and grades directly onto the first-year application via Mānoa’s self-reporting workflow, keeping an official high-school transcript on standby should admissions officers request verification prior to graduation.\n\nHawaiʻi statutory domicile sets resident tuition, while Western Undergraduate Exchange (WUE) participants from participating Western states/territories check reduced regional rates alongside federal FAFSA Pell Grants and Rainbow Warrior awards.',
        sourceUrls: [
          'https://manoa.hawaii.edu/admissions/freshman/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UH Mānoa Graduate Division master’s & PhD requirements',
        bodyEn:
          'Scholars targeting master’s or doctoral degrees apply through the UH Mānoa Graduate Division (`manoa.hawaii.edu/graduate`), confirming accredited bachelor’s standing, cumulative grade averages, faculty research sponsorship, and departmental application windows.',
        sourceUrls: [
          'https://manoa.hawaii.edu/graduate/admissions-requirements/',
        ],
      },
      {
        headingEn: 'Pacific Rim & global entrants: IELTS Academic & SEVIS steps',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate candidates inspect Mānoa’s international admissions page (`manoa.hawaii.edu/admissions/international/`) to confirm which secondary school certificates, official translations, and IELTS Academic results apply to their educational system.\n\nSelected F-1 entrants submit confidential financial statements covering non-resident Honolulu study costs before Mānoa issues Form I-20. Visa regulations shift over time — check current guidelines on manoa.hawaii.edu and studyinthestates.dhs.gov prior to acting.',
        sourceUrls: [
          'https://manoa.hawaii.edu/admissions/international/',
          'https://manoa.hawaii.edu/graduate/admissions-requirements/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do domestic freshmen mail paper high-school transcripts immediately when applying to UH Mānoa?',
        answerEn:
          'Domestic first-year candidates complete Mānoa’s application using self-reported school grades first, keeping official transcripts ready whenever requested and after high-school graduation.',
        sourceUrls: [
          'https://manoa.hawaii.edu/admissions/freshman/',
        ],
      },
      {
        questionEn: 'Is IELTS Academic accepted for international undergraduate entry at UH Mānoa?',
        answerEn:
          'Yes. UH Mānoa lists IELTS Academic among its international undergraduate English-proficiency options when an applicant is not exempt.',
        sourceUrls: [
          'https://manoa.hawaii.edu/admissions/international/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-hawaii-at-manoa',
      'university-of-hawaii-at-hilo',
      'hawaii-pacific-university',
      'university-of-oregon',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'self-reported-scores-and-srar-explained',
      'cost-of-living-for-students-by-us-city',
    ],
    sources: [
      { label: 'UH Mānoa — Campus History (1907 Founding)', url: 'https://manoa.hawaii.edu/about/history/' },
      { label: 'UH Mānoa Admissions — International Undergraduate Applicants', url: 'https://manoa.hawaii.edu/admissions/international/' },
      { label: 'UH Mānoa Graduate Division — Admissions Requirements', url: 'https://manoa.hawaii.edu/graduate/admissions-requirements/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions & WUE — University of Hawaiʻi at Mānoa', url: 'https://manoa.hawaii.edu/admissions/freshman/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Hawaii at Manoa admission guide',
      'UH Manoa Honolulu self reported grades',
      'UH Manoa Information and Computer Sciences',
      'UH Manoa international IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-idaho-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Idaho Admission Guide: Moscow & Vandal Gateway',
    descriptionEn:
      'Step-by-step guide to the University of Idaho in Moscow: score-based vs Vandal Gateway freshman entry, Computer Science & Cybersecurity, College of Graduate Studies, and IELTS/F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Palouse campus', value: 'Public land-grant research institution in Moscow, Idaho (est. 1889)' },
      { label: 'Freshman pathways', value: 'Standard GPA/score route or test-free Vandal Gateway option' },
      { label: 'Cyber & CS focus', value: 'Department of Computer Science and Cybersecurity' },
      { label: 'Graduate & English', value: 'College of Graduate Studies; IELTS accepted for overseas entry' },
    ],
    sections: [
      {
        headingEn: 'Moscow Palouse setting, CS & Cybersecurity & Vandal Gateway',
        bodyEn:
          'Chartered in 1889 in the Palouse hills of Moscow, Idaho, the University of Idaho spans undergraduate, master’s, doctoral, and professional law/natural-resource programmes, anchored in computing by its Department of Computer Science and Cybersecurity.\n\nFirst-year undergraduate applicants evaluate which Moscow admission route matches their secondary GPA: students either supply test results where helpful for automatic criteria or choose the Vandal Gateway option when applying without standardized test scores.',
        sourceUrls: [
          'https://catalog.uidaho.edu/university/',
          'https://www.uidaho.edu/international/admissions',
        ],
      },
      {
        headingEn: 'Idaho Launch/residency context, WUE & federal student aid',
        audience: 'domestic',
        bodyEn:
          'Idaho high-school graduates and out-of-state U.S. applicants send secondary transcripts early to lock in Vandal merit awards, Western Undergraduate Exchange (WUE) consideration for Western states, or Idaho resident tuition rates.\n\nCompleting the FAFSA links eligible domestic families with federal Pell funding, state workforce/higher-education grants, and Moscow campus aid.',
        sourceUrls: [
          'https://catalog.uidaho.edu/university/',
        ],
      },
      {
        headingEn: 'College of Graduate Studies deadlines & research mentorship',
        bodyEn:
          'Candidates for M.S., M.A., M.Eng., or Ph.D. degrees file through the College of Graduate Studies (`uidaho.edu/graduate-studies`), matching departmental application dates, letters of reference, statements of research interest, and assistantship timelines.',
        sourceUrls: [
          'https://www.uidaho.edu/graduate-studies/admissions/application-and-deadlines',
        ],
      },
      {
        headingEn: 'Global Vandals: foreign credential checks, IELTS & Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. applicants consult Idaho’s international admissions hub (`uidaho.edu/international/admissions`) for secondary or college transcript rules and submit IELTS scores (or another published option) to verify English fluency.\n\nOnce admitted, incoming students document financial sponsorship with the International Programs Office to secure Form I-20 for F-1 visa interviews. Federal SEVIS regulations change — reconfirm details on uidaho.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://www.uidaho.edu/international/admissions',
          'https://www.uidaho.edu/graduate-studies/admissions/application-and-deadlines',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Vandal Gateway option at the University of Idaho?',
        answerEn:
          'Vandal Gateway provides a structured University of Idaho first-year admission pathway for applicants entering without standardized test scores or whose high-school record falls outside standard score-based brackets.',
        sourceUrls: [
          'https://catalog.uidaho.edu/university/',
        ],
      },
      {
        questionEn: 'Does the University of Idaho accept IELTS for international admission?',
        answerEn:
          'Yes. IELTS is listed among accepted English-proficiency exams on the University of Idaho’s international admissions checklist.',
        sourceUrls: [
          'https://www.uidaho.edu/international/admissions',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-idaho',
      'boise-state-university',
      'idaho-state-university',
      'washington-state-university',
    ],
    relatedGuideSlugs: [
      'cybersecurity-major-guide-usa',
      'wue-and-regional-tuition-exchange-programs-explained',
      'assistantships-ta-ra-funding-explained',
    ],
    sources: [
      { label: 'University of Idaho Catalog — Institutional History (1889)', url: 'https://catalog.uidaho.edu/university/' },
      { label: 'University of Idaho — International Admissions', url: 'https://www.uidaho.edu/international/admissions' },
      { label: 'U of I College of Graduate Studies — Application & Deadlines', url: 'https://www.uidaho.edu/graduate-studies/admissions/application-and-deadlines' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Idaho admission guide',
      'Vandal Gateway Moscow Idaho',
      'University of Idaho Computer Science and Cybersecurity',
      'UIdaho international IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'stem-majors-deep-dive-usa'],
  },
  {
    slug: 'university-of-kentucky-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Kentucky (UK) Admission Guide: Lexington',
    descriptionEn:
      'Lexington admissions handbook for the University of Kentucky: UK application vs Common App, high-school counselor transcripts, Computer Science, UK Graduate School, and TOEFL iBT.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Lexington founding', value: 'Chartered in 1865 in Kentucky’s Bluegrass region' },
      { label: 'Application options', value: 'UK online application or Common App + school transcript' },
      { label: 'Computing & degrees', value: 'Department of Computer Science; bachelor’s through PhD' },
      { label: 'English requirement', value: 'TOEFL iBT accepted (verify schooling exemptions first)' },
    ],
    sections: [
      {
        headingEn: 'Lexington Bluegrass campus & counselor-sent high-school records',
        bodyEn:
          'Chartered in 1865 in central Lexington, the University of Kentucky (UK) brings together liberal arts, engineering — featuring the Department of Computer Science — business, agriculture, and clinical/professional disciplines on one Bluegrass campus.\n\nProspective undergraduates submit Kentucky’s online form or Common App and ask their high-school guidance office to send an official secondary record directly to UK’s Lexington admissions team.',
        sourceUrls: [
          'https://medicine.uky.edu/centers/sbcoa/about-uk',
          'https://international.uky.edu/apply/admission-requirements',
          'https://admission.uky.edu/freshman/admission-checklist',
        ],
      },
      {
        headingEn: 'Kentucky tuition classification, merit deadlines & student aid',
        audience: 'domestic',
        bodyEn:
          'Twelfth-grade applicants across the United States aim for UK’s autumn Early Action window when competing for academic scholarships and selective cohorts.\n\nKentucky residency rules govern in-state versus out-of-state tuition billing, and U.S. families complete federal FAFSA forms to access need-based aid alongside state educational assistance.',
        sourceUrls: [
          'https://admission.uky.edu/freshman/admission-checklist',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s & Ph.D. dossiers via gradschool.uky.edu',
        bodyEn:
          'Graduate degree seekers open an account at `gradschool.uky.edu/admissions/application-process` to submit university mark sheets, letters of evaluation, curriculum vitae, and research essays before faculty assistantship reviews begin.',
        sourceUrls: [
          'https://gradschool.uky.edu/admissions/application-process',
        ],
      },
      {
        headingEn: 'International Wildcats: TOEFL iBT, exemptions & Lexington I-20',
        audience: 'international',
        bodyEn:
          'Students educated outside the United States consult `international.uky.edu/apply/admission-requirements` to check transcript attestation rules, English-schooling waiver eligibility, and TOEFL iBT score delivery.\n\nOnce admitted, non-immigrant degree seekers document financial resources with the UK International Center to obtain Form I-20 for F-1 student visa processing. Federal visa rules change from cycle to cycle — verify current instructions on uky.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://international.uky.edu/apply/admission-requirements',
          'https://gradschool.uky.edu/admissions/application-process',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portals can first-year students use to apply to the University of Kentucky?',
        answerEn:
          'Applicants may use the University of Kentucky’s undergraduate portal or Common App, paired with an official transcript sent by their high school.',
        sourceUrls: [
          'https://international.uky.edu/apply/admission-requirements',
          'https://admission.uky.edu/freshman/admission-checklist',
        ],
      },
      {
        questionEn: 'Does the University of Kentucky accept TOEFL iBT for international undergraduate admission?',
        answerEn:
          'Yes. UK’s international admissions page lists TOEFL iBT alongside multi-year English-schooling exemption criteria.',
        sourceUrls: [
          'https://international.uky.edu/apply/admission-requirements',
        ],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: [
      'university-of-kentucky',
      'university-of-louisville',
      'berea-college',
      'university-of-tennessee-knoxville',
    ],
    relatedGuideSlugs: [
      'toefl-ibt-test-structure-and-scoring-explained',
      'honors-colleges-at-public-universities-guide',
      'state-scholarships-and-grants-usa',
    ],
    sources: [
      { label: 'University of Kentucky — About UK & 1865 Founding', url: 'https://medicine.uky.edu/centers/sbcoa/about-uk' },
      { label: 'UK International Center — Undergraduate Admission Requirements', url: 'https://international.uky.edu/apply/admission-requirements' },
      { label: 'UK Graduate School — Application Process', url: 'https://gradschool.uky.edu/admissions/application-process' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admission Checklist — University of Kentucky', url: 'https://admission.uky.edu/freshman/admission-checklist' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Kentucky admission guide',
      'UKY Lexington Common App freshman',
      'UKY international TOEFL exemption',
      'UK Graduate School application',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'louisiana-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'LSU Baton Rouge Admission Guide: Common App & Graduate',
    descriptionEn:
      'Step-by-step admission guide to Louisiana State University (LSU) in Baton Rouge: Common App freshman filing, Computer Science, LSU Graduate School checklist, IELTS, and F-1 student visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Baton Rouge roots', value: 'Established 1853, opened 1860, later relocated to Baton Rouge, LA' },
      { label: 'First-year platform', value: 'Common Application paired with LSU’s material checklist' },
      { label: 'Academic reach', value: 'Bachelor’s, master’s, doctoral & professional study (incl. CS)' },
      { label: 'Overseas English option', value: 'IELTS accepted on LSU’s international undergraduate route' },
    ],
    sections: [
      {
        headingEn: 'Mississippi River Baton Rouge campus, CS & Common App entry',
        bodyEn:
          'Tracing its institutional establishment to 1853 and initial 1860 opening before relocating to Baton Rouge along the Mississippi River, Louisiana State University (LSU) spans land-, sea-, and space-grant research across engineering and computing — including the Department of Computer Science — agriculture, business, coast and environment, humanities, science, and professional disciplines.\n\nFirst-year candidates submit the Common Application and monitor LSU’s applicant portal to follow up on outstanding transcripts, recommendations, and honours consideration.',
        sourceUrls: [
          'https://www.lsu.edu/oie/files/institutional-info-guide.pdf',
          'https://www.lsu.edu/admissions/apply/international.php',
          'https://www.lsu.edu/admissions/apply/freshman.php',
        ],
      },
      {
        headingEn: 'Louisiana state core coursework, Baton Rouge residency & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Louisiana seniors align secondary coursework with state college-preparatory units while out-of-state U.S. applicants review LSU merit award priority dates on the freshman checklist.\n\nLouisiana residency governs in-state tuition charges, and domestic households complete the FAFSA to pair federal Pell Grants and state tuition awards with Tiger institutional scholarships.',
        sourceUrls: [
          'https://www.lsu.edu/admissions/apply/freshman.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'LSU Graduate School pre-application steps & faculty review',
        bodyEn:
          'Candidates for master’s or doctoral degrees consult `before_you_apply` at the LSU Graduate School (`lsu.edu/graduateschool`), verifying accredited prior degrees, departmental deadlines, GRE/waiver statuses, and graduate assistantship funding opportunities.',
        sourceUrls: [
          'https://www.lsu.edu/graduateschool/admissions/before_you_apply.php',
        ],
      },
      {
        headingEn: 'International Tigers in Baton Rouge: school records, IELTS & I-20',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate candidates use LSU’s international instructions (`lsu.edu/admissions/apply/international.php`) to report secondary-school academic records and determine whether an English proficiency exam such as IELTS is needed.\n\nEnrolling F-1 students submit financial verification to LSU International Services to obtain Form I-20 prior to consular visa interviews. Federal SEVIS rules shift — reconfirm policies on lsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.lsu.edu/admissions/apply/international.php',
          'https://www.lsu.edu/graduateschool/admissions/before_you_apply.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which platform do incoming freshmen use to apply to LSU Baton Rouge?',
        answerEn:
          'First-year candidates submit the Common Application for LSU Baton Rouge admission and track supporting items through LSU’s admissions checklist.',
        sourceUrls: [
          'https://www.lsu.edu/admissions/apply/international.php',
          'https://www.lsu.edu/admissions/apply/freshman.php',
        ],
      },
      {
        questionEn: 'Is LSU Baton Rouge separate from LSU New Orleans?',
        answerEn:
          'Yes. LSU in Baton Rouge (established 1853) and LSU New Orleans on Lake Pontchartrain operate separate campuses, admissions portals, and degree catalogues.',
        sourceUrls: [
          'https://www.lsu.edu/oie/files/institutional-info-guide.pdf',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'louisiana-state-university',
      'lsu-new-orleans',
      'tulane-university',
      'university-of-mississippi',
    ],
    relatedGuideSlugs: [
      'lsu-new-orleans-admission-guide',
      'veterinary-and-optometry-school-admissions-usa',
      'graduate-assistantships-and-tuition-waivers-international',
    ],
    sources: [
      { label: 'LSU Office of Institutional Effectiveness — Institutional Info Guide (1853)', url: 'https://www.lsu.edu/oie/files/institutional-info-guide.pdf' },
      { label: 'LSU Admissions — International Undergraduate Applicants', url: 'https://www.lsu.edu/admissions/apply/international.php' },
      { label: 'LSU Graduate School — Before You Apply', url: 'https://www.lsu.edu/graduateschool/admissions/before_you_apply.php' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admission — Louisiana State University', url: 'https://www.lsu.edu/admissions/apply/freshman.php' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'Louisiana State University admission guide',
      'LSU Baton Rouge Common App',
      'LSU international IELTS admissions',
      'LSU Graduate School before you apply',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-missouri-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Missouri (Mizzou) Admission Guide: Columbia',
    descriptionEn:
      'Official guide to University of Missouri (Mizzou) admissions in Columbia: Mizzou app vs Common App, David L. Payne EECS, Graduate School steps, IELTS score reporting, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Columbia AAU campus', value: 'Public land-grant research university in Columbia, MO (est. 1839)' },
      { label: 'Freshman options', value: 'Mizzou undergraduate application or the Common Application' },
      { label: 'Engineering & CS', value: 'David L. Payne Dept. of Electrical Engineering & Computer Science' },
      { label: 'Language reporting', value: 'IELTS accepted with direct score-reporting to Columbia' },
    ],
    sections: [
      {
        headingEn: '1839 Columbia campus, Payne EECS & freshman portals',
        bodyEn:
          'Founded in 1839 in Columbia as a public land-grant research university west of the Mississippi River, the University of Missouri (Mizzou) unites undergraduate, master’s, doctoral, and clinical/professional faculties — including the David L. Payne Department of Electrical Engineering and Computer Science — on one central Missouri campus.\n\nHigh-school seniors choose between Mizzou’s own undergraduate application and the Common Application after reviewing Mizzou’s high-school core coursework expectations and test-optional versus score-submitted pathways.',
        sourceUrls: [
          'https://missouri.edu/about',
          'https://admissions.missouri.edu/apply/international/how-to-apply/',
          'https://admissions.missouri.edu/apply/',
          'https://admissions.missouri.edu/apply/freshmen/',
        ],
      },
      {
        headingEn: 'Missouri tuition categories, freshman scholarships & FAFSA',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors review Mizzou’s core coursework requirements and scholarship deadlines on admissions.missouri.edu, comparing Missouri resident versus non-resident tuition schedules.\n\nFiling the FAFSA connects eligible domestic students with federal grants, work-study opportunities, and Mizzou financial aid and scholarship packages.',
        sourceUrls: [
          'https://admissions.missouri.edu/apply/freshmen/',
          'https://admissions.missouri.edu/costs-aid/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Mizzou Graduate School master’s & PhD admissions',
        bodyEn:
          'Graduate candidates submit online applications through the Mizzou Graduate School (`gradschool.missouri.edu/admissions/apply/`), uploading unofficial/official transcripts, CV, personal statements, and letters of reference by each academic department’s deadline.',
        sourceUrls: [
          'https://gradschool.missouri.edu/admissions/apply/',
        ],
      },
      {
        headingEn: 'International Tigers at Mizzou: IELTS score sends & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate candidates follow Mizzou’s step-by-step international guide (`admissions.missouri.edu/apply/international/how-to-apply/`), arranging secondary academic records and agency-sent English test results such as IELTS.\n\nOnce admitted, incoming students upload financial documentation through Mizzou International Programs to receive Form I-20 for F-1 visa appointments. Visa rules evolve — confirm current details on missouri.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://admissions.missouri.edu/apply/international/how-to-apply/',
          'https://gradschool.missouri.edu/admissions/apply/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can first-year students apply to the University of Missouri in Columbia?',
        answerEn:
          'Incoming freshmen may choose either Mizzou’s institutional undergraduate application or the Common Application.',
        sourceUrls: [
          'https://admissions.missouri.edu/apply/international/how-to-apply/',
          'https://admissions.missouri.edu/apply/',
        ],
      },
      {
        questionEn: 'Does Mizzou accept IELTS for international undergraduate admission?',
        answerEn:
          'Yes. IELTS is an approved English-proficiency option when reported directly according to Mizzou’s international application instructions.',
        sourceUrls: [
          'https://admissions.missouri.edu/apply/international/how-to-apply/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-missouri',
      'missouri-university-of-science-and-technology',
      'washington-university-in-st-louis',
      'university-of-kansas',
    ],
    relatedGuideSlugs: [
      'how-to-establish-state-residency-for-tuition',
      'journalism-and-mass-communication-major-guide-usa',
      'how-to-get-into-washu',
    ],
    sources: [
      { label: 'University of Missouri — About Mizzou (1839)', url: 'https://missouri.edu/about' },
      { label: 'Mizzou Admissions — International Undergraduate How to Apply', url: 'https://admissions.missouri.edu/apply/international/how-to-apply/' },
      { label: 'Mizzou Graduate School — Apply', url: 'https://gradschool.missouri.edu/admissions/apply/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Apply to Mizzou — Undergraduate Admissions', url: 'https://admissions.missouri.edu/apply/' },
      { label: 'Freshman Admission Requirements — University of Missouri', url: 'https://admissions.missouri.edu/apply/freshmen/' },
      { label: 'Tuition Costs, Financial Aid & Scholarships — University of Missouri', url: 'https://admissions.missouri.edu/costs-aid/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Missouri Mizzou admission guide',
      'Mizzou Columbia Common App',
      'David L Payne EECS Missouri',
      'Mizzou international IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-montana-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Montana (UM) Admission Guide: Apply Montana',
    descriptionEn:
      'Complete guide to the University of Montana (UM) in Missoula: Apply Montana vs Common App, Montana University System college-prep & SAT/ACT rules, Computer Science, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Northern Rockies campus', value: 'Public research university in Missoula, Montana (est. 1893)' },
      { label: 'Two freshman portals', value: 'Apply Montana statewide portal or the Common Application' },
      { label: 'MUS admission criteria', value: 'Check college-prep curriculum & SAT/ACT policy/exceptions' },
      { label: 'Academic scope', value: 'Bachelor’s, master’s, PhD & professional tracks (incl. CS)' },
    ],
    sections: [
      {
        headingEn: 'Missoula mountain valley campus, CS & Apply Montana portal',
        bodyEn:
          'Chartered in 1893 at the base of Mount Sentinel in Missoula, the University of Montana (UM) offers bachelor’s, master’s, doctoral, and professional forestry/wildlife, liberal arts, business, pharmacy, law, and computing degrees — including the Department of Computer Science.\n\nFirst-year candidates file through either the statewide Apply Montana portal or the Common Application, consulting UM’s academic catalogue (`catalog.umt.edu`) for Montana University System college-preparatory coursework standards and alternative admission routes when preparation differs.',
        sourceUrls: [
          'https://www.umt.edu/about/',
          'https://catalog.umt.edu/academics/undergraduate-admission/',
        ],
      },
      {
        headingEn: 'SAT/ACT policy & exceptions, WUE savings & Montana residency',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors verify UM’s current SAT and ACT policy — including GPA-based testing exceptions and mathematical/writing placement rules — inside the undergraduate admission catalogue.\n\nMontana residents pay in-state MUS tuition, residents of Western Undergraduate Exchange states check WUE awards, and domestic families submit the FAFSA for federal grants and Grizzly scholarships.',
        sourceUrls: [
          'https://catalog.umt.edu/academics/undergraduate-admission/',
        ],
      },
      {
        headingEn: 'UM Graduate School master’s, doctoral & professional filing',
        bodyEn:
          'Applicants to master’s and Ph.D. programmes submit online applications via the UM Graduate School (`umt.edu/grad/apply/`), pairing transcripts, faculty advisor outreach in research sciences, and departmental references.',
        sourceUrls: [
          'https://www.umt.edu/grad/apply/default.php',
        ],
      },
      {
        headingEn: 'International Grizzlies: English score reports, exemptions & I-20',
        audience: 'international',
        bodyEn:
          'International applicants submit secondary or university transcripts along with an approved English-proficiency score report — or documentation establishing an official language exemption — under UM’s international guidelines.\n\nAdmitted students provide financial support proof so UM Global Engagement can issue Form I-20 for F-1 student visas. Federal visa policies change periodically — verify current rules on umt.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://catalog.umt.edu/academics/undergraduate-admission/',
          'https://www.umt.edu/grad/apply/default.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Apply Montana for University of Montana applicants?',
        answerEn:
          'Apply Montana is the centralized Montana University System undergraduate application, accepted alongside the Common Application for freshman admission to UM in Missoula.',
        sourceUrls: [
          'https://catalog.umt.edu/academics/undergraduate-admission/',
        ],
      },
      {
        questionEn: 'Where are UM’s SAT/ACT exceptions and non-traditional admission rules published?',
        answerEn:
          'UM’s Academic Catalog (`catalog.umt.edu/academics/undergraduate-admission/`) details general freshman criteria, SAT/ACT testing rules and exceptions, and pathways for applicants whose prior preparation differs.',
        sourceUrls: [
          'https://catalog.umt.edu/academics/undergraduate-admission/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-montana',
      'montana-state-university',
      'montana-tech',
      'university-of-idaho',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'neuroscience-and-environmental-science-majors-usa',
      'emailing-professors-before-grad-school-usa',
    ],
    sources: [
      { label: 'University of Montana — About UM (1893)', url: 'https://www.umt.edu/about/' },
      { label: 'UM Academic Catalog — Undergraduate Admission & Testing Rules', url: 'https://catalog.umt.edu/academics/undergraduate-admission/' },
      { label: 'UM Graduate School — Apply', url: 'https://www.umt.edu/grad/apply/default.php' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Montana admission guide',
      'Apply Montana UM Missoula',
      'UMT SAT ACT undergraduate catalog',
      'University of Montana Graduate School',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
  {
    slug: 'university-of-new-mexico-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of New Mexico (UNM) Admission Guide: Albuquerque',
    descriptionEn:
      'Step-by-step guide to the University of New Mexico (UNM) in Albuquerque: UNM undergraduate portal & priority dates, Computer Science, Graduate Studies, IELTS timeline, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'High-desert R1 campus', value: 'Public research university in Albuquerque, NM (est. 1889)' },
      { label: 'Undergraduate filing', value: 'UNM online (or paper) undergraduate application by priority date' },
      { label: 'Degree spectrum', value: 'Bachelor’s, master’s, doctoral & professional health/law degrees' },
      { label: 'Language verification', value: 'IELTS accepted on UNM’s international undergraduate checklist' },
    ],
    sections: [
      {
        headingEn: 'Albuquerque campus since 1889, Computer Science & UNM portal',
        bodyEn:
          'Founded in 1889 along Central Avenue in Albuquerque, the University of New Mexico (UNM) spans arts and sciences, fine arts, architecture, business, education, health sciences, law, and engineering — including the Department of Computer Science.\n\nIncoming freshmen submit UNM’s institutional online (or paper) undergraduate application rather than relying solely on third-party hubs, ensuring high-school transcripts arrive ahead of UNM’s scholarship priority dates.',
        sourceUrls: [
          'https://news.unm.edu/unm-fast-facts',
          'https://international.unm.edu/undergraduate/application-timeline-and-steps.html',
          'https://admissions.unm.edu/future-students/freshmen/',
        ],
      },
      {
        headingEn: 'New Mexico resident & non-resident freshman scholarships and FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school graduates submit UNM’s freshman application ahead of priority scholarship dates to be evaluated for competitive New Mexico resident and non-resident merit scholarships coordinated through the UNM Scholarship Office.\n\nCompleting the FAFSA links eligible domestic students with federal grants, state financial aid, and Lobo campus financial packages.',
        sourceUrls: [
          'https://admissions.unm.edu/future-students/freshmen/',
          'https://scholarship.unm.edu/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UNM Graduate Studies master’s & doctoral admissions',
        bodyEn:
          'Postgraduate candidates apply online through UNM Graduate Studies (`grad.unm.edu/prospective-students/apply-now.html`), matching departmental letters of intent, CV, academic references, and research assistantship deadlines.',
        sourceUrls: [
          'https://grad.unm.edu/prospective-students/apply-now.html',
        ],
      },
      {
        headingEn: 'International Lobos: term timelines, IELTS & GEO Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer candidates follow UNM Global Education Office’s term timeline (`international.unm.edu/undergraduate/application-timeline-and-steps.html`) to submit translated academic records, IELTS or other approved English scores, and financial documentation.\n\nAdmitted students receive Form I-20 through UNM GEO for F-1 student visa interviews. Immigration rules shift periodically — confirm current policies on unm.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://international.unm.edu/undergraduate/application-timeline-and-steps.html',
          'https://grad.unm.edu/prospective-students/apply-now.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do international undergraduates track document deadlines for UNM?',
        answerEn:
          'UNM’s Global Education Office publishes a dedicated autumn and spring application timeline detailing when overseas transcripts, IELTS/English evidence, and financial documents are due.',
        sourceUrls: [
          'https://international.unm.edu/undergraduate/application-timeline-and-steps.html',
        ],
      },
      {
        questionEn: 'Where do master’s and PhD applicants submit applications to the University of New Mexico?',
        answerEn:
          'Research master’s and doctoral candidates apply via UNM Graduate Studies (`grad.unm.edu`), checking individual departmental deadlines and funding requirements.',
        sourceUrls: [
          'https://grad.unm.edu/prospective-students/apply-now.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-new-mexico',
      'new-mexico-state-university',
      'new-mexico-tech',
      'university-of-arizona',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'state-scholarships-and-grants-usa',
      'merit-aid-strategy-for-international-students',
    ],
    sources: [
      { label: 'University of New Mexico — UNM Fast Facts (1889)', url: 'https://news.unm.edu/unm-fast-facts' },
      { label: 'UNM Global Education Office — International Application Timeline & Steps', url: 'https://international.unm.edu/undergraduate/application-timeline-and-steps.html' },
      { label: 'UNM Graduate Studies — Apply Now', url: 'https://grad.unm.edu/prospective-students/apply-now.html' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions — University of New Mexico', url: 'https://admissions.unm.edu/future-students/freshmen/' },
      { label: 'Scholarship Office — University of New Mexico', url: 'https://scholarship.unm.edu/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of New Mexico admission guide',
      'UNM Albuquerque undergraduate admissions',
      'UNM international IELTS timeline',
      'UNM Graduate Studies apply',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-north-dakota-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of North Dakota (UND) Admission Guide: Grand Forks',
    descriptionEn:
      'Red River Valley guide to the University of North Dakota (UND) in Grand Forks: online freshman filing, School of Electrical Engineering & Computer Science, UND Graduate Studies, and IELTS rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Red River Valley campus', value: 'Public research university in Grand Forks, ND (est. 1883)' },
      { label: 'Engineering & CS school', value: 'School of Electrical Engineering & Computer Science' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, doctoral & professional medicine/law' },
      { label: 'Overseas English option', value: 'IELTS accepted alongside translated academic transcripts' },
    ],
    sections: [
      {
        headingEn: '1883 Grand Forks campus & Electrical Engineering & Computer Science',
        bodyEn:
          'Founded in 1883 in Grand Forks — six years prior to North Dakota statehood — the University of North Dakota (UND) offers bachelor’s, master’s, doctoral, and professional medical/law programmes, housing computing and autonomous/electrical engineering inside the School of Electrical Engineering & Computer Science.\n\nIncoming freshmen begin with UND’s online first-year application and submit official secondary-school records showing completion of core college-preparatory units.',
        sourceUrls: [
          'https://und.edu/about/index.html',
          'https://und.edu/admissions/international/requirements-application.html',
          'https://und.edu/admissions/freshmen/apply.html',
        ],
      },
      {
        headingEn: 'North Dakota residency, tuition reciprocity & federal FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors and college transfers review UND’s undergraduate tuition categories on One-Stop Student Services — including North Dakota residency and regional tuition reciprocity rules — alongside freshman application checklists.\n\nSubmitting the FAFSA qualifies eligible U.S. students for federal grants, loans, and campus financial aid.',
        sourceUrls: [
          'https://und.edu/admissions/freshmen/apply.html',
          'https://und.edu/one-stop/tuition.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UND School of Graduate Studies master’s & doctoral filing',
        bodyEn:
          'Postgraduate candidates apply online through UND’s School of Graduate Studies (`und.edu/admissions/graduate/apply/`), verifying accredited bachelor’s standing, cumulative GPA minimums, departmental references, and on-campus versus online delivery eligibility.',
        sourceUrls: [
          'https://und.edu/admissions/graduate/apply/',
        ],
      },
      {
        headingEn: 'International Fighting Hawks: translated records, IELTS & I-20',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate applicants review UND’s international admissions guide (`und.edu/admissions/international/requirements-application.html`) before sending certified secondary/university transcripts, English translations, and IELTS (or another accepted English exam) scores.\n\nNote that F-1 student visa sponsorship requires full-time on-campus Grand Forks enrolment and documented financial support for Form I-20 issuance. Federal visa rules change periodically — verify current details on und.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://und.edu/admissions/international/requirements-application.html',
          'https://und.edu/admissions/graduate/apply/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of North Dakota accept IELTS from international applicants?',
        answerEn:
          'Yes. IELTS is listed on UND’s international admissions requirements page alongside translated secondary or post-secondary transcripts.',
        sourceUrls: [
          'https://und.edu/admissions/international/requirements-application.html',
        ],
      },
      {
        questionEn: 'How do graduate students apply to master’s or PhD programmes at UND?',
        answerEn:
          'Master’s and doctoral candidates submit an online application and supporting materials through UND’s School of Graduate Studies (`und.edu/admissions/graduate/apply/`).',
        sourceUrls: [
          'https://und.edu/admissions/graduate/apply/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-north-dakota',
      'north-dakota-state-university',
      'minot-state-university',
      'university-of-south-dakota',
    ],
    relatedGuideSlugs: [
      'wue-and-regional-tuition-exchange-programs-explained',
      'aerospace-engineering-major-guide-usa',
      'maintaining-f1-status-and-sevis-rules',
    ],
    sources: [
      { label: 'University of North Dakota — About UND (1883)', url: 'https://und.edu/about/index.html' },
      { label: 'UND Admissions — International Requirements & Application', url: 'https://und.edu/admissions/international/requirements-application.html' },
      { label: 'UND School of Graduate Studies — Apply', url: 'https://und.edu/admissions/graduate/apply/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Admissions: How to Apply — University of North Dakota', url: 'https://und.edu/admissions/freshmen/apply.html' },
      { label: 'Tuition, Residency & Reciprocity — University of North Dakota', url: 'https://und.edu/one-stop/tuition.html' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of North Dakota admission guide',
      'UND Grand Forks School of EECS',
      'UND international IELTS requirements',
      'UND School of Graduate Studies',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-oregon-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Oregon (UO) Admission Guide: Eugene & SRAR',
    descriptionEn:
      'Eugene quarter-term handbook for the University of Oregon: Oregon Application vs Common App, self-entered secondary grades, Computer Science, Division of Graduate Studies, and IELTS.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Eugene campus', value: 'Opened in 1876 in Oregon’s Willamette Valley (quarter system)' },
      { label: 'Undergraduate doors', value: 'Oregon Application or Common App on identical standing' },
      { label: 'Grade submission', value: 'Self-entered secondary coursework record at initial filing' },
      { label: 'English test option', value: 'IELTS accepted on UO’s international bachelor’s route' },
    ],
    sections: [
      {
        headingEn: 'Eugene three-quarter academic year, CS & Oregon App choice',
        bodyEn:
          'Opened in 1876 along the Willamette River in Eugene, the University of Oregon (UO) structures its academic year around autumn, winter, and spring ten-week quarters (plus optional summer sessions), offering degrees from bachelor’s through PhD in fields including the Department of Computer Science.\n\nUndergraduate prospects choose the Oregon Application or Common App and key in their nine-to-twelve secondary subjects and marks digitally rather than posting paper transcripts up front.',
        sourceUrls: [
          'https://www.uoregon.edu/about/past-present-future/history/',
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/',
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/first-year-students/',
        ],
      },
      {
        headingEn: 'Holistic Eugene reading, Pacific Northwest residency & funding',
        audience: 'domestic',
        bodyEn:
          'Admissions readers in Eugene weigh rigor across math, lab science, English, social studies, and second-language study alongside essay reflection and activities, checking whether design, music, or honours cohorts ask for extra materials.\n\nOregon residency governs state-subsidized tuition tiers, and U.S. students complete the FAFSA to combine federal aid and Oregon state grants with Duck scholarships.',
        sourceUrls: [
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/first-year-students/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Division of Graduate Studies applications in Eugene',
        bodyEn:
          'Applicants to master’s and doctoral cohorts use `graduatestudies.uoregon.edu/apply/how-to-apply`, routing transcripts, research or creative statements, academic recommendations, and writing samples directly to their Eugene department.',
        sourceUrls: [
          'https://graduatestudies.uoregon.edu/apply/how-to-apply',
        ],
      },
      {
        headingEn: 'International Ducks: IELTS delivery, overseas records & I-20',
        audience: 'international',
        bodyEn:
          'Global bachelor’s and transfer prospects consult `uoregon.edu/admissions/undergraduate/find-your-path/international-students/` to submit foreign school certificates, IELTS (or another listed English score), and financial support verification.\n\nUO’s International Student and Scholar Services prepares Form I-20 for F-1 student visa applications once admission and funding steps conclude. U.S. immigration rules change periodically — check current instructions on uoregon.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/',
          'https://graduatestudies.uoregon.edu/apply/how-to-apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which portals can first-year students use to apply to the University of Oregon?',
        answerEn:
          'Applicants may use either the Oregon Application or Common App, completing UO’s self-reported high-school record during initial review.',
        sourceUrls: [
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/',
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/first-year-students/',
        ],
      },
      {
        questionEn: 'Does the University of Oregon accept IELTS from international undergraduate applicants?',
        answerEn:
          'Yes. UO’s international admissions page lists IELTS among accepted ways to demonstrate English fluency.',
        sourceUrls: [
          'https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-oregon',
      'oregon-state-university',
      'portland-state-university',
      'university-of-washington',
    ],
    relatedGuideSlugs: [
      'self-reported-scores-and-srar-explained',
      'how-to-get-into-university-of-washington',
      'scholarships-for-international-students-in-usa',
    ],
    sources: [
      { label: 'University of Oregon — Institutional History (1876)', url: 'https://www.uoregon.edu/about/past-present-future/history/' },
      { label: 'UO Admissions — International Undergraduate Students', url: 'https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/' },
      { label: 'UO Division of Graduate Studies — How to Apply', url: 'https://graduatestudies.uoregon.edu/apply/how-to-apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'First-Year Admission Requirements — University of Oregon', url: 'https://www.uoregon.edu/admissions/undergraduate/find-your-path/first-year-students/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Oregon admission guide',
      'UO Eugene Oregon Application Common App',
      'University of Oregon international IELTS',
      'UO Division of Graduate Studies',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'international-students-usa'],
  },
  {
    slug: 'university-of-south-carolina-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of South Carolina (USC Columbia) Admission Guide',
    descriptionEn:
      'Columbia horseshoe-campus guide to the University of South Carolina: freshman checklist & deadlines, Computer Science & Engineering, sc.edu Graduate School, and IELTS/F-1 steps.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Columbia 1801 charter', value: 'Public research campus in Columbia, SC (chartered 1801)' },
      { label: 'Computing & engineering', value: 'Department of Computer Science and Engineering (CSE)' },
      { label: 'Degree ladder', value: 'Bachelor’s, master’s, PhD & professional degrees' },
      { label: 'Fluency & records', value: 'IELTS accepted alongside translated secondary mark sheets' },
    ],
    sections: [
      {
        headingEn: '1801 Columbia state-capital campus & CSE computing',
        bodyEn:
          'Chartered in 1801 in South Carolina’s capital city of Columbia, the University of South Carolina (USC Columbia) educates undergraduates, master’s cohorts, doctoral researchers, and professional students, housing software, AI, and hardware study inside the Department of Computer Science and Engineering.\n\nHigh-school seniors targeting the main Columbia campus select the freshman route on `sc.edu`, checking non-binding Early Action versus Regular Decision timelines and optional honours essays.',
        sourceUrls: [
          'https://www.sc.edu/about/south-carolina-at-a-glance/index.php',
          'https://www.sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_international_students/',
          'https://sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_freshmen/index.php',
        ],
      },
      {
        headingEn: 'Palmetto State tuition billing, freshman scholarships & FAFSA',
        audience: 'domestic',
        bodyEn:
          'High-school seniors applying to USC Columbia review test-optional versus score-submitted policies and scholarship deadlines on the freshman admissions portal, comparing South Carolina resident and non-resident tuition schedules.\n\nSubmitting the FAFSA links eligible U.S. students with federal grants, loans, and Columbia campus financial packages.',
        sourceUrls: [
          'https://sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_freshmen/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Doctoral, certificate & master’s review at sc.edu',
        bodyEn:
          'Graduate degree seekers apply online through the USC Graduate School (`sc.edu/study/colleges_schools/graduate_school/apply/index.php`), pairing university transcripts with academic references, statements of purpose, and programme-specific exam scores.',
        sourceUrls: [
          'https://sc.edu/study/colleges_schools/graduate_school/apply/index.php',
        ],
      },
      {
        headingEn: 'Gamecock global checklist: record translations, IELTS & ISSS',
        audience: 'international',
        bodyEn:
          'Non-U.S. Columbia-campus prospects use `sc.edu`’s international undergraduate guide to submit secondary transcripts (with English translations whenever issued in another language) and approved English scores such as IELTS.\n\nInternational Student and Scholar Support reviews financial bank documentation before issuing SEVIS Form I-20 for F-1 visa processing. Consular regulations change from year to year — check current rules on sc.edu and studyinthestates.dhs.gov.',
        sourceUrls: [
          'https://www.sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_international_students/',
          'https://sc.edu/study/colleges_schools/graduate_school/apply/index.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does USC Columbia accept IELTS for international undergraduate admission?',
        answerEn:
          'Yes. USC lists IELTS on its Columbia-campus international undergraduate checklist alongside translated secondary records.',
        sourceUrls: [
          'https://www.sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_international_students/',
        ],
      },
      {
        questionEn: 'Where do master’s and doctoral candidates apply for study at USC Columbia?',
        answerEn:
          'Master’s, graduate-certificate, and PhD candidates apply online via the USC Graduate School portal on sc.edu.',
        sourceUrls: [
          'https://sc.edu/study/colleges_schools/graduate_school/apply/index.php',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-south-carolina',
      'clemson-university',
      'college-of-charleston',
      'university-of-georgia',
    ],
    relatedGuideSlugs: [
      'honors-colleges-at-public-universities-guide',
      'university-of-georgia-admission-guide',
      'business-and-finance-majors-usa',
    ],
    sources: [
      { label: 'University of South Carolina — At a Glance (1801)', url: 'https://www.sc.edu/about/south-carolina-at-a-glance/index.php' },
      { label: 'USC Undergraduate Admissions — International Students', url: 'https://www.sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_international_students/' },
      { label: 'USC Graduate School — Apply', url: 'https://sc.edu/study/colleges_schools/graduate_school/apply/index.php' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Freshman Applicants — University of South Carolina Columbia', url: 'https://sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_freshmen/index.php' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of South Carolina admission guide',
      'USC Columbia freshman checklist',
      'USC Computer Science and Engineering',
      'USC Columbia international IELTS',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-south-dakota-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of South Dakota (USD) Admission Guide: Vermillion',
    descriptionEn:
      'Complete admission guide to the University of South Dakota (USD) in Vermillion: USD portal vs Common App, Computer Science, Graduate School applications, IELTS Academic, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Missouri River bluff campus', value: 'Public research university in Vermillion, SD (est. 1862)' },
      { label: 'Undergraduate forms', value: 'USD Undergraduate Application or the Common Application' },
      { label: 'Academic reach', value: 'Liberal arts, Computer Science, business, health, medicine & law' },
      { label: 'Language verification', value: 'IELTS Academic or published schooling exemption' },
    ],
    sections: [
      {
        headingEn: '1862 Vermillion campus, Computer Science & portal options',
        bodyEn:
          'Established in 1862 in Vermillion along the Missouri River, the University of South Dakota (USD) awards bachelor’s, master’s, doctoral, and professional medical and law degrees, including undergraduate and graduate tracks in the Department of Computer Science.\n\nIncoming freshmen submit either the USD Undergraduate Application or the Common Application and arrange for high-school transcripts to satisfy South Dakota Board of Regents admissions criteria.',
        sourceUrls: [
          'https://www.usd.edu/About/At-a-Glance',
          'https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission',
          'https://www.usd.edu/Admissions-and-Aid/Undergraduate-Admissions/How-to-Apply',
        ],
      },
      {
        headingEn: 'South Dakota tuition categories, undergraduate checklists & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school graduates follow USD’s first-year transcript checklist and compare resident versus non-resident undergraduate tuition breakdowns on USD’s Tuition & Costs portal.\n\nFiling the FAFSA connects eligible U.S. students with federal grants, work-study, and Vermillion campus financial aid.',
        sourceUrls: [
          'https://www.usd.edu/Admissions-and-Aid/Undergraduate-Admissions/How-to-Apply',
          'https://www.usd.edu/Admissions-and-Aid/Tuition-and-Costs',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'USD Graduate School master’s & doctoral filing steps',
        bodyEn:
          'Master’s, specialist, and Ph.D. candidates apply through USD Graduate Admissions (`usd.edu/Admissions-and-Aid/Graduate-Admissions/How-to-Apply`), whereas clinical medical and law candidates use their respective centralized portals.',
        sourceUrls: [
          'https://www.usd.edu/Admissions-and-Aid/Graduate-Admissions/How-to-Apply',
        ],
      },
      {
        headingEn: 'International Coyotes: IELTS Academic, exemptions & Form I-20',
        audience: 'international',
        bodyEn:
          'Overseas undergraduate entrants follow USD’s international admission checklist (`usd.edu/.../Applying-for-International-Undergraduate-Admission`) to submit evaluated transcripts and IELTS Academic scores (or documentation qualifying for a published language exemption).\n\nAdmitted F-1 students verify financial support with USD’s international student office to obtain Form I-20. Visa rules shift over time — confirm current details on usd.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission',
          'https://www.usd.edu/Admissions-and-Aid/Graduate-Admissions/How-to-Apply',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application portals are accepted for freshman entry to the University of South Dakota?',
        answerEn:
          'First-year candidates can apply using either the USD Undergraduate Application or the Common Application.',
        sourceUrls: [
          'https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission',
          'https://www.usd.edu/Admissions-and-Aid/Undergraduate-Admissions/How-to-Apply',
        ],
      },
      {
        questionEn: 'Can international applicants submit IELTS Academic for USD undergraduate admission?',
        answerEn:
          'Yes. USD accepts IELTS Academic alongside published country and English-medium schooling exemptions.',
        sourceUrls: [
          'https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission',
        ],
      },
    ],
    relatedExamSlugs: ['ielts'],
    relatedCollegeSlugs: [
      'university-of-south-dakota',
      'south-dakota-state-university',
      'south-dakota-mines',
      'university-of-nebraska-lincoln',
    ],
    relatedGuideSlugs: [
      'university-of-nebraska-lincoln-admission-guide',
      'state-scholarships-and-grants-usa',
      'affordable-ways-to-study-in-usa',
    ],
    sources: [
      { label: 'University of South Dakota — At a Glance (1862)', url: 'https://www.usd.edu/About/At-a-Glance' },
      { label: 'USD International Admissions — Applying for International Undergraduate Admission', url: 'https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission' },
      { label: 'USD Graduate Admissions — How to Apply', url: 'https://www.usd.edu/Admissions-and-Aid/Graduate-Admissions/How-to-Apply' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'Undergraduate Admissions: How to Apply — University of South Dakota', url: 'https://www.usd.edu/Admissions-and-Aid/Undergraduate-Admissions/How-to-Apply' },
      { label: 'Tuition & Costs — University of South Dakota', url: 'https://www.usd.edu/Admissions-and-Aid/Tuition-and-Costs' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of South Dakota admission guide',
      'USD Vermillion Common App Coyote',
      'USD international IELTS Academic',
      'USD Graduate Admissions apply',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-tennessee-knoxville-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UT Knoxville Admission Guide: Go Vols, STARS & Kao EECS',
    descriptionEn:
      'Knoxville guide to the University of Tennessee (UTK): Go Vols portal vs Common App, Tennessee STARS grade reporting, Min H. Kao EECS, gradschool.utk.edu, and TOEFL iBT rules.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Tennessee River site', value: 'Land-grant research campus in Knoxville, TN (chartered 1794)' },
      { label: 'Two freshman doors', value: 'Go Vols portal or Common App + Tennessee STARS record' },
      { label: 'Computing & EECS', value: 'Min H. Kao Dept. of Electrical Engineering & Computer Science' },
      { label: 'Overseas fluency', value: 'TOEFL iBT listed on Knoxville’s international checklist' },
    ],
    sections: [
      {
        headingEn: '1794 Knoxville campus, Min H. Kao EECS & Go Vols + STARS',
        bodyEn:
          'Tracing its origins in Knoxville along the Tennessee River to 1794, the University of Tennessee, Knoxville (UTK) spans bachelor’s, master’s, doctoral, and professional tracks, housing computer science, computer engineering, and electrical engineering inside the Min H. Kao Department of Electrical Engineering and Computer Science.\n\nFirst-year entrants choose between UTK’s Go Vols portal and Common App ahead of Knoxville’s Early Action autumn cutoff or regular deadlines, complete Tennessee’s Self-Reported Transcript and Academic Record System (STARS), and check UTK’s first-year SAT/ACT testing requirement on the undergraduate checklist.',
        sourceUrls: [
          'https://www.utk.edu/about/traditions-history',
          'https://admissions.utk.edu/undergraduate-application/international-students/',
          'https://admissions.utk.edu/undergraduate-application/first-year-student/',
        ],
      },
      {
        headingEn: 'Early Action priority, Tennessee residency & federal aid',
        audience: 'domestic',
        bodyEn:
          'U.S. high-school seniors monitor UTK’s Early Action autumn cutoff and verify standardized test score rules alongside STARS submission so their file is complete for competitive majors and institutional merit scholarships.\n\nTennessee domicile statutes govern resident tuition and state lottery scholarship eligibility, paired with federal Pell Grants via the FAFSA.',
        sourceUrls: [
          'https://admissions.utk.edu/undergraduate-application/first-year-student/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Doctoral & master’s selection at gradschool.utk.edu',
        bodyEn:
          'Scholars pursuing master’s or Ph.D. degrees submit online applications through UTK’s Office of Graduate Admissions (`gradschool.utk.edu`), aligning transcripts, referee letters, and research statements with departmental funding dates.',
        sourceUrls: [
          'https://gradschool.utk.edu/future-students/office-of-graduate-admissions/applying-to-graduate-school/',
        ],
      },
      {
        headingEn: 'Volunteer global checklist: TOEFL iBT, records & CGE Form I-20',
        audience: 'international',
        bodyEn:
          'Non-U.S. undergraduate candidates work from `admissions.utk.edu/undergraduate-application/international-students/`, supplying country-specific secondary records, TOEFL iBT (or another published English exam), and any extra materials requested by their intended Knoxville major.\n\nUTK’s Center for Global Engagement clears financial support statements before issuing SEVIS Form I-20 for F-1 consular interviews. Immigration regulations shift — reconfirm details on utk.edu and studyinthestates.dhs.gov before applying.',
        sourceUrls: [
          'https://admissions.utk.edu/undergraduate-application/international-students/',
          'https://gradschool.utk.edu/future-students/office-of-graduate-admissions/applying-to-graduate-school/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Go Vols application at the University of Tennessee, Knoxville?',
        answerEn:
          'Go Vols is UT Knoxville’s institutional undergraduate portal, accepted equally alongside the Common Application and paired with Tennessee’s STARS self-reported academic record.',
        sourceUrls: [
          'https://admissions.utk.edu/undergraduate-application/international-students/',
          'https://admissions.utk.edu/undergraduate-application/first-year-student/',
        ],
      },
      {
        questionEn: 'Does UT Knoxville accept TOEFL iBT from international undergraduate applicants?',
        answerEn:
          'Yes. TOEFL iBT is an accepted English-proficiency option on UT Knoxville’s international undergraduate checklist.',
        sourceUrls: [
          'https://admissions.utk.edu/undergraduate-application/international-students/',
        ],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: [
      'university-of-tennessee-knoxville',
      'vanderbilt-university',
      'university-of-memphis',
      'university-of-kentucky',
    ],
    relatedGuideSlugs: [
      'self-reported-scores-and-srar-explained',
      'how-to-get-into-vanderbilt',
      'supply-chain-and-operations-management-major-usa',
    ],
    sources: [
      { label: 'UT Knoxville — Traditions and History (1794)', url: 'https://www.utk.edu/about/traditions-history' },
      { label: 'UTK Admissions — International Undergraduate Students', url: 'https://admissions.utk.edu/undergraduate-application/international-students/' },
      { label: 'UTK Graduate School — Applying to Graduate School', url: 'https://gradschool.utk.edu/future-students/office-of-graduate-admissions/applying-to-graduate-school/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
      { label: 'First-Year Student Application & STARS — University of Tennessee, Knoxville', url: 'https://admissions.utk.edu/undergraduate-application/first-year-student/' },
      { label: 'Federal Student Aid (FAFSA) — USA.gov', url: 'https://www.usa.gov/fafsa' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Tennessee Knoxville admission guide',
      'UTK Go Vols STARS Common App',
      'Min H Kao EECS UTK',
      'UTK international TOEFL iBT',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-universities'],
  },
  {
    slug: 'university-of-utah-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Utah Admission Guide: Beehive App & Kahlert',
    descriptionEn:
      'Official guide to the University of Utah (The U) in Salt Lake City: Beehive Application vs Common App, Kahlert School of Computing, SAT/ACT credential rules, graduate study, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Wasatch Foothills campus', value: 'Public research university in Salt Lake City, UT (est. 1850)' },
      { label: 'Two freshman portals', value: 'Utah Beehive Application or the Common Application' },
      { label: 'Computing school', value: 'Kahlert School of Computing alongside STEM, health & business' },
      { label: 'Testing review', value: 'Check SAT/ACT policy & exceptions for your school or credential' },
    ],
    sections: [
      {
        headingEn: 'Salt Lake City 1850 campus, Kahlert Computing & Beehive App',
        bodyEn:
          'Founded in 1850 on the Wasatch foothills overlooking Salt Lake City, the University of Utah (“The U”) awards bachelor’s, master’s, doctoral, and clinical/law professional degrees across engineering and computing — anchored by the Kahlert School of Computing — business, earth sciences, humanities, and health professions.\n\nFirst-year candidates choose between Utah’s institutional Beehive Application and the Common Application ahead of Early Action or regular deadlines, following their portal checklist for official high-school transcript submission.',
        sourceUrls: [
          'https://attheu.utah.edu/facultystaff/from-modest-beginnings-to-global-reach/',
          'https://admissions.utah.edu/apply/freshman-students/',
        ],
      },
      {
        headingEn: 'SAT/ACT exceptions, Utah residency & WUE/FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Domestic high-school seniors inspect `admissions.utah.edu/apply/freshman-students/` to check Early Action merit deadlines and see how optional or submitted SAT/ACT scores interact with high-school credentials, homeschool/non-accredited diplomas, or honours review.\n\nUtah statutory residency rules, WUE regional awards for Western states, and federal FAFSA grants shape undergraduate affordability.',
        sourceUrls: [
          'https://admissions.utah.edu/apply/freshman-students/',
        ],
      },
      {
        headingEn: 'University of Utah Graduate Admissions across Salt Lake faculties',
        bodyEn:
          'Master’s and Ph.D. candidates submit online applications via Utah Graduate Admissions (`admissions.utah.edu/apply/graduate-students/`), meeting university GPA minimums alongside departmental research fit, letters of recommendation, and portfolio or exam rules.',
        sourceUrls: [
          'https://admissions.utah.edu/apply/graduate-students/',
        ],
      },
      {
        headingEn: 'International Utes: freshman checklist, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate candidates submit secondary or university academic records together with approved English-proficiency evidence and financial support documentation according to Utah’s international admissions instructions.\n\nOnce admitted and financially cleared, International Student & Scholar Services issues Form I-20 for F-1 student visa interviews. Immigration regulations shift periodically — confirm current details on admissions.utah.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.utah.edu/apply/freshman-students/',
          'https://admissions.utah.edu/apply/graduate-students/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the Beehive Application at the University of Utah?',
        answerEn:
          'The Beehive Application is the University of Utah’s institutional undergraduate portal, accepted alongside the Common Application for incoming freshman candidates.',
        sourceUrls: [
          'https://admissions.utah.edu/apply/freshman-students/',
        ],
      },
      {
        questionEn: 'Should freshmen check SAT/ACT exceptions before applying to the University of Utah?',
        answerEn:
          'Yes. Applicants should verify Utah’s current SAT/ACT policy and credential-specific exceptions on admissions.utah.edu/apply/freshman-students/ for their secondary school background.',
        sourceUrls: [
          'https://admissions.utah.edu/apply/freshman-students/',
        ],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: [
      'university-of-utah',
      'utah-state-university',
      'brigham-young-university',
      'university-of-colorado-boulder',
    ],
    relatedGuideSlugs: [
      'how-to-establish-state-residency-for-tuition',
      'game-design-and-development-major-guide-usa',
      'how-to-get-into-cu-boulder',
    ],
    sources: [
      { label: 'University of Utah — History & 1850 Founding', url: 'https://attheu.utah.edu/facultystaff/from-modest-beginnings-to-global-reach/' },
      { label: 'University of Utah Admissions — Freshman Students', url: 'https://admissions.utah.edu/apply/freshman-students/' },
      { label: 'University of Utah Admissions — Graduate Students', url: 'https://admissions.utah.edu/apply/graduate-students/' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: [
      'University of Utah admission guide',
      'Beehive Application University of Utah',
      'Kahlert School of Computing Salt Lake City',
      'Utah freshman SAT ACT policy',
    ],
    tags: ['us-admissions', 'us-public-university-admissions', 'stem-majors-deep-dive-usa'],
  },
];
