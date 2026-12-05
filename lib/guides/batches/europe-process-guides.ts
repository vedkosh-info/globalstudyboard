import type { Guide } from '@/lib/guides';

export const EUROPE_PROCESS_GUIDES: Guide[] = [
  {
    slug: 'bafoeg-german-federal-student-aid-grants-and-loans',
    category: 'scholarships',
    region: 'europe',
    audience: 'domestic',
    titleEn: 'BAföG in Germany: Federal Student Grants, Loans & 2024–25 Rates',
    descriptionEn:
      'How Germany’s federal BAföG student financial aid works for university students: 50/50 grant-and-interest-free-loan split, 2024–25 need rates, abroad tuition supplement, and Studierendenwerk filing.',
    readMinutes: 5,
    keyFacts: [
      { label: 'University funding split', value: 'Half non-repayable grant (Zuschuss) + half interest-free loan' },
      { label: 'Living away from parents (max)', value: '€855/month base need (€992/month with €137 health & nursing supplement)' },
      { label: 'Living with parents (max)', value: '€534/month base need (€671/month with €137 health & nursing supplement)' },
      { label: 'Abroad tuition supplement', value: 'Up to €5,600/year paid as full non-repayable grant' },
    ],
    sections: [
      {
        headingEn: 'Who administers BAföG and how the 50/50 university split works',
        bodyEn:
          'Germany’s Federal Training Assistance Act (BAföG) provides statutory student financial aid to eligible domestic citizens and qualifying permanent-status residents enrolled in higher education, administered through local Studentenwerke / Studierendenwerke (student services offices) alongside the federal ministry portal.\n\nFor students at universities, Fachhochschulen (universities of applied sciences), and academies, regular BAföG support is split evenly: 50% is paid as a non-repayable state grant (Zuschuss) and 50% as an interest-free state loan (zinsloses Staatsdarlehen).\n\nTargeted add-ons follow different rules: childcare supplements for student parents and the BAföG study-abroad tuition supplement of up to €5,600 per academic year are awarded 100% as non-repayable grants, whereas post-duration graduation completion support (Studienabschlussförderung) is issued solely as an interest-free bank loan.',
        sourceUrls: [
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/das-bafoeg-alle-infos-auf-einen-blick_node.html',
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/bafoeg-als-zuschuss-oder-darlehen/bafoeg-als-zuschuss-oder-darlehen_node.html',
        ],
      },
      {
        headingEn: 'Monthly BAföG need rates (Bedarfssätze) from winter semester 2024–25',
        bodyEn:
          'Monthly maximum BAföG entitlements depend on living arrangements and health-insurance coverage rather than a single flat stipend. Effective from August/October 2024 (winter semester 2024–25), higher-education students living away from their parents receive a base need rate (Grundbedarf plus housing allowance) of €855 per month, rising to €992 per month when eligible for the €137 health and long-term nursing care insurance supplement.\n\nStudents living with their parents receive a base need rate of €534 per month, or up to €671 per month including the €137 health and nursing care insurance supplement.\n\nBecause BAföG is means-tested against parental or spousal income (except in parent-independent elternunabhängiges BAföG cases), personal savings above statutory allowances, and individual earnings, an individual award can be partial rather than the full cap.',
        sourceUrls: [
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/was-sind-bedarfssaetze-und-wie-hoch-sind-sie/was-sind-bedarfssaetze-und-wie-hoch-sind-sie_node.html',
        ],
      },
      {
        headingEn: 'Filing windows, study-abroad support & pairing with scholarships',
        bodyEn:
          'Payments begin from the month an application is received — never retroactively for earlier months of the semester — so submitting the online application (BAföG Digital) or written form early is critical even before every supporting tax document is ready.\n\nGerman and EU students planning an exchange semester or full-degree period outside Germany can check country-specific Studierendenwerke offices for Auslands-BAföG and compare merit stipends such as Deutschlandstipendium or DAAD awards, keeping in mind statutory income-offset limits.',
        sourceUrls: [
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/das-bafoeg-alle-infos-auf-einen-blick_node.html',
          'https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do university students have to repay all of their BAföG funding?',
        answerEn:
          'No. Standard BAföG for university students is half non-repayable state grant (Zuschuss) and half interest-free state loan. Childcare supplements and the abroad tuition fee supplement (up to €5,600/year) are paid entirely as grants, while completion assistance beyond the regular study period is issued as an interest-free bank loan. Verify repayment caps on the official BAföG portal.',
        sourceUrls: [
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/bafoeg-als-zuschuss-oder-darlehen/bafoeg-als-zuschuss-oder-darlehen_node.html',
        ],
      },
      {
        questionEn: 'What is the maximum monthly BAföG rate for a student living away from parents?',
        answerEn:
          'Under the need rates effective from winter semester 2024–25, higher-education students living outside the parental home have a €855 monthly base rate, reaching €992 per month with the €137 health and nursing care insurance supplement (before any income or asset deductions).',
        sourceUrls: [
          'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/was-sind-bedarfssaetze-und-wie-hoch-sind-sie/was-sind-bedarfssaetze-und-wie-hoch-sind-sie_node.html',
        ],
      },
    ],
    relatedExamSlugs: ['testdaf', 'testas'],
    relatedCollegeSlugs: ['tu-munich', 'lmu-munich', 'technical-university-of-berlin', 'university-of-bonn'],
    relatedGuideSlugs: [
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'deutschlandstipendium-and-germany-scholarships',
      'numerus-clausus-and-hochschulstart-germany-explained',
      'daad-scholarships-for-international-students',
    ],
    sources: [
      {
        label: 'BMBF — BAföG Overview (Alle Infos auf einen Blick)',
        url: 'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/das-bafoeg-alle-infos-auf-einen-blick_node.html',
      },
      {
        label: 'BMBF — BAföG als Zuschuss oder Darlehen (Grant vs Loan Rules)',
        url: 'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/bafoeg-als-zuschuss-oder-darlehen/bafoeg-als-zuschuss-oder-darlehen_node.html',
      },
      {
        label: 'BMBF — Was sind Bedarfssätze und wie hoch sind sie?',
        url: 'https://www.xn--bafg-7qa.de/bafoeg/de/das-bafoeg-alle-infos-auf-einen-blick/was-sind-bedarfssaetze-und-wie-hoch-sind-sie/was-sind-bedarfssaetze-und-wie-hoch-sind-sie_node.html',
      },
      {
        label: 'DAAD — Scholarships in Germany',
        url: 'https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/',
      },
    ],
    lastVerified: '2026-12-01',
    keywords: ['BAföG Germany', 'BAföG rates 2024 2025', 'Zuschuss Darlehen Germany student aid', 'Auslands-BAföG tuition grant'],
    tags: ['europe-tuition-scholarships', 'country-scholarships-in-europe-in-depth', 'scholarships'],
  },
  {
    slug: 'crous-bcs-student-social-criteria-grants-france',
    category: 'scholarships',
    region: 'europe',
    audience: 'domestic',
    titleEn: 'CROUS Social Criteria Grants (BCS) in France: DSE Filing & Eligibility',
    descriptionEn:
      'Official guide to France’s CROUS Bourse sur critères sociaux (BCS): initial full-time study rules, age-28 cap, EU/EEA vs non-EU residency criteria, income reference year, and March–May DSE filing.',
    readMinutes: 5,
    keyFacts: [
      { label: 'First-application age cap', value: 'Under age 28 on 1 September of the academic year' },
      { label: 'DSE 2026–27 filing window', value: '1 March – 31 May 2026 via messervices.etudiant.gouv.fr' },
      { label: 'Income reference for 2026–27', value: '2024 gross global income on the 2025 French tax notice' },
      { label: 'Non-EU/EEA residency rule', value: 'Valid residence permit + domiciled & tax home in France for at least 2 years' },
    ],
    sections: [
      {
        headingEn: 'Programme scope, first-application age limit & residency rules',
        bodyEn:
          'France’s primary statutory undergraduate and graduate need-based grant is the Bourse sur critères sociaux (BCS), administered by regional CROUS centres across accredited initial full-time programmes at public universities and eligible Ministry-accredited institutions.\n\nFirst-time applicants must be under 28 years of age on 1 September of the academic year of training (exceptions apply under national rules for civil service and documented care or health interruptions). Alongside French nationals, EEA, Swiss, and Andorran citizens qualify if they have prior employment in France or a parent receiving income in France.\n\nNon-EU/EEA foreign students residing in France must hold an eligible residence permit and have been domiciled in France for at least two years with a tax home (foyer fiscal) established in France for at least two years as of 1 January of the first year of study.',
        sourceUrls: [
          'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
        ],
      },
      {
        headingEn: 'How the Dossier Social Étudiant (DSE) and income lookback work',
        bodyEn:
          'Applications run through a single online Dossier Social Étudiant (DSE) portal covering both CROUS BCS grants and university residence housing requests. For the 2026–27 academic year, the DSE filing window runs from 1 March to 31 May 2026 — students should submit before Parcoursup or Mon Master offers are finalised.\n\nEligibility brackets (échelons) are calculated from household income two years prior, distance between home and university, and the number of dependent siblings in higher education: 2026–27 assessments inspect 2024 gross global income shown on the 2025 tax notice.',
        sourceUrls: [
          'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
        ],
      },
      {
        headingEn: 'Fee exemptions, attendance checks & emergency alternatives',
        bodyEn:
          'Students approved for BCS grants are normally exempt from national university registration fees (droits d’inscription) and the Student and Campus Life Contribution (CVEC) at public institutions, subject to continuous lecture attendance and sitting examinations.\n\nStudents who do not meet standard age, nationality, or household criteria due to acute financial hardship or family estrangement can contact their local CROUS social service regarding annual specific assistance (aide spécifique annuelle) or one-off emergency grants.',
        sourceUrls: [
          'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
          'https://www.psl.eu/en/admission/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-EU international students arriving directly from abroad receive a CROUS BCS grant?',
        answerEn:
          'No. Under Service-Public.fr rules for non-EU/EEA nationals, the student must already hold a valid French residence permit and have been domiciled in France for at least two years with a tax home in France for at least two years; short-stay or newly arrived international students without that French tax-home history look instead to Eiffel, institutional, or government mobility awards.',
        sourceUrls: [
          'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
        ],
      },
      {
        questionEn: 'When should students file the DSE for French university grants?',
        answerEn:
          'For 2026–27, Service-Public.fr lists the Dossier Social Étudiant (DSE) filing window as 1 March to 31 May 2026, evaluated using 2024 gross household income on the 2025 tax notice. Verify next cycle dates directly on service-public.gouv.fr.',
        sourceUrls: [
          'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['sorbonne-university', 'sciences-po', 'psl-university', 'universite-paris-cite'],
    relatedGuideSlugs: [
      'parcoursup-vs-etudes-en-france-which-applies-to-you',
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'eiffel-scholarship-france-guide',
      'licence-master-doctorat-french-degree-system-explained',
    ],
    sources: [
      {
        label: 'Service-Public.gouv.fr — Higher education scholarship on social criteria (BCS) (F12214)',
        url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12214?lang=en',
      },
      {
        label: 'Université PSL — Admissions & Student Support',
        url: 'https://www.psl.eu/en/admission/',
      },
    ],
    lastVerified: '2026-12-01',
    keywords: ['CROUS BCS grant France', 'Dossier Social Etudiant DSE France', 'France student social criteria scholarship'],
    tags: ['europe-tuition-scholarships', 'country-scholarships-in-europe-in-depth', 'scholarships'],
  },
  {
    slug: 'nordic-domestic-student-aid-kela-finland-and-lanekassen-norway',
    category: 'scholarships',
    region: 'europe',
    audience: 'domestic',
    titleEn: 'Nordic Student Aid Explained: Kela (Finland) & Lånekassen (Norway)',
    descriptionEn:
      'Side-by-side comparison of Finland’s Kela student financial aid (study grant, €850/month loan guarantee & housing supplement) and Norway’s Lånekassen (480 studiepoeng limit, deadlines & up to 40% loan-to-grant conversion).',
    readMinutes: 6,
    keyFacts: [
      { label: 'Kela Finland (2025–26 structure)', value: 'Study grant + €850/mo guaranteed bank loan + housing supplement' },
      { label: 'Lånekassen Norway (credit cap)', value: 'Up to 480 studiepoeng of basic study support; interest-free in full-time study' },
      { label: 'Lånekassen loan-to-grant rule', value: 'Up to 40% (15% course pass + 25% degree completion from 2025–26) if living away' },
      { label: 'Lånekassen term deadlines', value: '15 November (autumn/full year) and 15 March (spring)' },
    ],
    sections: [
      {
        headingEn: 'Finland’s Kela model: study grant, housing supplement & €850/month guaranteed loan',
        bodyEn:
          'Finland’s Social Insurance Institution (Kela) funds Finnish citizens and qualifying permanent-status EU/EEA or third-country residents enrolled in upper-secondary or higher education through three statutory pillars: a monthly study grant (opintoraha), a student housing supplement (opintotuen asumislisä) for rented or right-of-occupancy accommodation, and a Kela-guaranteed bank student loan.\n\nUnlike direct state lending elsewhere in the Nordics, the Finnish student loan is issued by a commercial bank under a government guarantee from Kela. Higher-education students studying in Finland can borrow up to €850 per month — €7,650 across a standard 9-month September–May academic term — and on-time degree completion in higher education can qualify graduates for statutory student loan compensation (opintolainahyvitys).',
        sourceUrls: [
          'https://www.kela.fi/students',
          'https://www.kela.fi/study-grant-higher-education',
          'https://www.kela.fi/financial-aid-for-students-housing-supplement',
          'https://www.kela.fi/student-loan-higher-education',
        ],
      },
      {
        headingEn: 'Norway’s Lånekassen model: 480 studiepoeng cap & 40% conversion to grant',
        bodyEn:
          'Norway’s State Educational Loan Fund (Lånekassen) supports Norwegian citizens and qualifying permanent or EEA-worker residents up to a cumulative lifetime cap of 480 ECTS-equivalent credits (studiepoeng) across higher education.\n\nAll basic support (basislån) is disbursed as an interest-free loan while the student remains enrolled full-time and receiving support, then converts partially into a non-repayable grant for students living away from their parents within statutory income and asset ceilings: for 2025–2026 rules, up to 40% converts — broken into 15% upon passing exams (study progression) and 25% upon completing a full degree within the permitted timeframe.',
        sourceUrls: [
          'https://lanekassen.no/en-US/grants-and-loans/',
          'https://lanekassen.no/en-US/grants-and-loans/norway/university-and-university-college-in-Norway/',
          'https://lanekassen.no/en-US/grants-and-loans/omgjoring-av-basislan/',
        ],
      },
      {
        headingEn: 'Term deadlines, study progression checks & cross-Nordic distinction',
        bodyEn:
          'Kela and Lånekassen both tie continued aid strictly to verified academic progress and annual income ceilings. Lånekassen enforces hard application deadlines of 15 November for autumn or full-year higher education and 15 March for the spring semester, whereas Kela aligns student financial aid awards from the start of the month of application or study start.\n\nBoth national systems sit alongside Denmark’s SU and Sweden’s CSN: prospective non-Nordic international students coming strictly on study permits generally cannot claim domestic subsistence support and should check national fee-paying rules.',
        sourceUrls: [
          'https://www.kela.fi/students',
          'https://lanekassen.no/en-US/grants-and-loans/norway/university-and-university-college-in-Norway/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Norway’s Lånekassen convert loans into grants?',
        answerEn:
          'Students living away from their parental home who stay under Lånekassen’s income and net-worth caps can have up to 40% of their basic loan converted into a grant from 2025–26: 15% converts for passing registered courses and 25% converts upon finishing a full degree. Verify your degree eligibility on lanekassen.no.',
        sourceUrls: [
          'https://lanekassen.no/en-US/grants-and-loans/omgjoring-av-basislan/',
        ],
      },
      {
        questionEn: 'Does Kela issue the Finnish student loan directly or through banks?',
        answerEn:
          'Kela grants the government loan guarantee (up to €850/month, or €7,650 for a 9-month Sept–May term for higher education in Finland), while the actual loan agreement and interest terms are handled by a commercial bank in Finland. Check current maximums on kela.fi.',
        sourceUrls: [
          'https://www.kela.fi/student-loan-higher-education',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: [
      'university-of-helsinki',
      'aalto-university',
      'university-of-oslo',
      'norwegian-university-of-science-and-technology',
    ],
    relatedGuideSlugs: [
      'eu-and-domestic-student-finance-duo-su-and-csn-explained',
      'finland-university-application-portal-studyinfo-explained',
      'norway-university-admission-and-application-portal-explained',
      'swedish-institute-and-nordic-scholarships-guide',
    ],
    sources: [
      { label: 'Kela Finland — Student Financial Aid Overview', url: 'https://www.kela.fi/students' },
      { label: 'Kela Finland — Study Grant for Higher Education Students', url: 'https://www.kela.fi/study-grant-higher-education' },
      { label: 'Kela Finland — Housing Supplement for Students', url: 'https://www.kela.fi/financial-aid-for-students-housing-supplement' },
      { label: 'Kela Finland — Student Loan for Higher Education', url: 'https://www.kela.fi/student-loan-higher-education' },
      { label: 'Lånekassen Norway — Grants and Loans', url: 'https://lanekassen.no/en-US/grants-and-loans/' },
      {
        label: 'Lånekassen Norway — University and University College in Norway',
        url: 'https://lanekassen.no/en-US/grants-and-loans/norway/university-and-university-college-in-Norway/',
      },
      { label: 'Lånekassen Norway — Loan-to-Grant Conversion (Omgjøring av basislån)', url: 'https://lanekassen.no/en-US/grants-and-loans/omgjoring-av-basislan/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Kela student financial aid Finland', 'Lanekassen Norway student loan grant conversion', 'opintoraha opintolaina Finland'],
    tags: ['europe-tuition-scholarships', 'country-scholarships-in-europe-in-depth', 'scholarships'],
  },
  {
    slug: 'belgium-master-mind-and-ares-government-scholarships-guide',
    category: 'scholarships',
    region: 'europe',
    audience: 'international',
    titleEn: 'Belgium Government Scholarships: Flanders Master Mind & Wallonia ARES',
    descriptionEn:
      'Complete comparison of Belgium’s two community-level government awards for international master’s students: Flanders Master Mind (€10,225 grant + tuition cap) and Wallonia-Brussels ARES calls.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Master Mind grant (Flanders)', value: '€10,225 per academic year + reduced Flemish grant tuition (€136.50 in 2026–27)' },
      { label: 'Host nomination cap (Master Mind)', value: 'Up to 20 candidates nominated per participating Flemish HEI' },
      { label: 'Master Mind non-combinable rule', value: 'Cannot be combined with another Flemish scholarship, Erasmus Mundus, Fulbright or BAEF' },
      { label: 'Wallonia-Brussels ARES calls', value: 'Targeted international development scholarships for ARES partner-country nationals' },
    ],
    sections: [
      {
        headingEn: 'How Belgium splits public scholarships between Flanders and Wallonia-Brussels',
        bodyEn:
          'Because higher education in Belgium is governed separately by language communities rather than one federal ministry, international graduate scholarships operate through two parallel community frameworks: Study in Flanders administers the Master Mind Scholarship for Flemish universities and arts schools (such as KU Leuven and Ghent University), while ARES (Académie de recherche et d’enseignement supérieur) runs international fellowships in French-speaking institutions across Brussels and Wallonia (such as ULB).\n\nApplicants target only the scheme linked to their chosen host institution’s community and check current call openings directly before preparing files.',
        sourceUrls: [
          'https://www.studyinflanders.be/scholarships/master-mind-scholarships',
          'https://www.ares-ac.be/en/current-calls',
        ],
      },
      {
        headingEn: 'Flanders Master Mind: €10,225 stipend, tuition waiver & institutional nomination',
        bodyEn:
          'Funded by the Flemish Ministry of Education and Training, a Master Mind Scholarship covers one academic year (60 ECTS) or two academic years (120 ECTS) of a master’s degree at a participating Flemish higher-education institution, paying a grant of €10,225 per year plus a tuition waiver reducing annual fees to the lowest statutory Flemish grant-holder rate (€136.50 for 2026–27).\n\nStudents cannot apply independently to the Flemish agency: candidates first apply for admission to a participating Flemish university, which pre-selects up to 20 nominees for the central selection round. Dedicated country priority slots include 3 seats for Japan, 3 for Mexico, 2 for Palestine, and 5 for the USA alongside open international competition. The award cannot be combined with another Flemish Government scholarship, Erasmus Mundus, Fulbright, or BAEF funding; note also that the 2026–27 call has closed and the Flemish Ministry is reviewing the programme for 2027–28 onwards.',
        sourceUrls: [
          'https://www.studyinflanders.be/scholarships/master-mind-scholarships',
        ],
      },
      {
        headingEn: 'Wallonia-Brussels ARES international training & master’s calls',
        bodyEn:
          'For French-language institutions in the Wallonia-Brussels Federation, ARES publishes dedicated annual scholarship calls for Master of Specialisation programmes and continuing training tracks aimed at nationals and permanent residents of eligible ARES partner countries.\n\nUnlike Master Mind’s open merit track, ARES calls require candidates to satisfy partner-country eligibility, relevant prior academic degrees, and post-graduation professional commitment criteria published per call. Check active calls, eligible countries, and Belgian student-visa financial rules directly on ARES and the Immigration Office before applying.',
        sourceUrls: [
          'https://www.ares-ac.be/en/current-calls',
          'https://www.ares-ac.be/en',
          'https://dofi.ibz.be/en/themes/third-country-nationals/study',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students apply directly to Study in Flanders for Master Mind?',
        answerEn:
          'No. You must first apply for admission to a participating Flemish higher-education institution, which may nominate up to 20 candidates. Note that the 2026–27 call is closed and the Flemish Ministry is evaluating future formats from 2027–28 onwards — always confirm status on studyinflanders.be.',
        sourceUrls: [
          'https://www.studyinflanders.be/scholarships/master-mind-scholarships',
        ],
      },
      {
        questionEn: 'Who can apply for Wallonia-Brussels ARES scholarships?',
        answerEn:
          'ARES calls target permanent residents and nationals of specified ARES partner countries applying to eligible French-speaking higher-education programmes in Brussels or Wallonia. Always verify the current call’s country list and programme catalogue on ares-ac.be.',
        sourceUrls: [
          'https://www.ares-ac.be/en/current-calls',
        ],
      },
    ],
    relatedExamSlugs: ['ielts', 'toefl'],
    relatedCollegeSlugs: ['ku-leuven', 'ghent-university', 'universite-libre-de-bruxelles', 'vrije-universiteit-brussel'],
    relatedGuideSlugs: [
      'erasmus-mundus-scholarships-guide',
      'how-to-get-admission-in-ku-leuven',
      'student-visa-embassy-appointment-and-document-checklist-europe',
      'dutch-scholarships-beyond-holland-scholarship-guide',
    ],
    sources: [
      {
        label: 'Study in Flanders — Master Mind Scholarships (Flemish Ministry of Education and Training)',
        url: 'https://www.studyinflanders.be/scholarships/master-mind-scholarships',
      },
      { label: 'ARES — Current International Scholarship Calls', url: 'https://www.ares-ac.be/en/current-calls' },
      { label: 'ARES — Wallonia-Brussels Federation Higher Education Academy', url: 'https://www.ares-ac.be/en' },
      { label: 'Belgian Immigration Office — Studies in Belgium (Third-Country Nationals)', url: 'https://dofi.ibz.be/en/themes/third-country-nationals/study' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Master Mind Scholarship Belgium', 'ARES scholarship Wallonia Brussels', 'Flanders government scholarship Belgium'],
    tags: ['europe-tuition-scholarships', 'country-scholarships-in-europe-in-depth', 'scholarships'],
  },
];
