import type { Guide } from '@/lib/guides';

/**
 * Wave 26B — 16 Net-New Dedicated Admission Guides Paired 1:1 with Wave 26B Institutions,
 * unlocking 8 brand-new regional city directories (crossing 400+ place directories: 395 -> 403):
 * Albuquerque (NM), Portland (ME), Louisville (KY), Tulsa (OK),
 * Quezon City (Philippines), Kochi (Kerala), Tirupati (Andhra Pradesh), and Cuttack (Odisha).
 *
 * Every fact, date, fee, address, division, test score, and admission step was verified
 * verbatim against live HTTP 200 (https=true, isRoot=false, captcha=false, exactMatch=true)
 * official institutional subpages on 2026-12-14.
 */
export const WAVE26B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. USA — Central New Mexico Community College (CNM), Albuquerque ──────
  {
    slug: 'central-new-mexico-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Central New Mexico Community College Admission Guide',
    descriptionEn:
      'CNM Albuquerque admission guide: 80+ degrees and certificates, five campuses, transfer agreements, CNM Ingenuity, eCollege, and term start dates.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Institution & accreditation',
        value: 'Authorized 1963 / approved by voters 1964 (degree-granting power 1986); Higher Learning Commission accredited; 5 campuses & 2,000+ faculty/staff',
      },
      {
        label: 'Programs & delivery',
        value: 'Over 80 degree and certificate programs across greater Albuquerque and online (incl. 7-week CNM eCollege, Fast Track, Competency-Based & Bilingual options)',
      },
      {
        label: 'Enrollment statuses',
        value: 'Certificate/Degree Status (declared major), non-degree status, high school Dual Credit (tuition-free in greater Albuquerque), and non-credit CNM Ingenuity',
      },
      {
        label: 'Published term entries',
        value: 'Term selection on apply-to-cnm covers August 2026, January 2027, May 2027, and August 2027; official campus address 716 University Blvd. SE, Albuquerque',
      },
    ],
    sections: [
      {
        headingEn: 'Five Albuquerque campuses, transfer articulation, and 80+ programs',
        bodyEn:
          'Authorized by the New Mexico Legislature in **1963** and approved by district voters in **1964**, **Central New Mexico Community College (CNM)** earned North Central Association accreditation in **1978** and received state degree-granting power in **1986**. Accredited by the **Higher Learning Commission**, CNM operates **five campus locations** supported by over **2,000 faculty and staff** and holds New Mexico’s largest undergraduate enrollment (official address **716 University Blvd. SE**; billing address **525 Buena Vista Dr. SE**; phone **(505) 224-3000**).\n\n- **Academic pathways & workforce collaboration:** CNM offers more than **80 degree and certificate programs** spanning **Business, Hospitality & Technology**, **Health, Wellness & Public Safety**, **Math, Science & Engineering**, **Film, Fine Arts & Digital Media**, **Skilled Trades, Manufacturing and Transportation**, **Public Safety & Community Services**, and the **School of Education**. The college maintains transfer articulation agreements with four-year New Mexico institutions including the **University of New Mexico**, and collaborates with employers such as **Sandia and Los Alamos National Laboratories** on workforce pathways.\n- **Flexible formats & prior learning:** Options include **CNM eCollege** (fully online, accelerated seven-week courses), **Fast Track**, **Competency-Based**, **Bilingual** programs, **Retail Management Certificates**, **Credit for Prior Learning (CPL)**, and tuition-free **Dual Credit** for high school students in the greater Albuquerque area.',
        sourceUrls: [
          'https://www.cnm.edu/about-cnm/who-we-are',
          'https://www.cnm.edu/students/why-choose-cnm',
          'https://www.cnm.edu/programs',
          'https://www.cnm.edu/programs/programs-a-z',
          'https://www.cnm.edu/depts/enrollment/admissions',
          'https://www.cnm.edu/students/apply-to-cnm',
        ],
      },
      {
        headingEn: 'Admissions tracks, Coordinated Entry screening, and non-credit options',
        bodyEn:
          'Prospective students begin on CNM’s online application portal (**cnm.edu/students/apply-to-cnm**) by selecting their intended start term (published choices include **August 2026**, **January 2027**, **May 2027**, and **August 2027**) and following next steps for scholarships and academic advising.\n\n- **Certificate/Degree vs. non-degree status:** **Certificate/Degree Status** applies to learners pursuing a declared major listed in the CNM Catalog. **Non-degree status** allows course enrollment without declaring a major, though non-degree students generally cannot receive financial aid or veterans’ educational benefits (they may later declare a major and remain eligible for department-issued Skill Sets). High school applicants submit **Dual Credit Forms and Documents**.\n- **Specialized applications & screening:** Separate application processes apply to **Adult Basic Education (ABE)** — providing free non-credit **ESL**, **GED**, and **HiSET** preparation — as well as **CNM eCollege** and **CNM My Way** (for working adults). **Coordinated Entry** programs require an online **Pre-Registration Screening Form** before course registration. Non-credit workforce training through **CNM Ingenuity** enrolls directly on **Unmudl** without a standard college application.\n\nThis guide provides general educational information only — confirm current tuition rates, residency rules, program prerequisites, and financial aid deadlines directly on cnm.edu.',
        sourceUrls: [
          'https://www.cnm.edu/programs',
          'https://www.cnm.edu/depts/enrollment/admissions',
          'https://www.cnm.edu/students/apply-to-cnm',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can non-degree students at CNM receive federal financial aid or veterans’ benefits?',
        answerEn:
          'CNM states that non-degree students generally cannot receive financial aid, veterans’ educational benefits, or other assistance, though they may switch to Certificate/Degree Status by declaring a major.',
        sourceUrls: ['https://www.cnm.edu/depts/enrollment/admissions'],
      },
      {
        questionEn: 'Do CNM Coordinated Entry programs require an extra step before class registration?',
        answerEn:
          'Yes. CNM Coordinated Entry programs require a pre-registration screening process, and students must submit an online Pre-Registration Screening Form before becoming eligible to register for program courses.',
        sourceUrls: ['https://www.cnm.edu/programs'],
      },
    ],
    relatedExamSlugs: ['ged', 'hiset'],
    relatedCollegeSlugs: [
      'central-new-mexico-community-college',
      'university-of-new-mexico',
      'southwestern-indian-polytechnic-institute',
    ],
    relatedGuideSlugs: [
      'university-of-new-mexico-admission-guide',
      'southwestern-indian-polytechnic-institute-admission-guide',
    ],
    sources: [
      { label: 'CNM — Who We Are', url: 'https://www.cnm.edu/about-cnm/who-we-are' },
      { label: 'CNM — Why Choose CNM', url: 'https://www.cnm.edu/students/why-choose-cnm' },
      { label: 'CNM — Programs & Pathways', url: 'https://www.cnm.edu/programs' },
      { label: 'CNM — Programs A-Z', url: 'https://www.cnm.edu/programs/programs-a-z' },
      { label: 'CNM — Understanding the CNM Admissions Process', url: 'https://www.cnm.edu/depts/enrollment/admissions' },
      { label: 'CNM — Apply to CNM', url: 'https://www.cnm.edu/students/apply-to-cnm' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Central New Mexico Community College admission',
      'CNM Albuquerque degrees',
      'CNM eCollege',
      'CNM Ingenuity',
      'Albuquerque community colleges',
    ],
  },

  // ── 2. USA — Southwestern Indian Polytechnic Institute (SIPI), Albuquerque ─
  {
    slug: 'southwestern-indian-polytechnic-institute-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Southwestern Indian Polytechnic Institute Admission Guide',
    descriptionEn:
      'SIPI Albuquerque admission guide: BIA tribal college eligibility criteria (CIB), HLC and COA accreditation, STEM and HiSET programs, and placement testing.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Founded & governance',
        value: 'Opened July 1, 1971 in Albuquerque under the Bureau of Indian Affairs (BIA) and U.S. Department of the Interior',
      },
      {
        label: 'Accreditation',
        value: 'Higher Learning Commission (HLC) institutional accreditation (Title IV & Department of Veterans Affairs eligible); COA 6-year accreditation for Vision Care & Optical Technology/Lab',
      },
      {
        label: 'Eligibility criteria',
        value: 'Open to American Indian and Alaskan Natives meeting one of 3 Federally Recognized Tribe criteria (enrollment, >=1/4 Indian blood, or parent/grandparent descendancy)',
      },
      {
        label: 'Minimum age & placement',
        value: 'Minimum acceptance age 17 (age 18 required to live in residential lodges); mandatory placement testing for all accepted new and transfer students',
      },
    ],
    sections: [
      {
        headingEn: 'Federal tribal college mission, accreditation, and STEM/technical programs',
        bodyEn:
          'Officially opened on **July 1, 1971** in **Albuquerque, New Mexico** under the jurisdiction of the **Bureau of Indian Affairs (BIA)** and the **United States Department of the Interior**, the **Southwestern Indian Polytechnic Institute (SIPI)** is a federally funded tribal college focused on **science, technology, engineering, and mathematics (STEM)** as well as vocational-technical and transfer education.\n\n- **Institutional & programmatic accreditation:** SIPI is accredited by the **Higher Learning Commission (HLC)** (re-accredited in 2018), qualifying the institution to participate in **Title IV federal financial aid** and **Department of Veterans Affairs** assistance programs and supporting credit transfer to regionally accredited institutions. Programmatically, the **Commission of Opticianry Accreditation (COA)** voted on September 22, 2022 to approve six-year accreditation for SIPI’s **Vision Care Technology** and **Optical Technology/Lab** programs.\n- **Academic offerings & HiSET preparation:** Under the **Division of Academic Affairs**, SIPI offers certificate, associate degree, and transfer programs in fields including **engineering**, **computer science**, **business**, **environmental science**, and **culinary arts**. Non-high school graduates may also enroll in **High School Equivalency (HiSET)** preparation courses (up to two trimesters covering English, literature, science, math, and social science using **NMHED**-authorized practice assessments) before referral to an official testing site (SIPI itself is not an official testing site).',
        sourceUrls: [
          'https://www.sipi.edu/apps/pages/history',
          'https://www.sipi.edu/apps/pages/accreditation',
          'https://www.sipi.edu/apps/pages/programs',
        ],
      },
      {
        headingEn: 'Tribal affiliation eligibility, required documents, and placement testing',
        bodyEn:
          'Admissions at SIPI are coordinated by the **Admissions and Records Office** (**Building 101, South of Hogan**; toll-free **(800) 586-7474**). Admission is open to **American Indian and Alaskan Native** applicants who meet one of three tribal affiliation criteria:\n\n- **Three eligibility routes:** (1) an enrolled member of a **Federally Recognized Tribe**; (2) possession of at least **1/4 degree Indian blood** from one or more combined Federally Recognized Tribes; or (3) **descendancy** through at least one parent or grandparent (living or deceased) who is a member of a Federally Recognized Tribe.\n- **Required packet & rules:** Applicants download and submit the SIPI Admission Application packet by mail or via scanned/digitally signed email with **Verification of Tribal Affiliation (CIB)** (including parent/grandparent CIB if claiming descendancy), **official high school transcript** showing graduation date and final grades, **official college transcripts** (transfer applicants), **immunization record and COVID-19 vaccine information**, and **DD 214** if claiming veteran status. The Admissions Office does not copy, transfer, or return submitted documents.\n- **Age, housing & placement:** The minimum acceptance age is **17**, though 17-year-old students cannot live in campus lodges until their **18th birthday**. All accepted new and transfer students must complete **placement testing** (which may place students into Developmental Studies or Technical Preparation courses) and register each term attended.\n\nThis guide provides general educational information, not legal advice — confirm current term calendars, housing policies, and documentation rules directly on sipi.edu.',
        sourceUrls: ['https://www.sipi.edu/apps/pages/apply'],
      },
    ],
    faqs: [
      {
        questionEn: 'Who is eligible to apply for admission to Southwestern Indian Polytechnic Institute (SIPI)?',
        answerEn:
          'SIPI accepts American Indian and Alaskan Native applicants who are either (1) enrolled members of a Federally Recognized Tribe, (2) at least 1/4 degree Indian blood from one or more combined Federally Recognized Tribes, or (3) linked by descendancy through at least one parent or grandparent who is a member of a Federally Recognized Tribe, verified via CIB documentation.',
        sourceUrls: ['https://www.sipi.edu/apps/pages/apply'],
      },
      {
        questionEn: 'Does SIPI administer the official HiSET High School Equivalency examination on campus?',
        answerEn:
          'No. SIPI explicitly states that it offers up to two trimesters of HiSET preparation courses (using NMHED-authorized practice assessments) and refers students to an official testing site, as SIPI does not administer the official exam.',
        sourceUrls: ['https://www.sipi.edu/apps/pages/programs'],
      },
    ],
    relatedExamSlugs: ['hiset'],
    relatedCollegeSlugs: [
      'southwestern-indian-polytechnic-institute',
      'university-of-new-mexico',
      'central-new-mexico-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-new-mexico-admission-guide',
      'central-new-mexico-community-college-admission-guide',
    ],
    sources: [
      { label: 'SIPI — Our History', url: 'https://www.sipi.edu/apps/pages/history' },
      { label: 'SIPI — Accreditation', url: 'https://www.sipi.edu/apps/pages/accreditation' },
      { label: 'SIPI — Programs and Degrees Offered', url: 'https://www.sipi.edu/apps/pages/programs' },
      { label: 'SIPI — Admissions Office', url: 'https://www.sipi.edu/apps/pages/apply' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'SIPI Albuquerque admission',
      'Southwestern Indian Polytechnic Institute',
      'SIPI tribal college eligibility',
      'Albuquerque STEM colleges',
    ],
  },

  // ── 3. USA — Maine College of Art & Design (MECA&D), Portland ─────────────
  {
    slug: 'maine-college-of-art-and-design-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Maine College of Art & Design Admission Guide',
    descriptionEn:
      'MECA&D Portland admission guide: Common App BFA, 12–20 work portfolio, full/low-residency MFA, 10-month MAT, Salt certificate, and deadlines.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & location',
        value: 'Operating since 1882 in Portland, Maine; studio-centered undergraduate and graduate art and design education with 24/7 studio access',
      },
      {
        label: 'Degree & certificate portfolio',
        value: 'All undergraduate degrees are BFA (2/3 studio classes) across 8 majors; graduate MFA (full or low residency), 10-month MAT, Online MAEd, and 3 graduate certificates',
      },
      {
        label: 'Application platforms & portfolios',
        value: 'Common App for BFA (12–20 recent works, essay, transcript or GED/HiSET, 1+ recommendation); Applicant Portal for graduate/certificates (MFA: 10–20 images or <=15 min)',
      },
      {
        label: '2026–27 published deadlines',
        value: 'BFA Fall 2027: Dec 1 Early Action, Feb 1 Full Tuition Scholarship, Mar 1 Priority; MFA: Jan 17 Full Tuition Scholarship, Feb 21 Final; MAT Priority: Jan 17',
      },
    ],
    sections: [
      {
        headingEn: 'Studio-centered BFA majors and graduate art & teaching programs',
        bodyEn:
          'Operating in **Portland, Maine** since **1882**, **Maine College of Art & Design (MECA&D)** centers its academic model on studio practice, creative entrepreneurship, and civic engagement, giving students 24/7 access to studio facilities, the **Joanne Waxman Library**, and the **Institute of Contemporary Art**.\n\n- **Undergraduate BFA structure:** All undergraduate degrees are **Bachelor of Fine Arts (BFA)** programs structured so students spend **two-thirds** of their coursework in studio classes (compared with one-third in a typical BA), supported by a first-year **Foundation** curriculum leading into **8 majors** (**Animation & Game Art**, **Ceramics**, **Graphic Design**, **Illustration**, **Painting**, **Photography**, **Sculpture**, and **Textile & Fashion Design**; alongside **10 minors** including **Sustainable Ecosystems: Art & Design** and **Woodworking & Furniture Design**) plus liberal arts and art history under **Academic Studies**. Transfer students are considered for renewable merit scholarships of **USD 13,000–21,000 per year**, and an **MAT 4+1 Pathway** is available.\n- **Graduate & certificate offerings:** Graduate programs include the two-year, six-term **Master of Fine Arts (MFA) in Studio Art** (offered in both **Full Residency** on campus and **Low Residency** combining intensive campus periods with remote studio work), the **10-month, full-time Master of Arts in Teaching (MAT)** preparing certified PK–12 and museum/community art educators, the **Online Master of Arts in Education**, the **Salt Graduate Certificate in Documentary Studies**, and online graduate certificates in **Arts Leadership and Administration** and **Expressive Arts Therapy**.',
        sourceUrls: [
          'https://meca.edu/about/',
          'https://meca.edu/academics/',
          'https://meca.edu/academics/undergraduate-studies/',
          'https://meca.edu/academics/mfa/',
          'https://meca.edu/academics/mat/',
        ],
      },
      {
        headingEn: 'Application platforms, portfolio rules, and 2026–27 deadlines',
        bodyEn:
          'MECA&D reviews BFA applications holistically — evaluating the portfolio, academic record, and personal qualities — and considers BFA applicants for admission and scholarships simultaneously (application fee waiver options are available; informal pre-application portfolio reviews are offered for in-progress work).\n\n- **BFA requirements (Common App):** Submit the **Common App**, one Common App essay, a **portfolio of 12–20 recent works**, an official high school transcript or **GED/HiSET** (plus any college transcripts), and **at least one recommendation**. Published BFA deadlines: **Spring 2027 Priority November 15, 2026** (rolling thereafter); **Fall 2027 Early Action December 1, 2026**, **Full Tuition Scholarship February 1, 2027**, and **Priority March 1, 2027** (rolling thereafter).\n- **Graduate, certificate & Pre-College (MECA&D Applicant Portal):** **MFA** applicants submit through the Applicant Portal with a **portfolio of 10–20 images or up to 15 minutes of time-based work** (**Full Tuition Scholarship deadline January 17, 2027**; **Final deadline February 21, 2027**). **MAT** Fall 2027 Priority is **January 17, 2027** (rolling thereafter); **Salt Graduate Certificate** Spring 2027 deadlines are **November 1 / November 29, 2026** and Fall 2027 deadlines are **March 7 / May 2, 2027**; **Online MAEd** and online graduate certificate Spring 2027 Priority is **December 1, 2026**. The three-week summer **Pre-College Intensive** awards three transferable studio elective credits (Priority **February 1, 2027**; final **April 15, 2027**).\n\nThis guide provides general educational information only — confirm current tuition, international/F-1 steps, and exact cycle deadlines directly on meca.edu.',
        sourceUrls: [
          'https://meca.edu/academics/undergraduate-studies/',
          'https://meca.edu/admissions/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which application platform and portfolio size does MECA&D require for BFA admission?',
        answerEn:
          'BFA applicants apply through Common App and submit a portfolio of 12–20 recent works, a Common App essay, an official high school transcript or GED/HiSET (plus any college transcripts), and at least one recommendation.',
        sourceUrls: ['https://meca.edu/admissions/'],
      },
      {
        questionEn: 'Does Maine College of Art & Design offer a low-residency MFA option?',
        answerEn:
          'Yes. MECA&D’s two-year, six-term Master of Fine Arts (MFA) in Studio Art offers both Full Residency (on campus) and Low Residency options, combining intensive periods of on-campus instruction with remote studio practice from any home location.',
        sourceUrls: ['https://meca.edu/academics/mfa/'],
      },
    ],
    relatedExamSlugs: ['ged', 'hiset'],
    relatedCollegeSlugs: [
      'maine-college-of-art-and-design',
      'university-of-southern-maine',
      'university-of-maine-school-of-law',
    ],
    relatedGuideSlugs: [
      'university-of-maine-admission-guide',
      'university-of-maine-school-of-law-admission-guide',
    ],
    sources: [
      { label: 'MECA&D — About', url: 'https://meca.edu/about/' },
      { label: 'MECA&D — Academics', url: 'https://meca.edu/academics/' },
      { label: 'MECA&D — Bachelor of Fine Arts (Undergraduate Studies)', url: 'https://meca.edu/academics/undergraduate-studies/' },
      { label: 'MECA&D — Master of Fine Arts (MFA)', url: 'https://meca.edu/academics/mfa/' },
      { label: 'MECA&D — Master of Arts in Teaching (MAT)', url: 'https://meca.edu/academics/mat/' },
      { label: 'MECA&D — Admissions', url: 'https://meca.edu/admissions/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Maine College of Art and Design admission',
      'MECA&D BFA portfolio',
      'MECA&D low residency MFA',
      'Portland Maine art schools',
    ],
  },

  // ── 4. USA — University of Maine School of Law, Portland ──────────────────
  {
    slug: 'university-of-maine-school-of-law-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Maine School of Law Admission Guide',
    descriptionEn:
      'Maine Law Portland admission guide: J.D., LL.M., and J.S.D. degrees, clinics and certificates, TOEFL/IELTS/LSAT rules, and NEBHE tuition tiers.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Campus & scale',
        value: '300 Fore Street, downtown Portland, Maine; one of the smallest U.S. law schools by design; Admissions: 207.780.4341 / lawadmissions@maine.edu',
      },
      {
        label: 'Degree pathways',
        value: 'Three-year J.D. (plus flex-time & dual degrees), LL.M. (for U.S. and foreign law graduates), and J.S.D. research doctorate (up to 6 years for LL.M. holders)',
      },
      {
        label: 'English proficiency minimums',
        value: 'TOEFL 550+ paper / 79+ internet-based / 213+ computer-based or IELTS 6.5+; LSAT option for J.D. only; exceptional writing sample + interview option for LL.M./J.S.D.',
      },
      {
        label: 'Residency & regional tuition',
        value: 'J.D. tuition varies by residency determined at acceptance (special tiers cover Maine/Alaskan residents & Canadian citizens; NEBHE Compact = in-state + 50% for Vermont & Rhode Island)',
      },
    ],
    sections: [
      {
        headingEn: 'Portland campus, signature certificates, clinics, and three law degrees',
        bodyEn:
          'Located at **300 Fore Street, Portland, ME 04101** (main phone **207.780.4355**; Admissions **207.780.4341** / **lawadmissions@maine.edu**), the **University of Maine School of Law** is deliberately structured as one of the smallest law schools in the nation to maintain small classes, close faculty mentorship, and hands-on legal training from early in the curriculum.\n\n- **Three graduate law degrees:** Maine Law confers the three-year **Juris Doctor (J.D.)** (with **flex-time** study and **dual-degree** pathways with the **University of Southern Maine’s Muskie School of Public Service** and the **University of Maine**), the **Master of Laws (LL.M.)** designed for both U.S. and foreign law graduates/practitioners (including advanced courses in **Information Privacy Law**), and the **Doctor of the Science of Law (J.S.D.)** — a Ph.D.-equivalent research doctorate open to qualified **LL.M.** holders lasting up to **six years** with coursework, teaching assistantship, dissertation, and oral defense.\n- **Signature certificates, clinics & journals:** Specialized certificates span **Business and Transactional Law**, **Environmental and Oceans Law**, **Privacy Law + Digital Governance** (alongside the **Information Privacy Summer Institute**), and **Public Interest and Social Justice**. Experiential training includes client representation in clinics such as the **Refugee and Human Rights Clinic**, research centers (**Center for Oceans and Coastal Law**, **Center for Youth Policy & Law**), externships, and editing **three law journals** (including the **Student Journal of Information Privacy Law**).',
        sourceUrls: [
          'https://mainelaw.edu/about/',
          'https://mainelaw.edu/academics/',
          'https://mainelaw.edu/admissions/jd/',
          'https://mainelaw.edu/admissions/llm/',
          'https://mainelaw.edu/admissions/jsd/',
        ],
      },
      {
        headingEn: 'English proficiency thresholds, residency tuition tiers, and bar admission notice',
        bodyEn:
          'Applicants review degree-specific admission standards through **mainelaw.edu/admissions/** and verify residency classification and bar licensing rules before matriculation.\n\n- **English language proficiency rules:** Applicants whose native language is not English and whose undergraduate degree was not taught primarily in English must demonstrate proficiency via **TOEFL** (**550+** paper, **79+** internet-based, or **213+** computer-based) or **IELTS** (**6.5 or higher**). For the **J.D. program only**, an **LSAT** score demonstrating proficiency (as determined by the Admissions Committee) may satisfy the requirement; for **LL.M. and J.S.D. programs only**, a writing sample review plus an in-person or videoconference interview with the Graduate Programs Director or Graduate Admissions Committee is available in exceptional circumstances.\n- **Tuition residency categories & NEBHE Compact:** J.D. tuition charges per credit hour vary by residency determined at acceptance, including dedicated categories for **Maine and Alaskan Residents & Canadian Citizens** and the **New England Regional Program (NEBHE) Compact**, under which eligible **Vermont and Rhode Island** students pay **in-state tuition plus 50%**.\n- **Bar admission disclaimer:** In addition to passing a bar examination, every U.S. jurisdiction sets character, fitness, and other qualifications for bar admission; applicants should verify jurisdictional rules directly via each state agency or the **National Conference of Bar Examiners**.\n\nThis guide provides general educational information, not legal or immigration advice — verify current LSAT and application deadlines, ABA consumer disclosures, per-credit tuition rates, and visa procedures directly on mainelaw.edu.',
        sourceUrls: [
          'https://mainelaw.edu/admissions/',
          'https://mainelaw.edu/admissions/jd/',
          'https://mainelaw.edu/admissions/english-language-proficiency-requirement/',
          'https://mainelaw.edu/admissions/financing-your-education/tuition-and-fees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What TOEFL or IELTS scores does the University of Maine School of Law require?',
        answerEn:
          'Non-native English speakers whose undergraduate degree was not taught primarily in English must submit TOEFL scores of at least 550 (paper), 79 (internet-based), or 213 (computer-based), or an IELTS score of 6.5 or higher (with a J.D.-only LSAT option and an exceptional-circumstance LL.M./J.S.D. writing sample and interview pathway).',
        sourceUrls: ['https://mainelaw.edu/admissions/english-language-proficiency-requirement/'],
      },
      {
        questionEn: 'Who qualifies for Maine Law’s NEBHE regional tuition rate?',
        answerEn:
          'Under the New England Board of Higher Education (NEBHE) Compact, a limited number of eligible students from Vermont and Rhode Island qualify for a regional tuition rate equal to Maine Law’s in-state tuition rate plus 50% (and Maine Law also lists a combined residency tier for Maine and Alaskan residents and Canadian citizens).',
        sourceUrls: ['https://mainelaw.edu/admissions/financing-your-education/tuition-and-fees/'],
      },
    ],
    relatedExamSlugs: ['lsat', 'toefl', 'ielts'],
    relatedCollegeSlugs: [
      'university-of-maine-school-of-law',
      'university-of-southern-maine',
      'maine-college-of-art-and-design',
    ],
    relatedGuideSlugs: [
      'university-of-maine-admission-guide',
      'maine-college-of-art-and-design-admission-guide',
    ],
    sources: [
      { label: 'Maine Law — About', url: 'https://mainelaw.edu/about/' },
      { label: 'Maine Law — Academics', url: 'https://mainelaw.edu/academics/' },
      { label: 'Maine Law — Admissions', url: 'https://mainelaw.edu/admissions/' },
      { label: 'Maine Law — J.D. Admissions', url: 'https://mainelaw.edu/admissions/jd/' },
      { label: 'Maine Law — LL.M. Admissions', url: 'https://mainelaw.edu/admissions/llm/' },
      { label: 'Maine Law — J.S.D. Admissions', url: 'https://mainelaw.edu/admissions/jsd/' },
      { label: 'Maine Law — English Language Proficiency Requirement', url: 'https://mainelaw.edu/admissions/english-language-proficiency-requirement/' },
      { label: 'Maine Law — Tuition and Fees', url: 'https://mainelaw.edu/admissions/financing-your-education/tuition-and-fees/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'University of Maine School of Law admission',
      'Maine Law JD LLM JSD',
      'Maine Law TOEFL IELTS',
      'Portland Maine law school',
    ],
  },

  // ── 5. USA — Jefferson Community and Technical College (JCTC), Louisville ─
  {
    slug: 'jefferson-community-and-technical-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Jefferson Community & Technical College Guide',
    descriptionEn:
      'JCTC Louisville admission guide: KCTCS application steps, SACSCOC and allied-health accreditations, online tuition rules, and cost structure.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'System & headquarters',
        value: 'Part of the Kentucky Community & Technical College System (KCTCS); 109 East Broadway, Louisville, KY 40202; Phone (502) 213-5333 / (855) 2GO-JCTC',
      },
      {
        label: 'Institutional accreditation',
        value: 'Accredited by SACSCOC to award associate degrees, alongside certificates and diplomas at approved degree levels',
      },
      {
        label: 'Specialized accreditations',
        value: 'ACEN (Nursing), ASE Education Foundation (Automotive), CAHIIM (Health Info Tech), NAEYC (Early Childhood), ACOTE (Occupational Therapy Assistant), CAAHEP (Paramedic/Surg Tech), CAPTE (Physical Therapist Assistant), CoARC (Respiratory)',
      },
      {
        label: 'Tuition & online fee rules',
        value: 'Tuition set per credit hour by KCTCS Board of Regents; online-only courses charge uniform tuition regardless of residency plus mandatory fee and USD 20/credit distance learning fee',
      },
    ],
    sections: [
      {
        headingEn: 'KCTCS Louisville campuses and SACSCOC / programmatic accreditations',
        bodyEn:
          'Part of the **Kentucky Community & Technical College System (KCTCS)**, **Jefferson Community and Technical College (JCTC)** is headquartered at **109 East Broadway, Louisville, KY 40202** (phone **(502) 213-5333**; toll-free **(855) 2GO-JCTC**; admissions inquiry line **(855) 246-5282**), operating multiple regional campus locations serving Louisville and surrounding communities.\n\n- **Institutional accreditation & transferability:** JCTC is accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award **associate degrees** as well as **certificates and diplomas** at approved degree levels, enabling federal financial aid participation and degree recognition by four-year institutions.\n- **Programmatic accreditations:** JCTC publishes specialized program accreditations including **Associate Degree Nursing (ACEN)**, **Automotive Technology (ASE Education Foundation)**, **Health Information Technology (CAHIIM)**, **Interdisciplinary Early Childhood Education (NAEYC)**, **Occupational Therapy Assistant (ACOTE)**, **Paramedic Technology (CAAHEP / CoAEMSP)**, **Physical Therapist Assistant (CAPTE)**, and **Respiratory Therapist (CoARC)**. Note that JCTC also discloses that its **Surgical Technology** program (CAAHEP) was placed on **Probationary Accreditation as of November 20, 2023** — prospective allied-health applicants should always verify live accreditation and state licensure disclosures before enrolling.',
        sourceUrls: [
          'https://jefferson.kctcs.edu/about/index.aspx',
          'https://jefferson.kctcs.edu/about/accreditation/index.aspx',
          'https://jefferson.kctcs.edu/about/campuses/index.aspx',
          'https://jefferson.kctcs.edu/education-training/index.aspx',
        ],
      },
      {
        headingEn: 'Application setup, per-credit tuition structure, and online course charges',
        bodyEn:
          'JCTC welcomes high school students, new learners, returning students, and single-course learners through its **Go KCTCS! Student Service Center** and online application portal (**jefferson.kctcs.edu/admissions/start-your-application/index.aspx**).\n\n- **What you need to start applying:** Applicants may begin the online application and save progress to finish later; JCTC advises having an active **email address**, the **name and address of the high school attended**, and the **names and addresses of any prior colleges attended**.\n- **Tuition, BuildSmart fee & online courses:** Tuition and charges are determined per credit hour by the **KCTCS Board of Regents**, with published **2026–2027 Cost of Attendance** estimates assuming full-time enrollment of **12 credit hours per semester**. A mandatory **KCTCS BuildSmart Investment for Kentucky Competitiveness** fee applies to non-dual-credit students. Students enrolled in **online-only courses** pay uniform tuition regardless of state residency, though the mandatory fee and a **distance learning course fee of USD 20 per credit hour** still apply.\n\nThis guide provides general educational information only — verify current per-credit KCTCS tuition schedules, program-specific allied health entry standards, and state licensure disclosures directly on jefferson.kctcs.edu.',
        sourceUrls: [
          'https://jefferson.kctcs.edu/admissions/index.aspx',
          'https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx',
          'https://jefferson.kctcs.edu/affording-college/tuition-costs/index.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are online-only courses billed at Jefferson Community and Technical College (JCTC)?',
        answerEn:
          'JCTC states that students enrolled in online-only courses pay the same tuition rate regardless of residency, while the mandatory fee and a distance learning course fee of USD 20 per credit hour still apply.',
        sourceUrls: ['https://jefferson.kctcs.edu/affording-college/tuition-costs/index.aspx'],
      },
      {
        questionEn: 'What information is required to start an online application at JCTC?',
        answerEn:
          'To begin the JCTC online application (which can be saved and completed later), applicants need a valid contact email address plus the names and addresses of the high school and any colleges they previously attended.',
        sourceUrls: ['https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'jefferson-community-and-technical-college',
      'university-of-louisville',
      'sullivan-university',
    ],
    relatedGuideSlugs: [
      'university-of-kentucky-admission-guide',
      'sullivan-university-admission-guide',
    ],
    sources: [
      { label: 'JCTC — About', url: 'https://jefferson.kctcs.edu/about/index.aspx' },
      { label: 'JCTC — Institutional & Program Accreditation', url: 'https://jefferson.kctcs.edu/about/accreditation/index.aspx' },
      { label: 'JCTC — Our Campuses', url: 'https://jefferson.kctcs.edu/about/campuses/index.aspx' },
      { label: 'JCTC — Education & Training', url: 'https://jefferson.kctcs.edu/education-training/index.aspx' },
      { label: 'JCTC — Admissions', url: 'https://jefferson.kctcs.edu/admissions/index.aspx' },
      { label: 'JCTC — Start Your Application', url: 'https://jefferson.kctcs.edu/admissions/start-your-application/index.aspx' },
      { label: 'JCTC — Tuition & Charges', url: 'https://jefferson.kctcs.edu/affording-college/tuition-costs/index.aspx' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Jefferson Community and Technical College admission',
      'JCTC Louisville',
      'KCTCS online tuition',
      'Louisville community colleges',
    ],
  },

  // ── 6. USA — Sullivan University, Louisville ──────────────────────────────
  {
    slug: 'sullivan-university-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Sullivan University Admission Guide',
    descriptionEn:
      'Sullivan University Louisville guide: 5 SACSCOC-accredited colleges (associate to doctorate), Louisville & Lexington campuses, and international office.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Accreditation & state oversight',
        value: 'Accredited by SACSCOC (associate, baccalaureate, master’s, doctorate + certificates/diplomas); licensed by Kentucky Council on Postsecondary Education; NC-SARA member',
      },
      {
        label: 'Five academic colleges',
        value: 'College of Allied Health, College of Business & Technology, College of Hospitality Studies, College of Nursing, and College of Pharmacy & Health Sciences',
      },
      {
        label: 'Locations & delivery',
        value: 'Campuses in Louisville (slvadmissions@sullivan.edu) and Lexington (slxadmissions@sullivan.edu), plus fully online degree pathways',
      },
      {
        label: 'International student support',
        value: 'Students from over 70 countries; International Admissions Office open Mon–Thu 8:00 a.m.–5:00 p.m. EST; NAFSA and AIRC affiliations',
      },
    ],
    sections: [
      {
        headingEn: 'Five career-focused colleges, SACSCOC accreditation, and Kentucky campuses',
        bodyEn:
          '**Sullivan University** is licensed by the **Kentucky Council on Postsecondary Education**, approved by Kentucky to participate in **NC-SARA** for interstate distance education, and accredited by the **Southern Association of Colleges and Schools Commission on Colleges (SACSCOC)** to award **associate, baccalaureate, master’s, and doctorate degrees** as well as certificates and diplomas at approved degree levels.\n\n- **Five academic colleges:** Programs are delivered through the **College of Allied Health**, **College of Business & Technology**, **College of Hospitality Studies**, **College of Nursing**, and **College of Pharmacy & Health Sciences**.\n- **Sample graduate & health programs:** Published offerings in the Sullivan Degree Finder include the **Doctor of Pharmacy**, **Doctor of Philosophy in Management**, **M.S. Physician Assistant**, **M.S. Cybersecurity**, **M.S. Human Resource Leadership**, **M.S. Management**, **M.S. Managing Information Technology**, **Health Information Management**, and a **Conflict Management Graduate Certificate**.\n- **Campus locations & online study:** Sullivan operates physical locations in **Louisville** (**slvadmissions@sullivan.edu**) and **Lexington** (**slxadmissions@sullivan.edu**), alongside fully online program pathways.',
        sourceUrls: [
          'https://www.sullivan.edu/accreditation',
          'https://www.sullivan.edu/locations',
          'https://www.sullivan.edu/degree-finder',
        ],
      },
      {
        headingEn: 'Admissions tracks, financial aid options, and international advising',
        bodyEn:
          'Prospective students begin on **sullivan.edu/admissions** by applying online, connecting with an admissions advisor, exploring financial aid, and submitting official transcripts, while verifying full program-level entry standards in the **Sullivan University Academic Catalog**.\n\n- **Applicant pathways:** Sullivan publishes dedicated guidance for **high school students**, **adult learners**, **transfer students**, **returning students**, **active or veteran military students**, **international students**, and specialized health-professions tracks (**Pharmacy** and **Physician Assistant** admissions). Financial assistance options for qualifying students include **Federal Student Aid**, scholarships, employer assistance, loans and grants, and military benefits, supported by a tuition guide and tuition calculator.\n- **International student admissions:** Enrolling students from **over 70 countries**, Sullivan notes memberships/quality-assurance affiliations with **NAFSA (Association of International Educators)** and **AIRC (Quality Assurance for International Student Recruitment)**. The **International Admissions Office** assists current, prospective, and former students **Monday through Thursday from 8:00 a.m. to 5:00 p.m. EST**, with email scheduling for virtual chats.\n\nThis guide provides general educational information, not legal or immigration advice — confirm current Academic Catalog requirements, state professional licensure disclosures, tuition charges, and F-1 visa steps directly on sullivan.edu.',
        sourceUrls: [
          'https://www.sullivan.edu/accreditation',
          'https://www.sullivan.edu/admissions',
          'https://www.sullivan.edu/admissions/international',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What degree levels is Sullivan University accredited to award?',
        answerEn:
          'Sullivan University is accredited by the Southern Association of Colleges and Schools Commission on Colleges (SACSCOC) to award associate, baccalaureate, master’s, and doctorate degrees, and may also offer certificates and diplomas at approved degree levels.',
        sourceUrls: ['https://www.sullivan.edu/accreditation'],
      },
      {
        questionEn: 'Where are Sullivan University’s campuses located?',
        answerEn:
          'Sullivan University operates physical campus locations in Louisville (slvadmissions@sullivan.edu) and Lexington (slxadmissions@sullivan.edu), Kentucky, in addition to fully online degree programs.',
        sourceUrls: ['https://www.sullivan.edu/locations'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'sullivan-university',
      'university-of-louisville',
      'jefferson-community-and-technical-college',
    ],
    relatedGuideSlugs: [
      'university-of-kentucky-admission-guide',
      'jefferson-community-and-technical-college-admission-guide',
    ],
    sources: [
      { label: 'Sullivan University — Accreditation Information', url: 'https://www.sullivan.edu/accreditation' },
      { label: 'Sullivan University — Campus Locations', url: 'https://www.sullivan.edu/locations' },
      { label: 'Sullivan University — Degree Finder', url: 'https://www.sullivan.edu/degree-finder' },
      { label: 'Sullivan University — Program Admissions & Application', url: 'https://www.sullivan.edu/admissions' },
      { label: 'Sullivan University — International Student Admissions', url: 'https://www.sullivan.edu/admissions/international' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Sullivan University admission',
      'Sullivan University Louisville',
      'Sullivan PharmD PA admissions',
      'Louisville Kentucky universities',
    ],
  },

  // ── 7. USA — Tulsa Community College (TCC), Tulsa ─────────────────────────
  {
    slug: 'tulsa-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Tulsa Community College (TCC) Admission Guide',
    descriptionEn:
      'TCC Tulsa admission guide: seven HLC-accredited schools, 100+ degrees (incl. BS Child Development), free open-admission application, and FAFSA 009763.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Scale & accreditation',
        value: 'Higher Learning Commission accredited; 7 academic schools with 100+ degrees and certificates; over 17,000 students enrolled in Fall 2026',
      },
      {
        label: 'Degree pathways & transfer',
        value: 'A.A., A.S., A.A.S., certificates, and Bachelor of Science in Child Development; transfer partnerships include TCC Sooners (OU-Tulsa) & TCC Hurricane Fellows (UTulsa)',
      },
      {
        label: 'Open admission & placement',
        value: 'Free 15-minute online application (valid 1 year; up to 7 days processing); no minimum GPA/test score; ACT/SAT or free TCC Course Placement Tests accepted',
      },
      {
        label: 'Credentials & financial aid',
        value: 'Document prior education within first 9 credit hours (Oklahoma State Regents for Higher Education rule); FAFSA school code 009763 (incl. Tulsa Achieves); mandatory Orientation',
      },
    ],
    sections: [
      {
        headingEn: 'Seven academic schools, bachelor’s pathway, and Tulsa university transfer partnerships',
        bodyEn:
          'Accredited by the **Higher Learning Commission**, **Tulsa Community College (TCC)** recorded more than **17,000 students enrolled for Fall 2026** (including over 500 nursing students) and operates **seven academic schools** delivering more than **100 degree programs and certificates**.\n\n- **Seven academic schools:** Programs are organized across the **School of Business & Information Technology**, **School of Communication, English, & World Languages**, **School of Health Sciences**, **School of Liberal Arts & Public Service**, **School of Mathematics & Engineering**, **School of Science & Aeronautics**, and **School of Visual & Performing Arts**.\n- **Degrees, credentials & transfer maps:** Offerings range from university-transfer **A.A./A.S.** and workforce **A.A.S.** degrees (such as Nursing RN preparing for NCLEX-RN eligibility, Respiratory Care, NAEYC-accredited Early Childhood/Child Development, Legal Studies, Business Administration, Cybersecurity, and Computer Information Systems) to TCC’s Oklahoma State Regents-approved **Bachelor of Science in Child Development**, **Dual Credit / DASH / EDGE** high school pathways, and **Phi Theta Kappa** Honors. Coordinated bachelor’s transfer initiatives in Tulsa include **TCC Sooners** with **OU-Tulsa** and the **TCC Hurricane Fellows Program** with **The University of Tulsa**.',
        sourceUrls: [
          'https://www.tulsacc.edu/about-tcc',
          'https://www.tulsacc.edu/academics',
          'https://www.tulsacc.edu/academics/schools',
          'https://www.tulsacc.edu/admission',
        ],
      },
      {
        headingEn: 'Free open-admission checklist, nine-credit documentation rule, and FAFSA code',
        bodyEn:
          'Under minimum standards established by the **Oklahoma State Regents for Higher Education**, TCC provides **open-door admission** for general entry with **no minimum test score or GPA requirement** (selective/allied-health programs maintain additional entry standards). Questions are handled by TCC Admissions at **admission@tulsacc.edu** or **918-595-8000**.\n\n- **Step-by-step application & documents:** The free online application takes roughly **15 minutes**, remains current for **one year**, and processes in up to **seven days**. After receiving a Student ID and logging into **MyTCC**, students submit a final high school transcript or high school equivalency credential (**GED**, **HiSET**, or **TASC**), prior college transcripts if any, and **ACT**, **SAT** (sent to **records@tulsacc.edu**), or free **TCC Course Placement Test** scores. While students may enroll for their first term before submitting transcripts, Oklahoma State Regents policy requires prior education documentation within the **first nine credit hours** to avoid a re-enrollment hold.\n- **Financial aid, orientation & payment deadlines:** Applicants pursuing federal grants, loans, or **Tulsa Achieves** file the **FAFSA** using **TCC school code 009763**. First-time degree-seeking students complete mandatory **New Student Orientation**, meet an Academic Advisor, and establish a payment plan within **seven days** of enrolling (or **48 hours** for late-window enrollments) to avoid being dropped from courses.\n\nThis guide provides general educational information only — confirm current tuition, Oklahoma residency rules, non-resident/international procedures, and selective-program prerequisites directly on tulsacc.edu.',
        sourceUrls: [
          'https://www.tulsacc.edu/admission',
          'https://www.tulsacc.edu/admission/apply',
          'https://www.tulsacc.edu/admission/criteria',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Tulsa Community College charge an application fee or require a minimum ACT/SAT score?',
        answerEn:
          'No. TCC is an open-admission institution whose online application is free (taking about 15 minutes) with no minimum GPA or test score requirement for general admission, though ACT, SAT, or free TCC Course Placement Tests are used for course placement and certain specialized programs set extra entry standards.',
        sourceUrls: [
          'https://www.tulsacc.edu/admission/apply',
          'https://www.tulsacc.edu/admission/criteria',
        ],
      },
      {
        questionEn: 'When must TCC students submit prior high school or college transcripts?',
        answerEn:
          'Under Oklahoma State Regents for Higher Education policy, new students may enroll for their first term without presenting credentials, but must document prior education within completion of the first nine credit hours of college coursework to avoid a re-enrollment hold.',
        sourceUrls: ['https://www.tulsacc.edu/admission/criteria'],
      },
    ],
    relatedExamSlugs: ['act', 'sat', 'ged', 'hiset'],
    relatedCollegeSlugs: [
      'tulsa-community-college',
      'university-of-tulsa',
      'university-of-oklahoma-tulsa',
    ],
    relatedGuideSlugs: [
      'university-of-oklahoma-admission-guide',
      'university-of-oklahoma-tulsa-admission-guide',
    ],
    sources: [
      { label: 'TCC — About TCC', url: 'https://www.tulsacc.edu/about-tcc' },
      { label: 'TCC — Academics', url: 'https://www.tulsacc.edu/academics' },
      { label: 'TCC — Academic Schools', url: 'https://www.tulsacc.edu/academics/schools' },
      { label: 'TCC — Admission', url: 'https://www.tulsacc.edu/admission' },
      { label: 'TCC — Apply for Admission', url: 'https://www.tulsacc.edu/admission/apply' },
      { label: 'TCC — Admission Qualifications & Requirements', url: 'https://www.tulsacc.edu/admission/criteria' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Tulsa Community College admission',
      'TCC Tulsa apply',
      'TCC FAFSA code 009763',
      'Tulsa Oklahoma colleges',
    ],
  },

  // ── 8. USA — University of Oklahoma-Tulsa (OU-Tulsa), Tulsa ───────────────
  {
    slug: 'university-of-oklahoma-tulsa-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'University of Oklahoma-Tulsa (OU-Tulsa) Guide',
    descriptionEn:
      'OU-Tulsa admission guide: 30+ Norman & OU Health Campus degrees, School of Community Medicine, OUPI STEM programs, and undergraduate deadlines.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Campus & heritage',
        value: '4502 E 41st Street, Room 1C114, Tulsa, OK 74135; OU presence in Tulsa dates to 1957; Schusterman Library serves both Norman and Health Campus programs',
      },
      {
        label: 'Academic breadth',
        value: '30+ undergraduate, master’s, and doctoral degrees plus graduate certificates — including OU School of Community Medicine (4-yr Doctor of Medicine, 30-mo PA, 8 residencies, 5 fellowships) & OUPI',
      },
      {
        label: 'Dual-campus application routing',
        value: 'Applicants must check whether their Tulsa program is affiliated with the Norman Campus or OU Health Campus in Oklahoma City before filing',
      },
      {
        label: 'Published Norman UG dates',
        value: 'Fall: opens Aug 1, priority scholarship Mar 1, deadline Jun 1, docs Jul 1; Spring (Info Sci & Tech and Social Work only): opens Jun 1, priority Oct 1, deadline Nov 1',
      },
    ],
    sections: [
      {
        headingEn: 'OU-Tulsa academic units, School of Community Medicine, and OUPI',
        bodyEn:
          'Tracing the University of Oklahoma’s presence in northeastern Oklahoma back to **1957**, **University of Oklahoma-Tulsa (OU-Tulsa)** operates at **4502 E 41st Street, Tulsa, OK 74135** (Admissions Office Room **1C114**, **admissions.tulsa@ou.edu**; campus tours via **tulsainfo@ou.edu** / **918-660-3318**) with the **Schusterman Library** serving Tulsa-based students across both Norman and Health Sciences Center programs.\n\n- **Over 30 degrees & flexible formats:** OU-Tulsa delivers more than **30 undergraduate, master’s, and doctoral degrees** plus graduate certificates across flexible hybrid, online, and evening formats, supported by credit-transfer articulation agreements (such as bachelor’s completion building on **Tulsa Community College** coursework).\n- **Core Tulsa academic units:** Flagship units include the **OU School of Community Medicine** (delivering all four years of the **Doctor of Medicine** program, a **30-month Physician Assistant** program, **eight residency programs**, and **five fellowships** in Tulsa) and the **University of Oklahoma Polytechnic Institute (OUPI)** within the **Gallogly College of Engineering**, offering bachelor’s completion and graduate STEM tracks in **Applied Artificial Intelligence**, **Cybersecurity**, **Healthcare Information Systems**, and **Software Development and Integration**. Additional Tulsa undergraduate programs span **Early Childhood Education** (**Jeannine Rainbolt College of Education**), **Information Science and Technology** and **Social Work** (**Dodge Family College of Arts & Sciences**), and **Nursing (BSN)** (**Fran and Earl Ziegler College of Nursing**), with optional accelerated master’s pathways on select majors.',
        sourceUrls: [
          'https://www.ou.edu/tulsa/about',
          'https://www.ou.edu/tulsa/academics',
          'https://www.ou.edu/tulsa/admissions',
          'https://www.ou.edu/tulsa/admissions/apply',
        ],
      },
      {
        headingEn: 'Norman Campus vs. OU Health Campus applications and published deadlines',
        bodyEn:
          'Because OU-Tulsa hosts programs administered by two University of Oklahoma campuses, applicants must confirm their program’s campus affiliation before applying so the correct admissions office receives the file:\n\n- **Norman Campus-affiliated undergraduate programs:** **Applied Artificial Intelligence**, **Cybersecurity**, **Early Childhood Education**, **Healthcare Information Systems**, **Information Science and Technology**, **Social Work**, and **Software Development and Integration** apply via the **Undergraduate OU-Tulsa Norman Programs Application**. Published dates: **Fall** opens **August 1** (Priority Scholarship **March 1**, Application Deadline **June 1**, Document Submission **July 1**); **Spring** (available for **Information Science & Technology** and **Social Work** only) opens **June 1** (Priority Scholarship **October 1**, Application Deadline **November 1**).\n- **OU Health Campus-affiliated & graduate programs:** **Nursing (BSN)** is affiliated with the **OU Health Campus** in Oklahoma City and uses the **Undergraduate Health Campus Programs Application** with separate dates published on **nursing.ouhsc.edu**. Graduate applicants select the dedicated portal for **Master’s Programs**, **Doctoral Programs**, **Graduate Certificates**, or **Graduate Medical Education**.\n\nThis guide provides general educational information only — verify current degree prerequisites, transfer articulation maps, tuition waivers, and graduate/medical application timelines directly on ou.edu/tulsa.',
        sourceUrls: [
          'https://www.ou.edu/tulsa/admissions',
          'https://www.ou.edu/tulsa/admissions/apply',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Why does campus affiliation matter when applying to OU-Tulsa?',
        answerEn:
          'OU-Tulsa programs are affiliated with either the Norman Campus or the OU Health Campus in Oklahoma City, and each uses a separate admissions application and deadline schedule (for example, BSN Nursing follows OU Health Campus dates at nursing.ouhsc.edu rather than Norman-affiliated undergraduate dates).',
        sourceUrls: ['https://www.ou.edu/tulsa/admissions/apply'],
      },
      {
        questionEn: 'Which OU-Tulsa undergraduate programs accept Spring term admission?',
        answerEn:
          'On OU-Tulsa’s published Norman-affiliated undergraduate schedule, Spring admission (opening June 1, priority scholarship October 1, application deadline November 1) is noted for Information Science & Technology and Social Work only.',
        sourceUrls: ['https://www.ou.edu/tulsa/admissions/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'university-of-oklahoma-tulsa',
      'university-of-tulsa',
      'tulsa-community-college',
    ],
    relatedGuideSlugs: [
      'university-of-oklahoma-admission-guide',
      'tulsa-community-college-admission-guide',
    ],
    sources: [
      { label: 'OU-Tulsa — About', url: 'https://www.ou.edu/tulsa/about' },
      { label: 'OU-Tulsa — Academics', url: 'https://www.ou.edu/tulsa/academics' },
      { label: 'OU-Tulsa — Admissions', url: 'https://www.ou.edu/tulsa/admissions' },
      { label: 'OU-Tulsa — Apply', url: 'https://www.ou.edu/tulsa/admissions/apply' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'OU-Tulsa admission',
      'University of Oklahoma Tulsa',
      'OU School of Community Medicine',
      'OU Polytechnic Institute Tulsa',
    ],
  },

  // ── 9. East & SE Asia — Quezon City University (QCU), Quezon City ─────────
  {
    slug: 'quezon-city-university-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'Quezon City University (QCU) Admission Guide',
    descriptionEn:
      'QCU Quezon City admission guide: local public university charter, 5 colleges, 12 bachelor’s & 4 master’s degrees, three campuses, and registrar clearances.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Founded & charter',
        value: 'Created March 1, 1994 (Ordinance No. SP-171); upgraded to university in 1997 (SP-544) and converted to Quezon City University in July 2019 (SP-2812 s. 2019)',
      },
      {
        label: 'Three Quezon City campuses',
        value: 'Main campus at 673 Quirino Highway, San Bartolome, Novaliches; San Francisco Campus (Bago Bantay); and Batasan Campus (Batasan Rd, Quezon City)',
      },
      {
        label: 'Five academic colleges',
        value: 'College of Accountancy, College of Business, College of Education, College of Engineering, and College of Computer Studies',
      },
      {
        label: 'Published degree catalog',
        value: '12 Bachelor’s degrees (Accountancy, Entrepreneurship, CS/IS/IT, CpE/ECE/IE/EE, Early Childhood & Special Needs Ed), 4 Master’s degrees & 18-Unit Teaching Certificate',
      },
    ],
    sections: [
      {
        headingEn: 'Charter evolution, three Quezon City campuses, and five academic colleges',
        bodyEn:
          'Created on **March 1, 1994** under **Quezon City Council Ordinance No. SP-171** as a local government technical institution (formerly Quezon City Polytechnic University), **Quezon City University (QCU)** was elevated into a university in **August 1997** (**SP-544, S-97**), began offering degree programs in **2005–2006**, received fiscal semi-autonomy in **2009** (**SP-1945**), and implemented its conversion to **Quezon City University** in **July 2019** (**SP-2812 s. 2019**). QCU operates across three Quezon City campuses: **673 Quirino Highway, San Bartolome, Novaliches** (main campus), **San Francisco Campus (Bago Bantay)**, and **Batasan Campus** (**Batasan Rd**).\n\n- **Undergraduate offerings across five colleges:** QCU’s five colleges (**Accountancy**, **Business**, **Education**, **Engineering**, and **Computer Studies**) deliver 12 published bachelor’s programs: **BS Accountancy (BSA)**, **BS Management Accounting (BSMA)**, **BS Entrepreneurship (BSEntrep)**, **BS Computer Science (BSCS)**, **BS Information Systems (BSIS)**, **BS Information Technology (BSIT)**, **BS Computer Engineering (BSCpE)**, **BS Electronics Engineering (BSECE)**, **BS Industrial Engineering (BSIE)**, **BS Electrical Engineering (BSEE)**, **Bachelor of Early Childhood Education (BECEd)**, and **Bachelor of Special Needs Education (BSNEd)**. Engineering curricula follow **CHED** outcomes-based policies (including **CMO No. 101, s. 2018** for BSECE and **CMO No. 96, s. 2017** for BSIE).\n- **Graduate & certificate programs:** QCU also lists **Master of Science in Entrepreneurship (Academic Track)**, **Master in Entrepreneurship (Professional Track)**, **Master of Engineering major in Industrial Engineering**, **Master of Science in Information Technology**, and the **18-Unit Professional Teaching Certificate Course**.',
        sourceUrls: [
          'https://qcu.edu.ph/about/',
          'https://qcu.edu.ph/about/university-profile/',
          'https://qcu.edu.ph/about/history/',
          'https://qcu.edu.ph/about/campus/',
          'https://qcu.edu.ph/academics/colleges-and-courses-offered/',
        ],
      },
      {
        headingEn: 'Admissions office routing, clearances, and registrar enrollment steps',
        bodyEn:
          'QCU distinguishes sharply between new incoming applicants (**Freshmen and Transferees** from other schools), continuously enrolled students, and returning QCU students (**Returnees** — old students who were **Officially Dropped [OD]** or **Not Enrolled** in the preceding semester), coordinating intake through the **QCU Admissions Office**, **College Enrollment Officers**, and the **Office of the Registrar**.\n\n- **Returnee re-admission workflow:** Returning students who were **Officially Dropped (OD)** last semester or **Not Enrolled** last semester and wish to return (not freshmen, transferees from another school, or old students who were enrolled last semester) register online, complete the **Re-Admission Form**, attach a colored 2×2 photo (white background with name tag; plus an original PSA Birth Certificate for student numbers starting 17 and below), and obtain clearances from **Accounting** (**studentaccounts@qcu.edu.ph** / **88063314**), **SASD** (**88063165**), **Guidance** (if with three failed subjects or UDs in the last term), and **Medical and Dental Services** (**medicalservices@qcu.edu.ph**, post-approval). After college advising, the **College Enrollment Officer** enlists subjects and the **Office of the Registrar** emails the Registration Form.\n- **Freshman & graduate admission verification:** Because freshman entrance exam windows, Quezon City residency/scholarship documentation, and graduate application dates vary by academic year (**AY 2026–2027** calendar), incoming applicants should verify live schedules directly with the **QCU Admissions Office** on **qcu.edu.ph**.\n\nThis guide provides general educational information only — confirm current CHED/QCU admission schedules, entrance requirements, and local-university fee rules directly on qcu.edu.ph.',
        sourceUrls: [
          'https://qcu.edu.ph/about/',
          'https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What graduate and certificate programs does Quezon City University offer?',
        answerEn:
          'QCU’s published Program Offerings include Master of Science in Entrepreneurship (Academic Track), Master in Entrepreneurship (Professional Track), Master of Engineering major in Industrial Engineering, Master of Science in Information Technology, and an 18-Unit Professional Teaching Certificate Course.',
        sourceUrls: ['https://qcu.edu.ph/about/history/'],
      },
      {
        questionEn: 'Who should use — and who should not use — QCU’s Student Returnee re-admission link?',
        answerEn:
          'QCU’s Registrar specifies that the Student Returnees re-admission link is only for Old Students of QCU who were Officially Dropped (OD) last semester or Not Enrolled last semester and wish to return; freshmen, transferees from another school, and old students who were enrolled last semester should not register there.',
        sourceUrls: ['https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'quezon-city-university',
      'university-of-the-philippines',
      'feu-diliman',
    ],
    relatedGuideSlugs: [
      'mapua-university-admission-guide',
      'feu-diliman-quezon-city-admission-guide',
    ],
    sources: [
      { label: 'QCU — About', url: 'https://qcu.edu.ph/about/' },
      { label: 'QCU — University Profile', url: 'https://qcu.edu.ph/about/university-profile/' },
      { label: 'QCU — Program Offerings', url: 'https://qcu.edu.ph/about/history/' },
      { label: 'QCU — Campuses', url: 'https://qcu.edu.ph/about/campus/' },
      { label: 'QCU — Colleges and Courses Offered', url: 'https://qcu.edu.ph/academics/colleges-and-courses-offered/' },
      { label: 'QCU — Admission Procedure for Student Returnees', url: 'https://qcu.edu.ph/students/university-registrar/admission-procedure-for-student-returnees/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Quezon City University admission',
      'QCU courses offered',
      'QCU campuses Quezon City',
      'Quezon City Philippines universities',
    ],
  },

  // ── 10. East & SE Asia — FEU Diliman, Quezon City ─────────────────────────
  {
    slug: 'feu-diliman-quezon-city-admission-guide',
    category: 'admissions',
    region: 'east-southeast-asia',
    audience: 'common',
    titleEn: 'FEU Diliman (Quezon City) Admission Guide',
    descriptionEn:
      'FEU Diliman Quezon City admission guide: trimestral Business-IT Fusion degrees, BS Psychology & Tourism, MILES on Canvas, and Php 500 FEUCAT steps.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Campus & academic calendar',
        value: '10-hectare campus at Sampaguita Avenue, Mapayapa Village III, Pasong Tamo, Quezon City 1101; aligned under FEU Institute of Technology on a trimestral calendar',
      },
      {
        label: 'Undergraduate programs',
        value: 'College of Accounts and Business (BSA + 3 BS Business Administration majors), College of Computer Studies and Multimedia Arts, 4-yr BS Psychology, and 4-yr BS Tourism Management',
      },
      {
        label: 'Entrance test & fee',
        value: 'FEUCAT fee is Php 500 for freshmen and transferees via published payment channels; registration via FEU CORE',
      },
      {
        label: 'Learning ecosystem',
        value: 'MILES (Mastery-based Individualized Learning Enhancement System) extending Canvas LMS with Office 365, Teams, and G Suite for Education tools',
      },
    ],
    sections: [
      {
        headingEn: '10-hectare Diliman campus, Business-IT Fusion degrees, and MILES',
        bodyEn:
          'Located on a **10-hectare campus** at **Sampaguita Avenue, Mapayapa Village III, Pasong Tamo, Quezon City 1101**, **FEU Diliman** began as an FEU campus site constructed in **1983**, was established as **FEU-FERN College** in **1994**, received **Commission on Higher Education** recognition for its computing and business degrees in **2001**, and was aligned under **FEU Institute of Technology** in **2018–2019** on a **trimestral school calendar**.\n\n- **Academic colleges & undergraduate majors:** The **College of Accounts and Business** offers **Bachelor of Science in Accountancy (BSA)** alongside three Business-IT Fusion **BS Business Administration** tracks (**Financial Management and Business Analytics**, **Marketing Management and Multimedia Design**, and **Operations and Service Management**). Additional collegiate offerings include the **College of Computer Studies and Multimedia Arts**, the four-year **Bachelor of Science in Psychology**, and the four-year **Bachelor of Science in Tourism Management**.\n- **MILES digital learning platform:** Instruction uses **MILES (Mastery-based Individualized Learning Enhancement System)**, which extends **Canvas LMS** (shared across FEU Alabang, FEU Diliman, and FEU Tech) with mastery-oriented assessments, individualized faculty mentoring, and integrated Office 365, Teams, and G Suite for Education (Google Drive, Docs, Sheets, and Forms) tools.',
        sourceUrls: [
          'https://feudiliman.edu.ph/about/facts-and-history',
          'https://feudiliman.edu.ph/academics/cab',
          'https://feudiliman.edu.ph/academics/bspsych',
          'https://feudiliman.edu.ph/academics/bstm',
          'https://feudiliman.edu.ph/academics/miles',
        ],
      },
      {
        headingEn: 'Freshmen, transferee, and second-degree admission steps (FEUCAT)',
        bodyEn:
          'FEU Diliman publishes distinct application workflows for freshmen, transferees, and second-degree seekers — all starting with online registration on **FEU CORE**, supported by live Admissions representatives on **Zoom**.\n\n- **Freshmen (senior high graduates):** Register via **FEU CORE**, pay the **Php 500 FEUCAT** fee through published payment channels, email proof of payment to **admission@feudiliman.edu.ph** to book the exam schedule, await credentials from the Admissions Office, pay the enrollment fee through bank partners, and submit proof of payment and admission requirements to **admissions@feudiliman.edu.ph** and the Admissions Office.\n- **Transferees:** Register via **FEU CORE**, submit a **Certified True Copy of Grades or Transcript of Records (TOR)** to **admissions@feudiliman.edu.ph** for initial crediting, pay the **Php 500 FEUCAT** fee to schedule the exam, and submit **TOR**, **Transferee Credential Certificate / Honorable Dismissal**, and the **Transferee Recommendation Form** alongside enrollment-fee payment.\n- **Second-degree applicants:** Bachelor’s degree holders register on **FEU CORE**, email soft copies of required documents to **admission@feudiliman.edu.ph** for subject crediting (advised by email), pay the reservation fee via accredited banks, and email the deposit slip with completed admissions forms.\n\nThis guide provides general educational information only — confirm current FEUCAT testing schedules, tuition schedules, scholarship rules, and Philippine visa requirements for foreign nationals directly on feudiliman.edu.ph.',
        sourceUrls: [
          'https://feudiliman.edu.ph/freshmen',
          'https://feudiliman.edu.ph/transferees',
          'https://feudiliman.edu.ph/second-degree',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much is the FEUCAT application fee at FEU Diliman?',
        answerEn:
          'FEU Diliman publishes a FEUCAT fee of Php 500 for both freshman and transferee applicants, paid through published payment channels before emailing proof of payment to book an exam schedule.',
        sourceUrls: [
          'https://feudiliman.edu.ph/freshmen',
          'https://feudiliman.edu.ph/transferees',
        ],
      },
      {
        questionEn: 'What are the three BS Business Administration majors offered by FEU Diliman’s College of Accounts and Business?',
        answerEn:
          'Alongside BS Accountancy, FEU Diliman’s College of Accounts and Business offers BS Business Administration majors in Financial Management and Business Analytics, Marketing Management and Multimedia Design, and Operations and Service Management.',
        sourceUrls: ['https://feudiliman.edu.ph/academics/cab'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'feu-diliman',
      'university-of-the-philippines',
      'quezon-city-university',
    ],
    relatedGuideSlugs: [
      'mapua-university-admission-guide',
      'quezon-city-university-admission-guide',
    ],
    sources: [
      { label: 'FEU Diliman — Facts and History', url: 'https://feudiliman.edu.ph/about/facts-and-history' },
      { label: 'FEU Diliman — Freshmen Admissions', url: 'https://feudiliman.edu.ph/freshmen' },
      { label: 'FEU Diliman — Transferee Admissions', url: 'https://feudiliman.edu.ph/transferees' },
      { label: 'FEU Diliman — Second Degree Admissions', url: 'https://feudiliman.edu.ph/second-degree' },
      { label: 'FEU Diliman — College of Accounts and Business', url: 'https://feudiliman.edu.ph/academics/cab' },
      { label: 'FEU Diliman — BS in Psychology', url: 'https://feudiliman.edu.ph/academics/bspsych' },
      { label: 'FEU Diliman — BS in Tourism Management', url: 'https://feudiliman.edu.ph/academics/bstm' },
      { label: 'FEU Diliman — MILES Learning System', url: 'https://feudiliman.edu.ph/academics/miles' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'FEU Diliman admission',
      'FEU Diliman FEUCAT',
      'FEU Diliman Quezon City',
      'Quezon City private colleges',
    ],
  },

  // ── 11. India — Kerala University of Fisheries and Ocean Studies (KUFOS) ──
  {
    slug: 'kufos-kochi-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'KUFOS Kochi Admission Guide',
    descriptionEn:
      'KUFOS Kochi admission guide: India’s first Fisheries University, 4 statutory faculties, ICAR 4-yr B.F.Sc., M.Sc./M.Tech/MBA/LL.M./Ph.D., and NRI routes.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & statute',
        value: 'Established November 20, 2010 under the KUFOS Act, 2010 (Act 5 of 2011) under Kerala State Ministry of Fisheries; 75-acre Panangad campus, 12 km from Kochi',
      },
      {
        label: 'Four statutory faculties',
        value: 'Faculty of Fisheries Science, Faculty of Ocean Science and Technology, Faculty of Fisheries Engineering, and Faculty of Fisheries Management',
      },
      {
        label: 'Flagship B.F.Sc. structure',
        value: '4-year (8-semester, 180-credit, 67-course) ICAR-approved professional degree across 7 departments, including final 2 semesters of RAWE & ELP (READY)',
      },
      {
        label: 'Admissions & fee portals',
        value: 'Allotments, NTA score entry, KUFOS Ph.D. Entrance Exam, spot admissions, and NRI/PIO/OCI/Foreign B.F.Sc. notifications published on kufos.ac.in',
      },
    ],
    sections: [
      {
        headingEn: 'India’s first Fisheries University and four statutory faculties in Kochi',
        bodyEn:
          'Established on **November 20, 2010** under the **Kerala University of Fisheries and Ocean Studies Act, 2010** (promulgated as **Act 5 of 2011**) under the Kerala State Ministry of Fisheries, **Kerala University of Fisheries and Ocean Studies (KUFOS)** is India’s first Fisheries University. Its headquarters occupy a **75-acre campus at Panangad**, **12 km from Kochi city along NH-47**, with territorial jurisdiction across Kerala (disaffiliating the College of Fisheries, Panangad and Fisheries Station, Puduveypu from Kerala Agricultural University effective April 1, 2011).\n\n- **Faculty of Fisheries Science:** Administers KUFOS’s flagship **Bachelor of Fisheries Science (B.F.Sc.)** — a **4-year, 8-semester** professional degree approved by **ICAR** totaling **180 credits across 67 courses** (6 semesters of 61 courses / 140 credits across **7 departments**: Aquaculture, Fisheries Resource Management, Fish Processing Technology, Aquatic Environment Management, Aquatic Animal Health Management, Fisheries Engineering, and Fisheries Extension, Economics and Statistics; followed by 2 semesters / 40 credits of **RAWE** and **ELP** under **READY**).\n- **Three allied faculties:** The **Faculty of Ocean Science and Technology** (formalized via the KUFOS First Statute 2013) delivers **11 postgraduate M.Sc. programs** and a **PG Diploma in Food Business Management**; the **Faculty of Fisheries Engineering** (established 2013) focuses on ocean, coastal, and food-processing engineering; and the **Faculty of Fisheries Management** (established 2011, renamed 2021) offers **MBA**, **M.Sc. (Statistics)**, and **LL.M. (Maritime Law)**.',
        sourceUrls: [
          'https://kufos.ac.in/history/',
          'https://kufos.ac.in/faculty-of-fisheries-science/',
          'https://kufos.ac.in/faculty-of-ocean-science-and-technology/',
          'https://kufos.ac.in/faculty-of-fisheries-engineering/',
          'https://kufos.ac.in/faculty-of-fisheries-management/',
        ],
      },
      {
        headingEn: 'UG/PG/Ph.D. admission cycles, NTA scores, NRI/Foreign seats, and fee portal',
        bodyEn:
          'KUFOS publishes annual allotment schedules, rank lists, entrance exam test codes, spot admissions, and fee circulars centrally on **kufos.ac.in**.\n\n- **Published 2026–27 admission pathways:** Notices span **B.F.Sc.**, **B.Tech Food Technology**, **BBA (Honours/Research)**, **Four-Year Undergraduate Programmes (FYUGP)** (such as Bachelor’s in Ocean Science Honours/Research), **Five-Year Integrated Postgraduate Programmes (FYIPG)**, **M.F.Sc.**, **M.Sc.**, **M.Tech** (including Food Technology, Ocean Engineering, CHE & OSE), **MBA**, **LL.M.**, and **Ph.D.** programmes. Selection tracks include **NTA score entry** (used across relevant UG/PG/Ph.D. rank lists), the **KUFOS Ph.D. Entrance Examination** plus interviews, and subsequent **spot-admission rounds** for vacant seats.\n- **NRI/PIO/OCI/Foreign Nationals & fee notes:** KUFOS issues a dedicated **B.F.Sc. Admission Notification cum Application Form for NRI, PIO, OCI, and Foreign Nationals**. Semester fees and Ph.D. fee schedules are published on **kufos.ac.in/fee-structure/** (which also notes fee-exemption circulars for eligible SC/ST/OEC/CoF Ph.D. scholars).\n\nThis guide provides general educational information only — confirm current annual prospectuses, ICAR/NTA counselling rules, semester fee tables, and FRRO visa norms directly on kufos.ac.in.',
        sourceUrls: [
          'https://kufos.ac.in/programes-offered/',
          'https://kufos.ac.in/admission-2025-26/',
          'https://kufos.ac.in/fee-structure/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How is the four-year B.F.Sc. degree structured at KUFOS Kochi?',
        answerEn:
          'KUFOS’s ICAR-approved Bachelor of Fisheries Science (B.F.Sc.) spans 8 semesters (180 credits across 67 courses): 6 semesters of core coursework (140 credits across 7 departments) followed by 2 semesters (40 credits) dedicated to Rural Aquaculture Work Experience (RAWE) and the Experiential Learning Programme (ELP) under READY.',
        sourceUrls: ['https://kufos.ac.in/faculty-of-fisheries-science/'],
      },
      {
        questionEn: 'Does KUFOS accept NRI, PIO, OCI, and Foreign National candidates for B.F.Sc.?',
        answerEn:
          'Yes. KUFOS publishes a dedicated B.F.Sc. Admission Notification cum Application Form specifically for NRI, PIO, OCI, and Foreign National applicants on its official admissions page.',
        sourceUrls: ['https://kufos.ac.in/admission-2025-26/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'kufos-kochi',
      'cusat-kochi',
      'maharajas-college-ernakulam',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-cusat-kochi',
      'maharajas-college-ernakulam-admission-guide',
    ],
    sources: [
      { label: 'KUFOS — History', url: 'https://kufos.ac.in/history/' },
      { label: 'KUFOS — Programs Offered', url: 'https://kufos.ac.in/programes-offered/' },
      { label: 'KUFOS — Faculty of Fisheries Science', url: 'https://kufos.ac.in/faculty-of-fisheries-science/' },
      { label: 'KUFOS — Faculty of Ocean Science and Technology', url: 'https://kufos.ac.in/faculty-of-ocean-science-and-technology/' },
      { label: 'KUFOS — Faculty of Fisheries Engineering', url: 'https://kufos.ac.in/faculty-of-fisheries-engineering/' },
      { label: 'KUFOS — Faculty of Fisheries Management', url: 'https://kufos.ac.in/faculty-of-fisheries-management/' },
      { label: 'KUFOS — Admissions & Notifications', url: 'https://kufos.ac.in/admission-2025-26/' },
      { label: 'KUFOS — Fee Structure', url: 'https://kufos.ac.in/fee-structure/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'KUFOS Kochi admission',
      'Kerala University of Fisheries and Ocean Studies',
      'KUFOS BFSc ICAR',
      'Kochi Kerala universities',
    ],
  },

  // ── 12. India — Maharaja’s College, Ernakulam (Kochi) ─────────────────────
  {
    slug: 'maharajas-college-ernakulam-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Maharaja’s College Ernakulam Admission Guide',
    descriptionEn:
      'Maharaja’s College Ernakulam (Kochi) guide: Kerala’s first autonomous govt college, UG/PG/Integrated Archaeology degrees, MGU norms, and merit quotas.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Heritage & campus',
        value: '25-acre campus in central Kochi; originated as an elementary school (1845), became a college in 1875 (rechristened Maharaja’s College in 1925)',
      },
      {
        label: 'Recognition & autonomy',
        value: 'Government of Kerala “Centre of Excellence”, UGC “College with Potential for Excellence”, and Kerala’s first autonomous government college (since 2014–15)',
      },
      {
        label: 'Degree breadth',
        value: 'UG (B.A., B.Sc., B.Com Finance & Taxation), PG (M.A., M.Sc. incl. Geology & Statistics, M.Com), Integrated PG in Archaeology & Material Cultural Studies, Ph.D. & Certificates',
      },
      {
        label: 'Admissions governance',
        value: 'Independent autonomous UG and PG admission schedule adhering to Mahatma Gandhi University (MGU), Government of Kerala, constitutional merit, and sports/cultural quotas',
      },
    ],
    sections: [
      {
        headingEn: '1875 heritage, central Kochi campus, and autonomous academic portfolio',
        bodyEn:
          'Occupying a **25-acre campus** in the heart of **Kochi, Kerala**, **Maharaja’s College, Ernakulam** traces its roots to an elementary English school founded in **1845**, expanded into a high school in **1868**, and became a college in **1875** (initially named The Ernakulam College and permanently renamed **Maharaja’s College** during its Golden Jubilee in **1925**). It holds **“Centre of Excellence”** status from the Government of Kerala and **“College with Potential for Excellence”** recognition from the **University Grants Commission (UGC)**.\n\n- **Undergraduate programmes:** Published UG degrees span **B.A.** (Arabic, English, Hindi, Malayalam, Sanskrit, Economics [Honors & Model I], History, Music, Philosophy, Political Science), **B.Sc.** (Botany, Chemistry, Environmental Chemistry [Cost Sharing], Mathematics, Physics, Physics Instrumentation [Cost Sharing], Zoology), and **B.Com Finance and Taxation**.\n- **Postgraduate, integrated & certificate offerings:** Published PG degrees cover **M.A.** (Arabic, English, Hindi, Malayalam, Sanskrit, Economics, History, Music, Philosophy, Politics), **M.Sc.** (Botany, Analytical Chemistry, Applied Chemistry, Pure Chemistry, Pharmaceutical Chemistry, Geology, Mathematics, Physics, Statistics, Zoology), and **M.Com**. The college also runs an **Integrated Postgraduate Programme in Archaeology and Material Cultural Studies**, doctoral programmes, and specialized certificates such as the **Certificate Programme on Intangible Heritage Tourism (CPIHT)**.',
        sourceUrls: [
          'https://maharajas.ac.in/index.php/content/index/about-us',
          'https://maharajas.ac.in/index.php/content/index/under-graduate-courses',
          'https://maharajas.ac.in/index.php/content/index/post-graduate-courses',
          'https://maharajas.ac.in/index.php/content/index/integrated-programme',
          'https://maharajas.ac.in/index.php/content/index/diploma-and-certificate-courses',
        ],
      },
      {
        headingEn: 'Autonomous admission schedule under Mahatma Gandhi University norms',
        bodyEn:
          'Since academic year **2014–15**, Maharaja’s College has operated as an **autonomous educational institution** — the first of its kind in Kerala’s government higher education sector — allowing each department to frame curricula and syllabi in structural parity with **Mahatma Gandhi University (MGU)** and conduct timely examinations and result publication.\n\n- **Independent merit-based admissions:** Autonomy enables Maharaja’s College to run its own independent **undergraduate and postgraduate admission schedule** while adhering to the broad norms laid down by **Mahatma Gandhi University (MGU)** and the **Government of Kerala**. Seats are allotted on **constitutionally defined merit**, with a designated percentage of seats reserved for candidates excelling in **sports and cultural activities**.\n- **Prospectus & syllabus verification:** Applicants should review current academic schedules, eligibility cutoffs, and reservation rosters published directly on **maharajas.ac.in**.\n\nThis guide provides general educational information only — verify current admission dates, fee structures, and MGU/Government of Kerala eligibility criteria directly on maharajas.ac.in.',
        sourceUrls: [
          'https://maharajas.ac.in/index.php/content/index/autonomy',
          'https://maharajas.ac.in/index.php/content/index/academic-program-home',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does Maharaja’s College, Ernakulam conduct undergraduate and postgraduate admissions?',
        answerEn:
          'Operating as an autonomous government college since 2014–15, Maharaja’s College conducts its own independent UG and PG admission schedule following the broad norms of Mahatma Gandhi University (MGU) and the Government of Kerala based on constitutionally defined merit, alongside reserved sports and cultural seats.',
        sourceUrls: ['https://maharajas.ac.in/index.php/content/index/autonomy'],
      },
      {
        questionEn: 'Which integrated postgraduate degree is published by Maharaja’s College, Ernakulam?',
        answerEn:
          'Maharaja’s College lists the Integrated Postgraduate Programme in Archaeology and Material Cultural Studies on its official Integrated Programme page.',
        sourceUrls: ['https://maharajas.ac.in/index.php/content/index/integrated-programme'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'maharajas-college-ernakulam',
      'cusat-kochi',
      'kufos-kochi',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-cusat-kochi',
      'kufos-kochi-admission-guide',
    ],
    sources: [
      { label: 'Maharaja’s College — About Us', url: 'https://maharajas.ac.in/index.php/content/index/about-us' },
      { label: 'Maharaja’s College — Autonomy', url: 'https://maharajas.ac.in/index.php/content/index/autonomy' },
      { label: 'Maharaja’s College — Academic Programs Home', url: 'https://maharajas.ac.in/index.php/content/index/academic-program-home' },
      { label: 'Maharaja’s College — Undergraduate Courses', url: 'https://maharajas.ac.in/index.php/content/index/under-graduate-courses' },
      { label: 'Maharaja’s College — Postgraduate Courses', url: 'https://maharajas.ac.in/index.php/content/index/post-graduate-courses' },
      { label: 'Maharaja’s College — Integrated Programme', url: 'https://maharajas.ac.in/index.php/content/index/integrated-programme' },
      { label: 'Maharaja’s College — Diploma & Certificate Courses', url: 'https://maharajas.ac.in/index.php/content/index/diploma-and-certificate-courses' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Maharajas College Ernakulam admission',
      'Maharajas College Kochi autonomous',
      'Kochi Kerala colleges',
      'MGU autonomous college admission',
    ],
  },

  // ── 13. India — Sri Padmavati Mahila Visvavidyalayam (SPMVV), Tirupati ────
  {
    slug: 'spmvv-tirupati-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'SPMVV Tirupati Admission Guide',
    descriptionEn:
      'SPMVV Tirupati guide: women’s public state university (NAAC A+), 5 schools, SOET EAMCET/PGECET codes SPMUSF/SPMUSF1, nursing, and BTH Sweden MoU.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & accreditation',
        value: 'Established April 14, 1983 under the SPMVV Act of 1983 in Padmavati Nagar, Tirupati (AP 517502); UGC recognized, NAAC “A+” Grade & ISO 21001:2018 certified',
      },
      {
        label: 'Five academic units',
        value: 'School of Sciences, School of Social Sciences, Humanities and Management, School of Engineering & Technology (SOET), School of Nursing, and Institute of Pharmaceutical Technology',
      },
      {
        label: 'Engineering exam codes',
        value: 'SOET publishes AP EAMCET/ECET College Code SPMUSF and PGECET Code SPMUSF1 across B.Tech, M.Tech, and Ph.D. tracks (plus B.Tech with BTH Sweden program)',
      },
      {
        label: 'Nursing & international routes',
        value: 'Indian Nursing Council & State Nursing Council approved 3-yr GNM (age 17–35) & 4-yr B.Sc. Nursing (age 17+ by Dec 31); mobility via Dean, International Relations',
      },
    ],
    sections: [
      {
        headingEn: 'Tirupati women’s state university and five academic schools',
        bodyEn:
          'Established under the **Sri Padmavati Mahila Visvavidyalayam Act of 1983** (effective **April 14, 1983**) in **Padmavati Nagar, Tirupati, Andhra Pradesh – 517502**, **Sri Padmavati Mahila Visvavidyalayam (SPMVV)** is a UGC-recognized public state university exclusively for women, accredited with an **“A+” Grade by NAAC** and certified under **ISO 21001:2018**.\n\n- **Sciences & Social Sciences:** The **School of Sciences** houses **54 faculty members** across life sciences, pharmaceutical sciences, home science, physics, chemistry, and computer science (with a DST-CURIE-funded central instrumentation facility and CPCSEA-approved animal house). The **School of Social Sciences, Humanities and Management** delivers **18 undergraduate, postgraduate, and Ph.D. programmes** across **11 departments**.\n- **Engineering, Nursing & Pharmacy:** The **School of Engineering & Technology (SOET)** operates on a self-financed basis offering **B.Tech** (including Computer Science & Engineering, Electronics & Communication Engineering, Electrical & Electronics Engineering, and Mechanical Engineering), **M.Tech** (including Digital Electronics & Communication Systems), and **Ph.D.** programmes, plus a **B.Tech dual-degree MoU** with **Blekinge Institute of Technology (BTH), Karlskrona, Sweden** (in Computer Science and Engineering, Electronics and Communication Engineering, and Mechanical Engineering). The **School of Nursing** (started 2013–14, approved by the **AP Government**, **State Nursing Council**, and **Indian Nursing Council**, with clinical attachments at SVIMS, SVRRGGH, and Govt Maternity Hospital, Tirupati) and the **Institute of Pharmaceutical Technology** complete SPMVV’s five core units.',
        sourceUrls: [
          'https://www.spmvv.ac.in/about/',
          'https://www.spmvv.ac.in/school-of-sciences/',
          'https://www.spmvv.ac.in/school-of-social-sciences/',
          'https://www.spmvv.ac.in/school-of-engineering-technology/home/',
          'https://www.spmvv.ac.in/school-of-nursing/',
          'https://www.spmvv.ac.in/international/',
        ],
      },
      {
        headingEn: 'Admissions counselling codes, nursing eligibility, and international office',
        bodyEn:
          'Admissions across regular undergraduate, postgraduate, professional, and doctoral programmes are overseen by the **SPMVV Directorate of Admissions** alongside applicable Andhra Pradesh state entrance counselling.\n\n- **Engineering counselling codes:** Candidates applying to **SOET** via Andhra Pradesh state engineering exams use **EAMCET/ECET College Code SPMUSF** and **PGECET College Code SPMUSF1**.\n- **School of Nursing entry rules:** For the **3-year General Nursing and Midwifery (GNM) Diploma**, applicants must be aged **17–35 years** with 10+2 (preferably Science Bi.P.C. and English, or eligible vocational/ANM routes recognized by the Indian Nursing Council). For the **4-year B.Sc. Nursing degree**, the minimum age is **17 years on or before 31 December** of the admission year.\n- **International collaborations & fellowships:** The **Office of the Dean, International Relations** coordinates global MoUs (including **Blekinge Institute of Technology, Sweden**, **Ohio University**, **Stanford University**, and regional Asian partners) and international student fellowship inquiries.\n\nThis guide provides general educational information only — confirm annual AP EAPCET/PGECET/PGCET counselling notifications, tuition structures, and eligibility rules directly on spmvv.ac.in.',
        sourceUrls: [
          'https://www.spmvv.ac.in/school-of-engineering-technology/home/',
          'https://www.spmvv.ac.in/school-of-nursing/',
          'https://www.spmvv.ac.in/admissions/',
          'https://www.spmvv.ac.in/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the official AP EAMCET/ECET and PGECET counselling codes for SPMVV’s School of Engineering & Technology?',
        answerEn:
          'SPMVV’s School of Engineering & Technology (SOET) publishes College Code SPMUSF for EAMCET/ECET and College Code SPMUSF1 for PGECET.',
        sourceUrls: ['https://www.spmvv.ac.in/school-of-engineering-technology/home/'],
      },
      {
        questionEn: 'What are the age requirements for SPMVV’s School of Nursing GNM and B.Sc. Nursing programmes?',
        answerEn:
          'SPMVV’s School of Nursing specifies an age range of 17–35 years for the 3-year GNM diploma and a minimum age of 17 years on or before 31 December of the admission year for the 4-year B.Sc. Nursing degree.',
        sourceUrls: ['https://www.spmvv.ac.in/school-of-nursing/'],
      },
    ],
    relatedExamSlugs: ['ap-eapcet'],
    relatedCollegeSlugs: [
      'spmvv-tirupati',
      'iiser-tirupati',
      'sri-venkateswara-university-tirupati',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-pune',
      'sri-venkateswara-university-tirupati-admission-guide',
    ],
    sources: [
      { label: 'SPMVV — About', url: 'https://www.spmvv.ac.in/about/' },
      { label: 'SPMVV — School of Sciences', url: 'https://www.spmvv.ac.in/school-of-sciences/' },
      { label: 'SPMVV — School of Social Sciences', url: 'https://www.spmvv.ac.in/school-of-social-sciences/' },
      { label: 'SPMVV — School of Engineering & Technology (SOET)', url: 'https://www.spmvv.ac.in/school-of-engineering-technology/home/' },
      { label: 'SPMVV — School of Nursing', url: 'https://www.spmvv.ac.in/school-of-nursing/' },
      { label: 'SPMVV — Directorate of Admissions', url: 'https://www.spmvv.ac.in/admissions/' },
      { label: 'SPMVV — International Relations', url: 'https://www.spmvv.ac.in/international/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'SPMVV Tirupati admission',
      'Sri Padmavati Mahila Visvavidyalayam',
      'SPMVV SOET EAMCET code SPMUSF',
      'Tirupati Andhra Pradesh universities',
    ],
  },

  // ── 14. India — Sri Venkateswara University (SVU), Tirupati ───────────────
  {
    slug: 'sri-venkateswara-university-tirupati-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Sri Venkateswara University (SVU) Guide',
    descriptionEn:
      'SVU Tirupati guide: established 1954, NAAC A+ (2023), 5 constituent colleges with 52 departments & 88 programs, law/B.Tech tracks, and CIR seats.',
    readMinutes: 5,
    keyFacts: [
      {
        label: 'Founded & NAAC grade',
        value: 'Established in 1954 in Tirupati (Andhra Pradesh 517502); accredited with “A+” Grade by NAAC-2023; second largest university in Andhra Pradesh',
      },
      {
        label: 'Five constituent colleges',
        value: 'College of Arts, College of Sciences, College of Commerce, Management & Computer Science, College of Pharmacy, and College of Engineering (52 departments, 88 programs)',
      },
      {
        label: 'Professional & STEM breadth',
        value: 'B.Tech (6 branches + Minor in Quantum Technologies), M.Tech, M.S. in Quantum Computing (2026–27), 3-yr LL.B., 5-yr B.A./BBA/B.Com LL.B., LL.M., 5-yr Integrated MBA, M.Ed. & M.Pharmacy',
      },
      {
        label: 'International & NRI/OCI route',
        value: 'Centre for International Relations (CIR, est. 2016) serves as single-window office for Foreign National, NRI, PIO & OCI supernumerary seats across UG, PG, Ph.D. & Diploma',
      },
    ],
    sections: [
      {
        headingEn: 'Five constituent colleges, 88 academic programs, and NAAC A+ standing',
        bodyEn:
          'Established in **1954** in **Tirupati, Andhra Pradesh – 517502** to serve higher education in the Rayalaseema region, **Sri Venkateswara University (SVU)** has expanded from a single college with six departments into Andhra Pradesh’s second largest university, accredited with an **“A+” Grade by NAAC in 2023** (and reporting NIRF 2024 rank 87 and QS World University Rankings Asia 2025 band 581–600 on its official About page).\n\n- **Five constituent campus colleges:** Academic delivery spans **52 departments offering 88 programs** across the **College of Arts**, **College of Sciences**, **College of Commerce, Management & Computer Science**, **College of Pharmacy**, and **College of Engineering**, alongside specialized research units such as the **Advanced Centre for Atmospheric Studies**, **Bioinformatics Infrastructure Facility (BIF)**, and **Center for Distance and Online Education (CDOE)**.\n- **Academic & professional degree range:** Published programmes span two-year **M.A.** (Economics, Econometrics, English, History, Political Science, Social Work, Sociology, Languages, Performing/Fine Arts, Women’s Studies), **M.Sc.** (Biotechnology, Biochemistry, Bioinformatics, Chemistry, Computer Science, Electronics, Environmental Science, Food Technology, Geology, Mathematics, Microbiology, Physics, Psychology, Statistics, Virology, Zoology), **M.Com.**, **M.Pharmacy**, **M.Ed.**, **5-year Integrated MBA**, **B.Tech** (Chemical, Civil, CSE, ECE, EEE, Mechanical & Industrial Engineering, plus a **B.Tech Minor in Quantum Technologies**), **M.Tech**, **M.S. in Quantum Computing (2026–27)**, **3-year LL.B.**, **5-year Integrated B.A./BBA/B.Com LL.B.**, and **2-year LL.M.** (Constitutional Law, Criminal Law, Intellectual Property Rights, Labour Law).',
        sourceUrls: [
          'https://svuniversity.edu.in/about/',
          'https://svuniversity.edu.in/academic-programme/',
          'https://svuniversity.edu.in/professional-courses/',
        ],
      },
      {
        headingEn: 'Domestic pathways, BTH Sweden collaboration, and CIR international admissions',
        bodyEn:
          'SVU separates regular campus admissions across its five constituent colleges from its single-window international intake channel.\n\n- **Domestic campus & professional routes:** Applicants targeting B.Tech, M.Tech, LL.B./LL.M., MBA, M.Ed., M.Pharmacy, and M.A./M.Sc./M.Com. campus seats should follow annual Andhra Pradesh state entrance counselling and SVU campus admission circulars published on **svuniversity.edu.in** (certificate genuineness verification is routed via **verify@svumail.edu.in**).\n- **International, NRI, PIO & OCI admissions (CIR):** Established in **2016**, SVU’s **Centre for International Relations (CIR)** serves as the **single-window office** handling **International, NRI, PIO, and OCI admissions** into **supernumerary seats** across UG, PG, Ph.D., and Diploma programmes in SVU’s Campus Colleges (subject to eligibility). CIR also coordinates overseas MoUs and joint international academic initiatives, including the **Blekinge Institute of Technology (BTH), Sweden** programme.\n\nThis guide provides general educational information, not legal or immigration advice — confirm current annual admission notifications, entrance requirements, fees, and FRRO visa regulations directly on svuniversity.edu.in.',
        sourceUrls: [
          'https://svuniversity.edu.in/academic-programme/',
          'https://svuniversity.edu.in/professional-courses/',
          'https://svuniversity.edu.in/dean-international-relations/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many constituent colleges and departments operate at Sri Venkateswara University, Tirupati?',
        answerEn:
          'SVU’s official About page reports five constituent colleges — Arts, Sciences, Commerce/Management & Computer Science, Pharmacy, and Engineering — accommodating 52 departments offering 88 programs.',
        sourceUrls: ['https://svuniversity.edu.in/about/'],
      },
      {
        questionEn: 'Which SVU office handles Foreign National, NRI, PIO, and OCI admissions?',
        answerEn:
          'SVU’s Centre for International Relations (CIR, established in 2016) acts as the single-window office for International, NRI, PIO, and OCI admissions into supernumerary seats across UG, PG, Ph.D., and Diploma programmes in SVU Campus Colleges.',
        sourceUrls: ['https://svuniversity.edu.in/dean-international-relations/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'sri-venkateswara-university-tirupati',
      'iiser-tirupati',
      'spmvv-tirupati',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiser-pune',
      'spmvv-tirupati-admission-guide',
    ],
    sources: [
      { label: 'SVU — About Sri Venkateswara University', url: 'https://svuniversity.edu.in/about/' },
      { label: 'SVU — Academic Programmes', url: 'https://svuniversity.edu.in/academic-programme/' },
      { label: 'SVU — Professional Programmes', url: 'https://svuniversity.edu.in/professional-courses/' },
      { label: 'SVU — Centre for International Relations', url: 'https://svuniversity.edu.in/dean-international-relations/' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Sri Venkateswara University Tirupati admission',
      'SVU Tirupati courses',
      'SVU Centre for International Relations',
      'Tirupati Andhra Pradesh universities',
    ],
  },

  // ── 15. India — Ravenshaw University, Cuttack ─────────────────────────────
  {
    slug: 'ravenshaw-university-cuttack-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Ravenshaw University Cuttack Admission Guide',
    descriptionEn:
      'Ravenshaw University Cuttack guide: Odisha’s oldest higher-education campus (est. 1868), 3/4-yr UG, integrated B.Ed., PG, and 2026–27 Ph.D. portal.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Heritage & location',
        value: 'Odisha’s oldest higher education institution, founded in 1868 (first-grade college in 1876); located in Cuttack (Kataka – 753003, Odisha)',
      },
      {
        label: 'Undergraduate & integrated tracks',
        value: '3-year / 4-year B.A., B.Sc., B.Com., BBA, B.A. B.Ed., B.Sc. B.Ed., Information Technology Management (ITM), Data Science Management (DSM), and Journalism & Mass Communication',
      },
      {
        label: 'Postgraduate & doctoral tracks',
        value: 'M.A., M.Sc., M.Com., MBA, and Ph.D. programmes across sciences, social sciences, humanities, commerce, and management',
      },
      {
        label: 'Ph.D. 2026–27 portal & contact',
        value: 'Dedicated Online Admission Form Portal (ravenshawuniversity.ac.in/phd26/index.php); Registrar phone +91-6712201690',
      },
    ],
    sections: [
      {
        headingEn: 'Odisha’s oldest higher education campus and academic offerings',
        bodyEn:
          'Recognized as the oldest institution of higher education in Odisha, **Ravenshaw University** in **Cuttack (Kataka – 753003, Odisha)** originated in **1868** with intermediate (F.A.) classes at Cuttack Zilla School, was elevated to a first-grade college in **1876**, separated from Ravenshaw Collegiate School in **1904**, and relocated to its current Cuttack campus site selected in **1913**. Guided by the motto **Jnanameva Shakti** (“Knowledge is power”), the university emphasizes interdisciplinary research, skill-oriented curricula, and international student/faculty exchange collaborations.\n\n- **Undergraduate & integrated degree tracks:** Ravenshaw’s official Courses Offered and Departments tables list **3-year / 4-year** undergraduate offerings spanning **B.Sc.**, **B.A.**, **B.Com.**, **BBA**, **B.A. B.Ed.**, and **B.Sc. B.Ed.**, alongside applied programmes in **Mathematics**, **Information Technology Management (ITM)**, **Data Science Management (DSM)**, and **Journalism and Mass Communication**.\n- **Postgraduate & doctoral programmes:** Postgraduate options include **M.Sc.**, **M.A.**, **M.Com.**, and **MBA**, complemented by departmental **Ph.D.** research tracks.',
        sourceUrls: [
          'https://ravenshawuniversity.ac.in/control.php?value=1',
          'https://ravenshawuniversity.ac.in/control.php?value=2',
          'https://ravenshawuniversity.ac.in/control.php?value=19.1',
          'https://ravenshawuniversity.ac.in/control.php?value=20',
        ],
      },
      {
        headingEn: 'Ph.D. 2026–27 online portal, prospectuses, and admission verification',
        bodyEn:
          'Ravenshaw University publishes doctoral selection lists, vacancies, and prospectuses on its official portal (**Registrar phone: +91-6712201690**).\n\n- **Ph.D. 2026–27 online portal:** Doctoral applicants use the **Ravenshaw University Online Admission Form Portal** (**ravenshawuniversity.ac.in/phd26/index.php**), which publishes the **Ph.D. Prospectus 2026–27**, **Department-wise Vacancy** tables, **Important Dates**, **Doctoral Program Checklist**, **Interview Schedules**, and **Provisional Selection Lists for Counselling-cum-Certificate Verification**. (Note that department schedules can change mid-cycle — for example, Psychology Ph.D. admissions were posted as postponed until further orders.)\n- **UG & PG course verification:** Prospective undergraduate and postgraduate applicants should confirm current sanctioned seats, course durations, and Odisha state/university admission announcements directly on **ravenshawuniversity.ac.in**.\n\nThis guide provides general educational information only — confirm current UG/PG Odisha state counselling schedules, sanctioned seat matrices, eligibility rules, and fees directly on ravenshawuniversity.ac.in.',
        sourceUrls: [
          'https://ravenshawuniversity.ac.in/control.php?value=2',
          'https://ravenshawuniversity.ac.in/control.php?value=19.1',
          'https://ravenshawuniversity.ac.in/control.php?value=20',
          'https://ravenshawuniversity.ac.in/phd26/index.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'When was Ravenshaw originally founded in Cuttack, Odisha?',
        answerEn:
          'Ravenshaw’s official History page records that it was founded in 1868 with intermediate (F.A.) classes at Cuttack Zilla School and elevated to a first-grade college in 1876.',
        sourceUrls: ['https://ravenshawuniversity.ac.in/control.php?value=1'],
      },
      {
        questionEn: 'Where does Ravenshaw University publish 2026–27 Ph.D. vacancies, interviews, and selection lists?',
        answerEn:
          'Ravenshaw University publishes its 2026–27 Ph.D. Prospectus, department-wise vacancies, important dates, interview schedules, and provisional counselling-cum-certificate verification lists on its dedicated Online Admission Form Portal (ravenshawuniversity.ac.in/phd26/index.php).',
        sourceUrls: ['https://ravenshawuniversity.ac.in/phd26/index.php'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'ravenshaw-university-cuttack',
      'nluo-cuttack',
      'madhusudan-law-university-cuttack',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nluo-cuttack',
      'madhusudan-law-university-cuttack-admission-guide',
    ],
    sources: [
      { label: 'Ravenshaw University — History', url: 'https://ravenshawuniversity.ac.in/control.php?value=1' },
      { label: 'Ravenshaw University — Vision & Mission', url: 'https://ravenshawuniversity.ac.in/control.php?value=2' },
      { label: 'Ravenshaw University — Courses Offered', url: 'https://ravenshawuniversity.ac.in/control.php?value=19.1' },
      { label: 'Ravenshaw University — Departments & Seat Matrix', url: 'https://ravenshawuniversity.ac.in/control.php?value=20' },
      { label: 'Ravenshaw University — Online Ph.D. Admission Portal', url: 'https://ravenshawuniversity.ac.in/phd26/index.php' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Ravenshaw University Cuttack admission',
      'Ravenshaw University courses',
      'Ravenshaw PhD admission 2026',
      'Cuttack Odisha universities',
    ],
  },

  // ── 16. India — Madhusudan Law University (MLU), Cuttack ──────────────────
  {
    slug: 'madhusudan-law-university-cuttack-admission-guide',
    category: 'admissions',
    region: 'india',
    audience: 'common',
    titleEn: 'Madhusudan Law University (MLU) Guide',
    descriptionEn:
      'MLU Cuttack guide: Odisha public affiliating law university (est. April 2021), BCI/UGC-approved 5-yr B.A. LL.B. (Hons.), 3-yr LL.B., LL.M., and Ph.D.',
    readMinutes: 4,
    keyFacts: [
      {
        label: 'Founded & statutory role',
        value: 'Established April 28, 2021 in Station Bazar, Cuttack – 753003; affiliates all government and private law colleges in Odisha (other than constituent university law colleges)',
      },
      {
        label: 'Regulatory approvals',
        value: 'Law courses approved by the Bar Council of India (BCI) and University Grants Commission (UGC), governed under its Odisha University Act',
      },
      {
        label: 'Academic programmes',
        value: 'Five Years Integrated B.A. LL.B. (Hons.), 3-year LL.B., 2-year LL.M., and Ph.D. in Law',
      },
      {
        label: 'Campus expansion & admissions',
        value: 'Station Bazar main campus plus approved Jobra / Mahanadi Parisar (UG) and Puspagiri Parisar (PG) expansion; entrance notices posted on mlu.ac.in/admission-notice',
      },
    ],
    sections: [
      {
        headingEn: 'Odisha’s public law university, statutory affiliation role, and degree tracks',
        bodyEn:
          'Established on **April 28, 2021** (the birth anniversary of Odisha’s first graduate and first advocate, Madhusudan Das) at **Station Bazar, Cuttack – 753003**, **Madhusudan Law University (MLU)** serves as Odisha’s public state law university. Effective April 28, 2021, all government and private law colleges in Odisha — other than constituent law colleges of existing universities — are affiliated with MLU, Cuttack.\n\n- **BCI- & UGC-approved law courses:** MLU offers four degree pathways approved by the **Bar Council of India (BCI)** and the **University Grants Commission (UGC)**: the **Five Years Integrated B.A. LL.B. (Hons.)**, **3-year LL.B.**, **2-year LL.M.**, and **Ph.D.** in Law.\n- **Campus infrastructure:** Situated near **Cuttack Railway Station**, the campus houses Administrative, Academic, and Library blocks (equipped with legal databases and reading resources), alongside Government of Odisha-approved expansion plans spanning a postgraduate block at **Puspagiri Parisar** and an undergraduate block at **Mahanadi Parisar, Jobra** (with moot court, seminar halls, conference hall, health centre, hostel, and auditorium facilities).',
        sourceUrls: [
          'https://mlu.ac.in/about',
          'https://mlu.ac.in/bar-council-of-indi',
          'https://mlu.ac.in/ugc-',
          'https://mlu.ac.in/university-act',
        ],
      },
      {
        headingEn: 'Entrance exam notifications, application forms, and official checks',
        bodyEn:
          'MLU coordinates admission prospectuses and entrance notices through its **Admission-cum-Prospectus Committee** and publishes active circulars on **mlu.ac.in/admission-notice**.\n\n- **Entrance-based undergraduate & postgraduate routes:** Published notices on **mlu.ac.in/admission-notice** cover **Entrance Exam Notices and Information/Application Forms** for both the **3-year LL.B.** and **5-year Integrated B.A. LL.B. (Hons.)** programmes, while **Ph.D.** matters are overseen by MLU’s **Research Committee**.\n- **Verify current cycle circulars:** Because MLU posts session-specific entrance exam schedules, eligibility percentages, seat capacities, and counselling updates per academic year (alongside affiliated Odisha law college schedules), applicants should verify the current cycle prospectus directly on **mlu.ac.in**.\n\nThis guide provides general educational information, not legal advice — confirm current BCI recognition status, annual entrance exam schedules, eligibility thresholds, and fee circulars directly on mlu.ac.in.',
        sourceUrls: [
          'https://mlu.ac.in/about',
          'https://mlu.ac.in/admission-notice',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which law colleges in Odisha are affiliated with Madhusudan Law University, Cuttack?',
        answerEn:
          'MLU’s official About page states that from April 28, 2021, all government and private law colleges of Odisha — other than constituent law colleges of universities — are affiliated with Madhusudan Law University, Cuttack.',
        sourceUrls: ['https://mlu.ac.in/about'],
      },
      {
        questionEn: 'Which degree programmes does Madhusudan Law University offer?',
        answerEn:
          'Madhusudan Law University offers Five Years Integrated B.A. LL.B. (Hons.), LL.B., LL.M., and Ph.D. programmes approved by the Bar Council of India and the University Grants Commission.',
        sourceUrls: ['https://mlu.ac.in/about'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: [
      'madhusudan-law-university-cuttack',
      'nluo-cuttack',
      'ravenshaw-university-cuttack',
    ],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nluo-cuttack',
      'ravenshaw-university-cuttack-admission-guide',
    ],
    sources: [
      { label: 'MLU — About Madhusudan Law University', url: 'https://mlu.ac.in/about' },
      { label: 'MLU — Bar Council of India Recognition', url: 'https://mlu.ac.in/bar-council-of-indi' },
      { label: 'MLU — UGC Recognition', url: 'https://mlu.ac.in/ugc-' },
      { label: 'MLU — University Act', url: 'https://mlu.ac.in/university-act' },
      { label: 'MLU — Admission Notice', url: 'https://mlu.ac.in/admission-notice' },
    ],
    lastVerified: '2026-12-14',
    keywords: [
      'Madhusudan Law University Cuttack admission',
      'MLU Cuttack BA LLB LLB LLM',
      'Odisha state law university',
      'Cuttack law colleges',
    ],
  },
];
