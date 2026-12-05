import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 4A — Dedicated University Admission Guides for USA (Part 3: 18 guides)
// Strictly grounded in live-verified HTTP 200 Tier-1 official portals on 2026-12-02.
// ─────────────────────────────────────────────────────────────────────────────

export const USA_WAVE4A_GUIDES_P3: Guide[] = [
  {
    slug: 'oregon-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Oregon State University (OSU) Corvallis Admission Guide',
    descriptionEn:
      'Complete admissions guide to Oregon State University (OSU) in Corvallis: Common App and Beaver Basecamp entry, Engineering/Forestry/Oceanography, WUE scholarships, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land, sea, space & sun grant', value: 'Public R1 research university in Corvallis, Oregon (+ Bend Cascades & Ecampus)' },
      { label: 'First-year portals', value: 'Common App or OSU online application (test-optional SAT/ACT review)' },
      { label: 'Academic breadth', value: 'Engineering, Business, Forestry, Agricultural/Earth/Ocean Sciences, PharmD & DVM' },
      { label: 'Graduate entry', value: 'OSU Graduate Admissions portal for master’s & doctoral degrees' },
    ],
    sections: [
      {
        headingEn: 'Corvallis & OSU-Cascades colleges, Engineering & Common App entry',
        bodyEn:
          'Headquartered in Corvallis, Oregon, with its OSU-Cascades campus in Bend, Hatfield Marine Science Center in Newport, and OSU Ecampus online division, Oregon State University (OSU) spans Engineering (including Computer Science and Robotics), Business, Agricultural Sciences, Forestry, Earth, Ocean, and Atmospheric Sciences, Science, Liberal Arts, Education, Health, Pharmacy, and Carlson Veterinary Medicine.\n\nFirst-year applicants apply via the Common App or OSU’s Beaver Basecamp application across Early Action and Regular Decision. OSU evaluates undergraduate applicants holistically on a test-optional basis without requiring SAT or ACT scores for admission or merit scholarships.',
        sourceUrls: [
          'https://oregonstate.edu/academics',
          'https://admissions.oregonstate.edu/admission-requirements',
        ],
      },
      {
        headingEn: 'Oregon resident tuition, WUE regional awards & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'OSU publishes separate tuition schedules for Oregon residents and non-residents, automatically reviewing eligible freshmen from Western partner states for competitive Western Undergraduate Exchange (WUE) awards alongside Provost/Finley non-resident scholarships.\n\nU.S. citizens and eligible Oregon residents file the FAFSA (or ORSAA for eligible Oregon students) alongside OSU ScholarDollars for federal, Oregon Opportunity Grant, and institutional aid.',
        sourceUrls: [
          'https://admissions.oregonstate.edu/cost-and-aid',
          'https://admissions.oregonstate.edu/admission-requirements',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'OSU Graduate School master’s/PhD vs PharmD & Veterinary Medicine',
        bodyEn:
          'Master’s and PhD applicants apply through Oregon State Graduate Admissions according to individual programme deadlines, transcripts, and faculty research alignment. Candidates seeking the Doctor of Pharmacy (PharmD) or Doctor of Veterinary Medicine (DVM) apply via PharmCAS or VMCAS alongside OSU supplemental steps.',
        sourceUrls: [
          'https://gradadmissions.oregonstate.edu/',
          'https://oregonstate.edu/academics',
        ],
      },
      {
        headingEn: 'International Beavers: overseas records, English rules & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow OSU’s Office of International Admissions and Graduate Admissions instructions, submitting official secondary/university transcripts in the original language with certified English translations and proving English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students submit financial documentation to OSU’s Office of International Services to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current requirements on admissions.oregonstate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admissions.oregonstate.edu/international',
          'https://gradadmissions.oregonstate.edu/international-students',
          'https://admissions.oregonstate.edu/cost-and-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Oregon State University require SAT or ACT scores for freshman scholarships?',
        answerEn:
          'No. Oregon State conducts holistic test-optional review for both first-year admission and university merit scholarship consideration.',
        sourceUrls: ['https://admissions.oregonstate.edu/admission-requirements', 'https://admissions.oregonstate.edu/cost-and-aid'],
      },
      {
        questionEn: 'Where do master’s and PhD applicants submit Oregon State University applications?',
        answerEn:
          'Research master’s and doctoral candidates apply through gradadmissions.oregonstate.edu, while PharmD and DVM candidates use PharmCAS and VMCAS.',
        sourceUrls: ['https://gradadmissions.oregonstate.edu/', 'https://oregonstate.edu/academics'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['oregon-state-university', 'university-of-oregon', 'portland-state-university'],
    relatedGuideSlugs: ['university-of-oregon-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Oregon State University — Academic Colleges and Programmes', url: 'https://oregonstate.edu/academics' },
      { label: 'OSU Admissions — Undergraduate Admission Requirements', url: 'https://admissions.oregonstate.edu/admission-requirements' },
      { label: 'OSU Admissions — International Applicants', url: 'https://admissions.oregonstate.edu/international' },
      { label: 'OSU — Graduate Admissions', url: 'https://gradadmissions.oregonstate.edu/' },
      { label: 'OSU Graduate Admissions — International Students & English Proficiency', url: 'https://gradadmissions.oregonstate.edu/international-students' },
      { label: 'OSU Admissions — Cost and Financial Aid', url: 'https://admissions.oregonstate.edu/cost-and-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Oregon State University admission guide', 'OSU Corvallis admissions', 'OSU WUE scholarship', 'Oregon State international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'portland-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Portland State University (PSU) Oregon Admission Guide',
    descriptionEn:
      'Admissions guide to Portland State University (PSU) in downtown Portland, Oregon: Common App/Coalition/PSU freshman entry, Maseeh Engineering & CS, Urban & Public Affairs, WUE, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Downtown Portland R2', value: 'Public urban research university in Portland, Oregon' },
      { label: 'Undergraduate portals', value: 'PSU online application, Common App, or Coalition (rolling/test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo, or PTE Academic' },
      { label: 'Colleges', value: 'Maseeh Engineering & CS, Urban & Public Affairs, Business, OHSU-PSU Public Health & Arts' },
    ],
    sections: [
      {
        headingEn: 'Downtown Portland Park Blocks colleges, Maseeh Engineering & entry',
        bodyEn:
          'Anchored along the South Park Blocks in downtown Portland, Oregon, Portland State University (PSU) organises instruction across the Maseeh College of Engineering & Computer Science, the College of Urban & Public Affairs, The School of Business, the College of Liberal Arts & Sciences, the College of the Arts, the College of Education, the School of Social Work, and the joint OHSU-PSU School of Public Health.\n\nFirst-year undergraduates apply through PSU’s own application, the Common App, or the Coalition Application, qualifying via high-school GPA across Oregon college-preparatory subjects without requiring SAT or ACT scores.',
        sourceUrls: [
          'https://www.pdx.edu/academic-programs/a-z',
          'https://www.pdx.edu/admissions/first-year',
        ],
      },
      {
        headingEn: 'Oregon Tuition-Free Degree, WUE / Washington Border & FAFSA',
        audience: 'domestic',
        bodyEn:
          'PSU publishes separate tuition schedules for Oregon residents, Washington Border Policy qualifiers from eligible bordering counties, Western Undergraduate Exchange (WUE) recipients, and out-of-state students, alongside PSU’s Tuition-Free Degree programme for Pell-eligible Oregon residents.\n\nDomestic students file the FAFSA (or ORSAA for eligible Oregon residents) for federal grants, Oregon Opportunity Grants, and PSU scholarships.',
        sourceUrls: [
          'https://www.pdx.edu/student-finance/',
          'https://www.pdx.edu/admissions/first-year',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s & doctoral programmes across Urban Affairs, STEM & Health',
        bodyEn:
          'Graduate candidates pursuing master’s or PhD degrees in urban studies and planning, public administration, computer science, electrical/civil/mechanical engineering, social work, or public health apply through PSU’s Graduate School portal according to individual department deadlines.',
        sourceUrls: [
          'https://www.pdx.edu/academic-programs/a-z',
          'https://www.pdx.edu/student-finance/',
        ],
      },
      {
        headingEn: 'International Vikings: English exams, transcripts & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants submit official secondary/university records with certified English translations and satisfy English proficiency via TOEFL iBT, IELTS Academic, PTE Academic, or other PSU-approved options.\n\nAdmitted students complete financial documentation with PSU’s Office of International Student and Scholar Services to obtain Form I-20 for F-1 visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on pdx.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.pdx.edu/admissions/international/first-year',
          'https://www.pdx.edu/student-finance/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which undergraduate application portals does Portland State University accept?',
        answerEn:
          'First-year applicants can apply through Portland State’s institutional application, the Common App, or the Coalition Application.',
        sourceUrls: ['https://www.pdx.edu/admissions/first-year'],
      },
      {
        questionEn: 'Which English-language tests are listed for international freshmen at PSU?',
        answerEn:
          'PSU’s international first-year requirements accept TOEFL iBT, IELTS Academic, and PTE Academic (alongside approved English pathway options).',
        sourceUrls: ['https://www.pdx.edu/admissions/international/first-year'],
      },
    ],
    relatedExamSlugs: ['toefl', 'ielts', 'pte-academic'],
    relatedCollegeSlugs: ['portland-state-university', 'university-of-oregon', 'oregon-state-university'],
    relatedGuideSlugs: ['university-of-oregon-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Portland State University — Academic Programmes and Colleges A–Z', url: 'https://www.pdx.edu/academic-programs/a-z' },
      { label: 'PSU Admissions — First-Year Applicants', url: 'https://www.pdx.edu/admissions/first-year' },
      { label: 'PSU Admissions — International First-Year Applicants', url: 'https://www.pdx.edu/admissions/international/first-year' },
      { label: 'PSU — Student Finance and Tuition', url: 'https://www.pdx.edu/student-finance/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Portland State University admission guide', 'PSU Oregon admissions', 'Maseeh College of Engineering PSU', 'Portland State WUE'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-rhode-island-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Rhode Island (URI) Kingston Admission Guide',
    descriptionEn:
      'Admissions guide to the University of Rhode Island (URI) in Kingston: Common App Early Action & Regular Decision, IEP Engineering, Oceanography, 6-year PharmD, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land & sea-grant flagship', value: 'Public R1/research flagship in Kingston, Rhode Island (+ Narragansett Bay & Providence)' },
      { label: 'First-year portal', value: 'Common App (Early Action & Regular Decision; test-optional SAT/ACT)' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Signature tracks', value: 'International Engineering Program (IEP), Graduate School of Oceanography & 0-6 PharmD' },
    ],
    sections: [
      {
        headingEn: 'Kingston & Narragansett Bay colleges, IEP, PharmD & Common App',
        bodyEn:
          'Headquartered in Kingston, Rhode Island, with its Narragansett Bay Marine Campus and Feinstein Providence Campus, the University of Rhode Island (URI) spans the College of Engineering (home to the dual-degree International Engineering Program combining engineering and world languages), the College of Pharmacy (offering an early-assurance six-year PharmD), the College of Nursing, the College of Business, the College of Arts and Sciences (including the Harrington School of Communications and Media), the College of the Environment and Life Sciences, the College of Health Sciences, the Feinstein College of Education, and the Graduate School of Oceanography.\n\nFirst-year candidates apply exclusively via the Common App under Early Action or Regular Decision (with earlier deadlines for Nursing and PharmD), under URI’s test-optional SAT/ACT review.',
        sourceUrls: [
          'https://www.uri.edu/academics/colleges-schools-departments/',
          'https://web.uri.edu/admission/first-year/',
        ],
      },
      {
        headingEn: 'Rhode Island resident tuition, New England regional & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'URI publishes separate tuition schedules for Rhode Island residents, New England Regional Student Program qualifiers in approved majors, and out-of-state students, automatically reviewing Common App freshmen for merit scholarships.\n\nU.S. citizens and permanent residents submit the FAFSA alongside URI’s priority financial-aid deadline for federal Pell Grants, Rhode Island state aid, and institutional grants.',
        sourceUrls: [
          'https://web.uri.edu/admission/paying-for-uri/',
          'https://web.uri.edu/admission/first-year/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'URI Graduate School & Graduate School of Oceanography (MS/PhD)',
        bodyEn:
          'Postgraduate candidates pursuing master’s, PhD, or clinical health doctorates (such as Physical Therapy or Nursing Practice) apply through the URI Graduate School portal according to departmental deadlines, transcripts, and research-faculty fit.',
        sourceUrls: [
          'https://web.uri.edu/graduate-school/',
          'https://www.uri.edu/academics/colleges-schools-departments/',
        ],
      },
      {
        headingEn: 'International Rams: five English exam options, credentials & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants apply via the Common App, submitting secondary/post-secondary records in English and demonstrating English proficiency through TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced.\n\nAdmitted students complete financial documentation with URI’s Office of International Students and Scholars to receive Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on web.uri.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://web.uri.edu/admission/international/',
          'https://web.uri.edu/admission/paying-for-uri/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Nursing and 6-year PharmD applicants have earlier deadlines at URI?',
        answerEn:
          'Yes. URI’s first-year admission page sets priority December deadlines for limited-enrolment Nursing and six-year Doctor of Pharmacy (PharmD) applicants on the Common App.',
        sourceUrls: ['https://web.uri.edu/admission/first-year/'],
      },
      {
        questionEn: 'Which English-language tests does the University of Rhode Island accept?',
        answerEn:
          'URI’s international admission guidelines accept TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
        sourceUrls: ['https://web.uri.edu/admission/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['university-of-rhode-island', 'brown-university', 'rhode-island-school-of-design', 'rhode-island-college'],
    relatedGuideSlugs: ['how-to-get-into-brown', 'rhode-island-college-admission-guide', 'common-app-vs-coalition-app'],
    sources: [
      { label: 'University of Rhode Island — Colleges, Schools and Departments', url: 'https://www.uri.edu/academics/colleges-schools-departments/' },
      { label: 'URI Admission — First-Year Applicants', url: 'https://web.uri.edu/admission/first-year/' },
      { label: 'URI Admission — International Applicants', url: 'https://web.uri.edu/admission/international/' },
      { label: 'URI — Graduate School', url: 'https://web.uri.edu/graduate-school/' },
      { label: 'URI Admission — Paying for URI', url: 'https://web.uri.edu/admission/paying-for-uri/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Rhode Island admission guide', 'URI Kingston admissions', 'URI 6-year PharmD admissions', 'URI Oceanography'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'rhode-island-school-of-design-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Rhode Island School of Design (RISD) Admission Guide',
    descriptionEn:
      'Complete admissions guide to Rhode Island School of Design (RISD) in Providence: Common App + SlideRoom portfolio, Experimental & Foundation Studies, Brown|RISD Dual Degree, MFA/MArch, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Specialist art & design school', value: 'Private art and design college on College Hill in Providence, Rhode Island' },
      { label: 'Degree levels', value: 'BFA, BArch (5-year), MFA, MArch, MLA, MDes, MA & MAT (no PhD)' },
      { label: 'Core admission element', value: '12–20 piece visual portfolio in SlideRoom alongside Common App (test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Providence studio departments, Foundation year & SlideRoom portfolio',
        bodyEn:
          'Situated on College Hill in Providence, Rhode Island — adjacent to Brown University, where RISD students can cross-register or apply to the five-year Brown|RISD Dual Degree — Rhode Island School of Design (RISD) begins every undergraduate BFA/BArch student in Experimental and Foundation Studies before studio concentration in Architecture, Industrial Design, Graphic Design, Interior Architecture, Landscape Architecture, Furniture Design, Apparel Design, Film/Animation/Video, Illustration, Painting, Sculpture, Photography, Ceramics, Glass, Jewelry + Metalsmithing, Printmaking, or Textiles.\n\nFirst-year candidates apply via the Common App under Early Decision or Regular Decision and upload a mandatory 12–20 work visual portfolio through SlideRoom. SAT and ACT scores are test-optional.',
        sourceUrls: [
          'https://www.risd.edu/academics',
          'https://www.risd.edu/admissions/first-year/apply-risd',
        ],
      },
      {
        headingEn: 'Single private studio tuition, need-based grants & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'As a private specialist school, RISD publishes one comprehensive tuition, studio/academic fee, and residential schedule regardless of state residency, focusing institutional aid on demonstrated financial need.\n\nU.S. citizens and permanent residents seeking institutional grants and federal student aid submit both the FAFSA and the CSS Profile by their chosen Early Decision or Regular Decision aid deadline.',
        sourceUrls: [
          'https://www.risd.edu/admissions/first-year/financing-your-education',
          'https://www.risd.edu/admissions/first-year/apply-risd',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s degrees (MFA, MArch, MLA, MDes, MA & MAT) admissions',
        bodyEn:
          'RISD confers bachelor’s and master’s degrees (MFA, Master of Architecture, Master of Landscape Architecture, Master of Industrial Design, Master of Design in Interior Studies, MA, and MAT) and does not award doctoral degrees. Graduate applicants apply directly through RISD’s graduate SlideRoom/online portal in January, submitting discipline-specific portfolios, statements of purpose, transcripts, and three recommendations.',
        sourceUrls: [
          'https://www.risd.edu/academics/graduate-study',
          'https://www.risd.edu/academics',
        ],
      },
      {
        headingEn: 'International artists & designers: English exams, STEM-OPT majors & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and graduate applicants submit official transcripts with certified English translations, portfolio work, and English-proficiency scores from TOEFL iBT, IELTS Academic, or the Duolingo English Test when English is not their native language. Applicants requiring institutional financial aid must file the CSS Profile at application time.\n\nAdmitted students work with RISD’s International Student and Scholar Affairs (ISSA) office to obtain Form I-20 for F-1 visas (checking RISD’s ISSA pages for designated STEM-eligible architecture/design degree codes). Rules change frequently — verify current policies on risd.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.risd.edu/admissions/first-year/international-applicants',
          'https://www.risd.edu/admissions/first-year/financing-your-education',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is a visual art/design portfolio mandatory for all first-year RISD applicants?',
        answerEn:
          'Yes. Every undergraduate applicant to RISD submits a 12–20 work portfolio via SlideRoom alongside the Common App, transcripts, and recommendation letter(s).',
        sourceUrls: ['https://www.risd.edu/admissions/first-year/apply-risd'],
      },
      {
        questionEn: 'Which English-language tests are accepted by RISD for international applicants?',
        answerEn:
          'RISD’s international first-year guidelines accept TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://www.risd.edu/admissions/first-year/international-applicants'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['rhode-island-school-of-design', 'brown-university', 'university-of-rhode-island', 'rhode-island-college'],
    relatedGuideSlugs: ['how-to-get-into-brown', 'common-app-vs-coalition-app', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'RISD — Academic Divisions and Studio Departments', url: 'https://www.risd.edu/academics' },
      { label: 'RISD Admissions — Apply to RISD (First-Year)', url: 'https://www.risd.edu/admissions/first-year/apply-risd' },
      { label: 'RISD Admissions — International Applicants', url: 'https://www.risd.edu/admissions/first-year/international-applicants' },
      { label: 'RISD — Graduate Study Overview', url: 'https://www.risd.edu/academics/graduate-study' },
      { label: 'RISD Admissions — Financing Your Education', url: 'https://www.risd.edu/admissions/first-year/financing-your-education' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['RISD admission guide', 'Rhode Island School of Design portfolio requirements', 'Brown RISD Dual Degree', 'RISD international admission'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'clemson-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Clemson University Admission Guide: CECAS, EA & Graduate',
    descriptionEn:
      'Complete admissions guide to Clemson University in South Carolina: Common App/Coalition/Clemson Early Action & Regular Decision, Engineering/Computing, Powers Business, Peeler Vet Med, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant R1 campus', value: 'Public R1 land-grant research university in Clemson, South Carolina' },
      { label: 'First-year portals', value: 'Clemson application, Common App, or Coalition (EA & RD; test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Colleges', value: 'Engineering/Computing (CECAS), Wilbur O. & Ann Powers Business, Science, Arch, Ag & Vet Med' },
    ],
    sections: [
      {
        headingEn: 'Clemson colleges, CECAS Engineering & Early Action / RD rounds',
        bodyEn:
          'Situated beside Lake Hartwell in Clemson, South Carolina (with automotive/graduate research centres in Greenville and Charleston), Clemson University spans the College of Engineering, Computing and Applied Sciences (CECAS), the Wilbur O. and Ann Powers College of Business, the College of Science, the College of Agriculture, Forestry and Life Sciences, the College of Architecture, Art and Construction, the College of Behavioral, Social and Health Sciences (including Nursing), the College of Arts and Humanities, the College of Education, and the Harvey S. Peeler Jr. College of Veterinary Medicine.\n\nFirst-year candidates apply via Clemson’s application, the Common App, or the Coalition Application across Early Action and Regular Decision, self-reporting secondary grades on the SRAR and choosing whether to report SAT or ACT scores under Clemson’s test-optional policy.',
        sourceUrls: [
          'https://www.clemson.edu/academics/',
          'https://www.clemson.edu/admissions/undergraduate-admissions/apply/first-year.html',
        ],
      },
      {
        headingEn: 'South Carolina resident tuition, Palmetto / LIFE grants & FAFSA',
        audience: 'domestic',
        bodyEn:
          'Clemson assesses distinct tuition rates for South Carolina residents and out-of-state students. Eligible South Carolina high-school graduates combine Clemson admission with statutory Palmetto Fellows, LIFE, or HOPE state scholarships, while non-residents are evaluated for competitive academic recruiting awards.\n\nDomestic applicants file the FAFSA alongside Clemson’s priority timelines for federal and institutional aid.',
        sourceUrls: [
          'https://www.clemson.edu/financial-aid/types-of-aid/',
          'https://www.clemson.edu/admissions/undergraduate-admissions/apply/first-year.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Clemson Graduate School master’s, PhD & Veterinary Medicine',
        bodyEn:
          'Master’s and PhD applicants in automotive engineering, bioengineering, computing, architecture, business, and sciences apply through the Clemson Graduate School according to programme deadlines and assistantship rules, while veterinary-medicine candidates check Clemson’s Harvey S. Peeler Jr. College of Veterinary Medicine admissions calendar.',
        sourceUrls: [
          'https://www.clemson.edu/graduate/',
          'https://www.clemson.edu/academics/',
        ],
      },
      {
        headingEn: 'International Tigers: credential evaluations, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants submit evaluated secondary/post-secondary records and prove English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students complete financial verification with Clemson’s Office of Global Engagement / International Services to obtain Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on clemson.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.clemson.edu/admissions/undergraduate-admissions/apply/international.html',
          'https://www.clemson.edu/financial-aid/types-of-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platforms can first-year applicants use to apply to Clemson University?',
        answerEn:
          'Clemson accepts its institutional Clemson application, the Common App, and the Coalition Application for first-year admission.',
        sourceUrls: ['https://www.clemson.edu/admissions/undergraduate-admissions/apply/first-year.html'],
      },
      {
        questionEn: 'Which English-language tests are accepted for international freshmen at Clemson?',
        answerEn:
          'Clemson’s international undergraduate admissions page accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://www.clemson.edu/admissions/undergraduate-admissions/apply/international.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'gre', 'gmat'],
    relatedCollegeSlugs: ['clemson-university', 'university-of-south-carolina', 'college-of-charleston'],
    relatedGuideSlugs: ['university-of-south-carolina-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Clemson University — Academic Colleges Overview', url: 'https://www.clemson.edu/academics/' },
      { label: 'Clemson Undergraduate Admissions — First-Year Applicants', url: 'https://www.clemson.edu/admissions/undergraduate-admissions/apply/first-year.html' },
      { label: 'Clemson Undergraduate Admissions — International Applicants', url: 'https://www.clemson.edu/admissions/undergraduate-admissions/apply/international.html' },
      { label: 'Clemson University — Graduate School', url: 'https://www.clemson.edu/graduate/' },
      { label: 'Clemson Financial Aid — Types of Aid', url: 'https://www.clemson.edu/financial-aid/types-of-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Clemson University admission guide', 'Clemson Early Action admissions', 'CECAS Clemson Engineering', 'Clemson international admission'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'college-of-charleston-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'College of Charleston (CofC) Admission Guide: ED, EA & STEM',
    descriptionEn:
      'Admissions guide to the College of Charleston (CofC) in South Carolina: Common App and CofC ED/EA/RD rounds, Engineering/Computing, Business, Marine/Environmental Sciences, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Historic coastal campus', value: 'Public liberal-arts and sciences university in downtown Charleston, SC' },
      { label: 'First-year portals', value: 'Common App or CofC application (ED, EA & Regular Decision; test-optional)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
      { label: 'Academic schools', value: 'Business, Engineering/Computing/Math, Natural/Environmental, Humanities, Arts, Languages & Health' },
    ],
    sections: [
      {
        headingEn: 'Downtown Charleston schools, Engineering/Computing & ED/EA/RD entry',
        bodyEn:
          'Located in historic downtown Charleston, South Carolina, the College of Charleston (CofC) combines a public liberal-arts core with professional and technical schools spanning the School of Business, the School of Engineering, Computing, and Mathematics (including Systems/Electrical Engineering and Computer Science), the School of Natural and Environmental Sciences (including Marine Biology at Grice Marine Lab), the School of Languages, Cultures, and World Affairs, the School of Humanities and Social Sciences, the School of the Arts, the School of Health Sciences, and the School of Education.\n\nFirst-year candidates apply via the Common App or CofC’s online application across Early Decision, Early Action, and Regular Decision, under CofC’s test-optional SAT/ACT policy (and separate Honors College review).',
        sourceUrls: [
          'https://charleston.edu/academics/colleges-schools/index.php',
          'https://charleston.edu/admission/index.php',
        ],
      },
      {
        headingEn: 'South Carolina resident vs out-of-state tuition, LIFE/Palmetto & FAFSA',
        audience: 'domestic',
        bodyEn:
          'CofC publishes separate tuition schedules for South Carolina residents and non-residents. Qualifying South Carolina residents apply Palmetto Fellows, LIFE, and HOPE state scholarships, while non-residents are automatically considered for CofC merit scholarships when applying by published priority dates.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Direct Loans, and institutional need-based aid.',
        sourceUrls: [
          'https://charleston.edu/cost-aid/index.php',
          'https://charleston.edu/admission/index.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate School of the University of Charleston, S.C. pathways',
        bodyEn:
          'CofC’s Graduate School confers master’s degrees, graduate certificates, and select doctoral programmes across marine biology, environmental and sustainability studies, data science and analytics, accountancy, business, historic preservation, and education, with applications submitted online by programme deadline.',
        sourceUrls: [
          'https://charleston.edu/academics/colleges-schools/index.php',
          'https://www.charleston.edu/academics/programs/index.php?type=Undergraduate',
        ],
      },
      {
        headingEn: 'International Cougars: credential evaluation, English exams & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants apply via Common App or CofC’s portal, submitting evaluated foreign secondary transcripts and proving English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test.\n\nAdmitted students coordinate financial certification with CofC’s Center for International Education to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on charleston.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://charleston.edu/admission/apply/international/index.php',
          'https://charleston.edu/cost-aid/index.php',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are SAT or ACT scores required for freshman admission to the College of Charleston?',
        answerEn:
          'No. The College of Charleston offers test-optional first-year admission review on both the Common App and its institutional portal.',
        sourceUrls: ['https://charleston.edu/admission/index.php'],
      },
      {
        questionEn: 'Which English-language tests are accepted for international admission at CofC?',
        answerEn:
          'CofC’s international admissions page accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://charleston.edu/admission/apply/international/index.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['college-of-charleston', 'university-of-south-carolina', 'clemson-university'],
    relatedGuideSlugs: ['university-of-south-carolina-admission-guide', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'College of Charleston — Academic Schools and Colleges', url: 'https://charleston.edu/academics/colleges-schools/index.php' },
      { label: 'College of Charleston — Undergraduate Programmes', url: 'https://www.charleston.edu/academics/programs/index.php?type=Undergraduate' },
      { label: 'College of Charleston — Office of Admissions', url: 'https://charleston.edu/admission/index.php' },
      { label: 'College of Charleston — International Admissions', url: 'https://charleston.edu/admission/apply/international/index.php' },
      { label: 'College of Charleston — Cost and Financial Aid', url: 'https://charleston.edu/cost-aid/index.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['College of Charleston admission guide', 'CofC South Carolina admissions', 'CofC marine biology and computing', 'CofC international students'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'south-dakota-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'South Dakota State University (SDSU) Brookings Admission Guide',
    descriptionEn:
      'Admissions guide to South Dakota State University (SDSU) in Brookings: South Dakota Regents freshman entry, Agriculture, Jerome J. Lohr Engineering, Nursing & PharmD, SD Advantage tuition, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant flagship', value: 'Public land-grant research university in Brookings, South Dakota' },
      { label: 'Degree span', value: 'Associate, bachelor’s, master’s, PhD, PharmD & DNP' },
      { label: 'Regional tuition', value: 'South Dakota Advantage in-state-equivalent rate for 10+ neighboring/regional states' },
      { label: 'Colleges', value: 'Agriculture/Food, Lohr Engineering, Nursing, Pharmacy & Allied Health, Natural Sciences & Arts' },
    ],
    sections: [
      {
        headingEn: 'Brookings land-grant colleges, Lohr Engineering, PharmD & entry',
        bodyEn:
          'Located in Brookings, South Dakota, South Dakota State University (SDSU) spans the College of Agriculture, Food and Environmental Sciences, the Jerome J. Lohr College of Engineering, the College of Nursing, the College of Pharmacy and Allied Health Professions, the College of Natural Sciences, the College of Education and Human Sciences, and the College of Arts, Humanities and Social Sciences (including the Ness School of Management and Economics and School of Design).\n\nFirst-time freshmen apply through SDSU’s online application under South Dakota Board of Regents assured-admission criteria — qualifying via cumulative GPA, class rank, ACT/SAT score, or advanced coursework completion.',
        sourceUrls: [
          'https://www.sdstate.edu/academics/colleges-departmentsschools',
          'https://www.sdstate.edu/admissions/first-time-students',
        ],
      },
      {
        headingEn: 'SD resident, South Dakota Advantage regional rates & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Alongside South Dakota resident tuition and Minnesota reciprocity, SDSU participates in the South Dakota Advantage programme offering resident-equivalent tuition to new freshmen and transfers from neighboring and regional states (including Iowa, Nebraska, Wyoming, Montana, North Dakota, Colorado, Wisconsin, Illinois, Kansas, and Missouri — check current state list on SDSU’s cost page).\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, South Dakota Opportunity Scholarships (for state residents), and Jackrabbit Guarantee / merit awards.',
        sourceUrls: [
          'https://www.sdstate.edu/office-financial-aid-scholarships/consumer-information',
          'https://www.sdstate.edu/admissions/first-time-students',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'SDSU Graduate School master’s/PhD & PharmD / DNP pathways',
        bodyEn:
          'Master’s and PhD candidates in agricultural/biosystems sciences, geospatial sciences, engineering, statistics, nursing, and pharmaceutical sciences apply through the SDSU Graduate School, while Doctor of Pharmacy (PharmD) candidates follow SDSU’s pre-pharmacy / professional pharmacy admission track.',
        sourceUrls: [
          'https://www.sdstate.edu/graduate-school',
          'https://www.sdstate.edu/academics/colleges-departmentsschools',
        ],
      },
      {
        headingEn: 'International Jackrabbits: transcripts, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow SDSU’s Office of International Affairs and Graduate School admission checklists, providing official secondary/university transcripts, accepted English-proficiency scores (including the Duolingo English Test among SDSU’s published options), passport copy, and financial verification.\n\nAdmitted F-1 students receive Form I-20 for visa appointments from International Affairs. Rules change frequently — verify current deadlines and SEVIS requirements on sdstate.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.sdstate.edu/admissions/international-undergraduate-admissions',
          'https://www.sdstate.edu/admissions/graduate-admissions/international-graduate-school-applicants',
          'https://www.sdstate.edu/graduate-school',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can incoming freshmen qualify for assured admission at South Dakota State University?',
        answerEn:
          'Under South Dakota Board of Regents rules, freshmen qualify by meeting any one of SDSU’s published benchmarks (such as cumulative GPA, class rank, ACT/SAT threshold, or core subject grades).',
        sourceUrls: ['https://www.sdstate.edu/admissions/first-time-students'],
      },
      {
        questionEn: 'Where do master’s and PhD applicants apply at SDSU?',
        answerEn:
          'Postgraduate research and professional master’s/doctoral candidates apply via the SDSU Graduate School at sdstate.edu/graduate-school.',
        sourceUrls: ['https://www.sdstate.edu/graduate-school'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'duolingo-english-test'],
    relatedCollegeSlugs: ['south-dakota-state-university', 'university-of-south-dakota', 'south-dakota-mines'],
    relatedGuideSlugs: ['university-of-south-dakota-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'SDSU — Colleges, Schools and Departments', url: 'https://www.sdstate.edu/academics/colleges-departmentsschools' },
      { label: 'SDSU Admissions — First-Time Undergraduate Students', url: 'https://www.sdstate.edu/admissions/first-time-students' },
      { label: 'SDSU Admissions — International Undergraduate Admissions', url: 'https://www.sdstate.edu/admissions/international-undergraduate-admissions' },
      { label: 'SDSU Admissions — International Graduate School Applicants', url: 'https://www.sdstate.edu/admissions/graduate-admissions/international-graduate-school-applicants' },
      { label: 'SDSU — Graduate School', url: 'https://www.sdstate.edu/graduate-school' },
      { label: 'SDSU Financial Aid — Consumer Information and Costs', url: 'https://www.sdstate.edu/office-financial-aid-scholarships/consumer-information' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['South Dakota State University admission guide', 'SDSU Brookings admissions', 'South Dakota Advantage tuition SDSU', 'SDSU international students'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'south-dakota-mines-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'South Dakota Mines Rapid City Admission Guide: STEM & Mining',
    descriptionEn:
      'Admissions guide to South Dakota School of Mines and Technology (South Dakota Mines) in Rapid City: STEM freshman math/GPA entry, 13 engineering & science departments, SD Advantage/WUE, Graduate MS/PhD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Black Hills STEM institute', value: 'Public engineering and science university in Rapid City, South Dakota' },
      { label: 'Degree levels', value: 'Associate, bachelor’s, master’s, and PhD across engineering & sciences' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Regional tuition', value: 'South Dakota Advantage & WUE reduced rates for regional U.S. states' },
    ],
    sections: [
      {
        headingEn: 'Rapid City engineering & science departments & freshman STEM review',
        bodyEn:
          'Located at the eastern edge of the Black Hills in Rapid City, South Dakota, South Dakota School of Mines and Technology (South Dakota Mines) focuses exclusively on STEM and technical management across Electrical Engineering & Computer Science, Leslie A. Rose Mechanical Engineering, Karen M. Swindler Chemical & Biological Engineering, Civil & Environmental Engineering, Mining Engineering & Management, Materials & Metallurgical Engineering, Industrial Engineering, Geology & Geological Engineering, Nanoscience & Biomedical Engineering, Physics, Mathematics, and Chemistry, Biology & Health Sciences.\n\nUndergraduate applicants apply through South Dakota Mines’ online portal, where admission evaluates secondary GPA alongside mathematics readiness (or ACT/SAT math subscores when submitted).',
        sourceUrls: [
          'https://www.sdsmt.edu/academics/academic-departments/index.html',
          'https://www.sdsmt.edu/admissions-aid/undergraduate-admissions/index.html',
        ],
      },
      {
        headingEn: 'SD Advantage / WUE regional tuition, Mines Promise & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'South Dakota Mines publishes resident tuition rates for South Dakota students as well as South Dakota Advantage and WUE rates for qualifying students across Western and Midwest neighboring states, plus Mines Promise and freshman merit scholarships.\n\nU.S. citizens and permanent residents complete the FAFSA alongside Mines’ scholarship priority date for federal and institutional aid.',
        sourceUrls: [
          'https://www.sdsmt.edu/admissions-aid/tuition-and-fees/index.html',
          'https://www.sdsmt.edu/admissions-aid/undergraduate-admissions/index.html',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate Education MS, Accelerated BS/MS & STEM PhD pathways',
        bodyEn:
          'Candidates pursuing MS, Engineering Management, Construction Management, or PhD degrees (including atmospheric/environmental sciences, geology/geological engineering, materials engineering, mechanical engineering, nanoscience, physics, data science, and chemical/biological engineering) apply through South Dakota Mines Graduate Admissions.',
        sourceUrls: [
          'https://www.sdsmt.edu/admissions-aid/graduateadmissions/index.html',
          'https://www.sdsmt.edu/academics/academic-departments/index.html',
        ],
      },
      {
        headingEn: 'International Hardrockers: Ivanhoe Center, English exams & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow the Ivanhoe International Center / International Admissions checklist, submitting official transcripts (and credential evaluations where specified) plus English-proficiency scores from TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or qualifying SAT/ACT verbal scores.\n\nAdmitted students submit financial certification to receive Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on sdsmt.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.sdsmt.edu/admissions-aid/international-students/index.html',
          'https://www.sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html',
          'https://www.sdsmt.edu/admissions-aid/tuition-and-fees/index.html',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted for international undergraduates at South Dakota Mines?',
        answerEn:
          'South Dakota Mines’ international undergraduate admissions page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic (alongside qualifying SAT/ACT verbal scores).',
        sourceUrls: ['https://www.sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html'],
      },
      {
        questionEn: 'Where do master’s and PhD applicants submit applications to South Dakota Mines?',
        answerEn:
          'Graduate candidates apply through South Dakota Mines Graduate Admissions at sdsmt.edu/admissions-aid/graduateadmissions/.',
        sourceUrls: ['https://www.sdsmt.edu/admissions-aid/graduateadmissions/index.html'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'gre'],
    relatedCollegeSlugs: ['south-dakota-mines', 'south-dakota-state-university', 'university-of-south-dakota', 'colorado-school-of-mines'],
    relatedGuideSlugs: ['university-of-south-dakota-admission-guide', 'how-to-get-into-colorado-school-of-mines', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'South Dakota Mines — Academic Departments', url: 'https://www.sdsmt.edu/academics/academic-departments/index.html' },
      { label: 'South Dakota Mines — Undergraduate Admissions', url: 'https://www.sdsmt.edu/admissions-aid/undergraduate-admissions/index.html' },
      { label: 'South Dakota Mines — International Students Overview', url: 'https://www.sdsmt.edu/admissions-aid/international-students/index.html' },
      { label: 'South Dakota Mines — International Undergraduate Admissions', url: 'https://www.sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html' },
      { label: 'South Dakota Mines — Graduate Admissions', url: 'https://www.sdsmt.edu/admissions-aid/graduateadmissions/index.html' },
      { label: 'South Dakota Mines — Tuition and Fees', url: 'https://www.sdsmt.edu/admissions-aid/tuition-and-fees/index.html' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['South Dakota Mines admission guide', 'SDSMT Rapid City admissions', 'South Dakota School of Mines international', 'Hardrockers engineering admissions'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'university-of-memphis-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'University of Memphis (UofM) Admission Guide: R1, Law & Nursing',
    descriptionEn:
      'Admissions guide to the University of Memphis (UofM) in Tennessee: Tiger freshman Common App/portal entry, Herff Engineering, Fogelman Business, Humphreys Law, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Mid-South R1 campus', value: 'Public Carnegie R1 research university in Memphis, Tennessee (+ Lambuth)' },
      { label: 'Undergraduate review', value: 'UofM portal or Common App (test-optional admission pathway available)' },
      { label: 'Academic breadth', value: 'Herff Engineering, Fogelman Business, Loewenberg Nursing, Humphreys Law & Scheidt Music' },
      { label: 'Postgraduate entry', value: 'UofM Graduate School master’s/PhD plus Cecil C. Humphreys School of Law (JD)' },
    ],
    sections: [
      {
        headingEn: 'Memphis & Lambuth colleges, Engineering, Nursing & freshman entry',
        bodyEn:
          'Headquartered in Memphis, Tennessee, with its Lambuth campus in Jackson, the University of Memphis (UofM) spans the Herff College of Engineering, the Fogelman College of Business & Economics (including the Crews School of Accountancy), the Kemmons Wilson School of Hospitality and Resort Management, the Loewenberg College of Nursing, the School of Public Health, the School of Communication Sciences and Disorders (audiology/speech-language), the College of Arts & Sciences, the College of Communication and Fine Arts (including the Rudi E. Scheidt School of Music), the College of Education, and the Cecil C. Humphreys School of Law.\n\nFirst-time freshmen apply via UofM’s online portal or the Common App, choosing whether to include ACT/SAT scores under UofM’s test-optional undergraduate review.',
        sourceUrls: [
          'https://www.memphis.edu/academics/colleges-schools.php',
          'https://www.memphis.edu/admissions/',
        ],
      },
      {
        headingEn: 'Tennessee HOPE scholarship, border/capped out-of-state & FAFSA',
        audience: 'domestic',
        bodyEn:
          'UofM publishes distinct tuition schedules for Tennessee residents, border-county qualifiers, and out-of-state students, with Tennessee residents eligible to apply Tennessee Education Lottery (HOPE) awards alongside Tiger merit scholarships.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Direct Loans, Tennessee state aid, and institutional scholarships.',
        sourceUrls: [
          'https://www.memphis.edu/admissions/basics/value.php',
          'https://www.memphis.edu/admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'UofM Graduate School master’s/PhD vs Humphreys School of Law (JD)',
        bodyEn:
          'Master’s, graduate-certificate, AuD, and PhD applicants apply through the University of Memphis Graduate School according to departmental deadlines, transcripts, and assistantship timelines. Juris Doctor (JD) candidates apply separately via LSAC to the Cecil C. Humphreys School of Law in downtown Memphis.',
        sourceUrls: [
          'https://www.memphis.edu/graduateschool/',
          'https://www.memphis.edu/academics/colleges-schools.php',
        ],
      },
      {
        headingEn: 'International Tigers: evaluated records, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants follow UofM’s International Admissions steps, submitting official credential evaluations of foreign transcripts, accepted English-proficiency test scores, and passport documentation.\n\nAdmitted students submit financial verification to Center for International Education Services to obtain Form I-20 for F-1 student visa interviews. Rules change frequently — verify current deadlines and SEVIS rules on memphis.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.memphis.edu/admissions/basics/international.php',
          'https://www.memphis.edu/graduateschool/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the University of Memphis offer a test-optional freshman admission option?',
        answerEn:
          'Yes. First-time freshmen may apply test-optional based on secondary GPA and curriculum rigor, though ACT/SAT scores may still be checked for select scholarships or Tennessee HOPE rules.',
        sourceUrls: ['https://www.memphis.edu/admissions/'],
      },
      {
        questionEn: 'How do Law and Graduate School applications differ at the University of Memphis?',
        answerEn:
          'Master’s and PhD candidates apply via memphis.edu/graduateschool/, while JD candidates apply through LSAC to the Cecil C. Humphreys School of Law.',
        sourceUrls: ['https://www.memphis.edu/graduateschool/', 'https://www.memphis.edu/academics/colleges-schools.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'lsat'],
    relatedCollegeSlugs: ['university-of-memphis', 'university-of-tennessee-knoxville', 'vanderbilt-university'],
    relatedGuideSlugs: ['university-of-tennessee-knoxville-admission-guide', 'how-to-get-into-vanderbilt', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'University of Memphis — Colleges and Schools Directory', url: 'https://www.memphis.edu/academics/colleges-schools.php' },
      { label: 'University of Memphis — Undergraduate Admissions', url: 'https://www.memphis.edu/admissions/' },
      { label: 'University of Memphis — International Admissions Basics', url: 'https://www.memphis.edu/admissions/basics/international.php' },
      { label: 'University of Memphis — Graduate School', url: 'https://www.memphis.edu/graduateschool/' },
      { label: 'University of Memphis — Tuition Value and Affordability', url: 'https://www.memphis.edu/admissions/basics/value.php' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['University of Memphis admission guide', 'UofM Tennessee admissions', 'Humphreys School of Law Memphis', 'University of Memphis international'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'utah-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Utah State University (USU) Logan Admission Guide: R1 & Space',
    descriptionEn:
      'Admissions guide to Utah State University (USU) in Logan: test-optional Aggie freshman entry, Space/Engineering, Huntsman Business, Quinney Natural Resources, WUE/residency, Graduate Studies, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land & space-grant R1', value: 'Public R1 research university in Logan, Utah, plus statewide campuses' },
      { label: 'Degree span', value: 'Technical certificates, associate, bachelor’s, master’s, PhD & DVM' },
      { label: 'Testing & English', value: 'Test-optional GPA admission; TOEFL iBT, IELTS, Duolingo, or C1 Advanced' },
      { label: 'Graduate studies', value: 'School of Graduate Studies master’s & doctoral research fellowships' },
    ],
    sections: [
      {
        headingEn: 'Logan flagship & statewide campuses, Space/Engineering & GPA entry',
        bodyEn:
          'Headquartered in Cache Valley at Logan, Utah — with statewide residential and technical campuses in Price (USU Eastern), Blanding, Moab, Vernal, Brigham City, Tooele, and Salt Lake — Utah State University (USU) spans the College of Engineering (active in space-dynamics and aerospace systems research), the Jon M. Huntsman School of Business, the College of Arts & Sciences, Agriculture and Natural Resources, Emma Eccles Jones Education and Human Services, and Veterinary Medicine.\n\nFirst-year undergraduates apply directly through USU’s online portal, where both general admission and freshman academic scholarship grids are evaluated from cumulative high-school GPA on a test-optional basis (ACT/SAT optional).',
        sourceUrls: [
          'https://www.usu.edu/academics/',
          'https://engineering.usu.edu/',
          'https://artsci.usu.edu/',
          'https://www.usu.edu/admissions/',
        ],
      },
      {
        headingEn: 'Utah resident rates, WUE / non-resident scholarships & FAFSA',
        audience: 'domestic',
        bodyEn:
          'USU publishes distinct tuition tables for Utah residents and non-residents, awarding Western Undergraduate Exchange (WUE) and GPA-indexed non-resident tuition scholarships automatically when freshmen apply before USU’s scholarship deadline (and noting Utah’s statutory pathway for domestic out-of-state students to establish Utah residency after meeting continuous physical-presence rules).\n\nU.S. citizens and permanent residents complete the FAFSA for federal student aid and need-based grants.',
        sourceUrls: [
          'https://www.usu.edu/admissions/',
          'https://gradschool.usu.edu/funding/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Associate pathways, School of Graduate Studies & Veterinary Medicine',
        bodyEn:
          'USU’s statewide campuses confer technical certificates and open-access associate degrees alongside Logan bachelor’s degrees, while master’s and PhD candidates apply through the USU School of Graduate Studies (and DVM candidates via VMCAS and the College of Veterinary Medicine).',
        sourceUrls: [
          'https://www.usu.edu/academics/',
          'https://gradschool.usu.edu/funding/',
        ],
      },
      {
        headingEn: 'International Aggies: four English exam options, finances & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants submit official secondary/university transcripts and prove English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced (or Intensive English Language Institute completion).\n\nAdmitted F-1 students submit passport and financial-support documentation to USU’s Office of Global Engagement to receive Form I-20 for visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on usu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.usu.edu/admissions/international/',
          'https://gradschool.usu.edu/funding/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Utah State University require ACT or SAT scores for undergraduate admission or GPA scholarships?',
        answerEn:
          'No. Utah State University uses unweighted high-school GPA on a test-optional basis for undergraduate admission and freshman academic scholarship grids.',
        sourceUrls: ['https://www.usu.edu/admissions/'],
      },
      {
        questionEn: 'Which English-language exams does USU accept for international admission?',
        answerEn:
          'USU’s international admissions page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.usu.edu/admissions/international/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['utah-state-university', 'university-of-utah', 'brigham-young-university'],
    relatedGuideSlugs: ['university-of-utah-admission-guide', 'us-f1-student-visa-guide', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Utah State University — Academic Programmes and Graduate Studies', url: 'https://www.usu.edu/academics/' },
      { label: 'USU — College of Engineering', url: 'https://engineering.usu.edu/' },
      { label: 'USU — College of Arts & Sciences', url: 'https://artsci.usu.edu/' },
      { label: 'USU — Office of Admissions', url: 'https://www.usu.edu/admissions/' },
      { label: 'USU Admissions — International Students', url: 'https://www.usu.edu/admissions/international/' },
      { label: 'USU School of Graduate Studies — Funding and Tuition', url: 'https://gradschool.usu.edu/funding/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Utah State University admission guide', 'USU Logan admissions', 'Huntsman School of Business USU', 'Utah State international admission'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'middlebury-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Middlebury College Admission Guide: ED, Languages & Aid',
    descriptionEn:
      'Admissions guide to Middlebury College in Vermont: Common App/Coalition/QuestBridge ED I/II & RD, Feb cohort, Language Schools & graduate studies, 100% need-based aid, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Champlain Valley campus', value: 'Private liberal-arts college in Middlebury, Vermont (+ Language Schools & MIIS)' },
      { label: 'Undergraduate portals', value: 'Common App, Coalition Application, or QuestBridge (ED I, ED II & RD)' },
      { label: 'Testing & English', value: 'Test-optional SAT/ACT; TOEFL iBT, IELTS Academic, Duolingo, or C1 Advanced' },
      { label: 'Distinctive calendar', value: '4-1-4 academic year (with January Winter Term) plus September & February intakes' },
    ],
    sections: [
      {
        headingEn: 'Vermont liberal-arts majors, 4-1-4 Winter Term & ED/RD/Feb entry',
        bodyEn:
          'Located in Middlebury, Vermont, between the Green Mountains and Lake Champlain, Middlebury College offers a residential Bachelor of Arts curriculum across 45+ departments and programmes in languages, humanities (anchored by the Axinn Center), social sciences, environmental studies, computer science, mathematics, and natural sciences, structured on a 4-1-4 calendar with an intensive January Winter Term.\n\nFirst-year candidates apply via the Common App, Coalition Application, or QuestBridge across Early Decision I, Early Decision II, and Regular Decision — for admission to either the traditional September class or Middlebury’s signature mid-year February (“Feb”) cohort. SAT and ACT scores are evaluated on a test-optional basis.',
        sourceUrls: [
          'https://www.middlebury.edu/college/academics',
          'https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines',
        ],
      },
      {
        headingEn: 'Comprehensive private fee, 100% demonstrated-need aid & FAFSA / CSS',
        audience: 'domestic',
        bodyEn:
          'Middlebury charges a single comprehensive private fee covering tuition, room, board, and student activities regardless of state residency, practicing need-blind admission for U.S. citizens, permanent residents, and undocumented domestic high-school students while meeting 100% of demonstrated financial need.\n\nDomestic financial-aid applicants submit both the FAFSA and the CSS Profile by their round’s published deadline.',
        sourceUrls: [
          'https://www.middlebury.edu/college/admissions/financial-aid',
          'https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Middlebury Language Schools, Bread Loaf & graduate pathways',
        bodyEn:
          'While the Vermont undergraduate campus focuses exclusively on the Bachelor of Arts, Middlebury’s broader academic institutions confer master’s and select doctoral degrees in modern languages (including the Doctor of Modern Languages) through the Middlebury Language Schools, Bread Loaf School of English, and international policy/translation programmes, each running its own graduate admissions portal.',
        sourceUrls: [
          'https://www.middlebury.edu/college/academics',
          'https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines',
        ],
      },
      {
        headingEn: 'International Panthers: English proficiency, need-aware aid & I-20',
        audience: 'international',
        bodyEn:
          'International first-year applicants follow the same ED I, ED II, and RD deadlines, submitting secondary transcripts and demonstrating English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, or Cambridge C1 Advanced when secondary instruction was not in English. Middlebury meets 100% of demonstrated need for admitted international undergraduates on a need-aware admission basis (requiring CSS Profile submission at application time).\n\nEnrolling students work with International Student and Scholar Services to obtain Form I-20 for F-1 visa processing. Rules change frequently — verify current policies on middlebury.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines',
          'https://www.middlebury.edu/college/admissions/financial-aid',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What is Middlebury College’s “Feb” admission cohort?',
        answerEn:
          'Alongside September freshmen, Middlebury admits a cohort of first-year students who spend autumn pursuing work, travel, or independent projects before matriculating on the Vermont campus in February and graduating in February four years later.',
        sourceUrls: ['https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines'],
      },
      {
        questionEn: 'Which English-language tests can international applicants submit to Middlebury?',
        answerEn:
          'Middlebury accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and Cambridge C1 Advanced when English has not been the primary language of instruction.',
        sourceUrls: ['https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'cambridge-c1-advanced'],
    relatedCollegeSlugs: ['middlebury-college', 'university-of-vermont', 'norwich-university', 'bowdoin-college'],
    relatedGuideSlugs: ['university-of-vermont-admission-guide', 'common-app-vs-coalition-app', 'fafsa-explained-how-to-apply'],
    sources: [
      { label: 'Middlebury College — Academics, Language Schools and Departments', url: 'https://www.middlebury.edu/college/academics' },
      { label: 'Middlebury Admissions — Application Instructions and Deadlines', url: 'https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines' },
      { label: 'Middlebury Admissions — Financial Aid Overview', url: 'https://www.middlebury.edu/college/admissions/financial-aid' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Middlebury College admission guide', 'Middlebury Feb admissions', 'Middlebury Language Schools', 'Middlebury international financial aid'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'norwich-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Norwich University Admission Guide: Corps, Civilian & Cyber',
    descriptionEn:
      'Admissions guide to Norwich University in Northfield, Vermont: Corps of Cadets vs civilian student lifestyles, Common App rolling entry, Engineering/Cyber/Nursing, online master’s, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Dual-lifestyle campus', value: 'Private military & civilian university in Northfield, Vermont' },
      { label: 'Degree levels', value: 'Bachelor’s and master’s degrees (on-campus residential + Norwich Online)' },
      { label: 'Undergraduate portals', value: 'Common App or Norwich application (rolling, test-optional SAT/ACT)' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, or Duolingo English Test' },
    ],
    sections: [
      {
        headingEn: 'Northfield Corps of Cadets vs civilian lifestyle & Common App entry',
        bodyEn:
          'Located in Northfield, Vermont, as the oldest private military college in the United States and birthplace of ROTC, Norwich University uniquely enrolls both uniformed Corps of Cadets students and traditional civilian residential students side by side across the College of Professional Schools (Engineering, Architecture + Art, Business, Cybersecurity/Computer Science, and Nursing), the College of Arts and Sciences, and the College of National Services.\n\nProspective undergraduates apply free on a rolling, test-optional basis via the Common App or Norwich’s online portal, selecting either the Corps of Cadets or civilian lifestyle (with no U.S. military service obligation required simply for joining the Corps unless accepting a federal ROTC commissioning contract).',
        sourceUrls: [
          'https://www.norwich.edu/academics/colleges-and-schools',
          'https://www.norwich.edu/admissions-and-aid',
        ],
      },
      {
        headingEn: 'Private tuition, ROTC room-and-board awards & FAFSA financial aid',
        audience: 'domestic',
        bodyEn:
          'As a private university, Norwich charges one residential tuition schedule regardless of state residency, offering institutional merit awards, General I.D. White room-and-board supplements for national ROTC scholarship winners, and military/veteran benefits.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Direct Loans, state grants, and Norwich institutional aid.',
        sourceUrls: [
          'https://home.norwich.edu/on/admissions-aid/scholarships-awards-military-benefits',
          'https://www.norwich.edu/admissions-and-aid',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Master’s & accelerated master’s degrees (no doctoral programmes)',
        bodyEn:
          'Norwich confers bachelor’s and master’s degrees (including Master of Architecture on campus plus online master’s tracks in cybersecurity, international relations, military history, civil engineering, leadership, nursing, and business through the College of Graduate and Continuing Studies); it does not award doctoral degrees.',
        sourceUrls: [
          'https://www.norwich.edu/academics/colleges-and-schools',
          'https://www.norwich.edu/academics/programs',
        ],
      },
      {
        headingEn: 'International students: Cadet or civilian choice, English tests & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduates may enrol as either civilian students or international members of the Corps of Cadets on the Northfield campus, submitting secondary transcripts and demonstrating English proficiency via TOEFL iBT, IELTS Academic, or the Duolingo English Test (note that F-1 status requires full-time on-campus enrolment rather than purely online graduate study).\n\nAdmitted students submit financial certification to Norwich’s International Center to obtain Form I-20 for F-1 visa interviews. Rules change frequently — verify current rules on norwich.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://home.norwich.edu/on/admissions-aid/apply/international-and-exchange-student-admissions',
          'https://home.norwich.edu/on/admissions-aid/scholarships-awards-military-benefits',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all Norwich University undergraduates have to join the Corps of Cadets or serve in the military?',
        answerEn:
          'No. Undergraduates choose between the uniformed Corps of Cadets and a traditional civilian campus lifestyle, and Corps participation alone carries no military service obligation unless paired with a commissioning contract.',
        sourceUrls: ['https://www.norwich.edu/academics/colleges-and-schools', 'https://www.norwich.edu/admissions-and-aid'],
      },
      {
        questionEn: 'Which English-language exams does Norwich University accept for international admission?',
        answerEn:
          'Norwich’s international admissions page accepts TOEFL iBT, IELTS Academic, and the Duolingo English Test.',
        sourceUrls: ['https://home.norwich.edu/on/admissions-aid/apply/international-and-exchange-student-admissions'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test'],
    relatedCollegeSlugs: ['norwich-university', 'university-of-vermont', 'middlebury-college'],
    relatedGuideSlugs: ['university-of-vermont-admission-guide', 'us-military-service-academies-admissions-and-nominations', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Norwich University — Colleges and Schools Overview', url: 'https://www.norwich.edu/academics/colleges-and-schools' },
      { label: 'Norwich University — On-Campus and Online Programmes', url: 'https://www.norwich.edu/academics/programs' },
      { label: 'Norwich University — Admissions and Aid', url: 'https://www.norwich.edu/admissions-and-aid' },
      { label: 'Norwich University — International and Exchange Student Admissions', url: 'https://home.norwich.edu/on/admissions-aid/apply/international-and-exchange-student-admissions' },
      { label: 'Norwich University — Scholarships, Awards and Military Benefits', url: 'https://home.norwich.edu/on/admissions-aid/scholarships-awards-military-benefits' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Norwich University admission guide', 'Norwich Corps of Cadets vs civilian', 'Norwich cybersecurity admissions', 'Norwich Vermont international'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'washington-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Washington State University (WSU) Pullman Admission Guide',
    descriptionEn:
      'Complete admissions guide to Washington State University (WSU): Common App/WSU entry across Pullman and 5 statewide campuses, Voiland Engineering, Murrow Communication, Carson Business, MD/DVM/PharmD, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Land-grant R1 system', value: 'Public R1 flagship in Pullman plus Spokane, Tri-Cities, Vancouver, Everett & Global' },
      { label: 'Undergraduate policy', value: 'WSU portal or Common App — SAT and ACT test-free (scores not used in review)' },
      { label: 'Colleges', value: 'Voiland Engineering, Carson Business, Murrow Communication, Floyd MD, Vet Med & PharmD' },
      { label: 'Regional affordability', value: 'Washington College Grant for residents plus WUE & Cougar Award for non-residents' },
    ],
    sections: [
      {
        headingEn: 'Pullman & statewide campuses, Voiland, Murrow & test-free entry',
        bodyEn:
          'Headquartered on the Palouse in Pullman, Washington, with campuses in Spokane (health sciences), Tri-Cities, Vancouver, Everett, and Global Campus online, Washington State University (WSU) spans the Voiland College of Engineering and Architecture, the Carson College of Business, the Edward R. Murrow College of Communication, Arts and Sciences, Agricultural, Human, and Natural Resource Sciences, Education, Sport and Human Sciences, Nursing, Pharmacy and Pharmaceutical Sciences, Veterinary Medicine, and the Elson S. Floyd College of Medicine.\n\nFirst-year candidates apply via WSU’s online application or the Common App. Under Washington public-university policy, WSU does not require or use SAT or ACT scores in freshman admission or scholarship review, focusing on College Academic Distribution Requirements (CADRs) and secondary GPA.',
        sourceUrls: [
          'https://wsu.edu/academics/',
          'https://admission.wsu.edu/apply/first-year-students/',
        ],
      },
      {
        headingEn: 'Washington resident tuition, WUE / Cougar Awards & FAFSA / WASFA',
        audience: 'domestic',
        bodyEn:
          'WSU publishes distinct tuition rates for Washington residents and out-of-state students, automatically awarding Western Undergraduate Exchange (WUE) or Cougar Academic Awards to eligible non-resident freshmen who meet GPA thresholds and apply on time.\n\nDomestic students file the FAFSA (or WASFA for eligible Washington residents) for federal Pell Grants, the Washington College Grant / Cougar Commitment, and institutional aid.',
        sourceUrls: [
          'https://admission.wsu.edu/cost/',
          'https://admission.wsu.edu/apply/first-year-students/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'WSU Graduate School vs Floyd Medicine (MD), DVM & PharmD',
        bodyEn:
          'Master’s and PhD applicants apply through the WSU Graduate School according to programme deadlines and campus availability. First-professional clinical applicants apply through AMCAS (Elson S. Floyd College of Medicine — note Washington-ties eligibility rules), VMCAS (College of Veterinary Medicine), or PharmCAS (College of Pharmacy and Pharmaceutical Sciences).',
        sourceUrls: [
          'https://wsu.edu/academics/',
          'https://admission.wsu.edu/apply/',
        ],
      },
      {
        headingEn: 'International Cougars: overseas transcripts, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants follow WSU International Programs’ admission instructions, submitting secondary/post-secondary records and meeting WSU’s English-proficiency requirement for their chosen campus.\n\nAdmitted students provide financial verification to International Student and Scholar Services to obtain Form I-20 for F-1 visa processing. Rules change frequently — verify current requirements on admission.wsu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://admission.wsu.edu/apply/international-students/',
          'https://admission.wsu.edu/cost/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Washington State University consider SAT or ACT scores in freshman admission?',
        answerEn:
          'No. WSU does not require or use SAT or ACT scores when making undergraduate admission or general academic scholarship decisions.',
        sourceUrls: ['https://admission.wsu.edu/apply/first-year-students/'],
      },
      {
        questionEn: 'Can out-of-state freshmen qualify for WUE tuition reductions at WSU?',
        answerEn:
          'Yes. Qualifying freshmen from Western Undergraduate Exchange partner states who meet WSU’s published GPA benchmark and application deadline are considered for WUE awards.',
        sourceUrls: ['https://admission.wsu.edu/cost/', 'https://admission.wsu.edu/apply/first-year-students/'],
      },
    ],
    relatedExamSlugs: ['mcat'],
    relatedCollegeSlugs: ['washington-state-university', 'university-of-washington', 'seattle-university', 'north-seattle-college'],
    relatedGuideSlugs: ['how-to-get-into-university-of-washington', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Washington State University — Academic Colleges Overview', url: 'https://wsu.edu/academics/' },
      { label: 'WSU Admission — First-Year Students', url: 'https://admission.wsu.edu/apply/first-year-students/' },
      { label: 'WSU Admission — International Students', url: 'https://admission.wsu.edu/apply/international-students/' },
      { label: 'WSU Admission — Apply Overview', url: 'https://admission.wsu.edu/apply/' },
      { label: 'WSU Admission — Tuition and Cost Estimates', url: 'https://admission.wsu.edu/cost/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Washington State University admission guide', 'WSU Pullman admissions', 'Voiland College of Engineering', 'Murrow College of Communication'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },

  {
    slug: 'seattle-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Seattle University Admission Guide: Common App, STEM, Nursing & Law',
    descriptionEn:
      'Admissions guide to Seattle University in Washington: Common App Early Action & Regular Decision, Science & Engineering, Albers Business, Nursing, Graduate & Law (JD), and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Capitol Hill / First Hill campus', value: 'Private urban university in central Seattle, Washington' },
      { label: 'First-year portal', value: 'Common App (Early Action & Regular Decision; test-optional SAT/ACT)' },
      { label: 'English exam options', value: 'TOEFL iBT, IELTS Academic, Duolingo, PTE Academic, or C1 Advanced' },
      { label: 'Schools', value: 'Science & Engineering, Albers Business, Nursing & Health, Humanities/Social Sciences, Ed & Law' },
    ],
    sections: [
      {
        headingEn: 'Central Seattle schools, Science & Engineering, Albers & Common App',
        bodyEn:
          'Located across Capitol Hill and First Hill in central Seattle, Washington, Seattle University organises instruction on a quarter calendar across the College of Science and Engineering (featuring year-long industry-sponsored senior design projects), the Albers School of Business and Economics, the College of Nursing and Health Sciences, the College of Humanities, Education and Social Sciences, the School of Education, and the Seattle University School of Law.\n\nFirst-year candidates apply exclusively via the Common App under Early Action (November) or Regular Decision (January), with direct-entry Nursing and Diagnostic Ultrasound requiring prerequisite math/science preparation. SAT and ACT submission is test-optional.',
        sourceUrls: [
          'https://www.seattleu.edu/academics/schools-and-colleges/',
          'https://www.seattleu.edu/admissions-aid/undergraduate-admissions/first-year-admissions/how-to-apply/',
        ],
      },
      {
        headingEn: 'Private quarter-system tuition, merit awards & FAFSA / WASFA aid',
        audience: 'domestic',
        bodyEn:
          'As a private university, Seattle University charges one undergraduate tuition schedule regardless of state residency, automatically reviewing all Common App applicants for four-year renewable merit scholarships.\n\nU.S. citizens, permanent residents, and eligible Washington residents complete the FAFSA (or WASFA for Washington College Grant eligibility) for federal, state, and institutional need-based aid.',
        sourceUrls: [
          'https://www.seattleu.edu/admissions-aid/tuition-and-fees/',
          'https://www.seattleu.edu/admissions-aid/undergraduate-admissions/first-year-admissions/how-to-apply/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate master’s, DNP/EdD & Seattle University School of Law (JD)',
        bodyEn:
          'Master’s and doctoral candidates in computer science, data science, business (Albers MBA/MS), counseling, education (EdD), and nursing practice (DNP) apply through Seattle University Graduate Admissions, while Juris Doctor (JD) and LLM applicants apply through LSAC to the School of Law.',
        sourceUrls: [
          'https://www.seattleu.edu/admissions-aid/graduate-admissions/',
          'https://www.seattleu.edu/academics/schools-and-colleges/',
        ],
      },
      {
        headingEn: 'International Redhawks: five English exam options, merit aid & I-20',
        audience: 'international',
        bodyEn:
          'International first-year and transfer applicants submit official transcripts (with certified translations or credential evaluations where required) and prove English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or Cambridge C1 Advanced. Admitted international freshmen are automatically considered for merit scholarships.\n\nEnrolling students submit Declaration of Finances documentation to the International Student Center to receive Form I-20 for F-1 student visa processing. Rules change frequently — verify current deadlines and SEVIS rules on seattleu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.seattleu.edu/admissions-aid/international-admissions/international-undergraduate/',
          'https://www.seattleu.edu/admissions-aid/tuition-and-fees/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language tests are accepted for international undergraduate admission at Seattle University?',
        answerEn:
          'Seattle University accepts TOEFL iBT, IELTS Academic, Duolingo English Test, PTE Academic, and Cambridge C1 Advanced.',
        sourceUrls: ['https://www.seattleu.edu/admissions-aid/international-admissions/international-undergraduate/'],
      },
      {
        questionEn: 'Are international freshmen eligible for merit scholarships at Seattle University?',
        answerEn:
          'Yes. International undergraduate applicants are automatically evaluated for merit-based institutional scholarships during Common App admission review.',
        sourceUrls: ['https://www.seattleu.edu/admissions-aid/international-admissions/international-undergraduate/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'cambridge-c1-advanced', 'lsat'],
    relatedCollegeSlugs: ['seattle-university', 'university-of-washington', 'washington-state-university', 'north-seattle-college'],
    relatedGuideSlugs: ['how-to-get-into-university-of-washington', 'common-app-vs-coalition-app', 'us-f1-student-visa-guide'],
    sources: [
      { label: 'Seattle University — Schools and Colleges', url: 'https://www.seattleu.edu/academics/schools-and-colleges/' },
      { label: 'Seattle University — First-Year How to Apply', url: 'https://www.seattleu.edu/admissions-aid/undergraduate-admissions/first-year-admissions/how-to-apply/' },
      { label: 'Seattle University — International Undergraduate Admissions', url: 'https://www.seattleu.edu/admissions-aid/international-admissions/international-undergraduate/' },
      { label: 'Seattle University — Graduate Admissions', url: 'https://www.seattleu.edu/admissions-aid/graduate-admissions/' },
      { label: 'Seattle University — Tuition and Fees', url: 'https://www.seattleu.edu/admissions-aid/tuition-and-fees/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Seattle University admission guide', 'Albers School of Business admissions', 'Seattle University Nursing admissions', 'Seattle University international'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'marshall-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Marshall University Huntington Admission Guide: R2, MD & PharmD',
    descriptionEn:
      'Admissions guide to Marshall University in Huntington, West Virginia: freshman GPA/ACT/SAT admission, Lewis Business, Aviation/Engineering, Joan C. Edwards Medicine (MD), PharmD, Metro tuition, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Ohio River R2 campus', value: 'Public research university in Huntington, West Virginia (+ South Charleston)' },
      { label: 'Degree span', value: 'Associate, bachelor’s, master’s, PhD, Joan C. Edwards MD & PharmD' },
      { label: 'English proficiency', value: 'TOEFL iBT, IELTS Academic, Duolingo English Test, or PTE Academic' },
      { label: 'Regional affordability', value: 'WV resident, Metro counties (OH/KY border) & distance/non-resident tiers' },
    ],
    sections: [
      {
        headingEn: 'Huntington colleges, Aviation/Engineering, Lewis Business & entry',
        bodyEn:
          'Located along the Ohio River in Huntington, West Virginia, Marshall University spans the Brad D. Smith Schools of Business / Lewis College of Business, the College of Engineering and Computer Sciences, the Bill Noe Flight School (aviation), the College of Science, the College of Health Professions, the College of Education and Professional Development, the College of Liberal Arts, the College of Arts and Media, the School of Pharmacy, and the Joan C. Edwards School of Medicine.\n\nFirst-time freshmen apply through Marshall’s online portal, qualifying via high-school GPA without test scores or with ACT/SAT scores (with select nursing, engineering, and merit programmes checking specific GPA/math benchmarks).',
        sourceUrls: [
          'https://www.marshall.edu/academics/',
          'https://catalog.marshall.edu/',
          'https://www.marshall.edu/admissions/freshman/',
        ],
      },
      {
        headingEn: 'WV resident, Ohio/Kentucky Metro rate, Promise & FAFSA aid',
        audience: 'domestic',
        bodyEn:
          'Marshall publishes three primary residential tuition tiers: West Virginia resident, Metro Rate (for students in qualifying bordering counties of southern Ohio and eastern Kentucky), and non-resident, alongside Marshall’s Forward / tuition-free initiatives for income-eligible residents.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, West Virginia Promise / Higher Education Grant awards (for state residents), and Thundering Herd merit scholarships.',
        sourceUrls: [
          'https://www.marshall.edu/tuition/',
          'https://www.marshall.edu/admissions/freshman/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Graduate Admissions vs Joan C. Edwards Medicine (MD) & PharmD',
        bodyEn:
          'Master’s, specialist, PsyD, EdD, DPT, and PhD candidates apply through Marshall Graduate Admissions, while Doctor of Medicine (MD) candidates apply via AMCAS to the Joan C. Edwards School of Medicine and Doctor of Pharmacy (PharmD) candidates apply via PharmCAS to the Marshall School of Pharmacy.',
        sourceUrls: [
          'https://www.marshall.edu/graduate-admissions/',
          'https://www.marshall.edu/academics/',
        ],
      },
      {
        headingEn: 'International Thundering Herd: English proof, transcripts & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants apply via Marshall International Admissions, submitting evaluated academic transcripts and proving English proficiency via TOEFL iBT, IELTS Academic, the Duolingo English Test, PTE Academic, or qualifying SAT/ACT verbal scores.\n\nAdmitted students submit financial documentation covering Marshall’s annual international estimate to receive Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on marshall.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.marshall.edu/international-admissions/',
          'https://www.marshall.edu/international-admissions/proof-of-english-proficiency/',
          'https://www.marshall.edu/tuition/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language exams does Marshall University accept for international admission?',
        answerEn:
          'Marshall University’s proof-of-English-proficiency page accepts TOEFL iBT, IELTS Academic, the Duolingo English Test, and PTE Academic (alongside qualifying SAT/ACT reading/English scores).',
        sourceUrls: ['https://www.marshall.edu/international-admissions/proof-of-english-proficiency/'],
      },
      {
        questionEn: 'Who qualifies for Marshall University’s Metro tuition rate?',
        answerEn:
          'Marshall publishes reduced Metro tuition rates for residents of designated bordering counties in Ohio and Kentucky near Huntington; check marshall.edu/tuition/ for the current county list.',
        sourceUrls: ['https://www.marshall.edu/tuition/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'toefl', 'ielts', 'duolingo-english-test', 'pte-academic', 'mcat'],
    relatedCollegeSlugs: ['marshall-university', 'west-virginia-university', 'west-virginia-state-university'],
    relatedGuideSlugs: ['us-f1-student-visa-guide', 'fafsa-explained-how-to-apply', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'Marshall University — Academic Programmes and Professional Schools', url: 'https://www.marshall.edu/academics/' },
      { label: 'Marshall University Catalog — Colleges and Departments', url: 'https://catalog.marshall.edu/' },
      { label: 'Marshall Admissions — First-Time Freshmen', url: 'https://www.marshall.edu/admissions/freshman/' },
      { label: 'Marshall University — International Admissions', url: 'https://www.marshall.edu/international-admissions/' },
      { label: 'Marshall International Admissions — Proof of English Proficiency', url: 'https://www.marshall.edu/international-admissions/proof-of-english-proficiency/' },
      { label: 'Marshall University — Graduate Admissions', url: 'https://www.marshall.edu/graduate-admissions/' },
      { label: 'Marshall University — Tuition and Fees', url: 'https://www.marshall.edu/tuition/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Marshall University admission guide', 'Marshall Huntington WV admissions', 'Joan C Edwards School of Medicine', 'Marshall Metro tuition'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'west-virginia-state-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'West Virginia State University (WVSU) Institute Admission Guide',
    descriptionEn:
      'Admissions guide to West Virginia State University (WVSU) in Institute (Charleston metro): 1890 land-grant colleges, undergraduate checklist, graduate master’s/biotech tracks, FAFSA aid, and F-1 visas.',
    readMinutes: 5,
    keyFacts: [
      { label: 'Charleston-metro HBCU', value: 'Public 1890 land-grant HBCU university in Institute, West Virginia' },
      { label: 'Colleges', value: 'Business/Sciences/Technology, Arts/Humanities/Public Affairs & Education/Health/Social Sciences' },
      { label: 'Degree levels', value: 'Bachelor’s, master’s, and doctoral pathways' },
      { label: 'Undergraduate portal', value: 'WVSU online admissions portal with rolling review' },
    ],
    sections: [
      {
        headingEn: 'Institute campus colleges & undergraduate admission steps',
        bodyEn:
          'Situated in Institute, West Virginia — immediately west of Charleston in the Kanawha Valley — West Virginia State University (WVSU) is an 1890 land-grant institution organised across the College of Business, Sciences, and Technology, the College of Arts, Humanities, and Public Affairs, and the College of Education, Health, and Social Sciences (including Nursing and Social Work).\n\nProspective freshmen and transfer students apply online through WVSU’s undergraduate admissions portal, submitting official high-school or collegiate transcripts and checking WVSU’s admissions pages for placement and program-specific nursing/education standards.',
        sourceUrls: [
          'https://wvstateu.edu/academics/',
          'https://wvstateu.edu/admissions/undergraduate-admissions/',
        ],
      },
      {
        headingEn: 'West Virginia resident vs non-resident tuition, TMCF & FAFSA',
        audience: 'domestic',
        bodyEn:
          'WVSU publishes separate tuition schedules for West Virginia residents and out-of-state students, participating in West Virginia Promise and Higher Education Grant programmes for residents as well as Thurgood Marshall College Fund (TMCF) and Yellow Jacket institutional scholarships.\n\nU.S. citizens and permanent residents complete the FAFSA alongside WVSU’s financial-aid deadlines.',
        sourceUrls: [
          'https://wvstateu.edu/admissions/financial-aid/',
          'https://wvstateu.edu/admissions/undergraduate-admissions/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'WVSU Graduate Admissions master’s & biotechnology/leadership tracks',
        bodyEn:
          'Graduate candidates pursuing master’s or doctoral programmes — including biotechnology, computer science, public administration, criminal justice administration, instructional leadership, and sport studies — apply through WVSU Graduate Admissions, providing official bachelor’s transcripts, statements, and departmental materials.',
        sourceUrls: [
          'https://wvstateu.edu/admissions/graduate-admissions/',
          'https://wvstateu.edu/academics/',
        ],
      },
      {
        headingEn: 'International Yellow Jackets: NACES transcripts, English proof & I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants complete WVSU’s international admission checklist: online application, the published international application fee, official NACES-evaluated transcripts, proof of English language proficiency, statement of purpose, passport ID copy, immunization records, and a Financial Affidavit of Support with bank statements.\n\nAdmitted students receive Form I-20 (or SEVIS transfer clearance) for F-1 student visa status. Rules change frequently — verify current requirements on wvstateu.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://wvstateu.edu/admissions/international-student-admissions/international-undergraduate-student-admissions/',
          'https://wvstateu.edu/admissions/financial-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What credential evaluation is required for international applicants to WVSU?',
        answerEn:
          'WVSU’s international undergraduate checklist requires foreign transcripts evaluated by a NACES-member agency alongside proof of English proficiency and a financial affidavit with bank statements.',
        sourceUrls: ['https://wvstateu.edu/admissions/international-student-admissions/international-undergraduate-student-admissions/'],
      },
      {
        questionEn: 'Which three academic colleges house WVSU’s degree programmes?',
        answerEn:
          'WVSU’s programmes sit within the College of Business, Sciences, and Technology, the College of Arts, Humanities, and Public Affairs, and the College of Education, Health, and Social Sciences.',
        sourceUrls: ['https://wvstateu.edu/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['west-virginia-state-university', 'west-virginia-university', 'marshall-university'],
    relatedGuideSlugs: ['us-f1-student-visa-guide', 'fafsa-explained-how-to-apply', 'how-to-apply-to-us-universities-as-an-international-student'],
    sources: [
      { label: 'West Virginia State University — Academic Colleges', url: 'https://wvstateu.edu/academics/' },
      { label: 'WVSU — Undergraduate Admissions', url: 'https://wvstateu.edu/admissions/undergraduate-admissions/' },
      { label: 'WVSU — International Undergraduate Student Admissions', url: 'https://wvstateu.edu/admissions/international-student-admissions/international-undergraduate-student-admissions/' },
      { label: 'WVSU — Graduate Admissions', url: 'https://wvstateu.edu/admissions/graduate-admissions/' },
      { label: 'WVSU — Financial Aid Overview', url: 'https://wvstateu.edu/admissions/financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['West Virginia State University admission guide', 'WVSU Institute WV admissions', 'WVSU biotechnology master’s', 'WVSU international checklist'],
    tags: ['us-admissions', 'us-public-university-admissions'],
  },

  {
    slug: 'marquette-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'Marquette University Milwaukee Admission Guide: STEM, Nursing & Law',
    descriptionEn:
      'Complete admissions guide to Marquette University in Milwaukee, Wisconsin: Common App/Marquette direct-to-college entry, Opus Engineering co-op, Business, Nursing, Dental (DDS), Law (JD), and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Downtown Milwaukee R2', value: 'Private research university in downtown Milwaukee, Wisconsin' },
      { label: 'First-year portals', value: 'Common App or Marquette free online application (direct-to-college; test-optional)' },
      { label: 'Direct-entry colleges', value: 'Opus Engineering, Klingler Arts & Sciences, Business, Diederich Comm, Nursing, Health & Ed' },
      { label: 'Professional schools', value: 'School of Dentistry (DDS), Marquette Law School (JD) & Graduate School' },
    ],
    sections: [
      {
        headingEn: 'Milwaukee direct-to-college admission, Opus Engineering & Nursing',
        bodyEn:
          'Located near downtown Milwaukee, Wisconsin, Marquette University admits undergraduates directly into one of seven freshman-admitting colleges — the Opus College of Engineering (known for multi-term co-op placements), the Klingler College of Arts and Sciences, the College of Business Administration, the Diederich College of Communication, the College of Nursing, the College of Health Sciences (including direct-entry Physical Therapy and Physician Assistant tracks), and the College of Education — alongside the School of Dentistry, Marquette Law School, and the Graduate School.\n\nFirst-year candidates apply with no application fee via the Common App or Marquette’s institutional application, under Marquette’s test-optional SAT/ACT review.',
        sourceUrls: [
          'https://www.marquette.edu/academics/',
          'https://www.marquette.edu/apply/apply.php',
        ],
      },
      {
        headingEn: 'Private Milwaukee tuition, Père Marquette scholarships & FAFSA',
        audience: 'domestic',
        bodyEn:
          'As a private university, Marquette charges one undergraduate tuition schedule regardless of state residency, automatically reviewing all freshmen for four-year Père Marquette merit scholarships at admission.\n\nU.S. citizens and permanent residents submit the FAFSA (no CSS Profile required for general domestic review) to qualify for federal Pell Grants, Wisconsin Tuition Grants (for eligible state residents), and Marquette need-based aid.',
        sourceUrls: [
          'https://www.marquette.edu/tuition-financial-aid/',
          'https://www.marquette.edu/apply/apply.php',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Marquette Graduate School vs School of Dentistry (DDS) & Law (JD)',
        bodyEn:
          'Master’s and PhD applicants apply through the Marquette Graduate School (or Graduate School of Management for MBA/specialized business degrees), while Doctor of Dental Surgery (DDS) candidates apply via AADSAS to the School of Dentistry and Juris Doctor (JD) candidates apply via LSAC to Marquette University Law School.',
        sourceUrls: [
          'https://www.marquette.edu/grad/',
          'https://www.marquette.edu/academics/',
        ],
      },
      {
        headingEn: 'International Golden Eagles: OIE process, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate applicants work with Marquette’s Office of International Education (OIE), submitting official secondary transcripts, accepted English-proficiency test scores, and international merit-scholarship materials via the Common App or Marquette portal.\n\nAdmitted students provide financial sponsorship proof to OIE to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on marquette.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://www.marquette.edu/oie/prospective-students/application-process.php',
          'https://www.marquette.edu/tuition-financial-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Marquette University admit freshmen directly into Engineering, Nursing, and Business?',
        answerEn:
          'Yes. Marquette uses a direct-to-college admission model so admitted freshmen enter Opus Engineering, Nursing, Business, Health Sciences, Communication, Education, or Arts & Sciences in year one.',
        sourceUrls: ['https://www.marquette.edu/academics/', 'https://www.marquette.edu/apply/apply.php'],
      },
      {
        questionEn: 'Does Marquette charge an undergraduate application fee?',
        answerEn:
          'No. Marquette evaluates first-year applications free of charge on both the Common App and its institutional portal.',
        sourceUrls: ['https://www.marquette.edu/apply/apply.php'],
      },
    ],
    relatedExamSlugs: ['sat', 'act', 'lsat', 'dat'],
    relatedCollegeSlugs: ['marquette-university', 'university-of-wisconsin-madison', 'university-of-wisconsinmilwaukee', 'milwaukee-school-of-engineering'],
    relatedGuideSlugs: ['how-to-get-into-university-of-wisconsin-madison', 'milwaukee-school-of-engineering-admission-guide', 'common-app-vs-coalition-app'],
    sources: [
      { label: 'Marquette University — Academic Colleges and Schools', url: 'https://www.marquette.edu/academics/' },
      { label: 'Marquette University — Undergraduate Application Options', url: 'https://www.marquette.edu/apply/apply.php' },
      { label: 'Marquette Office of International Education — Application Process', url: 'https://www.marquette.edu/oie/prospective-students/application-process.php' },
      { label: 'Marquette University — Graduate School', url: 'https://www.marquette.edu/grad/' },
      { label: 'Marquette University — Tuition and Financial Aid', url: 'https://www.marquette.edu/tuition-financial-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['Marquette University admission guide', 'Opus College of Engineering Marquette', 'Marquette Nursing and Dental admissions', 'Marquette Milwaukee international'],
    tags: ['us-admissions', 'us-private-and-tech-university-admissions'],
  },

  {
    slug: 'university-of-wisconsin-milwaukee-admission-guide',
    category: 'admissions',
    region: 'usa',
    titleEn: 'UW–Milwaukee (UWM) Admission Guide: R1, Architecture & Freshwater',
    descriptionEn:
      'Complete admissions guide to the University of Wisconsin–Milwaukee (UWM): Universities of Wisconsin / Common App entry, Architecture, Engineering, Lubar Business, Freshwater Sciences, Graduate School, and F-1 visas.',
    readMinutes: 6,
    keyFacts: [
      { label: 'Lake Michigan R1', value: 'Public Carnegie R1 research university in Milwaukee, Wisconsin' },
      { label: 'First-year portals', value: 'Universities of Wisconsin application or Common App (ACT/SAT optional)' },
      { label: 'Unique schools', value: 'Wisconsin’s public School of Architecture & Urban Planning + School of Freshwater Sciences' },
      { label: 'Degree span', value: 'Associate (general studies), bachelor’s, master’s, PhD & clinical health doctorates' },
    ],
    sections: [
      {
        headingEn: 'Milwaukee East Side schools, Architecture, Freshwater & freshman entry',
        bodyEn:
          'Located near Lake Michigan on Milwaukee’s East Side, the University of Wisconsin–Milwaukee (UWM) is one of Wisconsin’s two public R1 doctoral universities, spanning the College of Engineering & Applied Science, the Lubar College of Business, the College of Letters & Science, the School of Architecture & Urban Planning, the School of Freshwater Sciences, the School of Information Studies, the Joseph J. Zilber College of Public Health, the College of Health Professions & Sciences (including Nursing and Rehabilitation Sciences), the School of Education, the Peck School of the Arts, and Community Engagement & Professions.\n\nFirst-year candidates apply via the Universities of Wisconsin application or the Common App (plus Direct Admit Wisconsin for participating high schools), with ACT and SAT scores optional.',
        sourceUrls: [
          'https://uwm.edu/schools-colleges/',
          'https://uwm.edu/undergrad-admission/apply/new-freshman/',
        ],
      },
      {
        headingEn: 'Wisconsin resident, Minnesota reciprocity, Midwest/Illinois & FAFSA',
        audience: 'domestic',
        bodyEn:
          'UWM publishes separate tuition schedules for Wisconsin residents, Minnesota reciprocity qualifiers, Midwest Student Exchange / Illinois Lake County & Midwest Achievement rate recipients, and out-of-state students.\n\nU.S. citizens and permanent residents complete the FAFSA for federal Pell Grants, Wisconsin Grants / Milwaukee Tuition Promise (for income-eligible residents), and Chancellor’s merit awards.',
        sourceUrls: [
          'https://uwm.edu/cost-aid/',
          'https://uwm.edu/undergrad-admission/apply/new-freshman/',
          'https://www.usa.gov/fafsa',
        ],
      },
      {
        headingEn: 'Associate pathway & UWM Graduate School master’s/PhD/DPT/DNP',
        bodyEn:
          'Alongside general-studies associate degrees and 100+ bachelor’s majors, postgraduate candidates apply through the UWM Graduate School Panthera portal for master’s, PhD, and clinical doctorates (including Architecture MArch/PhD, Freshwater Sciences, Engineering, Information Studies, Public Health, Nursing Practice, and Physical/Occupational Therapy).',
        sourceUrls: [
          'https://uwm.edu/graduateschool/',
          'https://uwm.edu/schools-colleges/',
        ],
      },
      {
        headingEn: 'International Panthers: CIE admission, English proof & Form I-20',
        audience: 'international',
        bodyEn:
          'International undergraduate and graduate applicants work with UWM’s Center for International Education (CIE), submitting official transcripts, accepted English-proficiency exam scores (or English Language Academy pathway where eligible), and passport documentation.\n\nAdmitted students upload bank statements verifying first-year support to obtain Form I-20 for F-1 student visa appointments. Rules change frequently — verify current deadlines and SEVIS rules on uwm.edu and studyinthestates.dhs.gov before acting.',
        sourceUrls: [
          'https://uwm.edu/international-students/',
          'https://uwm.edu/cost-aid/',
          'https://studyinthestates.dhs.gov/students',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are ACT or SAT scores required for new freshmen applying to UW–Milwaukee?',
        answerEn:
          'No. UW–Milwaukee reviews new freshman applications on an ACT/SAT test-optional basis via both the Universities of Wisconsin portal and Common App.',
        sourceUrls: ['https://uwm.edu/undergrad-admission/apply/new-freshman/'],
      },
      {
        questionEn: 'Which specialized schools distinguish UW–Milwaukee within the Universities of Wisconsin system?',
        answerEn:
          'UWM houses Wisconsin’s accredited public School of Architecture & Urban Planning and the School of Freshwater Sciences alongside R1 engineering, business, information studies, and health colleges.',
        sourceUrls: ['https://uwm.edu/schools-colleges/'],
      },
    ],
    relatedExamSlugs: ['sat', 'act'],
    relatedCollegeSlugs: ['university-of-wisconsinmilwaukee', 'university-of-wisconsin-madison', 'marquette-university', 'milwaukee-school-of-engineering'],
    relatedGuideSlugs: ['how-to-get-into-university-of-wisconsin-madison', 'milwaukee-school-of-engineering-admission-guide', 'common-app-vs-coalition-app'],
    sources: [
      { label: 'UW–Milwaukee — Schools and Colleges Directory', url: 'https://uwm.edu/schools-colleges/' },
      { label: 'UW–Milwaukee Undergraduate Admissions — New Freshmen', url: 'https://uwm.edu/undergrad-admission/apply/new-freshman/' },
      { label: 'UW–Milwaukee — International Students Admission', url: 'https://uwm.edu/international-students/' },
      { label: 'UW–Milwaukee — Graduate School', url: 'https://uwm.edu/graduateschool/' },
      { label: 'UW–Milwaukee — Cost and Financial Aid', url: 'https://uwm.edu/cost-aid/' },
      { label: 'USAGov — Free Application for Federal Student Aid (FAFSA)', url: 'https://www.usa.gov/fafsa' },
      { label: 'DHS Study in the States — F-1 Student Guidance', url: 'https://studyinthestates.dhs.gov/students' },
    ],
    lastVerified: '2026-12-02',
    keywords: ['UW Milwaukee admission guide', 'University of Wisconsin Milwaukee admissions', 'UWM Architecture admissions', 'UWM Freshwater Sciences'],
    tags: ['us-admissions', 'us-public-university-admissions', 'us-state-university-systems'],
  },
];
