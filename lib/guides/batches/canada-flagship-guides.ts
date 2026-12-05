import type { Guide } from '@/lib/guides';

const IRCC_STUDY_PERMIT =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html';
const IRCC_PGWP =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html';
const CANADA_PROVINCIAL_AID =
  'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/province-apply.html';
const QUEBEC_AFE =
  'https://www.quebec.ca/en/education/student-financial-assistance/loans-bursaries-full-time-studies';
const QUEBEC_CAQ =
  'https://www.quebec.ca/en/education/study-quebec/temporary-selection-studies';
const ONTARIO_COLLEGES_APPLY =
  'https://www.ontariocolleges.ca/en/applying/how-to-apply';

export const CANADA_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'queens-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Queen’s University Admission Guide: OUAC, Smith & Graduate Entry',
    descriptionEn:
      'Official admissions guide to Queen’s University in Kingston covering OUAC, Common App and direct channels, Smith Engineering and Business, QBridge, and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Kingston lakeside campus, Smith Engineering & Smith Business',
        bodyEn:
          'Founded by Royal Charter in 1841 in Kingston, Ontario, Queen’s University is a U15 research institution structured around the Faculty of Arts and Science (including the School of Computing), Stephen J. R. Smith Faculty of Engineering and Applied Science, Smith School of Business, Queen’s Health Sciences, Faculty of Law, and Faculty of Education.\n\nFirst-year engineering entrants share a common foundational curriculum with guaranteed discipline choice after Year 1, whereas Commerce and Health Sciences review supplementary assessments alongside senior secondary grades.',
        sourceUrls: [
          'https://www.queensu.ca/about',
          'https://www.queensu.ca/academics',
        ],
      },
      {
        headingEn: 'Canadian applicants on OUAC, major awards & provincial aid',
        audience: 'domestic',
        bodyEn:
          'Applicants studying inside Canada apply for undergraduate entry through the Ontario Universities’ Application Centre (OUAC), then activate their NetID to monitor SOLUS document tasks and programme-specific supplementary deadlines.\n\nOntario residents coordinate government grants and loans through OSAP, while out-of-province Canadians apply through their home provincial student aid office alongside Queen’s Major Admission Awards.',
        sourceUrls: [
          'https://www.queensu.ca/admission/applying/how-to-apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'School of Graduate Studies, Smith MBA/MSc & professional Law/MD',
        bodyEn:
          'Research master’s and doctoral candidates apply directly through the School of Graduate Studies and Postdoctoral Affairs (SGSPA), uploading transcripts, academic references and supervisor or research-field preferences. JD Law and MD Medicine have their own separate admissions processes.',
        sourceUrls: ['https://www.queensu.ca/grad-postdoc/grad-studies/apply'],
      },
      {
        headingEn: 'Three international undergrad channels, QBridge & IRCC permits',
        audience: 'international',
        bodyEn:
          'Uniquely among Ontario U15 universities, international undergraduates residing outside Canada may apply through OUAC, the Common App, or Queen’s International Application Portal. English competency can be demonstrated via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test, Cambridge English, or the QBridge English-pathway route.\n\nAdmitted international students request an Ontario Provincial Attestation Letter (where required under federal rules) to apply for a Canadian Study Permit and check Post-Graduation Work Permit (PGWP) rules. Rules change frequently — always verify current requirements on canada.ca before applying.',
        sourceUrls: [
          'https://www.queensu.ca/admission/applying/how-to-apply',
          'https://www.queensu.ca/admission/applicants/english-proficiency',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students outside Canada apply to Queen’s via the Common App?',
        answerEn:
          'Yes. Queen’s allows international undergraduate applicants outside Canada to submit through OUAC, the Common App, or Queen’s International Application Portal; applicants inside Canada use OUAC.',
        sourceUrls: ['https://www.queensu.ca/admission/applying/how-to-apply'],
      },
      {
        questionEn: 'What is QBridge at Queen’s University?',
        answerEn:
          'QBridge is Queen’s academic English pathway for academically qualified undergraduate applicants whose English test scores fall slightly below direct-entry thresholds; verify eligible faculties on queensu.ca.',
        sourceUrls: ['https://www.queensu.ca/admission/applicants/english-proficiency'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'mcat', 'lsat', 'casper'],
    relatedCollegeSlugs: ['queens-university', 'university-of-toronto', 'western-university'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'how-to-fill-the-ouac-application-step-by-step', 'post-graduation-work-permit-pgwp-explained'],
    sources: [
      { label: 'About Queen’s University (1841 Founding)', url: 'https://www.queensu.ca/about' },
      { label: 'Academic Faculties and Schools — Queen’s University', url: 'https://www.queensu.ca/academics' },
      { label: 'How to Apply (OUAC, Common App & International Portal) — Queen’s University', url: 'https://www.queensu.ca/admission/applying/how-to-apply' },
      { label: 'Undergraduate English Proficiency & QBridge — Queen’s University', url: 'https://www.queensu.ca/admission/applicants/english-proficiency' },
      { label: 'Apply to Graduate Studies — Queen’s SGSPA', url: 'https://www.queensu.ca/grad-postdoc/grad-studies/apply' },
      { label: 'Apply With Your Province or Territory for Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit: About the Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) Overview — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Queens University admission', 'how to get into Queens University Kingston', 'Smith Engineering admission', 'Queens Common App OUAC'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'western-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Western University Admission Guide: OUAC, Ivey AEO & Graduate Study',
    descriptionEn:
      'How to apply to Western University in London, Ontario: OUAC undergraduate entry, Ivey HBA AEO two-plus-two structure, Schulich Medicine & Dentistry, and IRCC permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Modular degrees, Ivey Business School & Schulich Medicine/Dentistry',
        bodyEn:
          'Established in 1878 in London, Ontario, Western University is a U15 member known for flexible modular undergraduate degrees (combining Honours Specializations, Majors and Minors across Arts & Humanities, Social Science, Science, Computer Science, Engineering, Health Sciences, and Information & Media Studies), the case-method Ivey Business School, and the Schulich School of Medicine & Dentistry.\n\nUnlike four-year direct-entry commerce faculties, Ivey’s Honours Business Administration (HBA) starts in Year 3; high-school applicants pair any first-entry Western faculty on OUAC with an optional Ivey Advanced Entry Opportunity (AEO) application.',
        sourceUrls: [
          'https://www.uwo.ca/about/whoweare/history.html',
          'https://www.uwo.ca/academics/index.html',
        ],
      },
      {
        headingEn: 'Ontario & Canadian OUAC filing, Casper tracks & student aid',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school and transfer candidates submit undergraduate choices via OUAC and activate their Western Student Center portal to upload requested transcripts or supplementary forms (such as Engineering or Nursing Casper requirements and Music auditions).\n\nCanadian citizens and permanent residents apply for OSAP or home-province student loans and grants through federal-provincial aid portals.',
        sourceUrls: [
          'https://welcome.uwo.ca/next-steps/apply/index.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Postgraduate research, professional master’s & clinical admissions',
        bodyEn:
          'Master’s and doctoral applications are filed directly with Western’s School of Graduate and Postdoctoral Studies (SGPS), whereas DDS Dentistry, MD Medicine and JD Law each have their own separate admissions processes.',
        sourceUrls: ['https://grad.uwo.ca/admissions/apply-for-admission/index.cfm'],
      },
      {
        headingEn: 'International OUAC checklist, English waivers & study permits',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants apply on OUAC and satisfy English proficiency through qualifying English-medium education or accepted scores on IELTS Academic, TOEFL iBT, CAEL, Duolingo English Test, PTE Academic (undergraduate), or Cambridge English; international graduate applicants verify department-specific TOEFL, IELTS, Duolingo or CAEL rules with SGPS.\n\nOnce admitted, international students secure any required Ontario Provincial Attestation Letter and apply to IRCC for a Study Permit. Rules change frequently — always verify current study-permit and PGWP rules on canada.ca before acting.',
        sourceUrls: [
          'https://welcome.uwo.ca/next-steps/requirements/english-language-proficiency.html',
          'https://grad.uwo.ca/admissions/international/index.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do high-school students enter Ivey Business School directly in Year 1 at Western?',
        answerEn:
          'No. Students complete Years 1 and 2 in another Western faculty (such as Social Science, Engineering, Science or Arts) and enter the Ivey HBA programme in Year 3, optionally holding conditional Ivey AEO status from high school.',
        sourceUrls: ['https://www.uwo.ca/academics/index.html'],
      },
      {
        questionEn: 'Which English tests does Western accept for international undergraduate admission?',
        answerEn:
          'Western lists IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic and Cambridge English for undergraduate applicants, alongside English-language pathway partners; check welcome.uwo.ca for current minimums.',
        sourceUrls: ['https://welcome.uwo.ca/next-steps/requirements/english-language-proficiency.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'dat-canada', 'mcat', 'casper'],
    relatedCollegeSlugs: ['western-university', 'queens-university', 'mcmaster-university'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'ontario-supplementary-applications-and-assessments', 'study-dentistry-in-canada'],
    sources: [
      { label: 'Western University Founding History (1878)', url: 'https://www.uwo.ca/about/whoweare/history.html' },
      { label: 'Faculties and Schools Directory — Western University', url: 'https://www.uwo.ca/academics/index.html' },
      { label: 'Apply to Western Undergraduate Admissions (OUAC)', url: 'https://welcome.uwo.ca/next-steps/apply/index.html' },
      { label: 'Undergraduate English Language Proficiency — Western University', url: 'https://welcome.uwo.ca/next-steps/requirements/english-language-proficiency.html' },
      { label: 'Apply for Graduate Admission — Western SGPS', url: 'https://grad.uwo.ca/admissions/apply-for-admission/index.cfm' },
      { label: 'International Graduate Applicants — Western SGPS', url: 'https://grad.uwo.ca/admissions/international/index.html' },
      { label: 'Provincial & Territorial Student Aid Offices — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Western University admission', 'how to get into UWO London Ontario', 'Ivey AEO admission guide', 'Schulich Dentistry Western'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-ottawa-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Ottawa Admission Guide: Bilingual OUAC & Co-op Routes',
    descriptionEn:
      'Step-by-step admissions guide to the University of Ottawa (uOttawa): English and French streams, federal-capital co-op, OUAC undergraduate and graduate filing, and French immersion.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Bilingual U15 campus in Canada’s federal capital & co-op placements',
        bodyEn:
          'Founded in 1848 steps from Parliament Hill, the University of Ottawa (uOttawa) describes itself as the largest bilingual (English–French) university in the world and is a member of the U15. Its ten faculties cover Engineering, Electrical Engineering & Computer Science, Science, Medicine, Health Sciences, the Telfer School of Management, Common Law and Civil Law, Arts, Social Sciences, and Education.\n\nProximity to federal ministries, national laboratories, embassies and Kanata North’s tech park supports one of Canada’s largest paid co-operative education networks.',
        sourceUrls: [
          'https://www.uottawa.ca/about-us/administration-services/information-archives-management-service/history-uottawa',
          'https://www.uottawa.ca/about-us/faculties',
        ],
      },
      {
        headingEn: 'Canadian OUAC applications, French Immersion & student financial aid',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school, CEGEP and transfer applicants apply through OUAC and track prerequisites and co-op cutoffs inside uoZone. Anglophone students can add the French Immersion Stream to scores of bachelor’s programmes, combining partial French coursework with scholarship incentives.\n\nOntario students apply for OSAP, while Quebec and out-of-province residents use AFE or their home provincial loan and grant portals.',
        sourceUrls: [
          'https://www.uottawa.ca/study/undergraduate-studies/how-to-apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Graduate applications via OUAC & uoZone document uploads',
        bodyEn:
          'Unlike many Ontario universities that run standalone graduate portals, uOttawa initiates most master’s and PhD applications through OUAC, after which candidates log in to uoZone to upload transcripts, CVs, letters of intent and referee contacts.',
        sourceUrls: ['https://www.uottawa.ca/study/graduate-studies/how-to-apply'],
      },
      {
        headingEn: 'English or French proficiency, differential-tuition rules & visas',
        audience: 'international',
        bodyEn:
          'International applicants test only in their chosen programme’s language of instruction: English streams accept IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Cambridge English or Duolingo (undergraduate), whereas French-taught streams accept TCF, TEF, DELF or DALF. International students enrolling full-time in French-taught programmes (or French Immersion) should check uOttawa’s Differential Tuition Fee Exemption rules on uottawa.ca.\n\nAdmitted students obtain any required Ontario Provincial Attestation Letter before filing their IRCC Study Permit application. Rules change frequently — verify current study-permit and PGWP eligibility on canada.ca.',
        sourceUrls: [
          'https://www.uottawa.ca/study/undergraduate-studies/language-requirements',
          'https://www.uottawa.ca/study/graduate-studies/how-to-apply',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I have to speak both English and French to study at uOttawa?',
        answerEn:
          'No. Most uOttawa programmes are offered separately in English or in French, so you only need proficiency in the language of the stream you apply to (unless you choose a specifically bilingual degree).',
        sourceUrls: ['https://www.uottawa.ca/study/undergraduate-studies/language-requirements'],
      },
      {
        questionEn: 'How do graduate applicants submit documents to the University of Ottawa?',
        answerEn:
          'Graduate applicants start their application and pay the fee through OUAC, then receive credentials for uOttawa’s uoZone portal to upload transcripts, references and supporting files.',
        sourceUrls: ['https://www.uottawa.ca/study/graduate-studies/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'tef-canada', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['university-of-ottawa', 'carleton-university', 'algonquin-college'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'best-canadian-universities-and-programs-for-co-op', 'french-tests-for-canada-tef-vs-tcf'],
    sources: [
      { label: 'History of uOttawa (1848 Founding)', url: 'https://www.uottawa.ca/about-us/administration-services/information-archives-management-service/history-uottawa' },
      { label: 'Faculties Directory — University of Ottawa', url: 'https://www.uottawa.ca/about-us/faculties' },
      { label: 'Undergraduate How to Apply — University of Ottawa', url: 'https://www.uottawa.ca/study/undergraduate-studies/how-to-apply' },
      { label: 'Undergraduate English & French Language Requirements — University of Ottawa', url: 'https://www.uottawa.ca/study/undergraduate-studies/language-requirements' },
      { label: 'Graduate Studies How to Apply — University of Ottawa', url: 'https://www.uottawa.ca/study/graduate-studies/how-to-apply' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Overview — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Ottawa admission', 'uOttawa bilingual admission', 'Telfer School of Management admission', 'uOttawa French tuition exemption'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-montreal-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Université de Montréal (UdeM) Admission Guide: French & Grad Entry',
    descriptionEn:
      'Complete admissions guide to Université de Montréal (UdeM): 13 faculties, CEGEP vs international year-zero pathways, TCF/TEF French thresholds, English-friendly PhDs and CAQ.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Mount Royal research powerhouse, Mila AI ecosystem & 13 faculties',
        bodyEn:
          'Founded in 1878 on the northern slope of Mount Royal, Université de Montréal (UdeM) is a French-language U15 research university spanning 13 faculties and schools — including Arts and Science (home to DIRO Computer Science & Operations Research, affiliated with Mila), Medicine, Dentistry, Pharmacy, Law, Environmental Design, Education, Nursing, Optometry, Veterinary Medicine and Public Health.\n\nTogether with its affiliated schools HEC Montréal and Polytechnique Montréal, each institution runs its own separate admissions office.',
        sourceUrls: [
          'https://www.umontreal.ca/en/udem/',
          'https://www.umontreal.ca/en/faculties-and-schools/',
        ],
      },
      {
        headingEn: 'Quebec DEC/R-score admission, rest-of-Canada prep year & AFE aid',
        audience: 'domestic',
        bodyEn:
          'Quebec residents holding a two-year pre-university DEC (CEGEP diploma) enter three-year UdeM bachelor’s degrees directly based on their CRC (cote de rendement au collégial / R-score) and subject prerequisites, plus Casper or Canadian DAT where health faculties require them. Applicants from 12-year Canadian provincial high schools outside Quebec typically complete an integrated preparatory year (Année préparatoire) or bridging credits.\n\nEligible Quebec residents fund studies through Aide financière aux études (AFE), while out-of-province Canadians apply to their home provincial student aid office.',
        sourceUrls: [
          'https://admission.umontreal.ca/en/admissions/submitting-your-application/submit-an-application/',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Research master’s, doctorates & English-accessible graduate streams',
        bodyEn:
          'While undergraduate instruction at UdeM is in French, UdeM publishes an official list of thesis-based master’s and PhD programmes (notably in computer science/machine learning, biomedical sciences and natural sciences) open to English-speaking graduate students who secure faculty supervision.',
        sourceUrls: [
          'https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/',
        ],
      },
      {
        headingEn: 'TCF/TEF/DELF/DALF French proof, Quebec CAQ & Canadian Study Permit',
        audience: 'international',
        bodyEn:
          'International undergraduate and coursework-graduate applicants whose prior schooling was not in French submit recognised test results — such as TCF, TEF, DELF or DALF — meeting the CEFR level (commonly B2 or C1 depending on discipline) published on their programme sheet.\n\nStudying in Quebec involves a two-tier immigration sequence: after receiving UdeM’s admission letter, international students apply first to Quebec’s Ministère de l’Immigration, de la Francisation et de l’Intégration (MIFI) for Temporary Selection for Studies (CAQ), and then to IRCC for a federal Study Permit. Rules change frequently — verify on quebec.ca and canada.ca before applying.',
        sourceUrls: [
          'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can English-speaking students complete a graduate degree at Université de Montréal?',
        answerEn:
          'Yes, in designated research-stream master’s and doctoral programmes listed on UdeM’s official page for English-speaking graduate applicants; undergraduate programmes require French proficiency.',
        sourceUrls: ['https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/'],
      },
      {
        questionEn: 'Which French tests does Université de Montréal accept for admission?',
        answerEn:
          'UdeM accepts accredited French assessments including TCF, TEF, DELF and DALF at the CEFR sub-scores specified by each programme; confirm exact thresholds on admission.umontreal.ca.',
        sourceUrls: ['https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/'],
      },
    ],
    relatedExamSlugs: ['tef-canada', 'dat-canada', 'casper'],
    relatedCollegeSlugs: ['university-of-montreal', 'hec-montreal', 'mcgill-university', 'universite-laval'],
    relatedGuideSlugs: ['english-vs-french-universities-in-quebec', 'quebec-acceptance-certificate-caq-guide', 'french-tests-for-canada-tef-vs-tcf'],
    sources: [
      { label: 'About Université de Montréal (1878 Founding)', url: 'https://www.umontreal.ca/en/udem/' },
      { label: '13 Faculties and Schools — Université de Montréal', url: 'https://www.umontreal.ca/en/faculties-and-schools/' },
      { label: 'Submit an Application — Université de Montréal Admissions', url: 'https://admission.umontreal.ca/en/admissions/submitting-your-application/submit-an-application/' },
      { label: 'Accepted French Proficiency Tests — Université de Montréal', url: 'https://admission.umontreal.ca/futur-etudiant/article/tests-de-francais-udem/' },
      { label: 'Graduate Programmes Open to English-Speaking Students — UdeM', url: 'https://admission.umontreal.ca/en/graduate-programs/programs-open-to-english-speaking-students/' },
      { label: 'Loans and Bursaries for Full-Time Studies (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Universite de Montreal admission', 'UdeM admission requirements', 'UdeM English graduate programs', 'study in French Montreal UdeM'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'universite-laval-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Université Laval Admission Guide: TCF French Rules & Direct Entry',
    descriptionEn:
      'How to apply to Université Laval in Quebec City: royal-charter U15 faculties, CEGEP vs 12-year high-school bridging, TCF tout public French requirements, and Quebec CAQ.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Quebec City’s U15 campus across Science, Medicine, Forestry & Law',
        bodyEn:
          'Tracing its origins to 1663 and its royal university charter to 1852 in Quebec City, Université Laval describes itself as the first French-language university in North America and is a U15 research university. Its campus in Sainte-Foy houses faculties spanning Science and Engineering (including Computer Science & Software Engineering, Optics/Photonics and Actuarial Science), Medicine, Dentistry, Pharmacy, Nursing, Law, Business Administration (FSA ULaval), Agriculture and Food Sciences, Forestry/Geomatics, Architecture & Design, Arts, Social Sciences, and Education.',
        sourceUrls: [
          'https://www.ulaval.ca/en/about-us/origin-and-history',
          'https://www.ulaval.ca/en/faculties',
        ],
      },
      {
        headingEn: 'Direct monPortail application, CEGEP R-scores & AFE student aid',
        audience: 'domestic',
        bodyEn:
          'Domestic applicants apply directly online to Université Laval. Quebec CEGEP graduates enter three-year bachelor’s programmes directly on their R-score (plus Casper/DAT for clinical quotas), whereas 12-year high-school graduates from other Canadian provinces complete qualifying preparatory credits integrated into their study plan.\n\nQuebec residents access loans and non-repayable bursaries via Aide financière aux études (AFE); other Canadians apply through their home provincial student aid service.',
        sourceUrls: [
          'https://www.ulaval.ca/en/admission/apply-for-admission',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Master’s, doctoral supervision & research-centre admissions',
        bodyEn:
          'Thesis-based MSc and PhD applicants in areas such as Arctic/northern studies, photonics, forestry, AI and agrifood often contact a faculty research director before or alongside submitting their online application to Université Laval.',
        sourceUrls: ['https://www.ulaval.ca/en/admission/apply-for-admission'],
      },
      {
        headingEn: 'TCF tout public French verification, CAQ & Study Permit sequence',
        audience: 'international',
        bodyEn:
          'Non-Francophone international candidates must satisfy Université Laval’s French language policy — specifically referencing the TCF tout public (with mandatory written expression where specified by the programme) or on-campus French pathway courses if conditionally admitted.\n\nOnce admitted, international students apply first for Quebec’s Temporary Selection for Studies (CAQ) on quebec.ca (which acts as Quebec’s provincial attestation) and then for an IRCC Study Permit. Rules change frequently — always verify current MIFI and IRCC requirements on quebec.ca and canada.ca.',
        sourceUrls: [
          'https://www.ulaval.ca/en/admission/prepare-your-application/french-proficiency',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which French proficiency exam does Université Laval require?',
        answerEn:
          'Université Laval specifies the TCF tout public for applicants whose prior studies were not conducted in French, alongside programme-specific score floors and writing components; verify your degree’s exact rule on ulaval.ca.',
        sourceUrls: ['https://www.ulaval.ca/en/admission/prepare-your-application/french-proficiency'],
      },
      {
        questionEn: 'Does Quebec City offer lower living costs than Montreal or Toronto?',
        answerEn:
          'Housing and daily student expenses in Quebec City are often more moderate than in Canada’s largest metros, though international students must still meet MIFI’s mandatory financial-capacity thresholds for the CAQ; confirm current amounts on quebec.ca.',
        sourceUrls: [QUEBEC_CAQ],
      },
    ],
    relatedExamSlugs: ['dat-canada', 'casper'],
    relatedCollegeSlugs: ['universite-laval', 'university-of-montreal', 'ecole-de-technologie-superieure'],
    relatedGuideSlugs: ['french-language-requirements-for-studying-in-quebec', 'quebec-acceptance-certificate-caq-guide', 'french-tests-for-canada-tef-vs-tcf'],
    sources: [
      { label: 'Origin and History (1852 Charter) — Université Laval', url: 'https://www.ulaval.ca/en/about-us/origin-and-history' },
      { label: 'Faculties Directory — Université Laval', url: 'https://www.ulaval.ca/en/faculties' },
      { label: 'Apply for Admission — Université Laval', url: 'https://www.ulaval.ca/en/admission/apply-for-admission' },
      { label: 'French Proficiency Requirements (TCF) — Université Laval', url: 'https://www.ulaval.ca/en/admission/prepare-your-application/french-proficiency' },
      { label: 'Loans and Bursaries (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Universite Laval admission', 'study in Quebec City ULaval', 'ULaval TCF French requirement', 'FSA ULaval admission'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'dalhousie-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Dalhousie University Admission Guide: Halifax Faculties & Co-op',
    descriptionEn:
      'Official guide to Dalhousie University admissions in Halifax and Truro: Atlantic Canada’s U15 university, Computer Science, Engineering, Dentistry, Law, and IRCC permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Atlantic Canada’s U15 university across Halifax & Truro campuses',
        bodyEn:
          'Founded in 1818 in Halifax, Nova Scotia (with the Agricultural Campus in Truro), Dalhousie University is Atlantic Canada’s sole U15 research university. Academic divisions include the Faculty of Computer Science, Engineering (including Biomedical Engineering), Science (including Ocean Sciences), Faculty of Management (Rowe School of Business), Schulich School of Law, Medicine, Dentistry, Health, Architecture & Planning, Agriculture, and Arts & Social Sciences.\n\nCo-op and mandatory corporate residency tracks (including the Rowe MBA and Computer Science/Engineering co-op) connect students to Atlantic marine-tech, defence, financial and healthcare employers.',
        sourceUrls: [
          'https://www.dal.ca/about/our-story/history.html',
          'https://www.dal.ca/study/faculties.html',
        ],
      },
      {
        headingEn: 'Direct Canadian undergraduate portal, Entrance Awards & aid',
        audience: 'domestic',
        bodyEn:
          'Nova Scotia and out-of-province Canadian high-school students apply directly through Dalhousie’s online undergraduate portal — no provincial clearinghouse is used in Nova Scotia. Submitting the General Entrance Award application before Dalhousie’s early-spring scholarship deadline enters domestic students for renewable entrance awards.\n\nDomestic students apply for Nova Scotia Student Assistance or their home province’s government loan and grant scheme.',
        sourceUrls: [
          'https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Faculty of Graduate Studies, Schulich Law & clinical admissions',
        bodyEn:
          'Master’s and PhD applicants file online through Dalhousie’s Faculty of Graduate Studies (checking department deadlines and thesis supervisor requirements first). DDS Dentistry and the Schulich School of Law each run separate professional admissions with their own requirements.',
        sourceUrls: [
          'https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/how-to-apply.html',
        ],
      },
      {
        headingEn: 'International English tests, Nova Scotia PAL & maritime pathways',
        audience: 'international',
        bodyEn:
          'Non-native English speakers applying at the bachelor’s level can present IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo or Cambridge results, whereas the Faculty of Graduate Studies restricts test options to IELTS, TOEFL, CAEL and PTE (frequently with stricter writing or speaking sub-scores in health and management).\n\nOnce an admission deposit is receipted, overseas undergraduates obtain a Nova Scotia Provincial Attestation Letter when needed to lodge a federal Study Permit file, and graduates who plan to work in Canada should check the current Post-Graduation Work Permit rules on canada.ca. Immigration policies shift regularly — verify every rule directly on canada.ca.',
        sourceUrls: [
          'https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions/international-applicants/english-language-requirements.html',
          'https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/admission-requirements/english-requirements.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Nova Scotia use a centralized portal like OUAC for Dalhousie?',
        answerEn:
          'No. Both Canadian and international applicants submit undergraduate and graduate applications directly through Dalhousie University’s own online admissions portals.',
        sourceUrls: ['https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions.html'],
      },
      {
        questionEn: 'Does Dalhousie accept Duolingo for graduate programmes?',
        answerEn:
          'Dalhousie lists Duolingo English Test for undergraduate entry, whereas the Faculty of Graduate Studies lists IELTS Academic, TOEFL iBT, CAEL and PTE Academic; always verify your exact graduate department’s page.',
        sourceUrls: [
          'https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions/international-applicants/english-language-requirements.html',
          'https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/admission-requirements/english-requirements.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test', 'dat-canada', 'mcat', 'lsat', 'casper'],
    relatedCollegeSlugs: ['dalhousie-university', 'saint-marys-university', 'university-of-new-brunswick'],
    relatedGuideSlugs: ['atlantic-canada-universities-guide', 'atlantic-immigration-program-for-graduates', 'study-dentistry-in-canada'],
    sources: [
      { label: 'History of Dalhousie University (1818)', url: 'https://www.dal.ca/about/our-story/history.html' },
      { label: 'Faculties and Schools — Dalhousie University', url: 'https://www.dal.ca/study/faculties.html' },
      { label: 'Undergraduate Admissions How to Apply — Dalhousie University', url: 'https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions.html' },
      { label: 'Undergraduate English Language Requirements — Dalhousie University', url: 'https://www.dal.ca/admissions/how-to-apply/undergraduate-admissions/international-applicants/english-language-requirements.html' },
      { label: 'Graduate Studies How to Apply — Dalhousie University', url: 'https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/how-to-apply.html' },
      { label: 'Graduate English Language Requirements — Dalhousie University', url: 'https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/admission-requirements/english-requirements.html' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    contentUpdated: '2026-12-01',
    keywords: ['Dalhousie University admission', 'study in Halifax Dalhousie', 'Dalhousie Computer Science co-op', 'Schulich Law Dalhousie'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-manitoba-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Manitoba Admission Guide: Direct Entry & University 1',
    descriptionEn:
      'Step-by-step admissions guide to the University of Manitoba (UM) in Winnipeg: Direct Entry vs University 1, Price Engineering, Asper Business, Rady Health Sciences and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Western Canada’s oldest university: Fort Garry & Bannatyne campuses',
        bodyEn:
          'Founded in 1877 in Winnipeg, the University of Manitoba (UM) is a U15 public research university split primarily between the Fort Garry main campus and the Bannatyne medical campus. Key faculties include the Price Faculty of Engineering, Faculty of Science (Computer Science, Actuarial Mathematics), I. H. Asper School of Business, Rady Faculty of Health Sciences (Medicine, Dentistry, Pharmacy, Nursing, Rehabilitation), Architecture, Agricultural & Food Sciences, Law, Arts, and Education.\n\nHigh-school applicants can apply either through Direct Entry into target faculties or via UM’s distinctive University 1 (U1) first-year foundation route, which lets students test courses across faculties without losing degree time before transiting into Year 2.',
        sourceUrls: [
          'https://umanitoba.ca/about-um',
          'https://umanitoba.ca/academics/faculties-colleges-and-schools',
        ],
      },
      {
        headingEn: 'Direct Winnipeg portal, March scholarship cutoff & Prairie loans',
        audience: 'domestic',
        bodyEn:
          'High-school seniors in Manitoba and across Canada lodge bachelor’s files directly on UM’s admissions portal rather than through any inter-university clearinghouse. Filing prior to UM’s early-March Direct Entry cutoff keeps Grade 12 entrants eligible for tiered automatic entrance scholarships.\n\nEligible domestic enrollees combine federal grants with Manitoba Student Aid (or their home territory/province’s financial assistance bureau).',
        sourceUrls: [
          'https://umanitoba.ca/explore/undergraduate-admissions',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Thesis supervision, Graduate Studies & Bannatyne health quotas',
        bodyEn:
          'Research master’s and doctoral candidates submit files to UM’s Faculty of Graduate and Postdoctoral Studies after checking advisor-matching rules and departmental intake dates, whereas Medicine, Dentistry and Robson Hall Law run post-baccalaureate selection cycles.',
        sourceUrls: [
          'https://umanitoba.ca/graduate-studies/admissions',
          'https://umanitoba.ca/graduate-studies/admissions/requirements',
        ],
      },
      {
        headingEn: 'Overseas language waivers, ICM bridging & study authorization',
        audience: 'international',
        bodyEn:
          'Applicants from non-exempt schooling systems satisfy UM’s language rule via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo or Cambridge exams — or bridge into second year via the on-campus International College of Manitoba (ICM) or Intensive Academic English track.\n\nConfirmed overseas entrants obtain a Manitoba Provincial Attestation Letter where federally required to lodge their Canadian Study Permit file and review post-graduation work criteria on canada.ca, as federal immigration rules change periodically.',
        sourceUrls: [
          'https://umanitoba.ca/explore/undergraduate-admissions/requirements/english-language-proficiency-requirements',
          'https://umanitoba.ca/graduate-studies/admissions/requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is University 1 (U1) at the University of Manitoba?',
        answerEn:
          'University 1 is a flexible first-year credit degree path for students who do not meet Direct Entry thresholds or want to sample prerequisites across multiple faculties in Year 1 before moving into a target faculty in Year 2 without adding an extra year.',
        sourceUrls: ['https://umanitoba.ca/explore/undergraduate-admissions'],
      },
      {
        questionEn: 'Which English tests are accepted for University of Manitoba admission?',
        answerEn:
          'UM lists IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic and Cambridge English alongside country/curriculum waivers; verify minimum band scores on umanitoba.ca.',
        sourceUrls: ['https://umanitoba.ca/explore/undergraduate-admissions/requirements/english-language-proficiency-requirements'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'dat-canada', 'mcat', 'lsat', 'casper'],
    relatedCollegeSlugs: ['university-of-manitoba', 'red-river-college-polytechnic', 'brandon-university'],
    relatedGuideSlugs: ['prairie-universities-canada-manitoba-saskatchewan', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-prairie-provinces-pnp-stay-after-study'],
    sources: [
      { label: 'About University of Manitoba (1877 Founding)', url: 'https://umanitoba.ca/about-um' },
      { label: 'Faculties, Colleges and Schools — University of Manitoba', url: 'https://umanitoba.ca/academics/faculties-colleges-and-schools' },
      { label: 'Undergraduate Admissions — University of Manitoba', url: 'https://umanitoba.ca/explore/undergraduate-admissions' },
      { label: 'Undergraduate English Language Proficiency — University of Manitoba', url: 'https://umanitoba.ca/explore/undergraduate-admissions/requirements/english-language-proficiency-requirements' },
      { label: 'Graduate Studies Admissions — University of Manitoba', url: 'https://umanitoba.ca/graduate-studies/admissions' },
      { label: 'Graduate Admission & English Requirements — University of Manitoba', url: 'https://umanitoba.ca/graduate-studies/admissions/requirements' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Manitoba admission', 'UManitoba University 1 vs Direct Entry', 'Asper School of Business admission', 'study in Winnipeg UM'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-saskatchewan-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Saskatchewan (USask) Admission Guide: Colleges & Grad',
    descriptionEn:
      'How to apply to the University of Saskatchewan in Saskatoon: U15 synchrotron and vaccine research hub, Re-Engineered first-year Engineering, Edwards Business, and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Saskatoon’s U15 research hub: synchrotron, agrifood & 17 colleges',
        bodyEn:
          'Established in 1907 along the South Saskatchewan River in Saskatoon, the University of Saskatchewan (USask) is a U15 university hosting national research infrastructure including the Canadian Light Source synchrotron, VIDO vaccine centre and Global Institute for Water Security. Direct-entry undergraduate colleges include Arts and Science (housing Computer Science), Engineering, Edwards School of Business, Agriculture and Bioresources, Education, and Kinesiology, alongside non-direct professional colleges in Medicine, Dentistry, Pharmacy & Nutrition, Nursing, Veterinary Medicine (WCVM) and Law.\n\nUSask Engineering runs a competency-based “Re-Engineered” first year featuring modular courses and eliminating high-stakes final exams in favour of continuous mastery checks.',
        sourceUrls: [
          'https://news.usask.ca/articles/general/2018/time-travel-april-2007.php',
          'https://www.usask.ca/colleges.php',
        ],
      },
      {
        headingEn: 'Direct USask application, Best and Brightest awards & student loans',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school students apply directly online at admissions.usask.ca using calculated admission averages across five required senior subjects. Early December–February deadlines govern USask’s Competitive Entrance Scholarships (including Best and Brightest awards), while rolling admission continues later for open-seat colleges.\n\nSaskatchewan and out-of-province Canadian students apply for integrated federal-provincial grants and loans via Saskatchewan Student Aid or their home province.',
        sourceUrls: [
          'https://admissions.usask.ca/requirements/apply.php',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'College of Graduate and Postdoctoral Studies (CGPS) admissions',
        bodyEn:
          'Master’s and PhD applicants review minimum CGPS academic averages (typically a four-year honours equivalent with strong final-two-year standing) and department-specific pre-application or supervisor steps before applying at grad.usask.ca.',
        sourceUrls: [
          'https://grad.usask.ca/admissions/how-to-apply.php',
          'https://grad.usask.ca/admissions/admission-requirements.php',
        ],
      },
      {
        headingEn: 'International English proficiency, U-Prep pathway & IRCC permits',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants satisfy English requirements via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge C1 Advanced, or conditionally through the USask Language Centre (USLC) where offered by the target college.\n\nAdmitted students obtain any required Saskatchewan Provincial Attestation Letter for their IRCC Study Permit and verify PGWP rules on canada.ca. Rules change frequently — confirm all immigration steps on official government sites.',
        sourceUrls: [
          'https://admissions.usask.ca/requirements/english-language-proficiency.php',
          'https://grad.usask.ca/admissions/admission-requirements.php',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can international students enter USask Medicine, Veterinary Medicine or Dentistry directly?',
        answerEn:
          'WCVM Veterinary Medicine and USask Medicine restrict seats tightly by provincial/domestic residency agreements, while Dentistry admits very small cohorts after prior university prerequisites and the Canadian DAT; check each college’s official eligibility rules before applying.',
        sourceUrls: ['https://www.usask.ca/colleges.php'],
      },
      {
        questionEn: 'Which English tests are accepted at the University of Saskatchewan?',
        answerEn:
          'Both undergraduate Admissions and CGPS list IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic and Cambridge C1 Advanced; verify exact overall and band minimums on usask.ca.',
        sourceUrls: [
          'https://admissions.usask.ca/requirements/english-language-proficiency.php',
          'https://grad.usask.ca/admissions/admission-requirements.php',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'dat-canada', 'mcat', 'lsat', 'casper'],
    relatedCollegeSlugs: ['university-of-saskatchewan', 'university-of-regina', 'saskatchewan-polytechnic'],
    relatedGuideSlugs: ['prairie-universities-canada-manitoba-saskatchewan', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-prairie-provinces-pnp-stay-after-study'],
    sources: [
      { label: 'University of Saskatchewan 1907 Act Founding', url: 'https://news.usask.ca/articles/general/2018/time-travel-april-2007.php' },
      { label: 'Colleges and Schools Directory — USask', url: 'https://www.usask.ca/colleges.php' },
      { label: 'Apply for Undergraduate Admission — USask', url: 'https://admissions.usask.ca/requirements/apply.php' },
      { label: 'Undergraduate English Language Proficiency — USask', url: 'https://admissions.usask.ca/requirements/english-language-proficiency.php' },
      { label: 'Graduate Studies How to Apply — USask', url: 'https://grad.usask.ca/admissions/how-to-apply.php' },
      { label: 'Graduate Admission & English Requirements — USask', url: 'https://grad.usask.ca/admissions/admission-requirements.php' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Saskatchewan admission', 'USask admission guide', 'Edwards School of Business admission', 'study in Saskatoon USask'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-victoria-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Victoria (UVic) Admission Guide: Co-op & BC Portal',
    descriptionEn:
      'Complete University of Victoria admissions guide on Vancouver Island: EducationPlannerBC applications, mandatory Engineering and Gustavson BCom co-op, Law, and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Vancouver Island research university, ocean/climate focus & co-op',
        bodyEn:
          'Granted university status in 1963 in Victoria, British Columbia, the University of Victoria (UVic) combines strengths in Ocean & Earth Sciences, Engineering and Computer Science, the Peter B. Gustavson School of Business, Indigenous Law (joint JD/JID) & Common Law, Health, Humanities, Social Sciences, Fine Arts, and Education.\n\nCo-operative education sits at the heart of UVic’s degree structure: BEng, BSc Software Engineering and Gustavson BCom include mandatory paid co-op work terms, while scores of Science, Humanities and Social Science programmes offer optional co-op.',
        sourceUrls: [
          'https://spcoll.library.uvic.ca/Digit/schoolnet/digicol/vic-col/history.html',
          'https://www.uvic.ca/academics/faculties-schools-and-services/index.php',
        ],
      },
      {
        headingEn: 'BC & Canadian applications on EducationPlannerBC & StudentAid BC',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants submit their UVic application through British Columbia’s EducationPlannerBC portal, then self-report interim Grade 12 marks (where eligible) and upload transcripts via UVic Online Tools. College transfer pathways from Camosun College and other BCCAT-articulated BC colleges are deeply integrated.\n\nDomestic students access government loans and grants through StudentAid BC or their home provincial student aid office.',
        sourceUrls: [
          'https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'UVic Graduate Admissions, supervisor matching & Faculty of Law',
        bodyEn:
          'Master’s and PhD candidates apply directly through UVic Graduate Admissions, checking whether their department requires securing a faculty supervisor prior to formal review.',
        sourceUrls: ['https://www.uvic.ca/graduate/admissions/how-to-apply/index.php'],
      },
      {
        headingEn: 'Undergraduate vs graduate English tests, BC PAL & work permits',
        audience: 'international',
        bodyEn:
          'Note an important level distinction: UVic Undergraduate Admissions accepts IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Cambridge English and Duolingo English Test, whereas UVic Graduate Admissions accepts IELTS, TOEFL, CAEL, PTE and Cambridge (not Duolingo). Remember that international co-op students need an IRCC co-op work permit alongside their Canadian Study Permit (backed by a BC Provincial Attestation Letter where required).\n\nRules change frequently — always verify current co-op, study-permit and PGWP rules on canada.ca.',
        sourceUrls: [
          'https://www.uvic.ca/undergraduate/admissions/language-requirements/index.php',
          'https://www.uvic.ca/graduate/admissions/language-proficiency/index.php',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does UVic accept the Duolingo English Test for master’s or PhD admission?',
        answerEn:
          'UVic accepts Duolingo English Test for undergraduate admission, while UVic Graduate Admissions lists IELTS Academic, TOEFL iBT, CAEL, PTE Academic and Cambridge English; check uvic.ca for current thresholds.',
        sourceUrls: [
          'https://www.uvic.ca/undergraduate/admissions/language-requirements/index.php',
          'https://www.uvic.ca/graduate/admissions/language-proficiency/index.php',
        ],
      },
      {
        questionEn: 'How do applicants submit an undergraduate application to UVic?',
        answerEn:
          'All undergraduate applicants apply to the University of Victoria through the provincial EducationPlannerBC portal, then complete document steps inside UVic’s applicant portal.',
        sourceUrls: ['https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test', 'lsat'],
    relatedCollegeSlugs: ['university-of-victoria', 'camosun-college', 'simon-fraser-university', 'university-of-british-columbia'],
    relatedGuideSlugs: ['ubc-sfu-uvic-which-bc-university', 'educationplannerbc-application-guide', 'best-canadian-universities-and-programs-for-co-op'],
    sources: [
      { label: 'UVic Historical Outline (1963 University Status)', url: 'https://spcoll.library.uvic.ca/Digit/schoolnet/digicol/vic-col/history.html' },
      { label: 'Faculties, Schools and Divisions — University of Victoria', url: 'https://www.uvic.ca/academics/faculties-schools-and-services/index.php' },
      { label: 'Undergraduate How to Apply (EducationPlannerBC) — UVic', url: 'https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php' },
      { label: 'Undergraduate English Language Requirements — UVic', url: 'https://www.uvic.ca/undergraduate/admissions/language-requirements/index.php' },
      { label: 'Graduate Admissions How to Apply — UVic', url: 'https://www.uvic.ca/graduate/admissions/how-to-apply/index.php' },
      { label: 'Graduate Language Proficiency Requirements — UVic', url: 'https://www.uvic.ca/graduate/admissions/language-proficiency/index.php' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Victoria admission', 'UVic co-op engineering business', 'EducationPlannerBC UVic guide', 'Gustavson School of Business admission'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'concordia-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Concordia University Admission Guide: Montreal English Degrees',
    descriptionEn:
      'Step-by-step guide to Concordia University in Montreal: Gina Cody Engineering & CS, John Molson Business, Fine Arts portfolios, Quebec tuition/French rules, and CAQ permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Downtown Sir George Williams & Loyola campuses in Montreal',
        bodyEn:
          'Formed in 1974 in Montreal through the merger of Loyola College and Sir George Williams University, Concordia University is one of Quebec’s three English-medium universities. Academic units span the Gina Cody School of Engineering and Computer Science (aerospace, software, computer science, cybersecurity), John Molson School of Business (JMSB), Faculty of Arts and Science, Faculty of Fine Arts (computation arts, film animation, studio art & design), and School of Health.\n\nApplicants list up to three ranked undergraduate programme choices on a single direct Concordia application, allowing automatic fallback evaluation if a first-choice engineering or Fine Arts portfolio stream is full.',
        sourceUrls: [
          'https://www.concordia.ca/about/history.html',
          'https://www.concordia.ca/academics.html',
        ],
      },
      {
        headingEn: 'CEGEP 90-credit vs Extended Credit (120-credit) domestic routes',
        audience: 'domestic',
        bodyEn:
          'Quebec CEGEP graduates with a two-year DEC enter 90-credit (three-year) bachelor’s programmes, whereas students from 12-year Canadian provincial high schools outside Quebec enter the 120-credit Extended Credit Program (ECP). Out-of-province Canadian undergraduates should verify Quebec’s out-of-province tuition framework and French-proficiency graduation rules on concordia.ca before enrolling.\n\nQuebec residents apply for loans and bursaries through AFE; rest-of-Canada students use their home province’s student aid office.',
        sourceUrls: [
          'https://www.concordia.ca/admissions/undergraduate/apply.html',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'School of Graduate Studies: MEng, MApCompSc, JMSB MBA & PhD',
        bodyEn:
          'Course-based master’s (such as MEng and Master of Applied Computer Science), thesis-based MSc/MA, John Molson MBA and PhD applications go directly through Concordia’s School of Graduate Studies, with strict Fall and Winter cohort cutoffs.',
        sourceUrls: ['https://www.concordia.ca/gradstudies/future-students/how-to-apply.html'],
      },
      {
        headingEn: 'English proficiency tests, Quebec CAQ & federal Study Permit',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants satisfy English proficiency via IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic or Cambridge English (higher thresholds allow direct entry without ESL credit courses).\n\nBecause Concordia is in Quebec, admitted international students must obtain Temporary Selection for Studies (CAQ) from Quebec’s MIFI before submitting their federal IRCC Study Permit application, and should verify any Quebec French-learning graduation requirements alongside PGWP rules. Rules change frequently — check quebec.ca and canada.ca.',
        sourceUrls: [
          'https://www.concordia.ca/admissions/undergraduate/requirements/english-language-proficiency.html',
          'https://www.concordia.ca/gradstudies/future-students/how-to-apply/english-language-proficiency.html',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many undergraduate programme choices can I list on one Concordia application?',
        answerEn:
          'Concordia lets undergraduate applicants rank up to three programme choices on a single direct online application, assessing second and third choices if the first choice is not offered.',
        sourceUrls: ['https://www.concordia.ca/admissions/undergraduate/apply.html'],
      },
      {
        questionEn: 'Do international students at Concordia need a Quebec CAQ as well as a Study Permit?',
        answerEn:
          'Yes. Full-time international degree students in Quebec first apply to MIFI for Temporary Selection for Studies (CAQ) and then include the CAQ in their federal IRCC Study Permit application; verify current steps on quebec.ca and canada.ca.',
        sourceUrls: [QUEBEC_CAQ, IRCC_STUDY_PERMIT],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'gmat', 'gre'],
    relatedCollegeSlugs: ['concordia-university', 'mcgill-university', 'university-of-montreal', 'hec-montreal'],
    relatedGuideSlugs: ['english-vs-french-universities-in-quebec', 'quebec-tuition-tiers-for-international-and-out-of-province-students', 'quebec-acceptance-certificate-caq-guide'],
    sources: [
      { label: 'Concordia University 1974 History', url: 'https://www.concordia.ca/about/history.html' },
      { label: 'Academics: Faculties and Schools — Concordia University', url: 'https://www.concordia.ca/academics.html' },
      { label: 'Apply for Undergraduate Admission — Concordia University', url: 'https://www.concordia.ca/admissions/undergraduate/apply.html' },
      { label: 'Undergraduate English Language Proficiency — Concordia University', url: 'https://www.concordia.ca/admissions/undergraduate/requirements/english-language-proficiency.html' },
      { label: 'Graduate Studies How to Apply — Concordia University', url: 'https://www.concordia.ca/gradstudies/future-students/how-to-apply.html' },
      { label: 'Graduate English Language Proficiency — Concordia University', url: 'https://www.concordia.ca/gradstudies/future-students/how-to-apply/english-language-proficiency.html' },
      { label: 'Loans and Bursaries (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Concordia University admission', 'Gina Cody Engineering admission', 'John Molson School of Business admission', 'study in English Montreal Concordia'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'carleton-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Carleton University Admission Guide: Public Affairs, STEM & OUAC',
    descriptionEn:
      'How to apply to Carleton University in Ottawa: Aerospace & Computer Science, Journalism, Architecture portfolios, Public & Global Affairs, OUAC/direct portals and visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Rideau Canal campus: Journalism, Public Affairs, Aerospace & CS',
        bodyEn:
          'Set on a riverside campus between the Rideau River and Rideau Canal in Ottawa, Carleton University is nationally recognized for its Faculty of Public and Global Affairs (home to the Norman Paterson School of International Affairs — NPSIA, Bachelor of Public Affairs & Policy Management, and Bachelor of Journalism), Faculty of Engineering and Design (Aerospace Engineering, Azrieli School of Architecture & Urbanism, Industrial Design), School of Computer Science (including paid industry co-op partnerships), Sprott School of Business, Science, and Arts & Social Sciences.',
        sourceUrls: [
          'https://calendar.carleton.ca/undergrad/undergradprograms/',
          'https://admissions.carleton.ca/why-carleton/',
        ],
      },
      {
        headingEn: 'Canadian OUAC route, Architecture/ID portfolios & OSAP funding',
        audience: 'domestic',
        bodyEn:
          'Ontario and Canadian high-school applicants submit undergraduate choices through OUAC, then log into Carleton360 to upload mandatory portfolios where required — Architectural Studies, Industrial Design, Interactive Multimedia & Design, Music and Social Work all enforce strict early-spring portfolio or supplementary deadlines.\n\nDomestic students apply for OSAP or home-province loans and grants alongside Carleton’s automatic Prestige and entrance scholarships.',
        sourceUrls: [
          'https://admissions.carleton.ca/apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Graduate Studies online portal: NPSIA, TIM, Engineering & PhD',
        bodyEn:
          'Graduate candidates for NPSIA, Technology Innovation Management (TIM), Ottawa-Carleton Joint Institutes (shared with uOttawa across engineering and science) and doctoral programmes apply directly via Carleton Graduate Studies.',
        sourceUrls: ['https://graduate.carleton.ca/apply-online/'],
      },
      {
        headingEn: 'International Carleton360 / OUAC filing, ESL tiers & IRCC permits',
        audience: 'international',
        bodyEn:
          'International undergraduates may apply via OUAC or directly through Carleton’s international application, demonstrating English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English (with an ESL Foundation option for borderline scores in eligible faculties); graduate applicants check IELTS, TOEFL, CAEL, PTE or Duolingo minimums on graduate.carleton.ca.\n\nAdmitted students request an Ontario Provincial Attestation Letter where required and apply to IRCC for a Study Permit (plus a co-op work permit for paid co-op streams). Rules change frequently — verify on canada.ca.',
        sourceUrls: [
          'https://admissions.carleton.ca/esl/',
          'https://graduate.carleton.ca/international/english-second-language/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Carleton undergraduate degrees require a portfolio alongside grades?',
        answerEn:
          'Architectural Studies, Industrial Design and selected Interactive Multimedia & Design / Music tracks require portfolio or audition submissions with earlier deadlines than general BA/BSc entry; check admissions.carleton.ca.',
        sourceUrls: ['https://admissions.carleton.ca/apply/'],
      },
      {
        questionEn: 'What are the Ottawa-Carleton Joint Institutes at the graduate level?',
        answerEn:
          'Carleton University and the University of Ottawa jointly pool faculty, labs and graduate courses across many engineering, computer science and natural science master’s and PhD programmes while students enrol at their home campus.',
        sourceUrls: ['https://graduate.carleton.ca/apply-online/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['carleton-university', 'university-of-ottawa', 'algonquin-college'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'study-architecture-in-canada', 'best-canadian-universities-and-programs-for-co-op'],
    sources: [
      { label: '2026–27 Undergraduate Programmes — Carleton University Calendar', url: 'https://calendar.carleton.ca/undergrad/undergradprograms/' },
      { label: 'Why Carleton: Academic Faculties & Study Options — Carleton Admissions', url: 'https://admissions.carleton.ca/why-carleton/' },
      { label: 'Apply for Undergraduate Admission — Carleton University', url: 'https://admissions.carleton.ca/apply/' },
      { label: 'Undergraduate English Language Requirements — Carleton University', url: 'https://admissions.carleton.ca/esl/' },
      { label: 'Apply Online to Graduate Studies — Carleton University', url: 'https://graduate.carleton.ca/apply-online/' },
      { label: 'Graduate English Language Proficiency — Carleton University', url: 'https://graduate.carleton.ca/international/english-second-language/' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Carleton University admission', 'how to get into Carleton Ottawa', 'NPSIA Carleton admission', 'Azrieli Architecture portfolio Carleton'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-guelph-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Guelph Admission Guide: OAC, OVC, Co-op & OUAC',
    descriptionEn:
      'Official University of Guelph admissions guide: Ontario Veterinary College, Ontario Agricultural College, Computing, Engineering, Lang Business, OUAC filing and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Life sciences, agrifood, Veterinary Medicine, Engineering & Lang',
        bodyEn:
          'Established in 1964 in Guelph, Ontario, from founding colleges that include the Ontario Veterinary College and the Ontario Agricultural College, the University of Guelph offers programmes across its College of Engineering, School of Computer Science, College of Biological Science, College of Computational, Mathematical & Physical Sciences, Gordon S. Lang School of Business and Economics, Ontario Agricultural College (OAC), Ontario Veterinary College (OVC), Arts, and Social & Applied Human Sciences.\n\nCo-op streams run across Computing, Engineering, Lang BComm, Biological/Physical Sciences and Food Science.',
        sourceUrls: [
          'https://www.uoguelph.ca/about',
          'https://www.uoguelph.ca/academics/colleges',
        ],
      },
      {
        headingEn: 'Canadian OUAC filing, Student Profile Form & OSAP student aid',
        audience: 'domestic',
        bodyEn:
          'Domestic undergraduate applicants apply through OUAC and submit Guelph’s optional Student Profile Form (SPF) so non-academic factors can be weighed near cutoff margins (while Landscape Architecture and Studio Art have mandatory background/portfolio checks).\n\nDoctor of Veterinary Medicine (DVM) at OVC is a second-entry professional programme requiring prior university science coursework, veterinary/animal experience, Casper and interviews, with separate Ontario-resident and international cohorts. Domestic students apply for OSAP or home-province aid.',
        sourceUrls: [
          'https://www.uoguelph.ca/admission/undergraduate/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Graduate & Postdoctoral Studies via OUAC & WebAdvisor uploads',
        bodyEn:
          'Coursework master’s (such as Cybersecurity, Data Science, Biotechnology and Food Safety), thesis MSc/MA and PhD applicants start their application through OUAC and upload transcripts, references and faculty advisor details via Guelph’s WebAdvisor portal.',
        sourceUrls: ['https://graduatestudies.uoguelph.ca/future/applying-guelph'],
      },
      {
        headingEn: 'International English tests, ELCP pathway & IRCC study permits',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants satisfy English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English (undergraduate), or Guelph’s English Language Certificate Program (ELCP) pathway.\n\nAfter accepting an offer, international students obtain any required Ontario Provincial Attestation Letter to file their IRCC Study Permit application and check PGWP rules. Rules change frequently — verify on canada.ca before applying.',
        sourceUrls: [
          'https://www.uoguelph.ca/admission/undergraduate/international/english-proficiency',
          'https://graduatestudies.uoguelph.ca/future/international/english',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can high-school graduates enter Ontario Veterinary College’s DVM directly?',
        answerEn:
          'No. OVC’s Doctor of Veterinary Medicine requires at least two full years (four semesters) of university undergraduate coursework with specific science prerequisites, experience hours and Casper before applying.',
        sourceUrls: ['https://www.uoguelph.ca/academics/colleges'],
      },
      {
        questionEn: 'Which English tests does the University of Guelph accept for international applicants?',
        answerEn:
          'Guelph lists IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL and PTE Academic at both undergraduate and graduate levels (plus Cambridge English for undergraduate entry); confirm current score floors on uoguelph.ca.',
        sourceUrls: [
          'https://www.uoguelph.ca/admission/undergraduate/international/english-proficiency',
          'https://graduatestudies.uoguelph.ca/future/international/english',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['university-of-guelph', 'university-of-waterloo', 'wilfrid-laurier-university'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'how-to-fill-the-ouac-application-step-by-step', 'best-canadian-universities-and-programs-for-co-op'],
    sources: [
      { label: 'About the University of Guelph (1964)', url: 'https://www.uoguelph.ca/about' },
      { label: 'Colleges, Departments and Schools — University of Guelph', url: 'https://www.uoguelph.ca/academics/colleges' },
      { label: 'Apply for Undergraduate Admission — University of Guelph', url: 'https://www.uoguelph.ca/admission/undergraduate/apply' },
      { label: 'Undergraduate English Proficiency — University of Guelph', url: 'https://www.uoguelph.ca/admission/undergraduate/international/english-proficiency' },
      { label: 'Applying to Graduate Studies — University of Guelph', url: 'https://graduatestudies.uoguelph.ca/future/applying-guelph' },
      { label: 'Graduate English Language Proficiency — University of Guelph', url: 'https://graduatestudies.uoguelph.ca/future/international/english' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Guelph admission', 'Ontario Veterinary College admission', 'Lang School of Business Guelph', 'Guelph Computer Science co-op'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'wilfrid-laurier-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Wilfrid Laurier University Admission Guide: Lazaridis BBA & OUAC',
    descriptionEn:
      'Step-by-step admissions guide to Wilfrid Laurier University across Waterloo, Brantford and Milton: Lazaridis BBA & double degrees, OUAC filing, co-op and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Waterloo, Brantford & Milton campuses and Lazaridis double degrees',
        bodyEn:
          'Founded in 1911 in Waterloo, Ontario (with campuses in Brantford and Milton), Wilfrid Laurier University centres on the Lazaridis School of Business and Economics, Faculty of Science (including Computer Science & Data Science), Arts, Human and Social Sciences, Music, Social Work, and Education.\n\nLaurier’s Honours BBA can be combined with the neighbouring University of Waterloo in joint five-year double-degree tracks (a Laurier BBA with a Waterloo BCS in Computer Science or a BMath).',
        sourceUrls: [
          'https://www.wlu.ca/about/index.html',
          'https://www.wlu.ca/academics/faculties/index.html',
        ],
      },
      {
        headingEn: 'LORIS checklist, Applicant Background Summary & Brantford/Milton',
        audience: 'domestic',
        bodyEn:
          'Domestic secondary-school candidates select their campus — Waterloo (business, science, music, arts), Brantford (criminology, game design, law & society) or Milton — on OUAC, then log into LORIS to file the optional Applicant Background Summary (ABS) highlighting leadership, part-time work and extracurricular impact, or book Conservatory-style Music auditions.\n\nEligible Ontario families coordinate grants and loans via OSAP, while applicants from other territories or provinces apply through their local student financial office.',
        sourceUrls: [
          'https://www.wlu.ca/future-students/undergraduate/admissions/index.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Lazaridis MBA, MFin, Applied Computing & Balsillie global policy',
        bodyEn:
          'Postgraduate study at Laurier spans the Toronto/Waterloo Lazaridis MBA and Master of Finance, Master of Applied Computing (MAC), MSW Social Work, and global governance degrees at the Balsillie School of International Affairs. Candidates initiate files on OUAC before uploading references, any required test results and statements inside LORIS.',
        sourceUrls: [
          'https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/apply/index.html',
        ],
      },
      {
        headingEn: 'LEAF academic-English bridging, overseas scores & visa planning',
        audience: 'international',
        bodyEn:
          'Overseas school-leavers satisfy Laurier’s language benchmark through IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo or Cambridge assessments — or enroll conditionally via the Laurier English and Academic Foundation (LEAF) curriculum when academic grades are strong. Postgraduate entrants must present IELTS, TOEFL, PTE or CAEL rather than Duolingo.\n\nConfirmed degree holders request an Ontario Provincial Attestation Letter when federally mandated before lodging a Canadian Study Permit file and review post-study work rules on canada.ca, as government criteria evolve regularly.',
        sourceUrls: [
          'https://www.wlu.ca/future-students/undergraduate/admissions/requirements/english-proficiency.html',
          'https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/assets/resources/english-proficiency.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do the Laurier–Waterloo BBA/BCS and BBA/BMath double degrees work?',
        answerEn:
          'Students earn two full honours degrees in five years including paid co-op terms; you can apply to either Wilfrid Laurier University or the University of Waterloo as your home institution on OUAC (co-op administration and residence follow your home campus).',
        sourceUrls: ['https://www.wlu.ca/future-students/undergraduate/admissions/index.html'],
      },
      {
        questionEn: 'Does Laurier accept Duolingo for graduate admission?',
        answerEn:
          'Laurier accepts Duolingo English Test for undergraduate entry, whereas Graduate and Postdoctoral Studies lists IELTS Academic, TOEFL iBT, PTE Academic and CAEL; confirm programme-specific thresholds on wlu.ca.',
        sourceUrls: [
          'https://www.wlu.ca/future-students/undergraduate/admissions/requirements/english-proficiency.html',
          'https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/assets/resources/english-proficiency.html',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'pte-academic', 'duolingo-english-test', 'gmat', 'gre'],
    relatedCollegeSlugs: ['wilfrid-laurier-university', 'university-of-waterloo', 'university-of-guelph'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'business-and-mba-in-canada', 'best-canadian-universities-and-programs-for-co-op'],
    sources: [
      { label: 'About Wilfrid Laurier University (1911 Founding)', url: 'https://www.wlu.ca/about/index.html' },
      { label: 'Faculties and Schools — Wilfrid Laurier University', url: 'https://www.wlu.ca/academics/faculties/index.html' },
      { label: 'Undergraduate Admissions — Wilfrid Laurier University', url: 'https://www.wlu.ca/future-students/undergraduate/admissions/index.html' },
      { label: 'Undergraduate English Proficiency — Wilfrid Laurier University', url: 'https://www.wlu.ca/future-students/undergraduate/admissions/requirements/english-proficiency.html' },
      { label: 'Apply to Graduate Studies — Wilfrid Laurier University', url: 'https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/apply/index.html' },
      { label: 'Graduate English Proficiency — Wilfrid Laurier University', url: 'https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/assets/resources/english-proficiency.html' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Wilfrid Laurier University admission', 'Lazaridis BBA admission', 'Laurier Waterloo double degree', 'WLU OUAC admission guide'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'hec-montreal-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'HEC Montréal Admission Guide: Trilingual BBA, MSc, MBA & PhD',
    descriptionEn:
      'Official guide to HEC Montréal admissions: triple-accredited business school, French/bilingual/trilingual BBA, English and French MSc & MBA tracks, and CAQ.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Canada’s first management school: Côte-Sainte-Catherine & downtown',
        bodyEn:
          'Founded in 1907 and affiliated with Université de Montréal while operating independently in admissions and governance, HEC Montréal holds triple international business accreditation (AACSB, AMBA, EQUIS) across its Côte-Sainte-Catherine and downtown Hélène-Desmarais campuses. Departments span Finance, Accounting, Applied Economics, Decision Sciences, Information Technologies, Logistics & Operations Management, Marketing, Management, Human Resources, and International Business.',
        sourceUrls: [
          'https://www.hec.ca/en/about',
          'https://www.hec.ca/en/profs',
        ],
      },
      {
        headingEn: 'Quebec DEC vs 4-year preparatory BBA & AFE student assistance',
        audience: 'domestic',
        bodyEn:
          'Quebec CEGEP graduates enter the three-year Bachelor of Business Administration (BBA — offered in French, bilingual French–English or trilingual French–English–Spanish streams) directly on their R-score and mathematics prerequisites. Canadian high-school graduates outside Quebec (12 years of schooling) enter via HEC Montréal’s integrated four-year BBA with preparatory year.\n\nQuebec residents access loans and bursaries through AFE; out-of-province Canadians apply via their home province’s student aid office.',
        sourceUrls: [
          'https://www.hec.ca/en/programs',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'English & French MSc streams, intensive 1-year MBA & joint PhD',
        bodyEn:
          'At the graduate level, HEC Montréal offers MSc specializations (including Data Science & Business Analytics, Finance, Financial Engineering, Supply Chain and UX) and its full-time MBA in either English or French, with programme-specific admission requirements (including work experience for the MBA). Its joint PhD in Administration pools resources across HEC, McGill, Concordia and UQAM.',
        sourceUrls: [
          'https://www.hec.ca/en/programs',
          'https://www.hec.ca/en/programs/admission/language-requirements',
        ],
      },
      {
        headingEn: 'Stream-matched French/English tests, Quebec CAQ & Study Permit',
        audience: 'international',
        bodyEn:
          'Language verification matches your chosen stream: French-stream programmes accept TCF, TEF, DELF or DALF; English-stream graduate programmes accept IELTS Academic, TOEFL iBT, PTE Academic or Cambridge English; bilingual BBA streams check both languages.\n\nAdmitted international students secure Quebec’s Temporary Selection for Studies (CAQ) from MIFI before applying to IRCC for a federal Study Permit, and check PGWP rules. Rules change frequently — verify on quebec.ca and canada.ca.',
        sourceUrls: [
          'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-french',
          'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-english',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I complete an MSc or MBA entirely in English at HEC Montréal?',
        answerEn:
          'Yes. HEC Montréal offers full-time MBA cohorts and multiple MSc specializations taught in English (requiring IELTS, TOEFL, PTE or Cambridge rather than a French test at entry), alongside French-taught streams.',
        sourceUrls: ['https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-english'],
      },
      {
        questionEn: 'Do applicants outside Quebec need CEGEP to enter HEC Montréal’s BBA?',
        answerEn:
          'No. Applicants holding a 12-year Canadian high-school diploma or recognised international secondary credential (such as IB or French Baccalauréat, subject to year count) enter via HEC’s Preparatory Year + BBA pathway; verify country-specific rules on hec.ca.',
        sourceUrls: ['https://www.hec.ca/en/programs'],
      },
    ],
    relatedExamSlugs: ['tef-canada', 'ielts', 'toefl', 'pte-academic', 'gmat', 'gre'],
    relatedCollegeSlugs: ['hec-montreal', 'university-of-montreal', 'mcgill-university', 'concordia-university'],
    relatedGuideSlugs: ['business-and-mba-in-canada', 'english-vs-french-universities-in-quebec', 'quebec-acceptance-certificate-caq-guide'],
    sources: [
      { label: 'About HEC Montréal (Founded 1907)', url: 'https://www.hec.ca/en/about' },
      { label: 'Academic Departments — HEC Montréal', url: 'https://www.hec.ca/en/profs' },
      { label: 'Study Programmes — HEC Montréal', url: 'https://www.hec.ca/en/programs' },
      { label: 'Language Requirements by Stream — HEC Montréal', url: 'https://www.hec.ca/en/programs/admission/language-requirements' },
      { label: 'Accepted French Language Tests — HEC Montréal', url: 'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-french' },
      { label: 'Accepted English Language Tests — HEC Montréal', url: 'https://www.hec.ca/en/programs/admission/language-requirements/tests-programs-english' },
      { label: 'Loans and Bursaries (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['HEC Montreal admission', 'HEC Montreal English MSc MBA', 'HEC Montreal trilingual BBA', 'Quebec business school admission'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-new-brunswick-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of New Brunswick (UNB) Admission Guide: Two Campuses',
    descriptionEn:
      'How to apply to the University of New Brunswick across Fredericton and Saint John: Computer Science co-op, Engineering, Forestry, Law, English tests and Atlantic visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'English-language university roots (1785): Fredericton & Saint John',
        bodyEn:
          'Founded in 1785, the University of New Brunswick (UNB) operates two degree-granting campuses: UNB Fredericton (hosting Engineering, Computer Science, Forestry & Environmental Management, Management, Law, Nursing, Kinesiology, Education, Arts and Science) and UNB Saint John (featuring Business, Health, Science, Applied Science & Engineering, and Arts).\n\nUNB’s Canadian Institute for Cybersecurity in Fredericton anchors long-running co-op placements across cybersecurity, software and geomatics engineering.',
        sourceUrls: [
          'https://www.unb.ca/aboutunb/index.html',
          'https://www.unb.ca/academics/departments.html',
        ],
      },
      {
        headingEn: 'Direct UNB online application, March scholarship date & NB Aid',
        audience: 'domestic',
        bodyEn:
          'Canadian high-school and transfer applicants create an account in UNB’s direct application portal and choose either Fredericton or Saint John programmes. Submitting the separate entrance scholarship application by UNB’s March 1 deadline opens hundreds of renewable merit and financial-need awards.\n\nNew Brunswick and out-of-province Canadian students apply for Student Financial Services NB or home-province aid.',
        sourceUrls: [
          'https://www.unb.ca/admissions/applying-to-unb/index.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'School of Graduate Studies & UNB Faculty of Law (JD)',
        bodyEn:
          'Coursework master’s (such as Master of Cybersecurity, MCSC Computer Science and MBA), research MSc/MA and PhD candidates apply through UNB’s School of Graduate Studies, while UNB Law in Fredericton runs its own professional admissions.',
        sourceUrls: ['https://www.unb.ca/gradstudies/admissions/index.html'],
      },
      {
        headingEn: 'Overseas credentials, Michigan English Test option & NB visas',
        audience: 'international',
        bodyEn:
          'Applicants educated outside English-speaking systems prove language readiness at the bachelor’s level via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo or Cambridge exams, while UNB’s School of Graduate Studies additionally recognises the Michigan English Test (MET) alongside Cambridge C1 Advanced.\n\nIncoming study-permit holders obtain a New Brunswick Provincial Attestation Letter when required under federal intake caps and review IRCC’s Study Permit, co-op work authorization and PGWP pages. Because federal immigration policies change periodically, confirm every step on canada.ca prior to travel.',
        sourceUrls: [
          'https://www.unb.ca/international/admission/english.html',
          'https://www.unb.ca/gradstudies/admissions/international.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can one UNB application be used for both Fredericton and Saint John?',
        answerEn:
          'Yes. Applicants use UNB’s unified online application account to select campus-specific degree programmes at UNB Fredericton or UNB Saint John.',
        sourceUrls: ['https://www.unb.ca/admissions/applying-to-unb/index.html'],
      },
      {
        questionEn: 'Which English tests does UNB accept for international graduate applicants?',
        answerEn:
          'UNB’s School of Graduate Studies lists IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic, Cambridge C1 Advanced and Michigan English Test (MET), though individual departments such as Computer Science or MBA may set higher thresholds.',
        sourceUrls: ['https://www.unb.ca/gradstudies/admissions/international.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'lsat', 'gmat'],
    relatedCollegeSlugs: ['university-of-new-brunswick', 'mount-allison-university', 'dalhousie-university'],
    relatedGuideSlugs: ['atlantic-canada-universities-guide', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-immigration-program-for-graduates'],
    sources: [
      { label: 'About UNB (1785 Founding)', url: 'https://www.unb.ca/aboutunb/index.html' },
      { label: 'Faculties and Departments — University of New Brunswick', url: 'https://www.unb.ca/academics/departments.html' },
      { label: 'Applying to UNB Undergraduate Admissions', url: 'https://www.unb.ca/admissions/applying-to-unb/index.html' },
      { label: 'International Undergraduate English Requirements — UNB', url: 'https://www.unb.ca/international/admission/english.html' },
      { label: 'School of Graduate Studies Admissions — UNB', url: 'https://www.unb.ca/gradstudies/admissions/index.html' },
      { label: 'International Graduate Admissions — UNB', url: 'https://www.unb.ca/gradstudies/admissions/international.html' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of New Brunswick admission', 'UNB Fredericton vs Saint John', 'UNB Computer Science cybersecurity', 'study in New Brunswick UNB'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-regina-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'University of Regina Admission Guide: Co-op, Federated & Grad Entry',
    descriptionEn:
      'Step-by-step admissions guide to the University of Regina in Saskatchewan: Systems Engineering, Hill/Levene Business, federated colleges, co-op, and IRCC study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Wascana Centre campus, federated colleges & Prairie co-op pioneer',
        bodyEn:
          'Granted autonomous degree-granting status in 1974 inside Wascana Centre in Saskatchewan’s capital, the University of Regina (U of R) describes its co-operative education programme as the first in Western Canada. Faculties span Engineering & Applied Science (offering accredited Systems Engineering majors in Environmental, Industrial, Electronic, Petroleum and Software Systems), Science (Computer Science, Actuarial Science), Hill and Levene Schools of Business, Nursing, Education, Arts, Kinesiology, Social Work, and Media, Art & Performance.\n\nStudents may also register through U of R’s three federated colleges on campus — Campion College, Luther College and First Nations University of Canada — while earning a University of Regina degree.',
        sourceUrls: [
          'https://www.uregina.ca/about/index.html',
          'https://www.uregina.ca/academics/faculty-directory.html',
        ],
      },
      {
        headingEn: 'Direct Canadian undergraduate portal, early conditional offers & aid',
        audience: 'domestic',
        bodyEn:
          'Saskatchewan and Canadian Grade 12 applicants submit applications directly at uregina.ca/admissions, often qualifying for early conditional admission on Grade 11/interim senior marks for non-competitive faculties while competitive streams (such as BScN Nursing) evaluate higher averages and Casper.\n\nDomestic students apply for Saskatchewan Student Loans and Canada Student Grants (plus Saskatchewan’s Graduate Retention Program tuition tax credits for graduates staying in province).',
        sourceUrls: [
          'https://www.uregina.ca/admissions/apply.html',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Faculty of Graduate Studies and Research (FGSR) admissions',
        bodyEn:
          'Master’s and PhD applicants — across Levene MBA/MHRM, MEng/MASc Systems Engineering, MSc Computer Science and Johnson Shoyama Graduate School of Public Policy (joint with USask) — apply directly through FGSR.',
        sourceUrls: [
          'https://www.uregina.ca/graduate-studies-research/future-students/how-to-apply.html',
        ],
      },
      {
        headingEn: 'International English proficiency, ESL pathway & IRCC permits',
        audience: 'international',
        bodyEn:
          'International undergraduate and FGSR graduate applicants demonstrate English proficiency via IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL or PTE Academic (plus Cambridge English for undergraduate or MET for graduate entry), or U of R’s ESL Academic EAP pathway.\n\nAdmitted international students request any required Saskatchewan Provincial Attestation Letter before submitting their IRCC Study Permit application and check PGWP rules on canada.ca. Rules change frequently — always verify on official government sources.',
        sourceUrls: [
          'https://www.uregina.ca/admissions/undergraduate/english-language-proficiency.html',
          'https://www.uregina.ca/graduate-studies-research/graduate-calendar/application-procedures.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does Systems Engineering mean at the University of Regina?',
        answerEn:
          'All five CEAB-accredited U of R undergraduate engineering majors follow a systems-engineering design approach that pairs core specialty coursework with project management, environmental/social impact analysis and optional co-op or internship terms.',
        sourceUrls: ['https://www.uregina.ca/academics/faculty-directory.html'],
      },
      {
        questionEn: 'Which English tests are accepted by U of R Graduate Studies (FGSR)?',
        answerEn:
          'FGSR accepts IELTS Academic, TOEFL iBT, Duolingo English Test, CAEL, PTE Academic and MET, alongside country/degree exemptions; verify current minimum sub-scores on uregina.ca.',
        sourceUrls: ['https://www.uregina.ca/graduate-studies-research/graduate-calendar/application-procedures.html'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['university-of-regina', 'first-nations-university-of-canada', 'university-of-saskatchewan', 'saskatchewan-polytechnic'],
    relatedGuideSlugs: ['prairie-universities-canada-manitoba-saskatchewan', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-prairie-provinces-pnp-stay-after-study'],
    sources: [
      { label: 'About the University of Regina (1974)', url: 'https://www.uregina.ca/about/index.html' },
      { label: 'Faculties and Academic Units — University of Regina', url: 'https://www.uregina.ca/academics/faculty-directory.html' },
      { label: 'Apply for Undergraduate Admission — University of Regina', url: 'https://www.uregina.ca/admissions/apply.html' },
      { label: 'Undergraduate English Language Proficiency — University of Regina', url: 'https://www.uregina.ca/admissions/undergraduate/english-language-proficiency.html' },
      { label: 'Graduate Studies How to Apply — University of Regina', url: 'https://www.uregina.ca/graduate-studies-research/future-students/how-to-apply.html' },
      { label: 'FGSR Graduate Calendar Application & English Rules — U of R', url: 'https://www.uregina.ca/graduate-studies-research/graduate-calendar/application-procedures.html' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['University of Regina admission', 'URegina Systems Engineering co-op', 'FGSR University of Regina', 'study in Regina Saskatchewan'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'university-of-prince-edward-island-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'UPEI Admission Guide: Charlottetown Degrees, Engineering & Vet',
    descriptionEn:
      'Official admissions guide to the University of Prince Edward Island (UPEI) in Charlottetown: Sustainable Design Engineering, Actuarial/CS, Atlantic Veterinary College & visas.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Prince Edward Island’s provincial university in Charlottetown',
        bodyEn:
          'Established by provincial statute in 1969 in Charlottetown, the University of Prince Edward Island (UPEI) is PEI’s sole public university. Academic faculties include the clinic-based Faculty of Sustainable Design Engineering, School of Mathematical and Computational Sciences (Computer Science, Analytics, Actuarial Science), McDougall Faculty of Business, Science, Arts, Nursing, Education, School of Climate Change and Adaptation, Faculty of Medicine, and the regional Atlantic Veterinary College (AVC).',
        sourceUrls: [
          'https://www.upei.ca/about-upei',
          'https://www.upei.ca/faculties-and-schools',
        ],
      },
      {
        headingEn: 'Direct UPEI Application Portal, guaranteed entrance awards & PEI Aid',
        audience: 'domestic',
        bodyEn:
          'Canadian high-school and transfer applicants apply directly through the UPEI Application Portal at upei.ca/apply. Entering domestic high-school students with qualifying five-course admission averages are automatically assessed for UPEI’s Guaranteed Entrance Scholarship tiers.\n\nPEI residents and out-of-province Canadians apply for Prince Edward Island Student Financial Services or their home province’s student loan/grant portal.',
        sourceUrls: [
          'https://www.upei.ca/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Graduate programmes & Atlantic Veterinary College (DVM) quotas',
        bodyEn:
          'Master’s and PhD applicants (including MSc Sustainable Design Engineering, Global Affairs, MBA and Molecular/Veterinary Sciences) apply via the UPEI Application Portal. AVC’s four-year Doctor of Veterinary Medicine allocates subsidized seats across the four Atlantic provinces alongside competitive international contract seats (evaluated on science prerequisites, any required admission tests and interviews).',
        sourceUrls: [
          'https://www.upei.ca/faculties-and-schools',
          'https://www.upei.ca/apply',
        ],
      },
      {
        headingEn: 'International English proficiency, ICEAP pathway & Atlantic visas',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants satisfy English requirements via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English (higher thresholds apply to Nursing, Education, Radiography and graduate programmes).\n\nAdmitted students secure any required PEI Provincial Attestation Letter for their IRCC Study Permit and check PGWP and Atlantic Immigration Program rules. Rules change frequently — verify on canada.ca before applying.',
        sourceUrls: [
          'https://www.upei.ca/admission-requirements/english-language-proficiency-requirements/undergraduate-programs',
          'https://www.upei.ca/admission-requirements/english-language-proficiency-requirements/graduate-programs',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What makes UPEI’s Faculty of Sustainable Design Engineering distinctive?',
        answerEn:
          'Every semester includes hands-on project design clinics paired with real industry, community and government clients across mechatronics, sustainable energy and bioresources.',
        sourceUrls: ['https://www.upei.ca/faculties-and-schools'],
      },
      {
        questionEn: 'Can international students apply to the Atlantic Veterinary College (DVM) at UPEI?',
        answerEn:
          'Yes. Alongside reserved seats for residents of PEI, Nova Scotia, New Brunswick and Newfoundland & Labrador, AVC maintains a dedicated international applicant pool requiring university science prerequisites.',
        sourceUrls: ['https://www.upei.ca/faculties-and-schools'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['university-of-prince-edward-island', 'dalhousie-university', 'mount-allison-university'],
    relatedGuideSlugs: ['atlantic-canada-universities-guide', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-immigration-program-for-graduates'],
    sources: [
      { label: 'About UPEI (Established 1969)', url: 'https://www.upei.ca/about-upei' },
      { label: 'Faculties and Schools — UPEI', url: 'https://www.upei.ca/faculties-and-schools' },
      { label: 'Apply via the UPEI Application Portal', url: 'https://www.upei.ca/apply' },
      { label: 'Undergraduate English Language Proficiency — UPEI', url: 'https://www.upei.ca/admission-requirements/english-language-proficiency-requirements/undergraduate-programs' },
      { label: 'Graduate English Language Proficiency — UPEI', url: 'https://www.upei.ca/admission-requirements/english-language-proficiency-requirements/graduate-programs' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['UPEI admission guide', 'University of Prince Edward Island admission', 'Atlantic Veterinary College UPEI', 'study in Charlottetown PEI'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'mount-allison-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Mount Allison University Admission Guide: Undergraduate Liberal Arts',
    descriptionEn:
      'How to apply to Mount Allison University in Sackville, New Brunswick: primarily undergraduate liberal arts & sciences, Aviation BSc, Bell Scholarships, and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Residential undergraduate liberal arts & sciences in Sackville, NB',
        bodyEn:
          'Founded in 1839 in Sackville, New Brunswick, Mount Allison University is a primarily undergraduate residential liberal arts and science university emphasising small seminar classes and faculty-mentored undergraduate honours thesis research. Degrees span the Faculty of Arts (including the Pierre Lassonde School of Fine Arts & Music), Faculty of Science (Mathematics & Computer Science, Biology/Biochemistry, Psychology, and BSc Aviation with Moncton Flight College), and Faculty of Social Sciences (including the Ron Joyce Centre for Business Studies BComm and PPE).',
        sourceUrls: [
          'https://mta.ca/about/about',
          'https://mta.ca/about/faculties-and-departments',
        ],
      },
      {
        headingEn: 'Direct Mount Allison portal, March 1 Bell Scholarships & NB aid',
        audience: 'domestic',
        bodyEn:
          'Canadian secondary-school students apply directly online at mta.ca/admissions. Applicants submitting admission and scholarship materials by March 1 are considered for Mount Allison’s Bell Scholarships alongside automatic entrance awards.\n\nDomestic students access federal-provincial loans and grants through Student Financial Services NB or their home province.',
        sourceUrls: [
          'https://mta.ca/admissions/how-apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Selective thesis-based MSc research degrees in Science',
        bodyEn:
          'Because Mount Allison is deliberately undergraduate-focused, its graduate offering consists solely of a small, fully research-supervised Master of Science (MSc) in Biology, Chemistry or Biochemistry — applicants secure a faculty thesis supervisor in advance.',
        sourceUrls: [
          'https://mta.ca/about/faculties-and-departments',
          'https://mta.ca/admissions/how-apply',
        ],
      },
      {
        headingEn: 'International admissions, IB/AP credit, English tests & permits',
        audience: 'international',
        bodyEn:
          'International secondary-school applicants apply directly via Mount Allison’s portal (IB Diploma students with strong point totals often earn up to 30 transfer credits / second-year standing) and meet English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English.\n\nAdmitted students obtain any required New Brunswick Provincial Attestation Letter before filing their IRCC Study Permit application and verify PGWP rules on canada.ca. Rules change frequently — check official government sources.',
        sourceUrls: [
          'https://mta.ca/admissions/admission-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Mount Allison offer master’s degrees in Business or Computer Science?',
        answerEn:
          'No. Mount Allison is a primarily undergraduate university; its only graduate degree is a thesis-based MSc in selected laboratory sciences (Biology, Chemistry/Biochemistry) supervised by a Mount Allison faculty member.',
        sourceUrls: ['https://mta.ca/about/faculties-and-departments'],
      },
      {
        questionEn: 'What is the scholarship deadline for Mount Allison entrance awards?',
        answerEn:
          'March 1 is Mount Allison’s primary major entrance scholarship deadline (including the Bell Scholarships); always confirm current-cycle dates on mta.ca.',
        sourceUrls: ['https://mta.ca/admissions/how-apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'international-baccalaureate', 'ap-exams'],
    relatedCollegeSlugs: ['mount-allison-university', 'university-of-new-brunswick', 'acadia-university'],
    relatedGuideSlugs: ['atlantic-canada-universities-guide', 'low-cost-canadian-universities-atlantic-prairies', 'atlantic-immigration-program-for-graduates'],
    sources: [
      { label: 'Mount Allison University Key Facts & 1839 Origins', url: 'https://mta.ca/about/about' },
      { label: 'Faculties and Departments — Mount Allison University', url: 'https://mta.ca/about/faculties-and-departments' },
      { label: 'How to Apply — Mount Allison University', url: 'https://mta.ca/admissions/how-apply' },
      { label: 'Admission & English Language Requirements — Mount Allison University', url: 'https://mta.ca/admissions/admission-requirements' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Mount Allison University admission', 'Mount Allison liberal arts Canada', 'Bell Scholarship Mount Allison', 'BSc Aviation Mount Allison'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'ocad-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'OCAD University Admission Guide: Art & Design Portfolios & OUAC',
    descriptionEn:
      'Complete admissions guide to OCAD University in downtown Toronto: BFA & BDes SlideRoom portfolios, non-portfolio BA tracks, MFA/MDes/MA graduate entry, and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Canada’s largest specialist art, design & digital media university',
        bodyEn:
          'Founded in 1876 next to the Art Gallery of Ontario in downtown Toronto, OCAD University (OCAD U) describes itself as Canada’s oldest and largest art and design school. Undergraduate degrees span the Faculty of Design (BDes in Graphic Design, Industrial Design, Illustration, Environmental Design, Advertising, Material Art & Design), Faculty of Art (BFA in Drawing & Painting, Experimental Animation, Integrated Media, Photography, Sculpture/Installation, Digital Futures), and Faculty of Arts & Science (BA in Visual & Critical Studies and Creative Writing).\n\nStudio BFA and BDes admission weights your creative portfolio heavily alongside meeting Ontario Grade 12 English and academic minimums.',
        sourceUrls: [
          'https://www.ocadu.ca/about-ocad-u/history',
          'https://www.ocadu.ca/academics/faculty-design',
          'https://admissions.ocadu.ca/apply',
        ],
      },
      {
        headingEn: 'OUAC application + SlideRoom portfolio deadline & OSAP aid',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants file first on OUAC and then receive instructions to upload their digital portfolio (process sketchbooks alongside 8–10 original works for studio degrees, or writing samples for BA programmes) via SlideRoom by OCAD U’s early-February deadline.\n\nOntario and Canadian students apply for OSAP or home-province student grants and loans.',
        sourceUrls: [
          'https://admissions.ocadu.ca/apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'OCAD U Graduate Admissions: MDes, MFA & Strategic Foresight',
        bodyEn:
          'Master’s applicants — including Strategic Foresight and Innovation (MDes), Digital Futures (MA/MDes/MFA), Inclusive Design (MDes), Design for Health (MDes) and Interdisciplinary Master’s in Art, Media & Design — apply directly via OCAD U’s graduate portal with a statement of intent, CV, portfolio/writing sample and references.',
        sourceUrls: ['https://gradadmissions.ocadu.ca/apply/application-requirements'],
      },
      {
        headingEn: 'International English rules (C1/C2 Cambridge note) & IRCC permits',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants satisfy English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge C1 Advanced / C2 Proficiency (note that OCAD U explicitly excludes B2 First). Portfolio work must be original and process-documented.\n\nAdmitted international students secure any required Ontario Provincial Attestation Letter before applying to IRCC for a Study Permit and check PGWP rules for public degree-granting universities. Rules change frequently — verify on canada.ca.',
        sourceUrls: [
          'https://admissions.ocadu.ca/apply/english-language-proficiency',
          'https://gradadmissions.ocadu.ca/apply/application-requirements',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does OCAD University value process sketchbooks in BFA and BDes portfolios?',
        answerEn:
          'Yes. OCAD U’s studio portfolio reviewers look closely at ideation, rough sketches, material experimentation and creative development alongside finished pieces uploaded through SlideRoom.',
        sourceUrls: ['https://admissions.ocadu.ca/apply'],
      },
      {
        questionEn: 'Does every OCAD U undergraduate programme require a visual art portfolio?',
        answerEn:
          'Studio BFA and BDes programmes require a visual/media portfolio, whereas BA programmes in Visual & Critical Studies or Creative Writing assess writing samples and academic transcripts instead; check admissions.ocadu.ca.',
        sourceUrls: ['https://admissions.ocadu.ca/apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['ocad-university', 'toronto-metropolitan-university', 'york-university'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'ontario-supplementary-applications-and-assessments', 'how-to-fill-the-ouac-application-step-by-step'],
    sources: [
      { label: 'OCAD University 1876 Founding History', url: 'https://www.ocadu.ca/about-ocad-u/history' },
      { label: 'Faculty of Design Overview — OCAD University', url: 'https://www.ocadu.ca/academics/faculty-design' },
      { label: 'Undergraduate Apply & Portfolio Requirements — OCAD University', url: 'https://admissions.ocadu.ca/apply' },
      { label: 'Undergraduate English Language Proficiency — OCAD University', url: 'https://admissions.ocadu.ca/apply/english-language-proficiency' },
      { label: 'Graduate Application & English Requirements — OCAD University', url: 'https://gradadmissions.ocadu.ca/apply/application-requirements' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['OCAD University admission', 'OCAD portfolio SlideRoom tips', 'Strategic Foresight Innovation OCAD', 'Toronto art design university'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'ontario-tech-university-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Ontario Tech University Admission Guide: Oshawa STEM & OUAC Entry',
    descriptionEn:
      'How to get into Ontario Tech University in Oshawa (GTA East): Nuclear, Automotive & Mechatronics Engineering, AI & Game Development, OUAC entry, co-op and study permits.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Tech-focused public university in Oshawa: Nuclear, Automotive & AI',
        bodyEn:
          'Created by provincial statute as the University of Ontario Institute of Technology, in Oshawa on the eastern edge of Greater Toronto, Ontario Tech University specializes in applied STEM and industry-linked degrees: Faculty of Engineering and Applied Science (including Nuclear, Automotive, Mechatronics, Software and Manufacturing Engineering, plus the ACE climatic wind tunnel), Faculty of Business and Information Technology (Networking/IT Security, Game Development, School of AI), Science, Health Sciences, Social Science & Humanities, and Frazer Faculty of Education.',
        sourceUrls: [
          'https://ontariotechu.ca/about/history/index.php',
          'https://ontariotechu.ca/academics/faculties/index.php',
        ],
      },
      {
        headingEn: 'Canadian OUAC route, Ontario college bridge pathways & OSAP',
        audience: 'domestic',
        bodyEn:
          'Ontario high-school and Canadian applicants submit undergraduate applications via OUAC. Ontario Tech also runs extensive diploma-to-degree bridge pathways allowing Ontario college engineering-technology, IT, nursing and business diploma graduates to complete an honours bachelor’s in roughly two years.\n\nDomestic students apply for OSAP or home-province student aid.',
        sourceUrls: [
          'https://ontariotechu.ca/apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'School of Graduate and Postdoctoral Studies (MEng, MASc, MSc, PhD)',
        bodyEn:
          'Graduate candidates for Nuclear Engineering, Automotive Engineering, Computer Science, Applied AI, Cybersecurity and Health Sciences apply directly online through Ontario Tech’s School of Graduate and Postdoctoral Studies.',
        sourceUrls: [
          'https://gradstudies.ontariotechu.ca/future_students/application_process_and_requirement/index.php',
        ],
      },
      {
        headingEn: 'International OUAC / direct portal, English tests & IRCC permits',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants apply via OUAC (or Ontario Tech’s direct international portal where eligible) and meet English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English.\n\nAdmitted students request any required Ontario Provincial Attestation Letter for their IRCC Study Permit and confirm PGWP rules on canada.ca. Rules change frequently — always verify on official government pages.',
        sourceUrls: [
          'https://admissions.ontariotechu.ca/applicant-information/international-applicants.php',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Ontario Tech University a public degree-granting university or a college?',
        answerEn:
          'Ontario Tech University (legally the University of Ontario Institute of Technology) is a public research and degree-granting Ontario university awarding accredited BEng, BSc, BIT, BCom, BHSc, BEd, master’s and PhD degrees.',
        sourceUrls: ['https://ontariotechu.ca/about/history/index.php'],
      },
      {
        questionEn: 'Can Ontario college diploma graduates transfer into Ontario Tech degrees?',
        answerEn:
          'Yes. Ontario Tech maintains structured pathways and bridge semesters across engineering technology, computing, business, nursing and social sciences for eligible college diploma holders.',
        sourceUrls: ['https://ontariotechu.ca/apply/'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['ontario-tech-university', 'toronto-metropolitan-university', 'york-university'],
    relatedGuideSlugs: ['comparing-major-ontario-universities', 'how-to-fill-the-ouac-application-step-by-step', 'best-canadian-universities-and-programs-for-co-op'],
    sources: [
      { label: 'History of Ontario Tech University', url: 'https://ontariotechu.ca/about/history/index.php' },
      { label: 'English language proficiency — Ontario Tech University Admissions', url: 'https://admissions.ontariotechu.ca/english-language-proficiency/index.php' },
      { label: 'Faculties and Schools — Ontario Tech University', url: 'https://ontariotechu.ca/academics/faculties/index.php' },
      { label: 'Application Information — Ontario Tech University', url: 'https://ontariotechu.ca/apply/' },
      { label: 'International Applicants — Ontario Tech University', url: 'https://admissions.ontariotechu.ca/applicant-information/international-applicants.php' },
      { label: 'Graduate Studies Application Process — Ontario Tech University', url: 'https://gradstudies.ontariotechu.ca/future_students/application_process_and_requirement/index.php' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Ontario Tech University admission', 'Nuclear Engineering Oshawa Canada', 'Automotive Engineering Ontario Tech', 'UOIT Oshawa admission guide'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'bcit-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'BCIT Admission Guide: Burnaby & Vancouver Degrees, Diplomas & Entry',
    descriptionEn:
      'Step-by-step guide to the British Columbia Institute of Technology (BCIT): first-qualified vs competitive entry, BEng/BTech/CST diplomas, Aerospace/Marine & PGWP checks.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six applied schools across Burnaby, Downtown Vancouver & Aerospace',
        bodyEn:
          'Established in 1964 in Burnaby, British Columbia, the British Columbia Institute of Technology (BCIT) operates five Metro Vancouver campuses — Burnaby, Downtown Vancouver tech hub, Richmond Aerospace Technology Campus, North Vancouver Marine Campus and Annacis Island. Its six schools span Computing & Academic Studies (Computer Systems Technology — CST, CIT, BSc Applied Computer Science), Energy, Construction & the Environment (accredited BEng Civil/Mining, Architectural & Building Technology, MEng/MASc Building Science), Business + Media, Health Sciences (BSN Nursing, Diagnostic Imaging), and Transportation.',
        sourceUrls: [
          'https://www.bcit.ca/about/',
          'https://www.bcit.ca/about/schools/',
        ],
      },
      {
        headingEn: 'First-qualified vs competitive entry & StudentAid BC funding',
        audience: 'domestic',
        bodyEn:
          'Unlike traditional Canadian universities, BCIT uses two distinct admission models that every applicant must check on the programme page: First-Qualified, First-Accepted (FQFA — seats fill in timestamp order as soon as applications open in October for the following Fall) versus Competitive Entry (holistic ranking on grades, pre-entry tests, questionnaires or Casper after a fixed deadline, used for CST, Nursing and accredited BEng degrees).\n\nDomestic full-time students apply for StudentAid BC or home-province loans and grants.',
        sourceUrls: [
          'https://www.bcit.ca/admission/how-to-apply/',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Laddered credentials: two-year diplomas into BTech/BBA & MEng',
        bodyEn:
          'Many BCIT students complete an intensive two-year cohort Technology Diploma first and then ladder (full-time or part-time while working) into a BCIT Bachelor of Technology (BTech), BBA, Bachelor of Science in Applied Computer Science, or applied master’s degree.',
        sourceUrls: [
          'https://www.bcit.ca/about/schools/',
          'https://www.bcit.ca/admission/how-to-apply/',
        ],
      },
      {
        headingEn: 'ELP Category 1/2/3 English benchmarks, BC PAL & PGWP checks',
        audience: 'international',
        bodyEn:
          'All BCIT applicants satisfy the English Language Proficiency (ELP) Category 1, 2 or 3 level assigned to their programme — via English Studies 12 equivalence, BCIT’s International Student Entry Program (ISEP), or recent scores (dated within two years of programme start) on CAEL, IELTS Academic, TOEFL iBT, PTE Academic or Duolingo English Test.\n\nIMPORTANT FOR NON-DEGREE CREDENTIALS: Under IRCC’s Post-Graduation Work Permit (PGWP) rules, non-degree polytechnic/college diplomas and certificates face field-of-study and language-benchmark restrictions that differ from bachelor’s/master’s degrees. Always check both BCIT’s PGWP-eligible list and current IRCC field-of-study rules on canada.ca (plus BC PAL study-permit rules) before paying any deposit.',
        sourceUrls: [
          'https://www.bcit.ca/admission/entrance-requirements/english-language-proficiency/',
          'https://www.bcit.ca/international-applicants/',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is the difference between First-Qualified and Competitive entry at BCIT?',
        answerEn:
          'First-Qualified, First-Accepted programmes offer seats chronologically to applicants who meet exact subject and English minimums until full, whereas Competitive programmes rank all applicants after the deadline.',
        sourceUrls: ['https://www.bcit.ca/admission/how-to-apply/'],
      },
      {
        questionEn: 'Do all BCIT diplomas qualify international students for a PGWP?',
        answerEn:
          'Not automatically. While bachelor’s and master’s degrees follow degree-level IRCC rules, non-degree polytechnic diplomas and certificates must satisfy IRCC’s current PGWP field-of-study and language requirements; verify on bcit.ca and canada.ca before applying.',
        sourceUrls: ['https://www.bcit.ca/international-applicants/', IRCC_PGWP],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['british-columbia-institute-of-technology', 'simon-fraser-university', 'langara-college', 'vancouver-community-college'],
    relatedGuideSlugs: ['canadian-college-credentials-explained', 'applied-fields-at-canadian-colleges', 'post-graduation-work-permit-pgwp-explained'],
    sources: [
      { label: 'About BCIT (Established 1964)', url: 'https://www.bcit.ca/about/' },
      { label: 'Six Academic Schools — BCIT', url: 'https://www.bcit.ca/about/schools/' },
      { label: 'How to Apply (First-Qualified vs Competitive) — BCIT', url: 'https://www.bcit.ca/admission/how-to-apply/' },
      { label: 'English Language Proficiency Categories — BCIT', url: 'https://www.bcit.ca/admission/entrance-requirements/english-language-proficiency/' },
      { label: 'International Applicants — BCIT', url: 'https://www.bcit.ca/international-applicants/' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['BCIT admission guide', 'BCIT CST diploma admission', 'First Qualified vs Competitive BCIT', 'Burnaby polytechnic BCIT'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'sait-calgary-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'SAIT Calgary Admission Guide: Applied Degrees, Diplomas & Intakes',
    descriptionEn:
      'Official guide to the Southern Alberta Institute of Technology (SAIT) in Calgary: ApplyAlberta filing, Digital Technology, Energy, Aviation, bachelor’s degrees & PGWP rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Canada’s oldest publicly funded polytechnic (1916) in Calgary',
        bodyEn:
          'Founded in 1916 overlooking downtown Calgary (with CTrain rail access and an Art Park / Downtown School for Advanced Digital Technology campus), the Southern Alberta Institute of Technology (SAIT) was Canada’s first publicly funded technical institute. Schools span Advanced Digital Technology (Software Development, Cybersecurity, Data Analytics), MacPhail School of Energy, Manufacturing & Automation, Construction (BSc Construction Project Management), Transportation (Aviation & Aircraft Maintenance), Business (BBA Accounting, Supply Chain, Finance), Hospitality & Tourism, and Health & Public Safety.',
        sourceUrls: [
          'https://www.sait.ca/about-sait',
          'https://www.sait.ca/sait-schools',
        ],
      },
      {
        headingEn: 'ApplyAlberta submission, October intake opening & Alberta Aid',
        audience: 'domestic',
        bodyEn:
          'Canadian applicants apply to SAIT via ApplyAlberta. Because many SAIT diplomas and certificates admit on a first-qualified basis once October applications open for the upcoming academic year (while oversubscribed Health/Public Safety tracks use selection tests such as Casper/PSEA), applying early in the autumn window is decisive.\n\nAlberta and Canadian students apply for Alberta Student Aid or home-province funding.',
        sourceUrls: [
          'https://www.sait.ca/admissions/how-to-apply',
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Four-year bachelor’s degrees, applied degrees & post-diploma certs',
        bodyEn:
          'Alongside two-year diplomas, SAIT confers full four-year bachelor’s degrees (BBA, BSc Construction Project Management, Bachelor of Hospitality & Tourism Management), two-plus-two Bachelor of Applied Technology degrees (Petroleum Engineering, Geographic Information Systems) and one-year post-diploma certificates.',
        sourceUrls: [
          'https://www.sait.ca/sait-schools',
          'https://www.sait.ca/admissions/how-to-apply',
        ],
      },
      {
        headingEn: 'English proficiency tests, Alberta PAL & PGWP field-of-study checks',
        audience: 'international',
        bodyEn:
          'International applicants apply online for open international intakes and prove English proficiency via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test, Cambridge C1 Advanced, or SAIT’s English Language Foundations pathway.\n\nBefore paying a tuition deposit, verify (1) Alberta Provincial Attestation Letter issuance for your IRCC Study Permit and (2) whether a non-degree diploma or post-diploma certificate meets IRCC’s current PGWP eligible field-of-study and language-score rules (bachelor’s degrees follow degree-level rules). Rules change frequently — always verify on canada.ca.',
        sourceUrls: [
          'https://www.sait.ca/admissions/meeting-requirements/english-proficiency',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does SAIT award full four-year bachelor’s degrees as well as diplomas?',
        answerEn:
          'Yes. SAIT awards four-year bachelor’s degrees (such as the BBA and BSc in Construction Project Management) alongside two-plus-two applied degrees, two-year diplomas, apprenticeships and post-diploma certificates.',
        sourceUrls: ['https://www.sait.ca/sait-schools'],
      },
      {
        questionEn: 'How do Canadian applicants submit transcripts to SAIT?',
        answerEn:
          'Applying through ApplyAlberta automatically authorizes Alberta secondary and post-secondary transcript retrieval, while out-of-province transcripts are uploaded or sent directly to SAIT Admissions.',
        sourceUrls: ['https://www.sait.ca/admissions/how-to-apply'],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic', 'casper'],
    relatedCollegeSlugs: ['southern-alberta-institute-of-technology', 'northern-alberta-institute-of-technology', 'university-of-calgary', 'mount-royal-university'],
    relatedGuideSlugs: ['applyalberta-application-guide', 'canadian-college-credentials-explained', 'post-graduation-work-permit-pgwp-explained'],
    sources: [
      { label: 'About SAIT (1916 Establishment)', url: 'https://www.sait.ca/about-sait' },
      { label: 'SAIT Academic Schools Directory', url: 'https://www.sait.ca/sait-schools' },
      { label: 'How to Apply & Intake Dates — SAIT', url: 'https://www.sait.ca/admissions/how-to-apply' },
      { label: 'Apply to SAIT (ApplyAlberta) — SAIT', url: 'https://www.sait.ca/admissions/apply' },
      { label: 'English Proficiency Requirements — SAIT', url: 'https://www.sait.ca/admissions/meeting-requirements/english-proficiency' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['SAIT Calgary admission', 'Southern Alberta Institute of Technology guide', 'ApplyAlberta SAIT', 'SAIT bachelor degree diploma'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'seneca-polytechnic-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'Seneca Polytechnic Admission Guide: Honours Degrees & Diplomas',
    descriptionEn:
      'How to apply to Seneca Polytechnic across Greater Toronto: ontariocolleges.ca vs Seneca International portal, honours bachelor’s degrees, grad certificates & PGWP rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Greater Toronto polytechnic across Newnham, Seneca@York & King',
        bodyEn:
          'Founded in 1967 and operating across Toronto and York Region (Newnham, Seneca@York on York University’s Keele campus, King, and Peterborough Aviation), Seneca Polytechnic is a public polytechnic in Ontario. Academic divisions span Applied Science & Engineering Technology (including Bachelor of Aviation Technology), School of Software Design & Data Science (Honours Bachelor of Technology in Software Development, Cybersecurity), Seneca Business, Communication, Art & Design (Animation & VFX), Community & Health (Honours BScN Nursing), and Arts.\n\nSeneca offers Fall (September), Winter (January) and Summer (May) intakes across scores of credentials.',
        sourceUrls: [
          'https://www.senecapolytechnic.ca/about/history.html',
          'https://www.senecapolytechnic.ca/school.html',
        ],
      },
      {
        headingEn: 'Domestic ontariocolleges.ca filing, Feb 1 equal date & OSAP aid',
        audience: 'domestic',
        bodyEn:
          'Canadian citizens and permanent residents apply to Seneca certificates, diplomas, advanced diplomas, four-year honours bachelor’s degrees and Ontario College Graduate Certificates through ontariocolleges.ca (listing up to five choices overall, max three at one institution). February 1 is Ontario’s equal-consideration deadline for oversubscribed Fall programmes.\n\nEligible Ontario residents apply for OSAP grants and loans.',
        sourceUrls: [
          'https://www.senecapolytechnic.ca/registrar/canadian-applicants/admission-requirements.html',
          ONTARIO_COLLEGES_APPLY,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Honours bachelor’s degrees, grad certificates & university transfers',
        bodyEn:
          'Seneca grants accredited four-year Honours Bachelor’s degrees (with mandatory paid work-integrated learning terms) alongside one-year post-graduate certificates for university degree holders and formal credit-transfer pathways into York University, U of T and TMU.',
        sourceUrls: [
          'https://www.senecapolytechnic.ca/school.html',
          'https://www.senecapolytechnic.ca/registrar/canadian-applicants/admission-requirements.html',
        ],
      },
      {
        headingEn: 'Seneca International application, English tests, PAL & PGWP checks',
        audience: 'international',
        bodyEn:
          'International applicants apply directly through the Seneca International Online Application (not ontariocolleges.ca) and meet English requirements via IELTS Academic, TOEFL iBT, CAEL, PTE Academic, Duolingo English Test or Cambridge English (higher thresholds apply to four-year Honours Bachelor’s and Graduate Certificates).\n\nUnder IRCC rules, verify both Ontario Provincial Attestation Letter availability and whether a diploma or graduate certificate satisfies IRCC’s PGWP eligible field-of-study and language requirements (four-year Honours Bachelor’s degrees follow degree-level rules). Rules change frequently — always verify on canada.ca before applying.',
        sourceUrls: [
          'https://www.senecapolytechnic.ca/international/apply/how-to-apply/admission-requirements/english-requirements.html',
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do international applicants use ontariocolleges.ca to apply to Seneca Polytechnic?',
        answerEn:
          'No. Canadian citizens and permanent residents apply via ontariocolleges.ca, whereas international study-permit applicants apply through Seneca Polytechnic’s dedicated International Online Application.',
        sourceUrls: [
          'https://www.senecapolytechnic.ca/registrar/canadian-applicants/admission-requirements.html',
          'https://www.senecapolytechnic.ca/international/apply/how-to-apply/admission-requirements/english-requirements.html',
        ],
      },
      {
        questionEn: 'How do Seneca’s Honours Bachelor’s degrees differ from diplomas for PGWP?',
        answerEn:
          'Under IRCC rules, graduates of eligible Canadian bachelor’s degrees at public institutions face different PGWP field-of-study rules from non-degree diploma/certificate graduates; always check current IRCC PGWP eligibility criteria on canada.ca.',
        sourceUrls: [IRCC_PGWP],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl', 'cael', 'duolingo-english-test', 'pte-academic'],
    relatedCollegeSlugs: ['seneca-polytechnic', 'george-brown-polytechnic', 'centennial-college', 'york-university'],
    relatedGuideSlugs: ['canadian-college-credentials-explained', 'post-graduate-certificate-programs-in-canada', 'post-graduation-work-permit-pgwp-explained'],
    sources: [
      { label: 'Seneca Polytechnic 1967 History', url: 'https://www.senecapolytechnic.ca/about/history.html' },
      { label: 'Faculties and Schools — Seneca Polytechnic', url: 'https://www.senecapolytechnic.ca/school.html' },
      { label: 'Canadian Applicant Admission Requirements — Seneca Polytechnic', url: 'https://www.senecapolytechnic.ca/registrar/canadian-applicants/admission-requirements.html' },
      { label: 'How to Apply to Ontario Colleges — ontariocolleges.ca', url: ONTARIO_COLLEGES_APPLY },
      { label: 'International English Language Requirements — Seneca Polytechnic', url: 'https://www.senecapolytechnic.ca/international/apply/how-to-apply/admission-requirements/english-requirements.html' },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['Seneca Polytechnic admission', 'Seneca Toronto honours degree', 'ontariocolleges Seneca guide', 'Seneca software aviation admission'],
    tags: ['canada-admissions', 'canada-universities'],
  },
  {
    slug: 'ets-montreal-admission-guide',
    category: 'admissions',
    region: 'canada',
    titleEn: 'ÉTS Montréal Admission Guide: Co-op Engineering, Preparatory & Grad',
    descriptionEn:
      'Complete admissions guide to École de technologie supérieure (ÉTS) in Montreal: 100% co-op BEng degrees, technical DEC & university technology entry, French rules & CAQ.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Griffintown’s applied co-op engineering school (Université du Québec)',
        bodyEn:
          'Founded in 1974 in Montreal’s Griffintown innovation district within the public Université du Québec network, École de technologie supérieure (ÉTS) states that it trains 25% of the province’s engineers. Every CEAB-accredited Bachelor of Engineering (BEng) programme — spanning Software, Information Technology, Electrical, Mechanical, Construction, Automated Manufacturing, Operations & Logistics, and Aerospace Engineering — incorporates three mandatory four-month paid co-op internships (12 months of industrial experience).',
        sourceUrls: [
          'https://www.etsmtl.ca/en/about-ets/presentation',
          'https://www.etsmtl.ca/en/study-at-ets/departments',
          'https://www.etsmtl.ca/en/programs-and-training/choose-ets',
        ],
      },
      {
        headingEn: 'Technical DEC vs Cursus university-technology pathway & AFE aid',
        audience: 'domestic',
        bodyEn:
          'ÉTS was uniquely designed for applied-technology entrants: Quebec graduates holding a three-year Technical DEC enter BEng Year 1 directly, whereas pre-university Science DEC holders or 12-year Canadian high-school graduates first complete ÉTS’s intensive hands-on one-year University Technology Pathway (Cheminement universitaire en technologie) to build workshop, coding and instrumentation skills.\n\nQuebec residents access government loans and bursaries through AFE.',
        sourceUrls: [
          'https://www.etsmtl.ca/en/programs-and-training/choose-ets',
          QUEBEC_AFE,
          CANADA_PROVINCIAL_AID,
        ],
      },
      {
        headingEn: 'Project MEng, research MASc & PhD engineering admissions',
        bodyEn:
          'At the postgraduate level, ÉTS offers course/project-based MEng degrees, research thesis MASc degrees and engineering PhDs across AI, cybersecurity, aerospace, renewable energy, healthcare technology and 3D manufacturing — including designated research thesis tracks where English-speaking researchers work under bilingual faculty supervision.',
        sourceUrls: [
          'https://www.etsmtl.ca/en/study-at-ets/departments',
          'https://www.etsmtl.ca/en/about-ets/internationalization',
        ],
      },
      {
        headingEn: 'International preparatory pathway, TFI/TOEFL rules, CAQ & Study Permit',
        audience: 'international',
        bodyEn:
          'International undergraduate and coursework master’s applicants apply directly to ÉTS (entering either directly with a recognised technical diploma/IUT-BUT or via the preparatory technology pathway) and meet ÉTS’s French-language requirement through prior French-medium schooling or the TFI (Test de français international), while English-track research applicants submit TOEFL where required.\n\nAdmitted international students obtain Temporary Selection for Studies (CAQ) from Quebec’s MIFI before applying to IRCC for both a Study Permit and a co-op work permit for ÉTS’s mandatory internships. Rules change frequently — always verify on quebec.ca and canada.ca.',
        sourceUrls: [
          'https://www.etsmtl.ca/en/study-at-ets/applying-to-ets',
          'https://www.etsmtl.ca/en/about-ets/internationalization',
          QUEBEC_CAQ,
          IRCC_STUDY_PERMIT,
          IRCC_PGWP,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is co-op mandatory in undergraduate engineering degrees at ÉTS Montréal?',
        answerEn:
          'Yes. All ÉTS undergraduate BEng programmes integrate three compulsory paid four-month industry internships totalling one full year of engineering work experience prior to graduation.',
        sourceUrls: ['https://www.etsmtl.ca/en/programs-and-training/choose-ets'],
      },
      {
        questionEn: 'Is ÉTS Montréal a public degree-granting university?',
        answerEn:
          'Yes. ÉTS is a constituent public engineering university of the Université du Québec network, awarding CEAB-accredited BEng degrees alongside master’s and doctoral engineering degrees.',
        sourceUrls: ['https://www.etsmtl.ca/en/about-ets/presentation'],
      },
    ],
    relatedExamSlugs: ['toefl'],
    relatedCollegeSlugs: ['ecole-de-technologie-superieure', 'university-of-montreal', 'concordia-university', 'mcgill-university'],
    relatedGuideSlugs: ['best-canadian-universities-and-programs-for-co-op', 'french-language-requirements-for-studying-in-quebec', 'quebec-acceptance-certificate-caq-guide'],
    sources: [
      { label: 'Presentation of ÉTS Montréal (Established 1974)', url: 'https://www.etsmtl.ca/en/about-ets/presentation' },
      { label: 'Engineering Departments — ÉTS Montréal', url: 'https://www.etsmtl.ca/en/study-at-ets/departments' },
      { label: 'Admission to ÉTS, Requirements and Deadlines — ÉTS Montréal', url: 'https://www.etsmtl.ca/en/study-at-ets/applying-to-ets' },
      { label: 'Choose ÉTS: Cooperative Engineering Programmes', url: 'https://www.etsmtl.ca/en/programs-and-training/choose-ets' },
      { label: 'Internationalization & International Mobility — ÉTS Montréal', url: 'https://www.etsmtl.ca/en/about-ets/internationalization' },
      { label: 'Loans and Bursaries (AFE) — Gouvernement du Québec', url: QUEBEC_AFE },
      { label: 'Provincial & Territorial Student Aid — Canada.ca', url: CANADA_PROVINCIAL_AID },
      { label: 'Temporary Selection for Studies (CAQ) — Gouvernement du Québec', url: QUEBEC_CAQ },
      { label: 'Study Permit Process — IRCC (Canada.ca)', url: IRCC_STUDY_PERMIT },
      { label: 'Post-Graduation Work Permit (PGWP) — IRCC (Canada.ca)', url: IRCC_PGWP },
    ],
    lastVerified: '2026-11-30',
    keywords: ['ETS Montreal admission', 'Ecole de technologie superieure guide', 'Montreal co-op engineering ETS', 'Universite du Quebec engineering'],
    tags: ['canada-admissions', 'canada-universities'],
  },
];

