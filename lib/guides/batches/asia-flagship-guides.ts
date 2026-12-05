import type { Guide } from '@/lib/guides';

const CAMPUS_CHINA_URL = 'https://campuschina.org/';
const CSCA_URL = 'https://csca.cn/';
const STUDY_IN_JAPAN_URL = 'https://www.studyinjapan.go.jp/en/';
const JASSO_EJU_URL = 'https://www.jasso.go.jp/en/ryugaku/eju/index.html';
const TAIWAN_SCHOLARSHIP_URL = 'https://taiwanscholarship.moe.gov.tw/';
const BOCA_RESIDENT_VISA_URL = 'https://www.boca.gov.tw/cp-152-274-8c0e2-2.html';

export const ASIA_FLAGSHIP_GUIDES: Guide[] = [
  {
    slug: 'peking-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Peking University (PKU) Admission: Gaokao, ISD Portal & Visas',
    descriptionEn:
      'Step-by-step admissions guide to Peking University in Beijing: six academic faculties including Health Science, Gaokao vs ISD international portal, CSCA/HSK/English routes, and scholarships.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Campus & founding', value: 'Haidian District (Yan Yuan) & Xueyuan Road Health Science Center, Beijing (est. 1898)' },
      { label: 'Six academic faculties', value: 'Humanities, Social Sciences, Economics & Management, Science, Information Technology & Engineering, Health Science' },
      { label: 'Domestic route', value: 'National College Entrance Examination (Gaokao) & National Postgraduate Entrance Examination' },
      { label: 'International portal', value: 'PKU International Students Division (`isd.pku.edu.cn`) + CSCA / PKU exam + HSK or TOEFL/IELTS' },
    ],
    sections: [
      {
        headingEn: 'Six Beijing academic faculties including PKU Health Science',
        bodyEn:
          'Founded in Beijing in 1898, Peking University (PKU) organises degree study across six academic faculties: Humanities; Social Sciences; Economics and Management (including Guanghua School of Management and the School of Economics); Science; Information Technology and Engineering; and Health Science (clinical medicine, public health, pharmaceutical sciences, nursing, and stomatology).\n\nBefore preparing documents, confirm whether your target degree is taught in Chinese (requiring HSK proficiency) or delivered in English (such as selected master’s, doctoral, and interdisciplinary tracks including Yenching Academy or Guanghua international programmes).',
        sourceUrls: [
          'https://english.pku.edu.cn/about.html',
          'https://english.pku.edu.cn/admissions.html',
        ],
      },
      {
        headingEn: 'Domestic Mainland Chinese admission via Gaokao and NPEE',
        audience: 'domestic',
        bodyEn:
          'Domestic Chinese secondary-school graduates apply to Peking University’s bachelor’s and long-cycle clinical programmes through China’s provincial National College Entrance Examination (Gaokao) allocation system and Ministry of Education special-category schemes.\n\nAt graduate level, domestic candidates enter master’s and doctoral degrees either through examination-exempt university recommendation quotas from eligible Chinese universities or via the annual National Postgraduate Entrance Examination (NPEE, coordinated via `yz.chsi.com.cn` and `admission.pku.edu.cn`) followed by school-level re-examinations.',
        sourceUrls: [
          'https://english.pku.edu.cn/admissions.html',
          'https://admission.pku.edu.cn/',
          'https://yz.chsi.com.cn/',
        ],
      },
      {
        headingEn: 'International applications via PKU ISD, CSCA/HSK & X1/X2 student visas',
        audience: 'international',
        bodyEn:
          'Foreign passport holders apply directly online through the Peking University International Students Division (`isd.pku.edu.cn`). International bachelor’s applicants sit required entrance assessments (including China Scholastic Competency Assessment / PKU examination papers and interviews where specified) alongside HSK transcripts, whereas international graduate applicants submit academic degrees, research proposals, letters of recommendation, and HSK (for Chinese-taught tracks) or TOEFL/IELTS (for English-taught tracks).\n\nApplicants seeking funding can pair their PKU application with Chinese Government Scholarship (CSC via `campuschina.org`), Beijing Government Scholarship, or Peking University Scholarship nominations. Admitted students use PKU’s admission notice and Visa Application Form (JW201/JW202) to apply for an X1 or X2 student visa at a Chinese embassy or visa centre; rules change frequently, so verify current requirements on official government and PKU portals before acting.',
        sourceUrls: [
          'https://english.pku.edu.cn/admissions.html',
          'https://www.isd.pku.edu.cn/',
          CAMPUS_CHINA_URL,
          CSCA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where do international students submit degree applications to Peking University?',
        answerEn:
          'All international bachelor’s, master’s, and doctoral degree applications are lodged directly through the Peking University International Students Division portal at isd.pku.edu.cn (plus campuschina.org when applying via CSC Type A/B routes where required).',
        sourceUrls: ['https://english.pku.edu.cn/admissions.html', 'https://www.isd.pku.edu.cn/', CAMPUS_CHINA_URL],
      },
      {
        questionEn: 'Does Peking University offer English-taught postgraduate programmes?',
        answerEn:
          'Yes. Alongside Chinese-taught degrees across all six faculties, PKU offers English-taught master’s and doctoral tracks in management, economics, international studies, sciences, and interdisciplinary China studies; check each school’s annual brochure on isd.pku.edu.cn for exact TOEFL/IELTS thresholds.',
        sourceUrls: ['https://english.pku.edu.cn/admissions.html', 'https://www.isd.pku.edu.cn/'],
      },
    ],
    relatedExamSlugs: ['hsk', 'toefl', 'ielts', 'gre', 'gmat'],
    relatedCollegeSlugs: ['peking-university', 'tsinghua-university', 'beihang-university', 'zhejiang-university'],
    relatedGuideSlugs: [
      'csc-chinese-government-scholarship-guide',
      'csc-scholarship-types-a-b-c-and-application-channels',
      'scholarships-in-china-beyond-csc',
    ],
    sources: [
      { label: 'Peking University — About PKU & Six Faculties', url: 'https://english.pku.edu.cn/about.html' },
      { label: 'Peking University — Admissions Overview', url: 'https://english.pku.edu.cn/admissions.html' },
      { label: 'Peking University Graduate Admissions Network (`admission.pku.edu.cn`)', url: 'https://admission.pku.edu.cn/' },
      { label: 'China National Postgraduate Admissions Information Network (`yz.chsi.com.cn`)', url: 'https://yz.chsi.com.cn/' },
      { label: 'Peking University International Students Division (ISD)', url: 'https://www.isd.pku.edu.cn/' },
      { label: 'China Scholarship Council — Study in China Portal', url: CAMPUS_CHINA_URL },
      { label: 'China Scholastic Competency Assessment (CSCA)', url: CSCA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Peking University admission', 'PKU international student application ISD', 'study in Beijing PKU'],
    tags: ['east-southeast-asia-admissions', 'east-southeast-asia-universities', 'china-universities-and-scholarships-in-depth'],
  },
  {
    slug: 'tsinghua-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Tsinghua University Admission: Gaokao, International & Visas',
    descriptionEn:
      'Complete admissions guide to Tsinghua University in Beijing: architecture, engineering, information science, SEM & Schwarzman/graduate schools, Gaokao vs online international review, and CSC scholarships.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Location & origin', value: 'Tsinghua Garden, Haidian District, Beijing (est. 1911)' },
      { label: 'Core schools', value: 'Architecture, Civil/Mechanical/Aerospace/Chemical Engineering, Information Science, Sciences, SEM, Law, Medicine, Arts & Design' },
      { label: 'Domestic entry', value: 'Gaokao (undergraduate) & National Postgraduate Entrance Examination / recommendation' },
      { label: 'International review', value: 'Tsinghua Online Application System (document evaluation + CSCA/HSK or TOEFL/IELTS + comprehensive assessment)' },
    ],
    sections: [
      {
        headingEn: 'Engineering, computing, sciences, SEM & design schools in Haidian',
        bodyEn:
          'Established in northwestern Beijing in 1911, Tsinghua University spans engineering, sciences, management, humanities, law, medicine, and art across major schools including Architecture; Civil, Mechanical, Aerospace, Chemical, Materials, and Environment Schools; the School of Information Science and Technology (Electronic Engineering, Computer Science, Automation, Software); Sciences and Life Sciences; Economics and Management (SEM) and PBC School of Finance; Public Policy; Law; Medicine and Pharmaceutical Sciences; and the Academy of Arts & Design.\n\nUndergraduate instruction is primarily in Chinese (supplemented by selected English-medium and bilingual courses), while dozens of master’s and doctoral programmes are taught wholly in English.',
        sourceUrls: [
          'https://www.tsinghua.edu.cn/en/About/History.htm',
          'https://www.tsinghua.edu.cn/en/Schools___Departments.htm',
        ],
      },
      {
        headingEn: 'Domestic Gaokao provincial admission and graduate entrance tracks',
        audience: 'domestic',
        bodyEn:
          'Domestic Chinese undergraduate applicants compete through provincial National College Entrance Examination (Gaokao) batches, Strong Base foundational-science plans, and fine-arts testing for the Academy of Arts & Design via `join-tsinghua.edu.cn`.\n\nDomestic master’s and doctoral candidates enter either through Tsinghua’s recommended-exemptions track from qualified Chinese universities or through the national December written NPEE examination and departmental interviews via `yz.tsinghua.edu.cn`.',
        sourceUrls: [
          'https://www.tsinghua.edu.cn/en/Admissions.htm',
          'https://www.join-tsinghua.edu.cn/',
          'https://yz.tsinghua.edu.cn/',
        ],
      },
      {
        headingEn: 'International online application, CSCA/HSK rules & CSC scholarships',
        audience: 'international',
        bodyEn:
          'Non-Chinese citizens holding a valid foreign passport apply directly through the Tsinghua University Online Application System across multiple annual application rounds. Undergraduate applicants undergo holistic document review plus required standardised competency testing (including CSCA / HSK and subject or portfolio assessments for design) and an interview; graduate applicants submit transcripts, degree certificates, two academic references, personal/research statements, and HSK or IELTS/TOEFL scores matching the programme’s teaching language.\n\nInternational candidates can apply concurrently for Chinese Government Scholarships (`campuschina.org`), Beijing Government Scholarships, and Tsinghua tuition awards. Once admitted, students use Tsinghua’s admission package and JW201/JW202 form to apply for an X1/X2 student visa; rules change frequently, so verify current criteria on official Chinese diplomatic and university pages before applying.',
        sourceUrls: [
          'https://www.tsinghua.edu.cn/en/Admissions.htm',
          CAMPUS_CHINA_URL,
          CSCA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Tsinghua University use a pure written entrance exam or holistic review for international undergraduates?',
        answerEn:
          'Tsinghua evaluates international undergraduate applicants through an online application-and-assessment model combining secondary records, required standardised competency/language tests (such as CSCA and HSK), and a comprehensive interview (plus design tests for Academy of Arts & Design majors).',
        sourceUrls: ['https://www.tsinghua.edu.cn/en/Admissions.htm', CSCA_URL],
      },
      {
        questionEn: 'Can international master’s or PhD students study in English at Tsinghua?',
        answerEn:
          'Yes. Tsinghua publishes an annual catalogue of English-taught master’s and doctoral programmes across engineering, computing, public policy, economics/management, architecture, and global affairs that accept TOEFL or IELTS without requiring prior Chinese fluency.',
        sourceUrls: ['https://www.tsinghua.edu.cn/en/Admissions.htm'],
      },
    ],
    relatedExamSlugs: ['hsk', 'toefl', 'ielts', 'gre', 'gmat'],
    relatedCollegeSlugs: ['tsinghua-university', 'peking-university', 'beihang-university', 'beijing-institute-of-technology'],
    relatedGuideSlugs: [
      'csc-chinese-government-scholarship-guide',
      'csc-scholarship-types-a-b-c-and-application-channels',
      'scholarships-in-china-beyond-csc',
    ],
    sources: [
      { label: 'Tsinghua University — History (Established 1911)', url: 'https://www.tsinghua.edu.cn/en/About/History.htm' },
      { label: 'Tsinghua University — Schools & Departments', url: 'https://www.tsinghua.edu.cn/en/Schools___Departments.htm' },
      { label: 'Tsinghua University — Undergraduate & Graduate Admissions', url: 'https://www.tsinghua.edu.cn/en/Admissions.htm' },
      { label: 'Tsinghua University — Domestic Undergraduate Admissions (`join-tsinghua.edu.cn`)', url: 'https://www.join-tsinghua.edu.cn/' },
      { label: 'Tsinghua University — Graduate Admissions Network (`yz.tsinghua.edu.cn`)', url: 'https://yz.tsinghua.edu.cn/' },
      { label: 'China Scholarship Council — Study in China Portal', url: CAMPUS_CHINA_URL },
      { label: 'China Scholastic Competency Assessment (CSCA)', url: CSCA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Tsinghua University admission', 'Tsinghua international application Beijing', 'Tsinghua English master programs'],
    tags: ['east-southeast-asia-admissions', 'east-southeast-asia-universities', 'china-universities-and-scholarships-in-depth'],
  },
  {
    slug: 'osaka-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'Osaka University Admission: 11 Schools, English Tracks & EJU',
    descriptionEn:
      'Admissions guide to Osaka University (The University of Osaka) in Kansai, Japan: 11 undergraduate schools and 15+ graduate schools, Common Test vs English-taught Human Sciences & CBCMP, EJU, and MEXT.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Kansai campuses', value: 'Suita, Toyonaka & Minoh campuses in Osaka Prefecture (est. 1931 as Japan’s sixth imperial university)' },
      { label: 'Academic scope', value: '11 Undergraduate Schools (incl. Foreign Studies, Medicine, Dentistry, Engineering Science) & 15+ Graduate Schools' },
      { label: 'English bachelor’s', value: 'Human Sciences International Undergraduate Degree Program & Chemistry-Biology Combined Major Program (October intake)' },
      { label: 'Japanese route', value: 'Common Test + Osaka secondary exam (domestic) or JASSO EJU + faculty screening (international)' },
    ],
    sections: [
      {
        headingEn: 'Suita, Toyonaka & Minoh campuses across 11 undergraduate schools',
        bodyEn:
          'Founded in 1931 with roots in Tekijuku and Kaitokudo, Osaka University (officially styled in English as The University of Osaka) spans three Osaka campuses — Suita (medicine, dentistry, pharmacy, engineering, information and biosciences), Toyonaka (letters, law, economics, science, engineering science), and Minoh (foreign studies and global humanities).\n\nIts 11 undergraduate schools cover Letters, Human Sciences, Foreign Studies, Law, Economics, Science, Medicine, Dentistry, Pharmaceutical Sciences, Engineering, and Engineering Science, paired with specialised graduate schools including Frontier Biosciences and Information Science and Technology.',
        sourceUrls: [
          'https://www.osaka-u.ac.jp/en/guide/about/history.html',
          'https://www.osaka-u.ac.jp/en/schools',
        ],
      },
      {
        headingEn: 'Domestic Japanese Common Test and graduate school entrance exams',
        audience: 'domestic',
        bodyEn:
          'Domestic Japanese undergraduate candidates sit the national Common Test for University Admissions in January followed by Osaka University’s own second-stage written subject examinations (and interviews where applicable for clinical schools) for April matriculation.\n\nDomestic master’s and doctoral candidates apply directly to the relevant Osaka University graduate school during scheduled entrance examination windows (`osaka-u.ac.jp/ja/admissions`).',
        sourceUrls: [
          'https://www.osaka-u.ac.jp/en/admissions',
          'https://www.osaka-u.ac.jp/ja/admissions',
        ],
      },
      {
        headingEn: 'English-taught October degrees, EJU April route, MEXT & CoE visas',
        audience: 'international',
        bodyEn:
          'International applicants choose between two distinct pathways. For English-medium study (typically October intake), Osaka University offers direct overseas document-and-interview screening for the Human Sciences International Undergraduate Degree Program and the Chemistry-Biology Combined Major Program (using SAT/ACT/IB/A-Levels or national finals plus TOEFL/IELTS), alongside English-taught Special Integrated Science, Quantum Engineering Design, Biotechnology, and IT graduate courses (where contacting a prospective supervisor early is standard).\n\nFor Japanese-taught April undergraduate entry across all 11 schools, international candidates sit JASSO’s Examination for Japanese University Admission (EJU) plus faculty-specific exams and TOEFL/JLPT evidence. Admitted students coordinate MEXT / JASSO scholarship checks and obtain a Certificate of Eligibility (CoE) through Osaka University before lodging a Student visa; rules change frequently, so verify current procedures on `osaka-u.ac.jp` and `studyinjapan.go.jp`.',
        sourceUrls: [
          'https://www.osaka-u.ac.jp/en/admissions',
          JASSO_EJU_URL,
          STUDY_IN_JAPAN_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate bachelor’s degrees at Osaka University can be completed entirely in English?',
        answerEn:
          'Osaka University’s two dedicated English-taught bachelor’s tracks are the Human Sciences International Undergraduate Degree Program and the Chemistry-Biology Combined Major Program (CBCMP), both admitting international cohorts without requiring prior Japanese fluency.',
        sourceUrls: ['https://www.osaka-u.ac.jp/en/admissions'],
      },
      {
        questionEn: 'Do international graduate applicants at Osaka University need faculty supervisor consent before applying?',
        answerEn:
          'Most science, engineering, bioscience, and research-based graduate schools at Osaka University expect applicants to review laboratory pages and contact a prospective academic supervisor prior to formal online submission; check your specific graduate school’s guidelines early.',
        sourceUrls: ['https://www.osaka-u.ac.jp/en/admissions', 'https://www.osaka-u.ac.jp/en/schools'],
      },
    ],
    relatedExamSlugs: ['eju', 'jlpt', 'toefl', 'ielts', 'sat', 'international-baccalaureate'],
    relatedCollegeSlugs: ['osaka-university', 'kyoto-university', 'university-of-tokyo', 'tohoku-university'],
    relatedGuideSlugs: [
      'mext-university-recommendation-vs-embassy-recommendation',
      'eju-examination-for-japanese-universities-explained',
      'kyoto-university-admission-guide',
    ],
    sources: [
      { label: 'Osaka University — History of The University of Osaka (Founded 1931)', url: 'https://www.osaka-u.ac.jp/en/guide/about/history.html' },
      { label: 'Osaka University — Undergraduate & Graduate Schools', url: 'https://www.osaka-u.ac.jp/en/schools' },
      { label: 'Osaka University — Admissions & English-Taught Degree Programs', url: 'https://www.osaka-u.ac.jp/en/admissions' },
      { label: 'Osaka University — Domestic Entrance Examination Information (`ja/admissions`)', url: 'https://www.osaka-u.ac.jp/ja/admissions' },
      { label: 'JASSO — Examination for Japanese University Admission (EJU)', url: JASSO_EJU_URL },
      { label: 'Study in Japan — Official Government Portal', url: STUDY_IN_JAPAN_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['Osaka University admission', 'University of Osaka English programs CBCMP Human Sciences', 'Osaka University EJU MEXT'],
    tags: ['east-southeast-asia-admissions', 'east-southeast-asia-universities', 'japan-universities-in-depth'],
  },
  {
    slug: 'national-taiwan-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    titleEn: 'National Taiwan University (NTU) Admission: GSAT, OIA & Visas',
    descriptionEn:
      'Complete admissions guide to National Taiwan University (NTU) in Taipei: 11+ colleges from EECS and Medicine to Liberal Arts, GSAT & Distribution Admission vs OIA international rounds, TOCFL/English rules, and MOE scholarships.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Main campus', value: 'Daan District & College of Medicine / Public Health campuses, Taipei (est. 1928)' },
      { label: 'Colleges & schools', value: 'Liberal Arts, Science, Life Science, Social Sciences, Medicine, Public Health, Engineering, Bio-Resources, Management, EECS, Law' },
      { label: 'Domestic Taiwan route', value: 'GSAT Star / Individual Application & July Distribution Admission + NTU graduate entrance exams' },
      { label: 'International portal', value: 'NTU Office of International Affairs (`admissions.ntu.edu.tw`) — TOCFL or TOEFL/IELTS per track' },
    ],
    sections: [
      {
        headingEn: 'Comprehensive Taipei research colleges from EECS & Medicine to Bio-Resources',
        bodyEn:
          'Established in Taipei in 1928, National Taiwan University (NTU) spans comprehensive faculties across its main Daan District campus and downtown medical precinct: Liberal Arts, Science, Life Science, Social Sciences (plus the School of Political Science and Economics), Medicine, Public Health, Engineering (plus the Graduate School of Advanced Technology for semiconductor research), Bio-Resources & Agriculture, Management, Electrical Engineering & Computer Science (EECS), and Law.\n\nEach department publishes in NTU’s annual international admission prospectus whether its degree is taught in Chinese, English, or a bilingual mix.',
        sourceUrls: [
          'https://www.ntu.edu.tw/english/about/history.html',
          'https://www.ntu.edu.tw/english/academics/academics.html',
        ],
      },
      {
        headingEn: 'Domestic Taiwan undergraduate (GSAT & Distribution) and graduate selection',
        audience: 'domestic',
        bodyEn:
          'Domestic Taiwan high-school graduates enter NTU bachelor’s programmes via the Star Plan, GSAT-based Individual Application (portfolio + second-stage departmental screening), or July Subject Ability Test / Distribution Admission placement coordinated with NTU’s Registry Division (`reg.aca.ntu.edu.tw`).\n\nDomestic master’s and doctoral candidates apply directly to NTU graduate institutes during autumn recommendation screening or spring written entrance examinations.',
        sourceUrls: [
          'https://reg.aca.ntu.edu.tw/',
          'https://www.ntu.edu.tw/english/academics/academics.html',
        ],
      },
      {
        headingEn: 'International OIA portal, TOCFL vs English tracks & Taiwan scholarships',
        audience: 'international',
        bodyEn:
          'International degree applicants (confirm nationality and status rules under Taiwan Ministry of Education regulations before choosing between the International Student and Overseas Chinese / HK / Macao channels) apply directly online via NTU’s Office of International Affairs (`admissions.ntu.edu.tw/apply/`), choosing up to the permitted number of departments per intake.\n\nChinese-taught programmes typically require a TOCFL certificate (often Band A2/B1/B2 depending on department), whereas English-taught bachelor’s, master’s, and doctoral tracks require TOEFL iBT, IELTS, or TOEIC equivalents. Candidates can apply for NTU International Student Scholarships alongside the MOE Taiwan Scholarship (`taiwanscholarship.moe.gov.tw`) through their nearest Taipei representative office, then obtain a Resident Visa (`boca.gov.tw`) and Alien Resident Certificate (ARC) after admission; rules change frequently, so verify current requirements on official portals before acting.',
        sourceUrls: [
          'https://admissions.ntu.edu.tw/apply/',
          TAIWAN_SCHOLARSHIP_URL,
          BOCA_RESIDENT_VISA_URL,
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Chinese language test should international applicants prepare for Chinese-taught degrees at NTU?',
        answerEn:
          'Taiwan universities anchor Chinese-language proficiency requirements on SC-TOP’s Test of Chinese as a Foreign Language (TOCFL, administered in Traditional Chinese characters); check your chosen NTU department’s row on admissions.ntu.edu.tw for the exact required TOCFL band and whether any alternative certificate is accepted.',
        sourceUrls: ['https://admissions.ntu.edu.tw/apply/'],
      },
      {
        questionEn: 'Where do applicants submit the MOE Taiwan Scholarship versus NTU’s institutional scholarships?',
        answerEn:
          'NTU institutional scholarships are selected directly inside the NTU OIA online admission application, whereas the MOE Taiwan Scholarship must be lodged separately with the Taiwan embassy or representative office serving your country of citizenship.',
        sourceUrls: ['https://admissions.ntu.edu.tw/apply/', TAIWAN_SCHOLARSHIP_URL],
      },
    ],
    relatedExamSlugs: ['tocfl', 'toefl', 'ielts', 'gre', 'gmat', 'sat'],
    relatedCollegeSlugs: [
      'national-taiwan-university',
      'national-tsing-hua-university',
      'national-yang-ming-chiao-tung-university',
      'national-chengchi-university',
    ],
    relatedGuideSlugs: [
      'taiwan-moe-and-icdf-scholarships-guide',
      'tocfl-taiwan-chinese-proficiency-test-guide',
      'taiwan-university-admission-for-international-students',
    ],
    sources: [
      { label: 'National Taiwan University — History (Established 1928)', url: 'https://www.ntu.edu.tw/english/about/history.html' },
      { label: 'National Taiwan University — Colleges & Academic Units', url: 'https://www.ntu.edu.tw/english/academics/academics.html' },
      { label: 'NTU Office of Academic Affairs — Registry & Domestic Admissions (`reg.aca.ntu.edu.tw`)', url: 'https://reg.aca.ntu.edu.tw/' },
      { label: 'NTU Office of International Affairs — Apply to NTU', url: 'https://admissions.ntu.edu.tw/apply/' },
      { label: 'MOE Taiwan Scholarship & Huayu Enrichment Scholarship Portal', url: TAIWAN_SCHOLARSHIP_URL },
      { label: 'Bureau of Consular Affairs (BOCA) — Resident Visas for Foreign Students', url: BOCA_RESIDENT_VISA_URL },
    ],
    lastVerified: '2026-12-01',
    keywords: ['National Taiwan University admission', 'NTU Taipei international student OIA', 'NTU TOCFL Taiwan scholarship'],
    tags: ['east-southeast-asia-admissions', 'east-southeast-asia-universities', 'taiwan-universities-and-scholarships-in-depth'],
  },
];
