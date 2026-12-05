import type { College } from '@/lib/colleges';

/**
 * Phase 7 (East & Southeast Asia) expansion — Batch 7A.
 *
 * Adds 7 live-verified secular Asian public universities and institutes of technology,
 * each pairing with its existing dedicated admissions guide in `lib/guides.ts` and
 * unlocking 3 capital-city place pages (`china/beijing`, `taiwan/taipei`, `thailand/bangkok`):
 * - Beihang University (Beijing, China)
 * - Beijing Institute of Technology (Beijing, China)
 * - National Chengchi University (Taipei, Taiwan)
 * - National Taipei University of Technology (Taipei, Taiwan)
 * - King Mongkut’s University of Technology Thonburi (Bangkok, Thailand)
 * - Kasetsart University (Bangkok, Thailand)
 * - Hiroshima University (Higashihiroshima, Japan)
 *
 * Per `docs/COLLEGE_PROFILE_ARCHITECTURE.md` §2 and Row-252 source-matching rules,
 * `englishTaught: false` reflects each institution's primary national language of
 * instruction (Chinese, Thai, or Japanese) with a sourced `instructionNote` for
 * English-taught international tracks, and every `applyLines` / `admissionExams`
 * claim is traceable to the exact cited live HTTP 200 subpage.
 */
