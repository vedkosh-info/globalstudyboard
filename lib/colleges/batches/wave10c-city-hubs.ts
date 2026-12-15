import type { College } from '@/lib/colleges';

/**
 * Wave 10C — Peer-Destination City-Hub Unlockers Across 5 Peer Regions
 * (12 secular categorized College profiles -> unlocks 6 new regional city directories:
 * 268 -> 274 published place pages):
 *
 *   - USA (1 new city hub — Rochester, New York):
 *       1. Rochester Institute of Technology (RIT)
 *       2. Monroe Community College (MCC)
 *   - Europe (2 new city hubs — Rotterdam & Utrecht, Netherlands):
 *       3. Rotterdam University of Applied Sciences
 *       4. Codarts Rotterdam
 *       5. HU University of Applied Sciences Utrecht
 *       6. HKU University of the Arts Utrecht
 *   - East & Southeast Asia (1 new city hub — Kaohsiung, Taiwan):
 *       7. National Kaohsiung University of Science and Technology (NKUST)
 *       8. National University of Kaohsiung (NUK)
 *   - Russia & CIS (1 new city hub — Samarkand, Uzbekistan):
 *       9. Samarkand State University
 *      10. Samarkand Institute of Economics and Service
 *   - Middle East (1 new city hub — Manama, Bahrain):
 *      11. Arabian Gulf University (AGU)
 *      12. Euro University of Bahrain (EUB)
 *
 * Every fact, verbatim academic unit, instruction note, admission exam, and application
 * route was verified directly against live HTTP 200 official institutional subpages on 2026-12-06.
 * Thin SPA shells (e.g. srmus.ac.in), merger-halted campuses (chu.edu.tw), and anti-bot/PoW
 * portals were strictly withheld per Rule A and behavioural guidelines.
 */
