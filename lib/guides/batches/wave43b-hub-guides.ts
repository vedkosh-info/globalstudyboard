import type { Guide } from '@/lib/guides';

/**
 * Wave 43B — 18 Net-New 1:1 Paired Institutional Admission Guides (4,257 -> 4,275 guides)
 * paired with the 18 Wave 43B secular regional city-hub unlocker colleges (1,448 -> 1,466 colleges),
 * unlocking 6 brand-new regional city directories (513 -> 519 published place pages):
 *   - USA (3): Toledo, Ohio
 *   - Europe (6): Lübeck & Kiel, Germany
 *   - India (9): Anand & Bhavnagar, Gujarat & Chhatrapati Sambhajinagar, Maharashtra
 *
 * Every fact, academic unit, fee, deadline, test policy, and URL was verified verbatim against
 * live HTTP 200 (https=true, isRoot=false, captcha=false, soft404=false, exactMatch=true)
 * official institutional subpages on 2026-12-21 in scratch/wave43b-consolidated-provenance.json (78/78 PASS).
 */
export const WAVE43B_HUB_GUIDES_BATCH: Guide[] = [
  // ── 1. The University of Toledo ───────────────────────────────────────────
  {
    slug: 'university-of-toledo-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'The University of Toledo Admission Guide',
    descriptionEn:
      'University of Toledo admissions: founded 1872, Carnegie R1, academic colleges, 170+ grad programs, Common App & 2027 US and international deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Classification & founding', value: 'Public R1 research university (Carnegie R1 Feb 2025) serving northwest Ohio since 1872' },
      { label: 'Academic structure', value: 'Academic colleges incl. Law, Medicine & Pharmacy + over 170 graduate programs' },
      { label: '2027 UG milestones', value: 'Aug 1 opens; Nov 1 Presidential; Jan 3 Honors/Nursing; Jan 19 priority merit; May 1 deposit' },
      { label: 'International UG deadlines', value: 'Nov 1, 2026 (Spring 2027, Jan 19 start) & Jul 1, 2027 (Fall 2027, Aug 23 start)' },
    ],
    sections: [
      {
        headingEn: 'Research profile, academic colleges, and degree levels',
        bodyEn:
          '**The University of Toledo (UToledo)** was incorporated on **October 12, 1872** and serves northwest Ohio as a public **R1 research university** with an academic medical center, earning Carnegie **R1 Classification** for very high research activity in **February 2025**. UToledo offers a **Tuition Guarantee**, serves a student body that is **26% first-generation**, supports **more than 400 student organizations** and **16 NCAA Division 1 Rockets Athletics teams**, and counts **more than 171,000 alumni** worldwide.\n\n- **Academic colleges listed on utoledo.edu/programs:** **College of Arts, Social Sciences and Education**, **College of Business**, **College of Engineering**, **College of Health and Human Services**, **College of Law**, **College of Medicine and Life Sciences**, **College of Natural Sciences and Mathematics**, and **College of Pharmacy and Pharmaceutical Sciences**, alongside **University College** and **Constitutional Thought and Leadership**.\n- **Degree breadth:** Programs span **Associate’s**, **Bachelor’s**, **Master’s**, **Doctorate**, **Education Specialist**, and **Certificate** options delivered on campus or 100% online, including **STEM OPT extension** eligible pathways and **over 170 master’s, doctoral, and certificate programs** administered through the **College of Graduate Studies**.',
        sourceUrls: [
          'https://www.utoledo.edu/campus/about/',
          'https://www.utoledo.edu/campus/about/history/',
          'https://www.utoledo.edu/programs/',
          'https://www.utoledo.edu/graduate/',
        ],
      },
      {
        headingEn: 'Domestic, international, and graduate application timelines',
        bodyEn:
          'First-time high school students may apply directly through **UToledo** or via the **Common App**, with dedicated pathways for transfer, adult, 100% online, non-degree, **College Credit Plus** (Ohio middle and high school dual-credit), international, and graduate applicants.\n\n- **2027 domestic undergraduate calendar:** **August 1** application opens for 2027; **October 1** housing, FAFSA, and donor scholarship applications open; **November 1** Presidential Scholarship deadline; **January 3** Jesup Scott Honors College priority deadline and Nursing Direct Admit application deadline; **January 19** priority merit and donor scholarship deadline; **February 1** FAFSA priority; **March 1** orientation opens, Pharmacy Direct Admit priority, and final donor scholarship deadline; **May 1** enrollment deposit priority deadline.\n- **International undergraduate admissions:** UToledo reports international students from **77 countries** on its undergraduate international portal (and **84 countries** across campus on its Apply portal), with **more than 85% of international students receiving scholarships**. Freshman and adult international deadlines are **November 1, 2026** for **Spring 2027** (semester starts **January 19, 2027**) and **July 1, 2027** for **Fall 2027** (semester starts **August 23, 2027**), while transfer students already in the United States continue to be accepted after those dates.\n\nThis guide provides general educational guidance, not US visa or financial-aid advice — verify current admission criteria, English requirements, tuition rates, and F-1 timelines directly on utoledo.edu.',
        sourceUrls: [
          'https://www.utoledo.edu/admission/apply/',
          'https://www.utoledo.edu/admission/undergraduate/',
          'https://www.utoledo.edu/admission/international/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are The University of Toledo’s Spring 2027 and Fall 2027 international undergraduate deadlines?',
        answerEn:
          'UToledo’s Undergraduate International Admission page lists November 1, 2026 for Spring 2027 (starting January 19, 2027) and July 1, 2027 for Fall 2027 (starting August 23, 2027) for freshman and adult international applicants, with continued acceptance for transfer students already in the United States.',
        sourceUrls: ['https://www.utoledo.edu/admission/international/'],
      },
      {
        questionEn: 'Can high school applicants use the Common App for The University of Toledo?',
        answerEn:
          'Yes. UToledo’s Apply portal confirms that high school students may apply using the Common App in addition to the university’s own online application.',
        sourceUrls: ['https://www.utoledo.edu/admission/apply/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['university-of-toledo'],
    relatedGuideSlugs: ['owens-community-college-admission-guide', 'davis-university-toledo-admission-guide'],
    sources: [
      { label: 'The University of Toledo — About UToledo (1872, Carnegie R1 Feb 2025 & Tuition Guarantee)', url: 'https://www.utoledo.edu/campus/about/' },
      { label: 'The University of Toledo — UToledo History (Incorporated October 12, 1872)', url: 'https://www.utoledo.edu/campus/about/history/' },
      { label: 'The University of Toledo — Find Your Major Or Program (Academic Colleges)', url: 'https://www.utoledo.edu/programs/' },
      { label: 'The University of Toledo — Apply to UToledo (Common App & Applicant Categories)', url: 'https://www.utoledo.edu/admission/apply/' },
      { label: 'The University of Toledo — Undergraduate Admission (2027 Important Dates)', url: 'https://www.utoledo.edu/admission/undergraduate/' },
      { label: 'The University of Toledo — Undergraduate International Admission (2027 Deadlines)', url: 'https://www.utoledo.edu/admission/international/' },
      { label: 'The University of Toledo — College of Graduate Studies (170+ Graduate Programs)', url: 'https://www.utoledo.edu/graduate/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Toledo admission guide', 'UToledo 2027 deadlines'],
  },

  // ── 2. Owens Community College ────────────────────────────────────────────
  {
    slug: 'owens-community-college-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Owens Community College (Toledo) Admission Guide',
    descriptionEn:
      'Owens Community College admissions: founded 1965, Toledo & Findlay campuses, 4 schools, Selective Health review & DragonNext transfer path.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campuses & scale', value: 'Founded 1965 — 7,800+ students, 14:1 ratio; 260+ acre Toledo-area & 60-acre Findlay campuses' },
      { label: 'Academic structure', value: 'Four schools offering 140+ (About) / 160+ (Academics) degrees and certificates' },
      { label: 'Selective Health', value: 'Apply to Owens first, then submit separate competitive point-based health application' },
      { label: 'Transfer pathway', value: 'Credits transfer to four-year institutions, incl. DragonNext with Tiffin University' },
    ],
    sections: [
      {
        headingEn: 'Toledo-area campus, facilities, and four academic schools',
        bodyEn:
          '**Owens Community College** has served northwest Ohio since **1965**, enrolling **7,800+ students** with a **14:1** student-to-faculty ratio across its **260-plus-acre Toledo-area Campus** (five minutes from downtown off Interstate 75 at Exit 198) and its **60-acre Findlay-area Campus**. While the About page highlights **140+ programs and certificates**, the Academics hub notes **more than 160 degrees and certificates** delivered on campus and online.\n\n- **Four academic schools:** **School of Business, Hospitality Management and Public Safety**, **School of Liberal Arts**, **School of Nursing and Health Professions**, and **School of Science, Technology, Engineering and Mathematics**.\n- **Toledo-area training facilities:** The campus features the **86,500-square-foot Healthcare Education Center** (with an Interprofessional Education and Simulation Center and Dental Clinic), the **59,000-square-foot Dana Advanced Manufacturing Center**, the **Center for Fine and Performing Arts** (562-seat Mainstage Theatre, 50-seat Studio Theatre, and Walter E. Terhune Art Gallery), and the **Transportation Technologies Building** (Caterpillar and John Deere learning lab, Diesel Lab, auto body, and machine shops).',
        sourceUrls: [
          'https://www.owens.edu/about/',
          'https://www.owens.edu/about/toledo/',
          'https://www.owens.edu/academics/',
        ],
      },
      {
        headingEn: 'Application workflow, Selective Health, and transfer routes',
        bodyEn:
          'Prospective students begin by submitting the online application at **owens.edu**, sending official transcripts directly to the **Records Office**, meeting with a recruiter or academic advisor, and completing the post-acceptance and post-registration account checklists.\n\n- **Selective Health programs:** Many programs in **Nursing and Health Professions** are designated **Selective Health** programs with limited seats and competitive admission. Candidates first apply to Owens Community College and then submit a separate program application evaluated via a **point-based review** of their academic record.\n- **Transfer and DragonNext:** Credits earned at Owens are designed to transfer smoothly to four-year colleges and universities, including **DragonNext**, an educational partnership with **Tiffin University** allowing students to begin an associate degree at Owens and continue into a bachelor’s degree at Tiffin University at a discounted tuition rate.\n\nThis guide provides general educational guidance, not financial-aid or licensing advice — verify current start dates, Selective Health point rubrics, and transfer agreements directly on owens.edu.',
        sourceUrls: ['https://www.owens.edu/admission-cost-aid/apply/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Selective Health admissions work at Owens Community College?',
        answerEn:
          'Owens Community College states that many Nursing and Health Professions programs are competitive Selective Health programs: students apply to Owens first, meet with an academic advisor, and then submit a separate program application assessed through a point-based review of their academic record.',
        sourceUrls: ['https://www.owens.edu/admission-cost-aid/apply/'],
      },
      {
        questionEn: 'What are the four academic schools at Owens Community College?',
        answerEn:
          'Owens’ Academics hub lists four schools: Business, Hospitality Management and Public Safety; Liberal Arts; Nursing and Health Professions; and Science, Technology, Engineering and Mathematics.',
        sourceUrls: ['https://www.owens.edu/academics/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['owens-community-college'],
    relatedGuideSlugs: ['university-of-toledo-admission-guide', 'davis-university-toledo-admission-guide'],
    sources: [
      { label: 'Owens Community College — About Owens (Founded 1965 & Campus Scale)', url: 'https://www.owens.edu/about/' },
      { label: 'Owens Community College — Toledo-area Campus (Facilities & Square Footage)', url: 'https://www.owens.edu/about/toledo/' },
      { label: 'Owens Community College — Academics (Four Schools & 14:1 Ratio)', url: 'https://www.owens.edu/academics/' },
      { label: 'Owens Community College — How To Apply (Selective Health & DragonNext)', url: 'https://www.owens.edu/admission-cost-aid/apply/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Owens Community College admission guide', 'Owens Toledo Selective Health'],
  },

  // ── 3. Davis University (Toledo) ──────────────────────────────────────────
  {
    slug: 'davis-university-toledo-admission-guide',
    category: 'admissions',
    region: 'usa',
    audience: 'common',
    titleEn: 'Davis University (Toledo) Admission Guide',
    descriptionEn:
      'Davis University Toledo admissions: founded 1858, HLC accredited, GED & CLEP policies, USD 100/credit Prior Learning & 900+ DUTP transfer partners.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Accreditation & scale', value: 'Founded 1858 in Toledo — HLC accredited, Ohio Reg. No. 731, 9:1 student-teacher ratio' },
      { label: 'Degree portfolio', value: 'B.S. in Business, Associate Degrees (incl. Registered Nursing), Diplomas & Certificates' },
      { label: 'Eligibility & prior credit', value: 'High school diploma or GED; CLEP (ACE scores) & Prior Learning (USD 100/credit, 50% cap)' },
      { label: 'Transfer pathways (DUTP)', value: 'Articulation agreements covering 900+ colleges & universities incl. US & Canadian partners' },
    ],
    sections: [
      {
        headingEn: 'Accreditation, career-focused degrees, and externship model',
        bodyEn:
          'Founded in **1858** in **Toledo, Ohio**, **Davis University** is a private higher education institution accredited by **The Higher Learning Commission (HLC)**, registered with the **Ohio State Board of Career Colleges and Schools** (Certificate of Registration No. **731**), and offering programs authorized by the **Ohio Board of Higher Education**. The university reports a **9:1 student-teacher ratio** and works with Toledo-area partners to integrate practical externship placements.\n\n- **Published degree and credential tracks:** **Bachelor of Science in Business**; Associate Degrees in **Accounting and Human Resources**, **Business Management**, **Digital Marketing**, **Early Childhood Education**, **Graphic Design**, **Interior Design**, **Logistics and Supply Chain Management**, **Medical Assisting**, **Medical Billing and Coding**, **Project Management**, and **Registered Nursing**; Diplomas in **Medical Assisting** and **Medical Billing and Coding**; and Certificates in **Medical Administrative Assistant**, **Real Estate**, and **Visual Communication Design**.',
        sourceUrls: [
          'https://davisuniversity.edu/about-us/',
          'https://davisuniversity.edu/programs/',
        ],
      },
      {
        headingEn: 'Admissions eligibility, CLEP, Prior Learning, and DUTP transfer',
        bodyEn:
          'Prospective students apply online once they have completed **high school graduation requirements** or passed the **General Education Development Test (GED)**, followed by online enrollment agreements, checklists, and required background-check policies for Early Childhood Education and Administrative & Allied Health programs.\n\n- **Prior Learning and CLEP credit:** Davis University evaluates prior work experience, non-credit courses, seminar training, and workshops for **Credit for Prior Learning** at a fee of **USD 100 per credit hour** (not payable with federal financial aid), capped at **50%** of total program hours. College credit may also be granted for **CLEP** exam scores meeting **ACE recommended scores**.\n- **Davis University Transfer Pathway Program (DUTP):** Students may complete coursework equivalent to the first two years of a four-year degree and transfer under articulation agreements spanning **over 900 colleges and universities** in the United States and abroad. Published conditional-admission partner rows include **Northeastern University, College of Professional Studies** (2.5 GPA), **York University – Keele Campus** (3.00 GPA), **The University of British Columbia – Okanagan Campus** (Bachelor of Commerce, 2.5 GPA), **Central Michigan University** (2.5 GPA), and **University of Cincinnati** (Early Childhood Education, 2.5 GPA).\n\nThis guide provides general educational guidance, not legal, nursing-licensure, or visa advice — verify current program availability, tuition, and partner transfer GPAs directly on davisuniversity.edu.',
        sourceUrls: [
          'https://davisuniversity.edu/admissions/',
          'https://davisuniversity.edu/transfer-pathway-program/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Davis University accept GED credentials and CLEP exam scores?',
        answerEn:
          'Yes. Davis University’s Admissions page states that applicants are eligible upon completing high school graduation requirements or passing the GED, and that college credit may be applied for CLEP scores meeting ACE recommended scores.',
        sourceUrls: ['https://davisuniversity.edu/admissions/'],
      },
      {
        questionEn: 'What is the fee and credit cap for Prior Learning at Davis University?',
        answerEn:
          'Davis University lists a fee of USD 100 per credit hour for Credit for Prior Learning (ineligible for federal financial aid), with prior-learning hours capped at 50% of the total hours in the student’s program.',
        sourceUrls: ['https://davisuniversity.edu/admissions/'],
      },
    ],
    relatedExamSlugs: ['ged', 'clep'],
    relatedCollegeSlugs: ['davis-university-toledo'],
    relatedGuideSlugs: ['university-of-toledo-admission-guide', 'owens-community-college-admission-guide'],
    sources: [
      { label: 'Davis University — About Us (Founded 1858, HLC Accreditation & Degree List)', url: 'https://davisuniversity.edu/about-us/' },
      { label: 'Davis University — Programs (Career-Focused Training & Externships)', url: 'https://davisuniversity.edu/programs/' },
      { label: 'Davis University — Admissions (GED Eligibility, CLEP & USD 100 Prior Learning Fee)', url: 'https://davisuniversity.edu/admissions/' },
      { label: 'Davis University — Transfer Pathway Program (DUTP Partners & GPA Thresholds)', url: 'https://davisuniversity.edu/transfer-pathway-program/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Davis University Toledo admission guide', 'Davis University DUTP transfer'],
  },

  // ── 4. University of Lübeck ───────────────────────────────────────────────
  {
    slug: 'university-of-luebeck-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Lübeck Admission Guide',
    descriptionEn:
      'University of Lübeck admissions: life-science sections, 8 English MSc degrees, hochschulstart.de Medicine/Psychology, uni-assist & deadlines.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Academic structure', value: 'Medicine, Informatics/Engineering & Natural Sciences sections (Ratzeburger Allee 160)' },
      { label: 'English-taught MSc degrees', value: '8 English MSc degrees: Artificial Intelligence, Biomedical Engineering, IT Security, Infection Biology & more' },
      { label: 'Domestic & EU deadlines', value: 'Bachelor’s (winter only): May 1–Jul 15 (restricted) / Sep 15 (other); Master’s: May 1–Jul 15 & Nov 1–Jan 15' },
      { label: 'Non-EU uni-assist deadlines', value: 'Bachelor’s by Jul 15; Master’s Feb 15–Apr 1 (winter) & Sep 1–Oct 15 (summer)' },
    ],
    sections: [
      {
        headingEn: 'Life-science sections and eight English-language MSc programmes',
        bodyEn:
          '**University of Lübeck (Universität zu Lübeck)** concentrates research and teaching around life sciences under its motto **Im Focus das Leben**, organized into three sections — **Medicine Section**, **Informatics/Engineering Section**, and **Natural Sciences Section** — collaborating closely with the **University Medical Center Schleswig-Holstein**, **BioMedTec Research Campus** partners, and **Lübeck University of Applied Sciences**.\n\n- **Subject clusters:** Degree offerings cover **Medicine and Health Sciences**, **Computer Science and Mathematics**, **Technology**, **Natural Sciences**, and **Psychology**, supported by structured doctoral programmes under the **Center for Doctoral Studies Lübeck**.\n- **Eight published English-language MSc programmes:** **Artificial Intelligence**, **Biomedical Engineering**, **IT Security**, **Infection Biology**, **Medical Microtechnology**, **Molecular Life Science**, **Nutritional Medicine**, and **Robotics and Autonomous Systems**.',
        sourceUrls: [
          'https://www.uni-luebeck.de/en/university/overview/profile.html',
          'https://www2.uni-luebeck.de/en/study/',
          'https://www2.uni-luebeck.de/en/study-program/international-degree-programs/',
        ],
      },
      {
        headingEn: 'Portal workflows, hochschulstart.de, uni-assist, and deadlines',
        bodyEn:
          'Application channels depend on citizenship, degree programme, and entrance qualification.\n\n- **German, EU, and German entrance-qualification applicants:** German citizens, EU nationals, and/or applicants with a German higher education entrance qualification use the **University of Lübeck application portal** for most programmes. **Human Medicine** is submitted entirely through **hochschulstart.de**, while **Psychology** requires prior **hochschulstart.de** registration to obtain a BID/BAN before applying in the university portal. Dual study programmes in **Midwifery Science** and **Nursing** require applying through the respective practice partners. First-semester bachelor’s entry is winter semester only: **May 1 to July 15** for restricted Psychology, Medical Nutritional Sciences, Molecular Life Science, Physiotherapy, and Nursing, and **May 1 to September 15** for all other bachelor’s programmes. Master’s windows run **May 1 to July 15** (winter) and **November 1 to January 15** (summer, for ten listed master’s programmes including Artificial Intelligence, Computer Science, IT Security, Medical Informatics, Medical Engineering, Molecular Life Science, and Robotics and Autonomous Systems). Studying without an **Abitur** is possible in special cases.\n- **Non-EU international applicants:** Non-EU candidates apply through **uni-assist** by **July 15** for bachelor’s programmes, **February 15 to April 1** for winter-semester master’s, and **September 1 to October 15** for summer-semester master’s, consulting the International Office where needed.\n\nThis guide provides general educational guidance, not German immigration or credential-recognition advice — verify programme-specific deadlines, language thresholds, and hochschulstart rules directly on uni-luebeck.de.',
        sourceUrls: ['https://www2.uni-luebeck.de/en/studieren/orientation-and-application/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which English-language Master’s degrees are listed by the University of Lübeck?',
        answerEn:
          'The University of Lübeck’s International Degree Programs page lists eight English-language MSc programmes: Artificial Intelligence, Biomedical Engineering, IT Security, Infection Biology, Medical Microtechnology, Molecular Life Science, Nutritional Medicine, and Robotics and Autonomous Systems.',
        sourceUrls: ['https://www2.uni-luebeck.de/en/study-program/international-degree-programs/'],
      },
      {
        questionEn: 'What are the non-EU uni-assist deadlines at the University of Lübeck?',
        answerEn:
          'The Orientation and Application portal specifies July 15 for non-EU bachelor’s applications via uni-assist, February 15 to April 1 for winter-semester master’s, and September 1 to October 15 for summer-semester master’s (subject to individual programme pages).',
        sourceUrls: ['https://www2.uni-luebeck.de/en/studieren/orientation-and-application/'],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['university-of-luebeck'],
    relatedGuideSlugs: ['technische-hochschule-luebeck-admission-guide', 'luebeck-academy-of-music-admission-guide'],
    sources: [
      { label: 'University of Lübeck — Profile (Three Sections & Life Science Focus)', url: 'https://www.uni-luebeck.de/en/university/overview/profile.html' },
      { label: 'University of Lübeck — Studying at the University of Lübeck (Subject Clusters)', url: 'https://www2.uni-luebeck.de/en/study/' },
      { label: 'University of Lübeck — Orientation and Application (Portal, hochschulstart.de & uni-assist)', url: 'https://www2.uni-luebeck.de/en/studieren/orientation-and-application/' },
      { label: 'University of Lübeck — International Degree Programs (Eight English MSc Degrees)', url: 'https://www2.uni-luebeck.de/en/study-program/international-degree-programs/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['University of Lübeck admission guide', 'Universität zu Lübeck uni-assist deadlines'],
  },

  // ── 5. Technische Hochschule Lübeck ───────────────────────────────────────
  {
    slug: 'technische-hochschule-luebeck-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Technische Hochschule Lübeck Admission Guide',
    descriptionEn:
      'TH Lübeck admissions: 4 engineering & business departments, online portal, hochschulstart.de NC rules, Architecture aptitude test & advising.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Campus & UAS model', value: 'Mönkhofer Weg 239, Lübeck — practice-oriented university of applied sciences' },
      { label: 'Four departments', value: 'Applied Natural Sciences; Architecture & Civil; EE & CS; Mechanical Eng. & Business' },
      { label: 'Application portals', value: 'TH Lübeck portal + hochschulstart.de (Civil, Urban Planning, Business Admin, Industrial Eng.)' },
      { label: 'NC & aptitude rules', value: 'Restricted seats ~80% grade / ~20% waiting time; Bachelor of Architecture requires aptitude test' },
    ],
    sections: [
      {
        headingEn: 'Practice-oriented UAS model and four academic departments',
        bodyEn:
          '**Technische Hochschule Lübeck (TH Lübeck)** is a university of applied sciences on a compact campus adjacent to **Carlebach Park** at **Mönkhofer Weg 239** in Lübeck. Professors hold experience working outside academia in the private sector, combining small-group instruction with industry projects across technology, natural sciences, economics, architecture, and design.\n\n- **Four published departments:** **Department of Applied Natural Sciences (AN)**, **Department of Architecture and Civil Engineering (Bau)**, **Department of Electrical Engineering and Computer Science (EI)**, and **Department of Mechanical Engineering and Business Administration (MW)**.\n- **Degree formats:** Offerings span **B.A., B.Eng., B.Sc., M.A., M.Eng., and M.Sc.** programmes delivered on-site, cooperatively, online (such as M.Sc. Regulatory Affairs), and in international formats (including M.Sc. Biomedical Engineering, M.Sc. Mechanical Engineering, and M.Eng. Water Engineering).',
        sourceUrls: [
          'https://www.th-luebeck.de/en/studies/orientation/why-th-luebeck/',
          'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/',
        ],
      },
      {
        headingEn: 'Online application, hochschulstart.de, restricted selection, and advising',
        bodyEn:
          'Applicants register on the **TH Lübeck online application portal** and upload supporting transcripts in **PDF, JPG, or PNG** format.\n\n- **Special bachelor’s prerequisites:** Prospective students applying to bachelor’s programmes in **Civil Engineering**, **Urban Planning**, **Business Administration**, and **Industrial Engineering** must also complete prior registration at **www.hochschulstart.de**. For the **Bachelor’s program in Architecture**, applicants must first pass an **aptitude test** before proceeding with the online application.\n- **Open vs. restricted admission:** In open-admission bachelor’s programmes, immediate online enrolment follows application submission, and currently **no bachelor’s degree programme** at TH Lübeck carries a minimum-grade entry floor (whereas certain master’s programmes enforce minimum-grade requirements even without admission restrictions). In restricted-admission programmes, remaining seats after non-EU and second-degree quotas are distributed roughly **80% by university entrance qualification average grade** and **20% by waiting semesters**.\n- **Advisory routing:** Applicants with German educational certificates contact the **Admissions Office** directly, while applicants holding foreign educational certificates contact the **International Office**.\n\nThis guide provides general educational guidance, not German visa or credential-evaluation advice — verify current programme deadlines, aptitude test schedules, and foreign-certificate steps directly on th-luebeck.de.',
        sourceUrls: [
          'https://www.th-luebeck.de/en/studies/application/step-by-step/',
          'https://www.th-luebeck.de/en/studies/orientation/academic-advising/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which TH Lübeck bachelor’s programmes require hochschulstart.de or an aptitude test?',
        answerEn:
          'TH Lübeck’s Step-by-Step guide states that bachelor’s programmes in Civil Engineering, Urban Planning, Business Administration, and Industrial Engineering require prior registration at hochschulstart.de, while the Bachelor’s in Architecture requires passing an aptitude test before applying online.',
        sourceUrls: ['https://www.th-luebeck.de/en/studies/application/step-by-step/'],
      },
      {
        questionEn: 'How does TH Lübeck allocate seats in restricted-admission programmes?',
        answerEn:
          'After deducting quotas for non-EU foreign applicants and second-degree students, TH Lübeck allocates approximately 80% of seats by the average grade of the university entrance qualification and approximately 20% by waiting semesters.',
        sourceUrls: ['https://www.th-luebeck.de/en/studies/application/step-by-step/'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['technische-hochschule-luebeck'],
    relatedGuideSlugs: ['university-of-luebeck-admission-guide', 'luebeck-academy-of-music-admission-guide'],
    sources: [
      { label: 'TH Lübeck — Why TH Lübeck (Practice-Oriented UAS & Campus Overview)', url: 'https://www.th-luebeck.de/en/studies/orientation/why-th-luebeck/' },
      { label: 'TH Lübeck — Degree Programs (Four Departments & Degree Formats)', url: 'https://www.th-luebeck.de/en/studies/study-offer/degree-programs/' },
      { label: 'TH Lübeck — Step-by-Step Application (Portal, hochschulstart.de & 80/20 Selection)', url: 'https://www.th-luebeck.de/en/studies/application/step-by-step/' },
      { label: 'TH Lübeck — Academic Advising (Admissions Office vs. International Office)', url: 'https://www.th-luebeck.de/en/studies/orientation/academic-advising/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['TH Lübeck admission guide', 'Technische Hochschule Lübeck application'],
  },

  // ── 6. Lübeck Academy of Music (Musikhochschule Lübeck) ───────────────────
  {
    slug: 'luebeck-academy-of-music-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'University of Music Lübeck (MHL) Admission Guide',
    descriptionEn:
      'Musikhochschule Lübeck (MHL) admissions: founded 1911, 500+ musicians, MUVAC-only portal, EUR 60 fee, Feb 2027 aptitude tests & German B2 rule.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Profile & scale', value: 'Professional music education since 1911 — 500+ students (~50 nations), 180 teachers (40 professors)' },
      { label: 'Degree pathways', value: 'Bachelor of Music, Bachelor of Arts, Master of Music, Master of Education, Concert Exam & doctoral procedures' },
      { label: 'Application portal & fee', value: 'MUVAC portal exclusively (no written applications); EUR 60 aptitude test fee' },
      { label: 'Aptitude & German B2', value: 'In-person exams in Feb (Feb 8–20, 2027 for Summer Semester 2027) & Jun; mandatory German B2 test' },
    ],
    sections: [
      {
        headingEn: 'Conservatory profile, programmes, and performance partnerships',
        bodyEn:
          '**Musikhochschule Lübeck (MHL)** has delivered professional music education since **1911** and is **Schleswig-Holstein’s only university of music**. More than **500 young musicians from over 50 countries** receive intensive individual instruction from **180 internationally active lecturers** (including **40 professors**), staging **more than 400 events per year** for over **35,000 visitors** alongside the ten-day **Brahms Festival** founded in **1992**.\n\n- **Published degree pathways:** **Bachelor of Music** (Instrumental, Vocal, Composition, Music Theory & Aural Training, Instrumental & Elementary Music Education [IEMP]), **Master of Music** (Instrumental, Vocal, Chamber Music/Kammermusik, Accompaniment, Composition, Music Theory, Instrumental and Vocal Pedagogy [IGP], Sound Arts & Creative Music Technology), **Bachelor of Arts in Music Education** (eight semesters, including second-subject options with the University of Lübeck or University of Hamburg) and **MusicPlus** primary school (six semesters), **Master of Education**, **Concert examination (Konzertexamen)**, **Master class**, and **doctoral examination procedures** in music sciences, music theory, and music education.\n- **Institutional units & partnerships:** Training integrates the **Institute for School-Based Music Education (ISMA)**, the **Lübeck Opera Studio**, and the **Lübeck Orchestra Academy** with the Lübeck Theatre.',
        sourceUrls: [
          'https://www.mh-luebeck.de/en/university-music-lubeck-mhl',
          'https://www.mh-luebeck.de/en/studying-mhl',
          'https://www.mh-luebeck.de/en/apply',
        ],
      },
      {
        headingEn: 'MUVAC application, aptitude tests, EUR 60 fee, and German B2 rule',
        bodyEn:
          'Prospective students may apply **twice per year** and must pass an **in-person aptitude test** at MHL before starting studies — held in **February** for the summer semester and **June** for the winter semester.\n\n- **MUVAC-only submission & fee:** Applications may **only** be submitted online via the **MUVAC portal** (written applications are not permitted). A fee of **EUR 60** is charged for participation in the aptitude test process; selected degree programmes also require a video submission during the application period. For **Summer Semester 2027**, the deadline closed **December 1, 2026** ahead of the **February 8–20, 2027** in-person aptitude test phase.\n- **Mandatory German Level B2 test:** Non-native German speakers must sit a mandatory **German language test (Level B2)** as part of the aptitude examination (normally scheduled on the evening of the primary artistic major exam), except for **concert exams** and **master classes**.\n- **Advisory services:** Prospective and enrolled students receive course guidance through the **General Student Advisory Services**, **Academic Registry**, and **MHL Career Centre**, with case-by-case exam accommodations reviewed under the UN Convention on the Rights of Persons with Disabilities.\n\nThis guide provides general educational guidance, not German visa advice — verify exact winter/summer MUVAC opening dates, video requirements, and repertoire lists directly on mh-luebeck.de.',
        sourceUrls: [
          'https://www.mh-luebeck.de/en/apply',
          'https://www.mh-luebeck.de/en/help-advisory-services',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do applicants apply to Musikhochschule Lübeck and what is the aptitude fee?',
        answerEn:
          'MHL accepts applications exclusively via the MUVAC online portal (no written applications) and charges EUR 60 for participation in the aptitude test process.',
        sourceUrls: ['https://www.mh-luebeck.de/en/apply'],
      },
      {
        questionEn: 'Who must take the German Level B2 test during MHL’s aptitude examination?',
        answerEn:
          'MHL requires all non-native German-speaking applicants to take a mandatory German Level B2 test as part of the aptitude exam, exempting only concert exam and master class candidates.',
        sourceUrls: ['https://www.mh-luebeck.de/en/apply'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['luebeck-academy-of-music'],
    relatedGuideSlugs: ['university-of-luebeck-admission-guide', 'technische-hochschule-luebeck-admission-guide'],
    sources: [
      { label: 'Musikhochschule Lübeck — About MHL (Since 1911 & Performance Partnerships)', url: 'https://www.mh-luebeck.de/en/university-music-lubeck-mhl' },
      { label: 'Musikhochschule Lübeck — Studying at the MHL (Modular Programmes & ISMA)', url: 'https://www.mh-luebeck.de/en/studying-mhl' },
      { label: 'Musikhochschule Lübeck — Apply (MUVAC Portal, EUR 60 Fee & German B2 Test)', url: 'https://www.mh-luebeck.de/en/apply' },
      { label: 'Musikhochschule Lübeck — Help & Advisory Services (Registry & Career Centre)', url: 'https://www.mh-luebeck.de/en/help-advisory-services' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Musikhochschule Lübeck admission guide', 'MHL MUVAC aptitude test'],
  },

  // ── 7. Kiel University ────────────────────────────────────────────────────
  {
    slug: 'kiel-university-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Kiel University (CAU) Admission Guide',
    descriptionEn:
      'Kiel University (CAU) admissions: founded 1665, research areas, academic faculties, English & Erasmus Mundus Masters, ZAB anabin.de & Studienkolleg.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Founding & profile', value: 'Founded in 1665 — Christian-Albrechts-Universität zu Kiel (CAU) comprehensive research university' },
      { label: 'Four research areas', value: 'Marine Sciences; Life Sciences; Society, Environment & Culture in Transition; Nano / Surface Research' },
      { label: 'International degree routes', value: 'Bachelor’s, Master’s (incl. English & Erasmus Mundus), State Examination & Doctoral studies' },
      { label: 'Credential verification', value: 'Foreign university entrance qualifications checked via ZAB www.anabin.de or Studienkolleg' },
    ],
    sections: [
      {
        headingEn: 'Research areas, academic faculties, and associated institutes',
        bodyEn:
          'Founded in **1665**, **Kiel University (Christian-Albrechts-Universität zu Kiel, CAU)** integrates research-based teaching across four profile-forming research areas: **Marine Sciences**, **Life Sciences**, **Society, Environment and Culture in Transition**, and **Nano Science / Surface Research**. Associated institutions include **GEOMAR Helmholtz Centre for Ocean Research Kiel**, **Research Center Borstel**, **Max Planck Institute for Evolutionary Biology**, **Max Rubner-Institut**, and the **University Medical Center Schleswig-Holstein (UKSH)** Campus Kiel.\n\n- **Published academic faculties:** **Faculty of Arts and Humanities**, **Faculty of Agricultural and Nutritional Sciences**, **Faculty of Mathematics and Natural Sciences** (eight departments including Marine Sciences at GEOMAR and Pharmacy), **Faculty of Business, Economics and Social Sciences** (affiliated with the Institute for the World Economy and ZBW Leibniz Information Centre for Economics), **Faculty of Engineering** (Electrical and Information Engineering, Computer Science, Materials Science), **Faculty of Law**, and **Faculty of Medicine** (medical and dental education and research).',
        sourceUrls: [
          'https://www.uni-kiel.de/en/university/profile',
          'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities',
        ],
      },
      {
        headingEn: 'International degree pathways, ZAB anabin.de, and Studienkolleg',
        bodyEn:
          'Kiel University’s **International Center** structures incoming admissions across both full-degree and non-degree tracks.\n\n- **Full-degree & English programmes:** Degree offerings span **bachelor’s and master’s degree programmes**, **state examination** routes, and **doctoral studies**, alongside university German courses. The International Degree Programmes showcase highlights English-language graduate tracks — including **Electric Vehicle Propulsion and Control** and **Erasmus Mundus Joint Masters Programmes** — discoverable via CAU’s course pages and the DAAD database.\n- **Entrance qualification & non-degree options:** Degree-seeking international applicants must verify whether their secondary credentials confer direct German university entrance entitlement via the **Central Office for Foreign Education (ZAB)** database at **www.anabin.de**; candidates without direct entitlement are routed to the preparatory **Studienkolleg**. Non-degree pathways cover **Erasmus+** (under bilateral agreements), exchange students, internships abroad, guest students, and guest auditors.\n\nThis guide provides general educational guidance, not German immigration or credential-recognition advice — verify programme-specific deadlines, language certificates, and anabin rules directly on uni-kiel.de and international.uni-kiel.de.',
        sourceUrls: [
          'https://www.uni-kiel.de/en/studying',
          'https://www.uni-kiel.de/en/international/international-minds/international-degree-programmes',
          'https://www.international.uni-kiel.de/en/incomings/application-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How can international applicants check whether their school certificate qualifies for Kiel University?',
        answerEn:
          'Kiel University’s International Center directs applicants to verify university entrance qualification entitlement through the Central Office for Foreign Education (ZAB) database at www.anabin.de, and refers applicants without direct entitlement to the Studienkolleg.',
        sourceUrls: ['https://www.international.uni-kiel.de/en/incomings/application-admission'],
      },
      {
        questionEn: 'What are Kiel University’s four profile-forming research areas?',
        answerEn:
          'CAU’s Profile page identifies four profile-forming research areas: Marine Sciences, Life Sciences, Society, Environment and Culture in Transition, and Nano Science / Surface Research.',
        sourceUrls: ['https://www.uni-kiel.de/en/university/profile'],
      },
    ],
    relatedExamSlugs: [],
    relatedCollegeSlugs: ['kiel-university'],
    relatedGuideSlugs: ['haw-kiel-admission-guide', 'muthesius-university-of-fine-arts-and-design-admission-guide'],
    sources: [
      { label: 'Kiel University — Profile (Founded 1665 & Four Research Areas)', url: 'https://www.uni-kiel.de/en/university/profile' },
      { label: 'Kiel University — Faculties & Joint Facilities (Academic Units & UKSH/GEOMAR)', url: 'https://www.uni-kiel.de/en/university/facilities-faculties/faculties-joint-facilities' },
      { label: 'Kiel University — Studying at Kiel University (Research-Based Teaching)', url: 'https://www.uni-kiel.de/en/studying' },
      { label: 'Kiel University — International Degree Programmes (English & Erasmus Mundus Masters)', url: 'https://www.uni-kiel.de/en/international/international-minds/international-degree-programmes' },
      { label: 'Kiel University International Center — Application & Admission (ZAB anabin.de)', url: 'https://www.international.uni-kiel.de/en/incomings/application-admission' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Kiel University admission guide', 'CAU Kiel international application'],
  },

  // ── 8. HAW Kiel – University of Applied Sciences ──────────────────────────
  {
    slug: 'haw-kiel-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'HAW Kiel (UAS Kiel) Admission Guide',
    descriptionEn:
      'HAW Kiel admissions: work-study & dual Physiotherapy tracks, Abitur & Fachhochschulreife rules, 20/20/60 quotas, uni-assist & Casy portal.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Work-study & dual models', value: 'Work-study across 5 faculties + Civil Engineering; blended extra-occupational master’s & Physiotherapy' },
      { label: 'German HZB entry', value: 'Online directly at UAS Kiel (Abitur, Fachhochschulreife, master craftsman or aptitude test)' },
      { label: 'Restricted seat quotas', value: '20% grade, 20% waiting semesters (6 mos each), 60% Hochschulauswahlquote + special quotas' },
      { label: 'Foreign HZB deadlines', value: 'uni-assist online: Jan 15 (summer) & Jul 15 (winter) for restricted courses; Casy enrolment' },
    ],
    sections: [
      {
        headingEn: 'Faculties, work-study tracks, and dual-study options',
        bodyEn:
          '**Kiel University of Applied Sciences (HAW Kiel)** offers combined work-study programmes across five faculties — **Faculty of Computer Science & Electrical Engineering**, **Faculty of Mechanical Engineering**, **Faculty of Media**, **Faculty of Business Management**, and **Faculty of Social Work & Health** — plus the **Institute for Civil Engineering** at the Faculty of Media.\n\n- **Combined work-study & extra-occupational formats:** Students across these listed faculties can combine academic terms with professional practice during lecture-free periods. The **Faculty of Media** also offers blended-learning extra-occupational master’s degrees in **Journalism and Media Business** and **Public Relations** (e-learning, company study periods, and three weekend-attendance phases per semester), while the **Faculty of Social Work & Health** has run a combined **Physiotherapy** bachelor’s degree since **2001**.',
        sourceUrls: ['https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/'],
      },
      {
        headingEn: 'Entrance qualifications, Numerus clausus quotas, uni-assist, and Casy enrolment',
        bodyEn:
          'Applications are submitted **exclusively online**, routed according to where the applicant earned their university entrance qualification.\n\n- **German HZB & entrance qualifications:** Accepted German qualifications include the **Abitur** (general higher education entrance qualification), **Fachhochschulreife** (academic and practical components — with provisional application allowed if the practical part finishes by **March 1** for summer or **September 1** for winter), **master craftsman’s diploma**, university aptitude test, preparatory-college assessment test, or a completed university degree. For restricted-admission courses, places are awarded **20% by qualification average grade**, **20% by waiting semesters** (six months per semester), and **60% by Hochschulauswahlquote** (average grade), alongside foreigner, second-degree, and hardship quotas.\n- **Foreign HZB via uni-assist & Casy enrolment:** Applicants with foreign secondary certificates or first degrees apply online via **uni-assist** with legally certified, officially translated documents (preparatory-college assessment or Ministry-of-Education equivalence holders apply directly to UAS Kiel). Restricted-course deadlines at uni-assist are **January 15** (summer semester) and **July 15** (winter semester), with applicants limited to **one restricted study course** (multiple open-admission courses allowed). Admitted candidates must complete online enrolment and document upload inside the **Casy** portal before the admission-letter deadline; student access data and ID cards arrive roughly two weeks later.\n\nThis guide provides general educational guidance, not German immigration or credential-evaluation advice — verify current open-admission deadlines, language certificates, and Casy enrolment rules directly on haw-kiel.de.',
        sourceUrls: [
          'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/',
          'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/entrance-requirements-faq/',
          'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/enrolment-information-for-new-students/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What are the uni-assist deadlines for restricted programmes at HAW Kiel?',
        answerEn:
          'HAW Kiel sets uni-assist deadlines of January 15 for the summer semester and July 15 for the winter semester for restricted study courses (date of receipt of complete certified documents at uni-assist), and limits applicants to one restricted course per cycle.',
        sourceUrls: ['https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/'],
      },
      {
        questionEn: 'How do admitted HAW Kiel students complete enrolment?',
        answerEn:
          'Admitted candidates receive an admission notification or enrolment invitation in the Casy application portal and must complete online enrolment and upload required documents within the stated period, otherwise entitlement to the study place is forfeited.',
        sourceUrls: ['https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/enrolment-information-for-new-students/'],
      },
    ],
    relatedExamSlugs: ['german-abitur'],
    relatedCollegeSlugs: ['haw-kiel'],
    relatedGuideSlugs: ['kiel-university-admission-guide', 'muthesius-university-of-fine-arts-and-design-admission-guide'],
    sources: [
      { label: 'HAW Kiel — Dual-Study Programmes (Work-Study Tracks & Blended Master’s)', url: 'https://www.haw-kiel.de/en/degree-courses/courses/dual-study-programmes/' },
      { label: 'HAW Kiel — Application & International Admission (20/20/60 Quotas & uni-assist)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/' },
      { label: 'HAW Kiel — Entrance Requirements FAQ (Abitur & Fachhochschulreife)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/entrance-requirements-faq/' },
      { label: 'HAW Kiel — Enrolment Information for New Students (Casy Portal)', url: 'https://www.haw-kiel.de/en/degree-courses/information-for-prospective-students/application-international-application-admission/enrolment-information-for-new-students/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['HAW Kiel admission guide', 'UAS Kiel uni-assist Casy'],
  },

  // ── 9. Muthesius University of Fine Arts and Design ───────────────────────
  {
    slug: 'muthesius-university-of-fine-arts-and-design-admission-guide',
    category: 'admissions',
    region: 'europe',
    audience: 'common',
    titleEn: 'Muthesius University of Fine Arts & Design Admission Guide',
    descriptionEn:
      'Muthesius University Kiel admissions: fine arts & design degrees, May/Nov portfolio windows, uni-assist, German B2/C1 tests & aptitude exam.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Degree portfolio', value: 'B.F.A./M.F.A. Liberal Arts, B.A./M.A. Design, B.A./M.Ed. Art Teaching & Ph.D.' },
      { label: 'Application windows', value: 'May 1–15 (Winter) & Nov 1–15 (Summer); international certificates also via uni-assist' },
      { label: 'German proficiency', value: 'B2 (Goethe B2, DSH-1, TestDaF 4×3, telc B2) for Arts/Design; C1 (DSH-2, TestDaF 4×4, telc C1) for Teaching' },
      { label: 'Artistic aptitude exam', value: 'Portfolio + 3 artistic/design tasks, specialised tasks & 3-staff colloquium (1 repeat allowed)' },
    ],
    sections: [
      {
        headingEn: 'Academic calendar, module structure, and six degree tracks',
        bodyEn:
          '**Muthesius University of Fine Arts and Design (Muthesius Kunsthochschule)** structures studies in thematic modules planned digitally on **incom**, supported by interdisciplinary workshops, the **Center for Media**, and the **Institute for Art, Design and Media Studies**. Published semester calendars run **October 1–March 31** (Winter) and **April 1–September 30** (Summer), with **Summer Semester 2027** lectures running **April 5–July 23, 2027** and **Winter Semester 2027/2028** lectures **October 18, 2027–February 18, 2028**.\n\n- **Published degree programmes:** **B.F.A. / M.F.A. Liberal Arts** (8 / 4 semesters), **B.A. / M.A. Communication Design** (8 / 4 semesters), **B.A. / M.A. Industrial Design** (Medical Design or Interface Design), **B.A. Scenography / Interior Design** & **M.A. Spatial Strategies**, **B.A. / M.Ed. Two-subject Art teaching at grammar schools** (in cooperation with **Kiel University**, requiring admission to both universities), **M.Ed. Dual-subject Art teaching** for career changers (new from Winter 2026/2027 in cooperation with **Lübeck University of Music**), and **PhD** pathways.',
        sourceUrls: [
          'https://en.muthesius-kunsthochschule.de/studying/',
          'https://en.muthesius-kunsthochschule.de/study-courses-degrees/',
        ],
      },
      {
        headingEn: 'Portfolio windows, uni-assist, German tests, and aptitude exam',
        bodyEn:
          'Admission combines online portal registration, portfolio review, German language proof for international applicants, and an on-campus artistic aptitude examination.\n\n- **Application & uni-assist deadlines:** Institutional application periods run **May 1–15** (winter entry — all bachelor’s and master’s programmes) and **November 1–15** (summer entry — **B.A. Industrial Design**, **B.A. Communication Design**, and all master’s programmes except Dual-subject Art Teaching; **B.F.A. Liberal Arts**, **B.A. Art Teaching**, **B.A. Scenography/Interior Design**, and **M.Ed. Dual-subject Art Teaching** admit winter semester only). Applicants with international certificates must additionally submit credentials through **uni-assist** beforehand (for **Summer Semester 2027**, **August 25–October 25, 2026**, followed by institutional application **November 1–15, 2026**; Master’s applicants already enrolled in a Muthesius Bachelor’s are exempt from uni-assist). **B.A. Communication Design** requires both digital portfolio upload and physical original portfolio delivery to **Legienstraße 35, 24103 Kiel** during the application window.\n- **Language & aptitude examination:** International applicants need **German B2** (**Goethe B2, DSH-1, TestDaF 4×3, telc B2**) for **Liberal Arts**, **Communication Design**, **Industrial Design**, and **Scenography / Interior Design / Spatial Strategies**, and **German C1** (**Goethe C1, telc C1 Hochschule, TestDaF 4×4, DSH-2**) for Art Teaching degrees. Invited Bachelor’s candidates complete **three artistic and design tasks** under exam conditions (plus specialised tasks for Design) and a **colloquium interview with at least three teaching staff** over up to three consecutive days; Master’s applicants complete an **aptitude interview** without design tasks. An unsuccessful aptitude examination may be **repeated once**.\n\nThis guide provides general educational guidance, not German visa advice — verify exact winter/summer uni-assist windows, physical portfolio rules, and programme language thresholds directly on en.muthesius-kunsthochschule.de.',
        sourceUrls: [
          'https://en.muthesius-kunsthochschule.de/study-courses-degrees/',
          'https://en.muthesius-kunsthochschule.de/application-process/',
          'https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What German language tests does Muthesius University accept for international applicants?',
        answerEn:
          'Muthesius University’s Study Courses page specifies German B2 (Goethe B2, DSH-1, TestDaF 4×3, or telc B2) for Liberal Arts, Communication Design, Industrial Design, and Scenography / Interior Design / Spatial Strategies, and German C1 (Goethe C1, telc C1 Hochschule, TestDaF 4×4, or DSH-2) for Art Teaching degrees.',
        sourceUrls: ['https://en.muthesius-kunsthochschule.de/study-courses-degrees/'],
      },
      {
        questionEn: 'Can applicants repeat the Muthesius artistic aptitude examination?',
        answerEn:
          'Yes. Muthesius University’s Artistic Aptitude Examination page states that participants receive written confirmation of their result and that an unsuccessful aptitude examination may be repeated once.',
        sourceUrls: ['https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/'],
      },
    ],
    relatedExamSlugs: ['dsh', 'testdaf', 'telc-deutsch-c1-hochschule'],
    relatedCollegeSlugs: ['muthesius-university-of-fine-arts-and-design'],
    relatedGuideSlugs: ['kiel-university-admission-guide', 'haw-kiel-admission-guide'],
    sources: [
      { label: 'Muthesius University — Studying (Academic Calendar Through 2027/28 & Module System)', url: 'https://en.muthesius-kunsthochschule.de/studying/' },
      { label: 'Muthesius University — Study Courses and Degrees (Degree List & German B2/C1 Tests)', url: 'https://en.muthesius-kunsthochschule.de/study-courses-degrees/' },
      { label: 'Muthesius University — Application Process (Portfolio Rules & uni-assist Deadlines)', url: 'https://en.muthesius-kunsthochschule.de/application-process/' },
      { label: 'Muthesius University — Artistic Aptitude Examination (Tasks, Colloquium & Repeat Rule)', url: 'https://en.muthesius-kunsthochschule.de/the-artistic-aptitude-examination/' },
    ],
    lastVerified: '2026-12-21',
    keywords: ['Muthesius University admission guide', 'Muthesius Kiel portfolio aptitude exam'],
  },
];