export const ASIA_METRO_EXPANSION_BATCH: College[] = [
  {
    id: 'beihang-university',
    slug: 'beihang-university',
    nameEn: 'Beihang University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Beijing',
    established: 1952,
    admissionExams: [],
    applicationPlatform: 'Beihang International School Online Application (`is.buaa.edu.cn`)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    instructionNote: {
      text: 'Beihang University teaches primarily in Chinese while offering designated English-taught undergraduate, master’s, and doctoral programmes through its International School.',
      sourceUrl: 'https://ev.buaa.edu.cn/Admissions.htm',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://ev.buaa.edu.cn/',
    descriptionEn:
      'Beihang University is a public research university in Beijing, China, established in 1952.',
    courses: [],
    organisation: [
      {
        name: 'School of Aeronautic Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Astronautics',
        specialization: 'engineering',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Materials Science and Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Mechanical Engineering and Automation',
        specialization: 'engineering',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Computer Science and Engineering',
        specialization: 'computing',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Cyber Science and Technology',
        specialization: 'computing',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Artificial Intelligence (Institute of Artificial Intelligence)',
        specialization: 'computing',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Mathematical Sciences',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
      {
        name: 'School of Physics',
        specialization: 'natural-sciences',
        sourceUrl: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply online for bachelor’s, master’s, doctoral, and Chinese language programmes through Beihang University’s International School (`is.buaa.edu.cn/en/`).',
        sourceUrl: 'https://is.buaa.edu.cn/en/',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://ev.buaa.edu.cn/About/History.htm',
        label: 'History of Beihang University (Founded 1952) — Beihang University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://ev.buaa.edu.cn/Schools___Colleges.htm',
        label: 'Schools & Colleges — Beihang University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://ev.buaa.edu.cn/Admissions.htm',
        label: 'International Student Programs & Admissions — Beihang University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://is.buaa.edu.cn/en/',
        label: 'International School Admissions — Beihang University',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'beijing-institute-of-technology',
    slug: 'beijing-institute-of-technology',
    nameEn: 'Beijing Institute of Technology (BIT)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'east-southeast-asia',
    country: 'china',
    city: 'Beijing',
    established: 1940,
    admissionExams: [],
    applicationPlatform: 'BIT International Student Center (`isc.bit.edu.cn`)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    instructionNote: {
      text: 'Beijing Institute of Technology delivers instruction primarily in Chinese alongside English-taught undergraduate and postgraduate programmes coordinated by the Office of International Students.',
      sourceUrl: 'https://isc.bit.edu.cn/admissionsaid/index.htm',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://english.bit.edu.cn/',
    descriptionEn:
      'Beijing Institute of Technology (BIT) is an institute of technology in Beijing, China, established in 1940.',
    courses: [],
    organisation: [
      {
        name: 'School of Aerospace Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://english.bit.edu.cn/schoolsandoffices.html',
      },
      {
        name: 'School of Mechatronical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://english.bit.edu.cn/schoolsandoffices.html',
      },
      {
        name: 'School of AI',
        specialization: 'computing',
        sourceUrl: 'https://english.bit.edu.cn/schoolsandoffices.html',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International students review BIT’s annual Undergraduate and Postgraduate International Admission Books and apply online via the Office of International Students (`isc.bit.edu.cn/admissionsaid/index.htm`).',
        sourceUrl: 'https://isc.bit.edu.cn/admissionsaid/index.htm',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://english.bit.edu.cn/ourstory.html',
        label: 'Our Story (Founded in 1940) — Beijing Institute of Technology',
        readOn: '2026-12-01',
      },
      {
        url: 'https://english.bit.edu.cn/schoolsandoffices.html',
        label: 'Schools and Offices — Beijing Institute of Technology',
        readOn: '2026-12-01',
      },
      {
        url: 'https://english.bit.edu.cn/undergraduate.html',
        label: 'Undergraduate International Admission Books — Beijing Institute of Technology',
        readOn: '2026-12-01',
      },
      {
        url: 'https://isc.bit.edu.cn/admissionsaid/index.htm',
        label: 'Office of International Students Admissions & Aid — Beijing Institute of Technology',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'national-chengchi-university',
    slug: 'national-chengchi-university',
    nameEn: 'National Chengchi University (NCCU)',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Taipei',
    established: 1927,
    admissionExams: [],
    applicationPlatform: 'NCCU International Admission Portal (`admission.nccu.edu.tw/intladmission`)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    instructionNote: {
      text: 'National Chengchi University teaches primarily in Mandarin Chinese while offering eight English-taught degree programmes across its colleges, including the International College of Innovation.',
      sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://www.nccu.edu.tw/index.php?Lang=en',
    descriptionEn:
      'National Chengchi University (NCCU) is a public research university in Taipei, Taiwan, established in 1927.',
    courses: [],
    organisation: [
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of International Affairs',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Commerce',
        specialization: 'business',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Global Banking and Finance',
        specialization: 'business',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Communication',
        specialization: 'media-communication',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Foreign Languages',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Informatics',
        specialization: 'computing',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'College of Education',
        specialization: 'education',
        sourceUrl: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
      },
      {
        name: 'International College of Innovation',
        specialization: 'social-sciences',
        sourceUrl: 'https://ici.nccu.edu.tw/eng/PageDoc?fid=14358',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International degree-seeking applicants review NCCU’s February and September intake Admission Brochures and apply online through the Office of International Cooperation (`admission.nccu.edu.tw/intladmission`).',
        sourceUrl: 'https://admission.nccu.edu.tw/intladmission',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.nccu.edu.tw/p/426-1000-5.php?Lang=en',
        label: 'Introduction to NCCU (Founded 1927; 12 Colleges & 8 English-Taught Programs) — National Chengchi University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://admission.nccu.edu.tw/intladmission',
        label: 'Application for International Students (Office of International Cooperation) — NCCU',
        readOn: '2026-12-01',
      },
      {
        url: 'https://ici.nccu.edu.tw/eng/PageDoc?fid=14358',
        label: 'International College of Innovation — National Chengchi University',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'national-taipei-university-of-technology',
    slug: 'national-taipei-university-of-technology',
    nameEn: 'National Taipei University of Technology (Taipei Tech)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Taipei',
    established: 1912,
    admissionExams: [],
    applicationPlatform: 'Taipei Tech Office of International Affairs (`oia.ntut.edu.tw`)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    instructionNote: {
      text: 'Taipei Tech delivers most undergraduate and graduate instruction in Mandarin Chinese alongside international master’s and doctoral programmes in engineering and EECS.',
      sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://www-en.ntut.edu.tw/',
    descriptionEn:
      'National Taipei University of Technology (Taipei Tech) is an institute of technology in Taipei, Taiwan, established in 1912.',
    courses: [],
    organisation: [
      {
        name: 'College of Mechanical & Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'College of Electrical Engineering & Computer Science',
        specialization: 'computing',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'College of Management',
        specialization: 'business',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'College of Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'College of Humanities & Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
      {
        name: 'Innovation Frontier Institute of Research for Science and Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'Prospective international degree students review admission guidelines and apply online through Taipei Tech’s Office of International Affairs (`oia.ntut.edu.tw/p/412-1032-13828.php?Lang=en`).',
        sourceUrl: 'https://oia.ntut.edu.tw/p/412-1032-13828.php?Lang=en',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www-en.ntut.edu.tw/p/404-1006-36974.php?Lang=en',
        label: 'History & Timeline (Since 1912) — National Taipei University of Technology',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www-en.ntut.edu.tw/p/404-1006-65277.php?Lang=en',
        label: 'Colleges & International Graduate Programs — National Taipei University of Technology',
        readOn: '2026-12-01',
      },
      {
        url: 'https://oia.ntut.edu.tw/p/412-1032-13828.php?Lang=en',
        label: 'Admissions for International Students — Taipei Tech Office of International Affairs',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'kmutt',
    slug: 'kmutt',
    nameEn: 'King Mongkut’s University of Technology Thonburi (KMUTT)',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    region: 'east-southeast-asia',
    country: 'thailand',
    city: 'Bangkok',
    established: 1960,
    admissionExams: [],
    applicationPlatform: 'KMUTT Admissions (`join.kmutt.ac.th/en` & `kmutt.ac.th/en/apply/`)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: false,
    instructionNote: {
      text: 'KMUTT teaches across Thai-medium and dedicated international English-medium degree tracks spanning engineering, architecture/design, computing, and science.',
      sourceUrl: 'https://www.kmutt.ac.th/en/apply/',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://www.kmutt.ac.th/en/',
    descriptionEn:
      'King Mongkut’s University of Technology Thonburi (KMUTT) is an institute of technology in Bangkok, Thailand, established in 1960.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'Institute of Field Robotics (FIBO)',
        specialization: 'engineering',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'School of Information Technology (SIT)',
        specialization: 'computing',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'School of Architecture and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'School of Energy, Environment and Materials',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'School of Bioresources and Technology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'Faculty of Industrial Education and Technology',
        specialization: 'education',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'School of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
      {
        name: 'GMI School of Management and Innovation',
        specialization: 'business',
        sourceUrl: 'https://www.kmutt.ac.th/en/education/curriculum/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'all',
        text: 'Prospective Thai undergraduate and graduate students select their admission round and apply online via KMUTT’s Apply portal (`kmutt.ac.th/en/apply/` / `join.kmutt.ac.th/en`).',
        sourceUrl: 'https://www.kmutt.ac.th/en/apply/',
        readOn: '2026-12-01',
      },
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants review bachelor’s, master’s, and doctoral entry schedules and apply through KMUTT’s international admissions channel linked on `kmutt.ac.th/en/apply/`.',
        sourceUrl: 'https://www.kmutt.ac.th/en/apply/',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.kmutt.ac.th/en/about-kmutt/history/',
        label: 'History of KMUTT (Founded February 4, 1960) — KMUTT',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.kmutt.ac.th/en/education/curriculum/',
        label: 'Faculties, Schools & Curriculum — KMUTT',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.kmutt.ac.th/en/apply/',
        label: 'Apply to KMUTT — KMUTT',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'kasetsart-university',
    slug: 'kasetsart-university',
    nameEn: 'Kasetsart University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'thailand',
    city: 'Bangkok',
    admissionExams: [],
    applicationPlatform: 'Kasetsart University International College (`kuic.ku.ac.th/admission/`) & Faculty Admissions',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    instructionNote: {
      text: 'The majority of programmes at Kasetsart University are taught in Thai, while all classes in KU’s designated International/English Language degree programmes (bachelor’s, master’s, and doctoral) and KUIC are taught in English.',
      sourceUrl: 'https://www.ku.ac.th/en/undergraduate-degree-program',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://www.ku.ac.th/en',
    descriptionEn:
      'Kasetsart University is a public research university in Bangkok, Thailand.',
    courses: [],
    organisation: [
      {
        name: 'Faculty of Agriculture',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Forestry',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Fisheries',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Agro-Industry',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Environment',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Veterinary Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Social Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Architecture',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
      {
        name: 'Faculty of Education',
        specialization: 'education',
        sourceUrl: 'https://www.ku.ac.th/en/phone-number',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'International applicants apply to Kasetsart University’s English-language degree programmes (typically due approximately three months before the August–December or January–May semester) and through Kasetsart University International College (`kuic.ku.ac.th/admission/`).',
        sourceUrl: 'https://www.ku.ac.th/en/undergraduate-degree-program',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.ku.ac.th/en/history-ku',
        label: 'History of Kasetsart University — Kasetsart University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ku.ac.th/en/phone-number',
        label: 'Faculties and Offices Directory — Kasetsart University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.ku.ac.th/en/undergraduate-degree-program',
        label: 'International Undergraduate Degree Programs & Calendar — Kasetsart University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://kuic.ku.ac.th/admission/',
        label: 'KUIC Admission — Kasetsart University International College',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
  {
    id: 'hiroshima-university',
    slug: 'hiroshima-university',
    nameEn: 'Hiroshima University',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'japan',
    city: 'Higashihiroshima',
    admissionExams: [],
    applicationPlatform: 'Hiroshima University Admissions (`hiroshima-u.ac.jp/en/nyugaku`)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: false,
    instructionNote: {
      text: 'Hiroshima University teaches primarily in Japanese while offering the English-medium Integrated Global Studies (IGS) undergraduate track and designated English-medium graduate programmes.',
      sourceUrl: 'https://www.hiroshima-u.ac.jp/en/nyugaku',
      readOn: '2026-12-01',
    },
    websiteUrl: 'https://www.hiroshima-u.ac.jp/en',
    descriptionEn:
      'Hiroshima University is a public research university in Higashihiroshima, Japan.',
    courses: [],
    organisation: [
      {
        name: 'School of Integrated Arts and Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Letters',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Education',
        specialization: 'education',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Law',
        specialization: 'law',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Medicine',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Dentistry',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Pharmaceutical Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Applied Biological Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
      {
        name: 'School of Informatics and Data Science',
        specialization: 'computing',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/schools',
      },
    ],
    applyLines: [
      {
        audience: 'international',
        level: 'all',
        text: 'Applicants educated outside Japan consult the Hiroshima University International Admissions Office (HU-IAO) and school-specific guidelines on `hiroshima-u.ac.jp/en/nyugaku` before submitting undergraduate or graduate applications.',
        sourceUrl: 'https://www.hiroshima-u.ac.jp/en/nyugaku',
        readOn: '2026-12-01',
      },
    ],
    sources: [
      {
        url: 'https://www.hiroshima-u.ac.jp/en/schools',
        label: 'Schools and Graduate Schools — Hiroshima University',
        readOn: '2026-12-01',
      },
      {
        url: 'https://www.hiroshima-u.ac.jp/en/nyugaku',
        label: 'Admissions & International Admissions Office (HU-IAO) — Hiroshima University',
        readOn: '2026-12-01',
      },
    ],
    lastVerified: '2026-12-01',
  },
];