export const WAVE10C_CITY_HUBS_BATCH: College[] = [
  // ─────────────────── USA (2 -> unlocks Rochester, New York) ───────────────────
  {
    id: 'rochester-institute-of-technology',
    slug: 'rochester-institute-of-technology',
    nameEn: 'Rochester Institute of Technology',
    type: 'private-university',
    category: 'private-research-university',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Rochester',
    admissionExams: [
      'SAT (optional for undergraduate admission)',
      'ACT (optional for undergraduate admission)',
      'TOEFL iBT (international applicants whose first language is not English)',
      'IELTS (international applicants whose first language is not English)',
      'PTE Academic (international applicants)',
      'Duolingo English Test (international applicants)',
      'GRE (selected graduate programs)',
    ],
    applicationPlatform: 'Common Application or RIT Online Application (rit.edu/admissions/apply)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.rit.edu/about-rit',
    descriptionEn: 'Rochester Institute of Technology is a private research university in Rochester, New York, USA.',
    courses: [],
    instructionNote: {
      text: 'At 1 Lomb Memorial Drive in Rochester, New York, RIT teaches English-medium bachelor’s, master’s, and doctoral programs across nine colleges and two degree-granting units (including the federally supported National Technical Institute for the Deaf with American Sign Language and access services), integrating paid full-time cooperative education blocks across most majors.',
      sourceUrl: 'https://www.rit.edu/colleges',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'College of Art and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'Saunders College of Business',
        specialization: 'business',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'Golisano College of Computing and Information Sciences',
        specialization: 'computing',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'Kate Gleason College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'College of Engineering Technology',
        specialization: 'engineering',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'College of Health Sciences and Technology',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'College of Liberal Arts',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'National Technical Institute for the Deaf',
        specialization: 'education',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'Golisano Institute for Sustainability',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
      {
        name: 'School of Individualized Study',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.rit.edu/colleges',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'U.S. first-year and transfer applicants submit the Common Application or RIT Application under Early Decision, Early Action, or Regular Decision with test-optional SAT/ACT review, major-specific portfolios where required, and FAFSA aid filing.',
        sourceUrl: 'https://www.rit.edu/admissions/first-year-application',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International undergraduate and graduate applicants apply via the Common Application or RIT portal with certified transcripts, English proficiency scores (TOEFL, IELTS, PTE Academic, or Duolingo English Test unless exempt), and financial documentation for SEVIS Form I-20 issuance.',
        sourceUrl: 'https://www.rit.edu/admissions/international',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.rit.edu/about-rit',
        label: 'About RIT — Rochester Institute of Technology',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.rit.edu/colleges',
        label: 'Nine Colleges and Two Degree-Granting Units — Rochester Institute of Technology',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.rit.edu/cooperative-education',
        label: 'Cooperative Education and Paid Co-op Blocks — Rochester Institute of Technology',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.rit.edu/admissions/first-year-application',
        label: 'First-Year Undergraduate Application — Rochester Institute of Technology',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.rit.edu/admissions/international',
        label: 'International Student Admissions & English Proficiency — Rochester Institute of Technology',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.rit.edu/admissions/apply',
        label: 'Undergraduate & Graduate Application Pathways — Rochester Institute of Technology',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'monroe-community-college',
    slug: 'monroe-community-college',
    nameEn: 'Monroe Community College',
    type: 'community-college',
    category: 'community-college',
    region: 'usa',
    country: 'usa',
    state: 'New York',
    city: 'Rochester',
    admissionExams: [
      'ACCUPLACER (course placement where required; SAT/ACT not required for admission)',
      'TOEFL iBT (incoming F-1 international applicants where required)',
      'IELTS (incoming F-1 international applicants where required)',
    ],
    applicationPlatform: 'Free Online SUNY Application (selecting Monroe Community College — $0 application fee, no essay)',
    programLevels: ['associate'],
    englishTaught: true,
    websiteUrl: 'https://www.monroecc.edu/academics/index.html',
    descriptionEn: 'Monroe Community College is a community college in Rochester, New York, USA.',
    courses: [],
    instructionNote: {
      text: 'A State University of New York (SUNY) community college operating the Brighton Campus (1000 East Henrietta Road), Downtown Campus (321 State Street), Advanced Technology Center, and Public Safety Training Facility in Rochester, MCC teaches English-medium associate transfer degrees, career certificates, and microcredentials.',
      sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Applied Sciences & Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Arts & Humanities',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Business & Entrepreneurial Studies',
        specialization: 'business',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Community Engagement & Development',
        specialization: 'education',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Health Sciences & Physical Wellness',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Science, Technology, Engineering & Math (STEM)',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
      {
        name: 'Social Sciences & Global Studies',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'U.S. first-time, transfer, and adult students apply free ($0 fee, no personal essay, and no SAT/ACT requirement) via the online SUNY Application selecting Monroe Community College (Federal School Code 002872, NY TAP Code 2180).',
        sourceUrl: 'https://www.monroecc.edu/admissions/how-to-apply/index.html',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Prospective F-1 international students apply for full-time associate degree study and coordinate academic transcripts, English readiness, mandatory health insurance, and SEVIS Form I-20 documentation with MCC International Student Services on the Brighton Campus.',
        sourceUrl: 'https://www.monroecc.edu/student-services/international/index.html',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.monroecc.edu/academics/index.html',
        label: 'Academics Overview — Monroe Community College (SUNY, Rochester NY)',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.monroecc.edu/academics/areas-of-interest/index.html',
        label: 'Seven Academic Areas of Interest / Schools — Monroe Community College',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.monroecc.edu/admissions/how-to-apply/index.html',
        label: 'How to Apply ($0 SUNY Application, No Essay, No SAT/ACT) — Monroe Community College',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.monroecc.edu/student-services/international/index.html',
        label: 'International Student Services (F-1 Status & Form I-20 Support) — Monroe Community College',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.monroecc.edu/student-services/student-accounts/tuition-and-fees.html',
        label: 'Tuition, SUNY Refund Schedule & FAFSA/TAP Codes (002872 / 2180) — Monroe Community College',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── EUROPE (4 -> unlocks Rotterdam & Utrecht, Netherlands) ───────────────────
  {
    id: 'rotterdam-university-of-applied-sciences',
    slug: 'rotterdam-university-of-applied-sciences',
    nameEn: 'Rotterdam University of Applied Sciences',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Rotterdam',
    admissionExams: [
      'IELTS (6.0 overall minimum at an in-person test centre for English-taught Bachelor’s)',
      'TOEFL iBT (in-centre 80 / 4.0 scale per RUAS Bachelor table; home editions not accepted)',
      'C1 Advanced (Cambridge English — minimum 169 at an in-person test centre)',
    ],
    applicationPlatform: 'Studielink followed by Rotterdam UAS OSIRIS Application (rotterdamuas.com)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.rotterdamuas.com/about/',
    descriptionEn: 'Rotterdam University of Applied Sciences is a public university in Rotterdam, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Hogeschool Rotterdam (Rotterdam University of Applied Sciences) teaches Dutch-medium HBO programmes alongside English-taught Bachelor’s, Fast-Track 3-year Bachelor’s, Pre-Master’s, and Master’s degrees (notably at Rotterdam Business School, Willem de Kooning Academy, and Piet Zwart Institute).',
      sourceUrl: 'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Rotterdam Business School',
        specialization: 'business',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'Rotterdam Mainport Institute',
        specialization: 'engineering',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Built Environment',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Communication, Media and Information Technology',
        specialization: 'computing',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Education (Teacher Training)',
        specialization: 'education',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Engineering and Applied Science',
        specialization: 'engineering',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Health Care Studies',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'School of Social Work',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
      {
        name: 'Willem de Kooning Academy',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.rotterdamuas.com/about/organisation/schools/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Dutch HAVO, VWO, and MBO-4 holders plus EU/EEA nationals register via Studielink (by 31 July for general RUAS programmes) and complete document verification in OSIRIS Application.',
        sourceUrl: 'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-EU/EEA visa-requiring applicants apply via Studielink by 1 April, upload Nuffic-equivalent diplomas and test-centre English scores in OSIRIS Application, complete the mandatory online Study Programme Check interview, and arrange MVV/VVR sponsorship through Student Support.',
        sourceUrl: 'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.rotterdamuas.com/about/',
        label: 'About Rotterdam University of Applied Sciences',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.rotterdamuas.com/about/organisation/schools/',
        label: 'Nine Academic Schools (Including Rotterdam Business School & Willem de Kooning Academy) — Rotterdam UAS',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/enrolment/admission-requirements/bachelors/',
        label: 'Bachelor Admission & In-Centre English Proficiency Requirements — Rotterdam UAS',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/enrolment/application-procedures/',
        label: 'Studielink, OSIRIS Application, Deadlines (1 April Non-EU / 31 July EU) & MVV/VVR Procedure — Rotterdam UAS',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.rotterdamuas.com/study-information/finance/tuition-fee/',
        label: 'Tuition Fees and Rotterdam Student Living Costs — Rotterdam UAS',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'codarts-rotterdam',
    slug: 'codarts-rotterdam',
    nameEn: 'Codarts Rotterdam',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'netherlands',
    city: 'Rotterdam',
    admissionExams: [
      'IELTS (programme-specific English requirement alongside conservatoire auditions)',
      'TOEFL iBT (programme-specific English requirement alongside conservatoire auditions)',
    ],
    applicationPlatform: 'Studielink followed by Codarts Audition & Portfolio Assessment (codarts.nl)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.codarts.nl/en/about-codarts/organisation/',
    descriptionEn: 'Codarts Rotterdam is a specialist school in Rotterdam, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Based at Kruisplein 26 in central Rotterdam, Codarts University of the Arts teaches English-medium international conservatoire Bachelor’s and Master’s programmes in Classical Music, Jazz, Pop, Global Musics, Dance, Circus Arts, Choreography, and Arts Therapies alongside Dutch-taught Dance in Education, Music in Education, and Music Theatre tracks.',
      sourceUrl: 'https://www.codarts.nl/en/education/bachelors/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Classical Music, Jazz, Pop & Global Musics (Rotterdam Conservatoire)',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.codarts.nl/en/education/bachelors/',
      },
      {
        name: 'Dance, Circus Arts & Music Theatre',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.codarts.nl/en/education/bachelors/',
      },
      {
        name: 'Dance in Education & Music in Education',
        specialization: 'education',
        sourceUrl: 'https://www.codarts.nl/en/education/bachelors/',
      },
      {
        name: 'Master of Music, Master Choreography & Master of Arts Therapies',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.codarts.nl/en/education/masters/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Dutch and EU/EEA candidates register via Studielink (using DigiD where resident in the Netherlands) and complete artistic auditions, physical/medical screenings (for Dance and Circus), and statutory tuition setup.',
        sourceUrl: 'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-EU/EEA applicants register in Studielink without DigiD, pass multi-round artistic auditions and secondary/bachelor diploma checks, pay institutional tuition, and complete Dutch IND student residence permit steps through Codarts.',
        sourceUrl: 'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.codarts.nl/en/about-codarts/organisation/',
        label: 'Organisation & Governance (Kruisplein 26, Rotterdam) — Codarts Rotterdam',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.codarts.nl/en/education/bachelors/',
        label: 'Bachelor Programmes (Music, Dance, Circus, Education & RASL Dual Degree) — Codarts Rotterdam',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.codarts.nl/en/education/masters/',
        label: 'Master Programmes (Master of Music, Master Choreography & Master of Arts Therapies) — Codarts Rotterdam',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.codarts.nl/en/practical-matters/practical/register-studielink/',
        label: 'Registering via Studielink — Codarts Rotterdam',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.codarts.nl/en/practical-matters/practical/tuition-fee/',
        label: 'Statutory & Institutional Tuition and Course Fees — Codarts Rotterdam',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'hu-university-of-applied-sciences-utrecht',
    slug: 'hu-university-of-applied-sciences-utrecht',
    nameEn: 'HU University of Applied Sciences Utrecht',
    type: 'public-university',
    category: 'public-university',
    region: 'europe',
    country: 'netherlands',
    city: 'Utrecht',
    admissionExams: [
      'IELTS (programme-specific English requirement for English-taught Bachelor’s & Master’s)',
      'TOEFL iBT (programme-specific English requirement for English-taught Bachelor’s & Master’s)',
      'C1 Advanced (Cambridge English — accepted proficiency option; NT2-II / CNaVT B2–C1 for Dutch-taught tracks)',
    ],
    applicationPlatform: 'Studielink followed by HU OSIRIS Application (internationalhu.com)',
    programLevels: ['bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.internationalhu.com/about-hu',
    descriptionEn: 'HU University of Applied Sciences Utrecht is a public university in Utrecht, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Located at Utrecht Science Park, Hogeschool Utrecht (HU University of Applied Sciences Utrecht) serves 35,000+ learners across Dutch-medium HBO degrees (requiring NT2-II or CNaVT B2/C1) and full-English international Bachelor’s and Master’s programmes including Creative Business, International Business, Data-Driven Design, Next-Level Engineering, Sustainable Business Transition, and Teacher Education.',
      sourceUrl: 'https://www.internationalhu.com/admissions-master',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Creative Business & Media Programmes',
        specialization: 'media-communication',
        sourceUrl: 'https://www.internationalhu.com/admissions-bachelor',
      },
      {
        name: 'Sustainable Business Transition & International Business',
        specialization: 'business',
        sourceUrl: 'https://www.internationalhu.com/admissions-master',
      },
      {
        name: 'Data-Driven Design',
        specialization: 'computing',
        sourceUrl: 'https://www.internationalhu.com/admissions-master',
      },
      {
        name: 'Next-Level Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.internationalhu.com/admissions-master',
      },
      {
        name: 'Teacher Education in English, French & German',
        specialization: 'education',
        sourceUrl: 'https://www.internationalhu.com/admissions-master',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applicants living in the Netherlands (1 May Studielink deadline; 15 January for numerus fixus) and EU/EEA applicants living abroad (1 August Studielink deadline) apply via Studielink, upload diplomas in OSIRIS Application, and complete HU’s Programme Selection Check.',
        sourceUrl: 'https://www.internationalhu.com/admissions-bachelor',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Non-EU/EEA applicants requiring HU visa/MVV services submit Studielink requests by 31 May for September start (31 October for February start), upload PDFs in OSIRIS Application by 15 June (15 November for February), and complete the mandatory Programme Selection Check or Master matching.',
        sourceUrl: 'https://www.internationalhu.com/admissions-bachelor',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.internationalhu.com/about-hu',
        label: 'About HU University of Applied Sciences Utrecht (Utrecht Science Park)',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.internationalhu.com/admissions-bachelor',
        label: 'Admissions Bachelor (8-Step Studielink & OSIRIS Process and Non-EU/EU Deadlines) — HU Utrecht',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.internationalhu.com/admissions-master',
        label: 'Admissions Master (English Master Programmes, NT2/CNaVT Dutch Rules & Matching) — HU Utrecht',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.internationalhu.com/fees-and-scholarships',
        label: 'Tuition Fees, Living Costs, NL Scholarship (€5,000) & HU Talent Scholarship — HU Utrecht',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'hku-university-of-the-arts-utrecht',
    slug: 'hku-university-of-the-arts-utrecht',
    nameEn: 'HKU University of the Arts Utrecht',
    type: 'research-university',
    category: 'specialist-school',
    control: 'public',
    region: 'europe',
    country: 'netherlands',
    city: 'Utrecht',
    admissionExams: [
      'IELTS (minimum English language proficiency per Dutch Code of Conduct for English-taught HKU programmes, alongside portfolio/audition)',
      'TOEFL iBT (accepted English proficiency equivalent alongside HKU portfolio/audition)',
    ],
    applicationPlatform: 'Studielink & HKU Programme Admission / Portfolio Procedure (hku.nl)',
    programLevels: ['associate', 'bachelors', 'masters'],
    englishTaught: true,
    websiteUrl: 'https://www.hku.nl/en/about-hku',
    descriptionEn: 'HKU University of the Arts Utrecht is a specialist school in Utrecht, Netherlands.',
    courses: [],
    instructionNote: {
      text: 'Organised across nine specialist schools in Utrecht, HKU teaches English-medium and Dutch-medium Associate Degree, Bachelor’s, Pre-Master’s, and Master’s programmes across Fine Art, Design, Games and Interaction, Media, Music and Technology, Theatre, Utrechts Conservatorium, Art and Economics, and Creative Transformation.',
      sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'HKU Fine Art',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Games and Interaction',
        specialization: 'computing',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Art and Economics',
        specialization: 'media-communication',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Media',
        specialization: 'media-communication',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Music and Technology',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Theatre',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Utrechts Conservatorium',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
      {
        name: 'HKU Creative Transformation',
        specialization: 'education',
        sourceUrl: 'https://www.hku.nl/en/about-hku/organisation',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Applications for 2027–2028 open on 1 October 2026 via Studielink; candidates submitting before 15 January 2027 secure a place in HKU’s portfolio, home-assignment, or conservatoire audition selection procedure (later files are assessed only while places remain).',
        sourceUrl: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International applicants apply before 15 January 2027, complete school-specific portfolio or audition rounds, verify prior diplomas and English proficiency under the Dutch Code of Conduct, and coordinate IND residence permits and optional NL Scholarship applications through HKU.',
        sourceUrl: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/international',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.hku.nl/en/about-hku',
        label: 'About HKU University of the Arts Utrecht',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.hku.nl/en/about-hku/organisation',
        label: 'Organisational Structure & Nine Schools — HKU University of the Arts Utrecht',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/all-programmes?contenttype=0',
        label: 'All Associate, Bachelor, Pre-Master & Master Programmes — HKU University of the Arts Utrecht',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/application-and-admission',
        label: 'Application and Admission (1 October Opening & 15 January Priority Deadline) — HKU Utrecht',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.hku.nl/en/study-at-hku/explore-and-apply/international',
        label: 'International at HKU & Dutch Code of Conduct Language/IND Compliance — HKU Utrecht',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── EAST & SOUTHEAST ASIA (2 -> unlocks Kaohsiung, Taiwan) ───────────────────
  {
    id: 'national-kaohsiung-university-of-science-and-technology',
    slug: 'national-kaohsiung-university-of-science-and-technology',
    nameEn: 'National Kaohsiung University of Science and Technology',
    type: 'institute-of-technology',
    category: 'institute-of-technology',
    control: 'public',
    established: 2018,
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Kaohsiung',
    admissionExams: [
      'TOCFL (Mandarin-taught degree tracks)',
      'TOEFL iBT (English-medium EMI degree tracks)',
      'IELTS (English-medium EMI degree tracks)',
      'TOEIC (accepted English proficiency option per OIA brochure)',
    ],
    applicationPlatform: 'NKUST Office of International Affairs Online Admission System (oia.nkust.edu.tw)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://eng.nkust.edu.tw/p/404-1131-36828.php?Lang=en',
    descriptionEn:
      'National Kaohsiung University of Science and Technology is an institute of technology in Kaohsiung, Taiwan, established in 2018.',
    courses: [],
    instructionNote: {
      text: 'Formed on 1 February 2018 through the merger of three national technological and marine universities across five Kaohsiung campuses (Jiangong, Yanchao, First, Nanzih, and Cijin), NKUST offers Mandarin-medium degrees alongside English-as-a-Medium-of-Instruction (EMI) undergraduate, Master’s, and Ph.D. courses.',
      sourceUrl: 'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Intelligence Mechanical and Electrical Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Electrical Engineering and Computer Science (EECS)',
        specialization: 'computing',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Maritime',
        specialization: 'engineering',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Hydrosphere Science',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'Business Intelligence School',
        specialization: 'business',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Management',
        specialization: 'business',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Marine Commerce',
        specialization: 'business',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Innovation and Design',
        specialization: 'architecture-design',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of Foreign Languages',
        specialization: 'arts-humanities',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
      {
        name: 'College of General Education',
        specialization: 'education',
        sourceUrl: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Taiwanese technological/vocational and general senior-secondary graduates enter NKUST through Taiwan’s national TVE Joint College Entrance Examination and domestic bachelor’s, master’s, and doctoral selection channels.',
        sourceUrl: 'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International degree and Overseas Compatriot applicants apply via NKUST’s Office of International Affairs for Fall or Spring intake with authenticated transcripts, TOCFL or TOEFL/IELTS/TOEIC certificates, financial proof, and post-offer Resident Visa / ARC and freshman health-check onboarding.',
        sourceUrl: 'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://eng.nkust.edu.tw/p/404-1131-36828.php?Lang=en',
        label: 'Briefing of NKUST (2018 Three-University Merger & Five Kaohsiung Campuses) — NKUST',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eng.nkust.edu.tw/p/404-1131-37221.php?Lang=en',
        label: 'Colleges & Departments — National Kaohsiung University of Science and Technology',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eng.nkust.edu.tw/p/412-1131-6244.php?Lang=en',
        label: 'Admissions, Tuition & Scholarships Portal — National Kaohsiung University of Science and Technology',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://oia.nkust.edu.tw/en/unit-4-319-22.html',
        label: 'International Degree Students, EMI Courses, Scholarships & ARC/Visa Guide — NKUST OIA',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'national-university-of-kaohsiung',
    slug: 'national-university-of-kaohsiung',
    nameEn: 'National University of Kaohsiung',
    type: 'public-university',
    category: 'public-research-university',
    region: 'east-southeast-asia',
    country: 'taiwan',
    city: 'Kaohsiung',
    admissionExams: [
      'TOCFL (Mandarin-taught degree programmes and International Foundation progression)',
      'TOEFL iBT (English-taught degree tracks including IMBA and selected STEM graduate tracks)',
      'IELTS (English-taught degree tracks)',
      'TOEIC (accepted English proficiency option per NUK admission guidelines)',
    ],
    applicationPlatform: 'NUK International Student Admissions Portal (dia.nuk.edu.tw / interadmission.nuk.edu.tw)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
    descriptionEn: 'National University of Kaohsiung is a public research university in Kaohsiung, Taiwan.',
    courses: [],
    instructionNote: {
      text: 'Located in Nanzih District, Kaohsiung, National University of Kaohsiung delivers Mandarin-medium undergraduate and graduate degrees alongside English-taught tracks (including the International Master of Business Administration) and the International Foundation Programme.',
      sourceUrl: 'https://dia.nuk.edu.tw/?Lang=en',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'College of Humanities and Social Sciences',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
      },
      {
        name: 'College of Management',
        specialization: 'business',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
      },
      {
        name: 'College of Science',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
      },
      {
        name: 'College of Engineering',
        specialization: 'engineering',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Taiwanese high-school and graduate applicants enter NUK’s five colleges through Taiwan’s GSAT/AST national undergraduate distribution channels and NUK’s master’s and doctoral examinations.',
        sourceUrl: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International degree, International Foundation Programme, and Overseas Chinese/Hong Kong/Macau applicants apply via NUK’s Division of International Affairs across Fall and Spring admission windows with authenticated diplomas, TOCFL or TOEFL/IELTS/TOEIC scores, and Resident Visa / ARC documents.',
        sourceUrl: 'https://dia.nuk.edu.tw/?Lang=en',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.nuk.edu.tw/p/412-1000-221.php?Lang=en',
        label: 'Academics & Five Colleges (Humanities/Social Sciences, Law, Management, Science & Engineering) — NUK',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.nuk.edu.tw/p/412-1000-220.php?Lang=en',
        label: 'University Administration & Nanzih District Campus — National University of Kaohsiung',
        readOn: '2026-12-06',
      },
      {
        url: 'https://dia.nuk.edu.tw/?Lang=en',
        label: 'Division of International Affairs (Fall/Spring International Degree & Foundation Admissions) — NUK',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://interadmission.nuk.edu.tw/index.php',
        label: 'Online International Student Admissions Portal — National University of Kaohsiung',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── RUSSIA & CIS (2 -> unlocks Samarkand, Uzbekistan) ───────────────────
  {
    id: 'samarkand-state-university',
    slug: 'samarkand-state-university',
    nameEn: 'Samarkand State University',
    type: 'public-university',
    category: 'public-research-university',
    established: 1927,
    region: 'russia',
    country: 'uzbekistan',
    city: 'Samarkand',
    admissionExams: [
      'IELTS (recognised foreign-language certificate for Master’s and international English-medium tracks)',
      'TOEFL iBT (recognised foreign-language certificate for Master’s and international tracks)',
    ],
    applicationPlatform: 'Uzbekistan State Admission Portal & SamSU Center of International Education Programs (samdu.uz)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://www.samdu.uz/en/pages/university',
    descriptionEn:
      'Samarkand State University is a public research university in Samarkand, Uzbekistan, established in 1927.',
    courses: [],
    instructionNote: {
      text: 'At University Boulevard 15 in Samarkand, Samarkand State University named after Sharof Rashidov delivers Uzbek- and Russian-medium undergraduate, master’s, and PhD/DSc programmes alongside English-medium international and joint-degree tracks through its Center of International Education Programs and Preparatory Center.',
      sourceUrl: 'https://www.samdu.uz/en/pages/university',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Institute of Artificial Intelligence and Digital Technologies & Faculty of Telecommunications and Computer Engineering',
        specialization: 'computing',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Engineering Physics Institute & SamSU Institute of Nuclear Technologies',
        specialization: 'engineering',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Institute of Biochemistry of SamSU',
        specialization: 'natural-sciences',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Institute of Agrobiotechnologies and Food Safety of SamSU & Faculty of Geography and Ecology',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Mathematical Faculty',
        specialization: 'mathematics',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Faculty of Law',
        specialization: 'law',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'Institute of Human Resources and Neighborhood Development Management & Faculty of Psychology and Social-Political Sciences',
        specialization: 'social-sciences',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
      {
        name: 'SamSU Institute of Languages and Culture of the Peoples of Central Asia & Faculty of History',
        specialization: 'arts-humanities',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Citizens of Uzbekistan apply for state-grant and paid-contract Bachelor’s seats via Uzbekistan’s national test quotas, and apply to 50 Master’s specialisations with bachelor’s diplomas and required national/international language certificates.',
        sourceUrl: 'https://www.samdu.uz/en/pages/university',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign citizens apply through SamSU’s Department of International Cooperation / Center of International Education Programs on an interview and credential-verification basis (with Preparatory Center language pathways where needed) and complete Uzbek study-visa and temporary residence registration.',
        sourceUrl: 'https://www.samdu.uz/en/pages/university_structure',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.samdu.uz/en/pages/university',
        label: 'About Samarkand State University named after Sharof Rashidov (Founded 1927, 72 Programs & 60+ PhD/DSc Tracks)',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.samdu.uz/en/pages/university_structure',
        label: 'University Structure: Institutes, Faculties & Center of International Education Programs — SamSU',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'samarkand-institute-of-economics-and-service',
    slug: 'samarkand-institute-of-economics-and-service',
    nameEn: 'Samarkand Institute of Economics and Service',
    type: 'public-university',
    category: 'public-university',
    established: 1931,
    region: 'russia',
    country: 'uzbekistan',
    city: 'Samarkand',
    admissionExams: [
      'IELTS (recognised foreign-language certificate for Master’s admission and foreign-language-taught subjects)',
      'TOEFL iBT (recognised foreign-language certificate for Master’s and joint-programme tracks)',
    ],
    applicationPlatform: 'Uzbekistan National Admission System & SamISI Foreign Student Interview Admission (sies.uz)',
    programLevels: ['bachelors', 'masters', 'phd'],
    englishTaught: true,
    websiteUrl: 'https://sies.uz/en/structure/institute/history-of-institute',
    descriptionEn:
      'Samarkand Institute of Economics and Service is a public university in Samarkand, Uzbekistan, established in 1931.',
    courses: [],
    instructionNote: {
      text: 'At 9 Amir Temur Street in Samarkand, SamISI trains specialists across economics, banking, accounting, tourism, and service-sector management primarily in Uzbek and Russian alongside subjects taught in foreign languages and joint international educational programmes.',
      sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'Faculty of Economics',
        specialization: 'social-sciences',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
      {
        name: 'Management and Marketing',
        specialization: 'business',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
      {
        name: 'Faculty of Banking and Financial Services',
        specialization: 'business',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
      {
        name: 'Accounting',
        specialization: 'business',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
      {
        name: 'Faculty of Service',
        specialization: 'business',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
      {
        name: 'International Economic Relations',
        specialization: 'social-sciences',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Uzbekistan citizens apply under annual state-grant and paid-contract admission quotas across full-time Bachelor’s, evening, distance, and Master’s degrees in economics, banking, accounting, marketing, and service industries.',
        sourceUrl: 'https://sies.uz/en/structure/institute/faculties',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'Foreign nationals apply through SamISI’s Department of International Cooperation / Study in Uzbekistan interview-based admission procedure (without sitting Uzbekistan’s domestic state test) and complete student visa and Samarkand registration.',
        sourceUrl: 'https://sies.uz/en/sitemap',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://sies.uz/en/structure/institute/history-of-institute',
        label: 'History of the Institute (Founded 13 February 1931 & Cabinet of Ministers Decree No. 144) — SamISI',
        readOn: '2026-12-06',
      },
      {
        url: 'https://sies.uz/en/structure/institute/faculties',
        label: 'Faculties (Economics, Banking & Financial Services, Accounting, Service, Management & International Economic Relations) — SamISI',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://sies.uz/en/sitemap',
        label: 'Admission Quotas, Foreign-Student Interview Admission & Academic Structure — SamISI',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },

  // ─────────────────── MIDDLE EAST (2 -> unlocks Manama, Bahrain) ───────────────────
  {
    id: 'arabian-gulf-university',
    slug: 'arabian-gulf-university',
    nameEn: 'Arabian Gulf University',
    type: 'public-university',
    category: 'public-research-university',
    established: 1980,
    region: 'middle-east',
    country: 'bahrain',
    city: 'Manama',
    admissionExams: [
      'IELTS (programme-specific English requirement or AGU English placement test)',
      'TOEFL iBT (programme-specific English requirement alongside AGU admissions interview)',
    ],
    applicationPlatform: 'Arabian Gulf University Online Admissions Portal (agu.edu.bh/en/how-to-apply/)',
    programLevels: ['bachelors', 'masters', 'phd', 'professional'],
    englishTaught: true,
    websiteUrl: 'https://www.agu.edu.bh/en/about-university/',
    descriptionEn:
      'Arabian Gulf University is a public research university in Manama, Bahrain, established in 1980.',
    courses: [],
    instructionNote: {
      text: 'Governed jointly by the Gulf Cooperation Council (GCC) Ministers of Higher Education from its campus in Manama, AGU teaches English-medium medical and health-sciences degrees alongside English- and Arabic-medium postgraduate degrees in education, innovation, environmental, and administrative/technical sciences.',
      sourceUrl: 'https://www.agu.edu.bh/en/about-university/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'College of Medicine & Health Sciences',
        specialization: 'medicine-health',
        sourceUrl: 'https://www.agu.edu.bh/en/about-university/',
      },
      {
        name: 'Education and Curriculum',
        specialization: 'education',
        sourceUrl: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
      },
      {
        name: 'Special Education',
        specialization: 'education',
        sourceUrl: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
      },
      {
        name: 'Business Administration',
        specialization: 'business',
        sourceUrl: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
      },
      {
        name: 'Computing',
        specialization: 'computing',
        sourceUrl: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
      },
      {
        name: 'Center of Environmental and Biological Studies',
        specialization: 'agriculture-environment',
        sourceUrl: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Bahraini and GCC nationals apply via the AGU Admissions Portal (creating an account, selecting College and Program, uploading secondary or bachelor’s credentials, and completing entrance exams, English placement checks, and interviews) alongside GCC state-nominated seats.',
        sourceUrl: 'https://www.agu.edu.bh/en/how-to-apply/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'postgraduate',
        text: 'Regional and international applicants submit verified transcripts, passport details, and English proficiency or placement documentation on the AGU Admissions Portal across Medicine & Health Sciences and Education, Administrative & Technical Sciences, then coordinate Bahrain student residency.',
        sourceUrl: 'https://www.agu.edu.bh/en/how-to-apply/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://www.agu.edu.bh/en/about-university/',
        label: 'About Arabian Gulf University (Founded 1980, GCC Governance & Two Colleges)',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.agu.edu.bh/en/how-to-apply/',
        label: 'How To Apply (7-Step AGU Online Admissions Portal, Placement & Interview Evaluation) — AGU',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://www.agu.edu.bh/en/college-of-medicine-health-sciences/bsc-in-emergency-medical-services/',
        label: 'College of Medicine & Health Sciences Undergraduate & Postgraduate Programmes — AGU',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://www.agu.edu.bh/en/college-of-education-administrative-technical-studies/college-departments/',
        label: 'College of Education, Administrative & Technical Studies — Academic Departments & Centres — AGU',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.agu.edu.bh/en/master-of-science-in-digital-education/',
        label: 'Master of Science in Digital Education — Arabian Gulf University',
        readOn: '2026-12-06',
      },
      {
        url: 'https://www.agu.edu.bh/en/professional-diploma-program-in-cybersecurity-technologies/',
        label: 'Professional Diploma Program in Cybersecurity Technologies — Arabian Gulf University',
        readOn: '2026-12-06',
      },
    ],
    lastVerified: '2026-12-06',
  },
  {
    id: 'euro-university-of-bahrain',
    slug: 'euro-university-of-bahrain',
    nameEn: 'Euro University of Bahrain',
    type: 'private-university',
    category: 'private-university',
    region: 'middle-east',
    country: 'bahrain',
    city: 'Manama',
    admissionExams: [
      'A-Levels (direct undergraduate degree entry)',
      'IB (International Baccalaureate — direct undergraduate degree entry)',
      'IELTS (5.5 for International Foundation; 6.0 overall with min 5.5 per sub-test for direct undergraduate entry)',
      'TOEFL iBT (75 for International Foundation; 87 overall with 21+ Reading/Writing & 19+ Speaking/Listening for direct entry)',
      'PTE Academic (54 overall with 54+ in Reading & Writing for direct undergraduate entry)',
      'Duolingo English Test (95 for International Foundation; 105 for direct undergraduate entry)',
      'C1 Advanced (Cambridge English — accepted direct-entry proficiency qualification)',
    ],
    applicationPlatform: 'Euro University of Bahrain Online Application Form (eub.edu.bh/applynow/)',
    programLevels: ['bachelors'],
    englishTaught: true,
    websiteUrl: 'https://eub.edu.bh/about-eub/',
    descriptionEn: 'Euro University of Bahrain is a private university in Manama, Bahrain.',
    courses: [],
    instructionNote: {
      text: 'From its City Campus at 57 Government Avenue in central Manama, Euro University of Bahrain teaches 100% English-medium University of London undergraduate degrees (including BSc Business Administration with Royal Holloway academic direction, BSc Computer Science, and LLB Law) plus the University of London International Foundation Programme.',
      sourceUrl: 'https://eub.edu.bh/academic-programmes/',
      readOn: '2026-12-06',
    },
    organisation: [
      {
        name: 'College of Business',
        specialization: 'business',
        sourceUrl: 'https://eub.edu.bh/academic-programmes/',
      },
      {
        name: 'College of Computing',
        specialization: 'computing',
        sourceUrl: 'https://eub.edu.bh/academic-programmes/',
      },
      {
        name: 'College of Law',
        specialization: 'law',
        sourceUrl: 'https://eub.edu.bh/academic-programmes/',
      },
    ],
    applyLines: [
      {
        audience: 'domestic',
        level: 'undergraduate',
        text: 'Bahrain General Secondary Education Certificate holders (75%+ average across Years 10–12) enter via the University of London International Foundation Programme (IELTS 5.5 / TOEFL 75 / Duolingo 95), while A-Level and IB holders qualify for direct undergraduate entry (IELTS 6.0 / TOEFL iBT 87 / PTE 54 / Duolingo 105).',
        sourceUrl: 'https://eub.edu.bh/academic-programmes/',
        readOn: '2026-12-06',
      },
      {
        audience: 'international',
        level: 'undergraduate',
        text: 'International students submit the online EUB Application Form with secondary transcripts and valid English proficiency scores (awarded within the past three years for direct entry), review scholarships/bursaries, and coordinate Bahrain student visa sponsorship and partner accommodation in Manama.',
        sourceUrl: 'https://eub.edu.bh/international-students/',
        readOn: '2026-12-06',
      },
    ],
    sources: [
      {
        url: 'https://eub.edu.bh/about-eub/',
        label: 'About Euro University of Bahrain — Manama',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eub.edu.bh/city-campus/',
        label: 'City Campus (57 Government Avenue, Manama) — Euro University of Bahrain',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eub.edu.bh/academic-programmes/',
        label: 'Academic Programmes (Business, Computing, Law & International Foundation Entry Thresholds) — EUB',
        readOn: '2026-12-06',
        section: 'admission-tests',
      },
      {
        url: 'https://eub.edu.bh/ifp/',
        label: 'University of London International Foundation Programme (IFP) — Euro University of Bahrain',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eub.edu.bh/international-students/',
        label: 'International Students & Manama Support Services — Euro University of Bahrain',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
      {
        url: 'https://eub.edu.bh/sbi/',
        label: 'Scholarships, Bursaries, and Incentives — Euro University of Bahrain',
        readOn: '2026-12-06',
      },
      {
        url: 'https://eub.edu.bh/fees/',
        label: 'Tuition Fees Schedule — Euro University of Bahrain',
        readOn: '2026-12-06',
        section: 'admission-planning',
      },
    ],
    lastVerified: '2026-12-06',
  },
];
