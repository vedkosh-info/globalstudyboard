import type { Guide } from '@/lib/guides';

// ─────────────────────────────────────────────────────────────────────────────
// Wave 2 — Dedicated Admission Guides for 19 Live-Verified Indian NLUs, IIITs & Specialists
// (6 NLUs, 7 IIITs + DA-IICT, 5 National Specialist Institutes)
// All facts & URLs verified against live HTTP 200 Tier-1 official portals on 2026-12-01.
// ─────────────────────────────────────────────────────────────────────────────

export const INDIA_WAVE2_NLU_IIIT_GUIDES: Guide[] = [
  // ─────────────────────────── NLUs (6) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-wbnujs-kolkata',
    category: 'admissions',
    region: 'india',
    titleEn: 'WBNUJS Kolkata Admission Guide: CLAT, Forensic & LL.M.',
    descriptionEn:
      'Step-by-step guide to WBNUJS Kolkata: CLAT entry for B.A. LL.B. & B.Sc. LL.B. (Criminology & Forensic Science), LL.M., M.Sc. Forensic Science, Ph.D. & NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Juridical & forensic sciences campus in Salt Lake, Kolkata',
        bodyEn:
          'Established in 1999 in Salt Lake City, Kolkata, The West Bengal National University of Juridical Sciences (WBNUJS) combines legal scholarship with forensic sciences across specialized centres covering Regulatory Studies, Law & Technology, Competition Laws, Financial & Regulatory Governance, Aviation & Space Laws, Criminal Law & Victimology, and Forensic Science.',
        sourceUrls: [
          'https://www.nujs.edu/home/about-nujs/',
          'https://www.nujs.edu/home/research/research-centres/',
        ],
      },
      {
        headingEn: 'CLAT undergraduate tracks: B.A. LL.B. & B.Sc. LL.B. Forensic',
        audience: 'domestic',
        bodyEn:
          'WBNUJS admits Class 12 qualifiers through the Common Law Admission Test (CLAT) into two distinct five-year integrated honours degrees: B.A. LL.B. (Hons.) and B.Sc. LL.B. (Hons.) with specialization in Criminology and Forensic Science, alongside university waitlist/vacant-seat rounds after Consortium counselling.',
        sourceUrls: [
          'https://www.nujs.edu/home/academics/list-of-offered-programmes/',
          'https://www.nujs.edu/home/admissions/admission-2026/',
        ],
      },
      {
        headingEn: 'One-year LL.M., M.Sc. Forensic Science, Ph.D./LL.D. & NRI seats',
        bodyEn:
          'Postgraduate law entrants join one-year LL.M. tracks (Corporate & Commercial, International & Comparative, Criminal & Security, Law & Technology, and IPR) via CLAT-PG, whereas science graduates sit WBNUJS’s own entrance examination for the two-year M.Sc. in Forensic Science; doctoral Ph.D. (Law, History, Forensic Science, Economics, Political Science) and LL.D. intakes run via university notifications.\n\nNRI and NRI-Sponsored category seats for five-year UG law tracks are processed under dedicated WBNUJS merit lists. Rules change frequently — verify current CLAT and university notices before acting.',
        sourceUrls: [
          'https://www.nujs.edu/home/academics/list-of-offered-programmes/',
          'https://www.nujs.edu/home/admissions/admission-2026/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does admission to WBNUJS’s M.Sc. in Forensic Science work?',
        answerEn:
          'Unlike the five-year B.Sc. LL.B. (admitted via CLAT), the two-year M.Sc. in Forensic Science admits graduates through a standalone entrance examination conducted by WBNUJS.',
        sourceUrls: ['https://www.nujs.edu/home/admissions/admission-2026/'],
      },
      {
        questionEn: 'Which LL.M. specializations are listed at WBNUJS Kolkata?',
        answerEn:
          'WBNUJS lists LL.M. specializations in Corporate & Commercial Law, International & Comparative Law, Criminal & Security Law, Law & Technology, and Intellectual Property Law.',
        sourceUrls: ['https://www.nujs.edu/home/academics/list-of-offered-programmes/'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['wbnujs-kolkata', 'nlsiu-bengaluru', 'nalsar-hyderabad'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nlsiu-bengaluru',
      'how-to-get-admission-in-nalsar-hyderabad',
    ],
    sources: [
      { label: 'About NUJS (1999) — WBNUJS Kolkata', url: 'https://www.nujs.edu/home/about-nujs/' },
      { label: 'List of Programmes Offered — WBNUJS Kolkata', url: 'https://www.nujs.edu/home/academics/list-of-offered-programmes/' },
      { label: 'Admissions Notices (CLAT, NRI & M.Sc. Forensic) — WBNUJS Kolkata', url: 'https://www.nujs.edu/home/admissions/admission-2026/' },
      { label: 'Research Centres — WBNUJS Kolkata', url: 'https://www.nujs.edu/home/research/research-centres/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['WBNUJS Kolkata admission', 'NUJS BSc LLB Forensic Science', 'NUJS Kolkata CLAT', 'WBNUJS MSc Forensic Science'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nlu-jodhpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'NLU Jodhpur Admission Guide: CLAT, BBA LLB & Law MBA',
    descriptionEn:
      'Applying to National Law University, Jodhpur (Mandore): CLAT B.A. LL.B. & B.B.A. LL.B. (Hons.), one-year LL.M., MBA (Business Regulations), and Ph.D. tests.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Mandore residential campus on NH-62 in Jodhpur',
        bodyEn:
          'Enacted under the National Law University, Jodhpur Act of 1999 by the Rajasthan State Legislature, NLU Jodhpur (NLUJ) integrates undergraduate law, regulatory management, postgraduate law, and interdisciplinary doctoral studies on its residential campus in Mandore.',
        sourceUrls: ['https://nlujodhpur.ac.in/university/university-profile'],
      },
      {
        headingEn: 'Five-year B.A., LL.B. (Hons.) and B.B.A., LL.B. (Hons.) via CLAT',
        audience: 'domestic',
        bodyEn:
          'Undergraduate entrants choose between two five-year integrated honours degrees — B.A., LL.B. (Hons.) and B.B.A., LL.B. (Hons.) — allotted through CLAT counselling in line with NLUJ’s Undergraduate Admission Policy.',
        sourceUrls: ['https://nlujodhpur.ac.in/university/under-graduate'],
      },
      {
        headingEn: 'One-year LL.M., MBA (Business Regulations) & NLUJ Ph.D. Test',
        bodyEn:
          'Law graduates apply via CLAT-PG for NLUJ’s one-year LL.M. (spanning Corporate Laws, IPR Laws, International Trade, Law & Technology, and Public Laws). Alongside law degrees, NLU Jodhpur admits graduates directly to its four-semester MBA (Business Regulations) programme and conducts the NLUJ Ph.D. Entrance Test across Law, Humanities & Social Sciences, and Management.\n\nNRI/NRI-sponsored candidates check NLUJ’s Admission Policy and Consortium notices for category procedures. Rules change frequently — verify current brochures on official portals before acting.',
        sourceUrls: [
          'https://nlujodhpur.ac.in/university/ll-m',
          'https://nlujodhpur.ac.in/university/mba-business-regulations',
          'https://nlujodhpur.ac.in/university/doctoral-program',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What management degree is offered by NLU Jodhpur?',
        answerEn:
          'NLU Jodhpur offers a two-year, four-semester full-time MBA (Business Regulations) degree with its own direct application brochure.',
        sourceUrls: ['https://nlujodhpur.ac.in/university/mba-business-regulations'],
      },
      {
        questionEn: 'Which disciplines are open for Ph.D. research at NLU Jodhpur?',
        answerEn:
          'NLUJ’s Doctoral Program admits scholars in Law, Humanities & Social Sciences, Management, and interdisciplinary legal research via the NLUJ Ph.D. Entrance Test.',
        sourceUrls: ['https://nlujodhpur.ac.in/university/doctoral-program'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['nlu-jodhpur', 'aiims-jodhpur', 'nlsiu-bengaluru'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nlsiu-bengaluru',
      'how-to-get-admission-in-nlu-delhi',
    ],
    sources: [
      { label: 'University Profile (1999 Act) — NLU Jodhpur', url: 'https://nlujodhpur.ac.in/university/university-profile' },
      { label: 'Undergraduate B.A. & B.B.A. LL.B. (Hons.) — NLU Jodhpur', url: 'https://nlujodhpur.ac.in/university/under-graduate' },
      { label: 'One-Year LL.M. Programme — NLU Jodhpur', url: 'https://nlujodhpur.ac.in/university/ll-m' },
      { label: 'MBA (Business Regulations) — NLU Jodhpur', url: 'https://nlujodhpur.ac.in/university/mba-business-regulations' },
      { label: 'Doctoral Program & Ph.D. Entrance Test — NLU Jodhpur', url: 'https://nlujodhpur.ac.in/university/doctoral-program' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NLU Jodhpur admission', 'NLUJ BBA LLB CLAT', 'NLU Jodhpur MBA Business Regulations', 'NLUJ PhD test'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-gnlu-gandhinagar',
    category: 'admissions',
    region: 'india',
    titleEn: 'GNLU Gandhinagar Admission Guide: 5 Integrated LLBs & LLM',
    descriptionEn:
      'Complete guide to Gujarat National Law University (Gandhinagar & Silvassa): five integrated UG LL.B. streams via CLAT, four LL.M. groups, Ph.D. & foreign seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Gandhinagar campus, Silvassa campus & research centres',
        bodyEn:
          'Established in 2003 in Gandhinagar, Gujarat (with an additional constituent campus at Silvassa), Gujarat National Law University (GNLU) hosts specialized research centres in Foreign Policy & Security, Public & Private International Law, Banking & Financial Laws, Air & Space Law, IPR, Corporate & Insolvency Law, and Environment & Climate Justice.',
        sourceUrls: [
          'https://gnlu.ac.in/GNLU/About-Us',
          'https://gnlu.ac.in/GNLU/Centres-of-Excellence-and-Endowed-Research-Programmes',
        ],
      },
      {
        headingEn: 'Five integrated UG law streams (BA, BCom, BBA, BSc & BSW LLB)',
        audience: 'domestic',
        bodyEn:
          'GNLU offers one of the broadest integrated undergraduate law menus in India — five-year B.A., B.Com., B.B.A., B.Sc., and Bachelor of Social Work (B.S.W.) LL.B. (Hons.) degrees — requiring 10+2 with at least 45% aggregate marks (40% for SC/ST) and admitting through CLAT counselling.',
        sourceUrls: ['https://gnlu.ac.in/GNLU/Under-Graduate-Programme'],
      },
      {
        headingEn: 'One-year LL.M. specialization groups, Ph.D. & Foreign/NRI seats',
        bodyEn:
          'LL.B. graduates with at least 50% marks (45% for SC/ST) enter GNLU’s one-year LL.M. via CLAT-PG across four groups: Corporate & Business Law, Constitutional & Administrative Law, Intellectual Property Laws, and Criminal & Security Law (subject to minimum cohort size).\n\nGNLU reserves supernumerary/category seats for NRI and Foreign National (FN) candidates and participates in Study in India; check `gnlu.ac.in/GNLU/Admissions` for direct FN procedures and visa rules before acting.',
        sourceUrls: [
          'https://gnlu.ac.in/GNLU/Post-Graduate-Programme-One-year-LL-M',
          'https://gnlu.ac.in/GNLU/Admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which five-year undergraduate law degrees can CLAT qualifiers choose at GNLU?',
        answerEn:
          'GNLU offers B.A. LL.B. (Hons.), B.Com. LL.B. (Hons.), B.B.A. LL.B. (Hons.), B.Sc. LL.B. (Hons.), and B.S.W. LL.B. (Hons.).',
        sourceUrls: ['https://gnlu.ac.in/GNLU/Under-Graduate-Programme'],
      },
      {
        questionEn: 'What minimum LL.B. percentage is required for GNLU’s one-year LL.M.?',
        answerEn:
          'Candidates need a recognized LL.B. or equivalent degree with at least 50% marks (45% for SC/ST candidates) alongside a valid CLAT-PG score.',
        sourceUrls: ['https://gnlu.ac.in/GNLU/Post-Graduate-Programme-One-year-LL-M'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['gnlu-gandhinagar', 'daiict-gandhinagar', 'nlu-jodhpur'],
    relatedGuideSlugs: ['how-to-get-admission-in-nalsar-hyderabad'],
    sources: [
      { label: 'About Us (2003) — Gujarat National Law University', url: 'https://gnlu.ac.in/GNLU/About-Us' },
      { label: 'Under Graduate Programme (5 LL.B. Streams) — GNLU', url: 'https://gnlu.ac.in/GNLU/Under-Graduate-Programme' },
      { label: 'One-Year LL.M. Programme — GNLU', url: 'https://gnlu.ac.in/GNLU/Post-Graduate-Programme-One-year-LL-M' },
      { label: 'Admissions & International Brochures — GNLU', url: 'https://gnlu.ac.in/GNLU/Admissions' },
      { label: 'Centres of Excellence — GNLU', url: 'https://gnlu.ac.in/GNLU/Centres-of-Excellence-and-Endowed-Research-Programmes' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['GNLU Gandhinagar admission', 'GNLU BSc BSW LLB CLAT', 'GNLU Silvassa admission', 'GNLU LLM specializations'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-dsnlu-visakhapatnam',
    category: 'admissions',
    region: 'india',
    titleEn: 'DSNLU Visakhapatnam Admission Guide: 5-Yr, 3-Yr LLB & LLM',
    descriptionEn:
      'Step-by-step guide to Damodaram Sanjivayya National Law University (Visakhapatnam): CLAT 5-year B.A. LL.B. & 1-year LL.M., 3-year LL.B., Ph.D./LL.D. & NRI rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sabbavaram campus & Directorate of Admissions in Visakhapatnam',
        bodyEn:
          'Named after former Chief Minister and Union Minister Damodaram Sanjivayya and located at Sabbavaram near Visakhapatnam, Andhra Pradesh, DSNLU coordinates degree intakes through its Directorate of Admissions alongside research centres in Competition Law, ADR, IPR & Technology, Aviation & Space Laws, and Maritime/Corporate studies.',
        sourceUrls: [
          'https://dsnlu.ac.in/about-dsnlu/',
          'https://dsnlu.ac.in/admissions/',
        ],
      },
      {
        headingEn: 'CLAT five-year B.A. LL.B. (Hons.) & three-year LL.B. entry',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers enter the five-year integrated B.A., LL.B. (Hons.) through CLAT counselling (including All-India and Andhra Pradesh domicile categories), whereas bachelor’s graduates from any discipline can apply to DSNLU’s three-year LL.B. programme under university admission notifications.',
        sourceUrls: ['https://dsnlu.ac.in/admissions/'],
      },
      {
        headingEn: 'One-year LL.M., Ph.D./LL.D. research & Foreign/NRI seats',
        bodyEn:
          'One-year LL.M. seats admit on CLAT-PG ranks, while Ph.D. and LL.D. programmes run under DSNLU’s research regulations and entrance notifications.\n\nForeign-national and NRI category candidates check DSNLU’s Admissions portal and the Consortium of NLUs brochure for category seat rules and direct submission timelines. Rules change frequently — verify official notifications before acting.',
        sourceUrls: ['https://dsnlu.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does DSNLU Visakhapatnam offer a three-year LL.B. for graduates?',
        answerEn:
          'Yes. Alongside its CLAT-based five-year B.A., LL.B. (Hons.), DSNLU runs a three-year LL.B. degree administered through its Directorate of Admissions.',
        sourceUrls: ['https://dsnlu.ac.in/admissions/'],
      },
      {
        questionEn: 'Which doctoral law degrees are governed by DSNLU regulations?',
        answerEn:
          'DSNLU publishes academic ordinances for both Ph.D. and Doctor of Laws (LL.D.) programmes.',
        sourceUrls: ['https://dsnlu.ac.in/about-dsnlu/'],
      },
    ],
    relatedExamSlugs: ['clat'],
    relatedCollegeSlugs: ['dsnlu-visakhapatnam', 'nalsar-hyderabad', 'iim-visakhapatnam'],
    relatedGuideSlugs: ['how-to-get-admission-in-nalsar-hyderabad'],
    sources: [
      { label: 'About DSNLU & Academic Courses — DSNLU Visakhapatnam', url: 'https://dsnlu.ac.in/about-dsnlu/' },
      { label: 'Directorate of Admissions — DSNLU Visakhapatnam', url: 'https://dsnlu.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['DSNLU Visakhapatnam admission', 'DSNLU 3 year LLB', 'DSNLU Sabbavaram CLAT', 'DSNLU LLM PhD'],
    tags: ['law', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-rgnul-patiala',
    category: 'admissions',
    region: 'india',
    titleEn: 'RGNUL Patiala Admission Guide: CLAT Seat Matrix, LLM & PhD',
    descriptionEn:
      'Complete guide to Rajiv Gandhi National University of Law, Punjab (Sidhuwal, Patiala): CLAT B.A. LL.B. Honours streams, LL.M., M.A. English, Ph.D. & Foreign/NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Sidhuwal residential campus & 17 research centres in Patiala',
        bodyEn:
          'Incorporated under Punjab Act No. 12 of 2006 and operating from its 50-acre residential campus at Sidhuwal on Bhadson Road, Patiala, Rajiv Gandhi National University of Law (RGNUL) houses 17 specialized research centres spanning Criminal Law, Consumer Protection, Humanitarian Law, Human Rights, Environmental Law, Energy Law, and ADR.',
        sourceUrls: ['https://www.rgnul.ac.in/2/history'],
      },
      {
        headingEn: 'Five-year B.A. LL.B. (Hons.): social-science majors & Honours streams',
        audience: 'domestic',
        bodyEn:
          'Admission to the 180-seat five-year B.A. LL.B. (Hons.) requires 10+2 with at least 45% marks (40% for SC/ST, with no unresolved compartment at counselling) and a CLAT rank, including horizontal Punjab Backward Classes, PWD, Village Sidhuwal, EWS, and Kashmiri Migrant categories.\n\nStudents combine Law with Economics, English, History, Political Science, or Sociology in Years 1–3 and specialize in Business, Criminal, Constitutional, or International Law in Years 4–5.',
        sourceUrls: ['https://www.rgnul.ac.in/63/ballb-hons-admission'],
      },
      {
        headingEn: 'One-year LL.M., M.A. (English), Ph.D./LL.D. & Foreign/NRI seats',
        bodyEn:
          'The 80-seat one-year LL.M. requires an LL.B. with 55% marks (50% for SC/ST) and admits via CLAT-PG across Business, Constitutional, Criminal, and International Law; RGNUL also runs M.A. (English), Ph.D. (via the RGNUL Ph.D. Entrance Test or UGC-NET/JRF exemptions), and LL.D. ordinances.\n\nDedicated Foreign National seats (filled by RGNUL on qualifying-exam merit and interview) and supernumerary NRI seats appear in both UG and PG tables. Rules change frequently — verify RGNUL’s latest prospectus and visa rules before acting.',
        sourceUrls: [
          'https://www.rgnul.ac.in/66/llm-admission',
          'https://www.rgnul.ac.in/74/phd-admission',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum LL.B. marks are required for RGNUL Patiala’s LL.M.?',
        answerEn:
          'RGNUL specifies at least 55% aggregate marks in LL.B./B.L. (50% for SC/ST candidates) alongside CLAT-PG merit.',
        sourceUrls: ['https://www.rgnul.ac.in/66/llm-admission'],
      },
      {
        questionEn: 'How are Foreign National LL.M. seats filled at RGNUL?',
        answerEn:
          'Foreign-national supernumerary seats are filled directly by RGNUL based on qualifying-degree inter-se merit and an interview rather than general CLAT counselling.',
        sourceUrls: ['https://www.rgnul.ac.in/66/llm-admission'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['rgnul-patiala', 'panjab-university', 'nlu-delhi'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-nlu-delhi',
      'how-to-get-admission-in-panjab-university',
    ],
    sources: [
      { label: 'History (Punjab Act 12 of 2006) — RGNUL Punjab', url: 'https://www.rgnul.ac.in/2/history' },
      { label: 'B.A. LL.B. (Hons.) Eligibility & Seat Matrix — RGNUL Punjab', url: 'https://www.rgnul.ac.in/63/ballb-hons-admission' },
      { label: 'One-Year LL.M. Admission — RGNUL Punjab', url: 'https://www.rgnul.ac.in/66/llm-admission' },
      { label: 'Ph.D. Admission Notices — RGNUL Punjab', url: 'https://www.rgnul.ac.in/74/phd-admission' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['RGNUL Patiala admission', 'RGNUL CLAT seat matrix', 'RGNUL Punjab LLM', 'RGNUL Foreign NRI seats'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-hnlu-raipur',
    category: 'admissions',
    region: 'india',
    titleEn: 'HNLU Raipur Admission Guide: CLAT, CG Domicile & LL.M.',
    descriptionEn:
      'Applying to Hidayatullah National Law University in Nava Raipur: All-India & Chhattisgarh domicile CLAT B.A. LL.B. pools, one-year LL.M., Ph.D. & FN/NRI rules.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Justice Hidayatullah statutory law university in Nava Raipur',
        bodyEn:
          'Established under Chhattisgarh Act No. 10 of 2003 in Nava Raipur, Hidayatullah National Law University (HNLU) delivers residential five-year B.A. LL.B. (Hons.), one-year LL.M., and Ph.D. programmes.',
        sourceUrls: ['https://hnlu.ac.in/hnlu/about-us/'],
      },
      {
        headingEn: 'All-India & Chhattisgarh Domicile pools in B.A. LL.B. (Hons.)',
        audience: 'domestic',
        bodyEn:
          'HNLU’s regular B.A. LL.B. (Hons.) intake divides equally between the All-India pool and the Chhattisgarh Domicile pool through CLAT counselling (with horizontal 30% female reservation and SAP/DFF quotas, plus vacant-seat notices posted on `hnlu.ac.in/admission-2026/`).',
        sourceUrls: [
          'https://hnlu.ac.in/hnlu/programs/b-a-ll-b-hons/',
          'https://hnlu.ac.in/admission-2026/',
        ],
      },
      {
        headingEn: 'One-year LL.M. (Corporate, IPR & Tech Law), Ph.D. & FN vs NRI',
        bodyEn:
          'The two-semester LL.M. admits via CLAT-PG with specializations in Corporate Law, Intellectual Property Rights Law, and Technology & Law (concluding with a dissertation and viva-voce), while Ph.D. scholars enter via HNLU research calls.\n\nAt HNLU, NRI candidates must appear in CLAT, whereas Foreign National (FN) category candidates apply directly to HNLU under its annual Foreign National notification. Rules change frequently — verify current CLAT and HNLU notices before acting.',
        sourceUrls: [
          'https://hnlu.ac.in/hnlu/programs/b-a-ll-b-hons/',
          'https://hnlu.ac.in/hnlu/programs/ll-m-one-year/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do NRI and Foreign National admission routes differ at HNLU Raipur?',
        answerEn:
          'NRI category applicants must appear in CLAT, whereas Foreign National applicants apply directly to HNLU without CLAT under the annual Foreign National Admission Notification.',
        sourceUrls: ['https://hnlu.ac.in/hnlu/programs/b-a-ll-b-hons/'],
      },
      {
        questionEn: 'Which specializations are offered in HNLU Raipur’s one-year LL.M.?',
        answerEn:
          'HNLU’s LL.M. page lists Corporate Law, Intellectual Property Rights Law, and Technology & Law.',
        sourceUrls: ['https://hnlu.ac.in/hnlu/programs/ll-m-one-year/'],
      },
    ],
    relatedExamSlugs: ['clat', 'ugc-net'],
    relatedCollegeSlugs: ['hnlu-raipur', 'iim-raipur', 'nit-raipur'],
    relatedGuideSlugs: ['domicile-and-state-quota-eligibility-explained'],
    sources: [
      { label: 'About Us (Act No. 10 of 2003) — HNLU Raipur', url: 'https://hnlu.ac.in/hnlu/about-us/' },
      { label: 'B.A. LL.B. (Hons.) Intake, Domicile & FN/NRI Rules — HNLU Raipur', url: 'https://hnlu.ac.in/hnlu/programs/b-a-ll-b-hons/' },
      { label: 'One-Year LL.M. Programme — HNLU Raipur', url: 'https://hnlu.ac.in/hnlu/programs/ll-m-one-year/' },
      { label: 'Admissions Portal — HNLU Raipur', url: 'https://hnlu.ac.in/admission-2026/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['HNLU Raipur admission', 'HNLU Chhattisgarh domicile CLAT', 'HNLU LLM Corporate IPR Tech', 'HNLU Foreign NRI'],
    tags: ['law', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────────────────── IIITs & DA-IICT (8) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-iiit-allahabad',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Allahabad Admission Guide: Jhalwa IT, ECE, MBA & PG',
    descriptionEn:
      'Step-by-step guide to IIIT Allahabad in Prayagraj: All-India JEE Main JoSAA/CSAB B.Tech. in IT & ECE, CCMT M.Tech., institute MBA & Ph.D., and DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Penrose-geometry residential IT campus at Jhalwa, Prayagraj',
        bodyEn:
          'Founded in 1999 at Deoghat, Jhalwa in Prayagraj and declared an Institute of National Importance under the IIIT Act 2014, Indian Institute of Information Technology Allahabad (IIIT-A) organises teaching across Information Technology, Electronics & Communication Engineering, Applied Science, and Management Studies.',
        sourceUrls: [
          'https://www.iiita.ac.in/about-us',
          'https://www.iiita.ac.in/departments-',
        ],
      },
      {
        headingEn: 'All-India JEE (Main) B.Tech. entry without state-domicile splits',
        audience: 'domestic',
        bodyEn:
          'As a centrally funded IIIT, IIIT Allahabad allocates all regular B.Tech. seats (IT, IT-Business Informatics, and ECE) on an All-India JEE (Main) Paper 1 basis through JoSAA and CSAB Special Rounds without a separate Uttar Pradesh state quota.',
        sourceUrls: ['https://www.iiita.ac.in/about-us'],
      },
      {
        headingEn: 'CCMT M.Tech., Management Studies MBA, Ph.D. & DASA seats',
        bodyEn:
          'M.Tech. specializations fill on GATE scores through CCMT, while the Department of Management Studies conducts two-year MBA admissions (using CAT) and departments run Ph.D. interviews.\n\nForeign nationals, NRIs, and OCI/PIO candidates apply for undergraduate engineering seats via DASA. Rules change frequently — verify current JoSAA, CCMT, and DASA notifications before acting.',
        sourceUrls: [
          'https://www.iiita.ac.in/about-us',
          'https://www.iiita.ac.in/departments-',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIIT Allahabad have a Home-State quota in JoSAA?',
        answerEn:
          'No. Centrally funded IIITs participate in JoSAA/CSAB strictly under the All-India seat pool rather than Home-State / Other-State partitions.',
        sourceUrls: ['https://www.iiita.ac.in/about-us'],
      },
      {
        questionEn: 'Which four academic departments operate at IIIT Allahabad?',
        answerEn:
          'IIIT Allahabad comprises Information Technology, Electronics & Communication Engineering, Applied Science, and Management Studies.',
        sourceUrls: ['https://www.iiita.ac.in/departments-'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'cat', 'sat'],
    relatedCollegeSlugs: ['iiit-allahabad', 'mnnit-allahabad', 'iiit-hyderabad'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiit-hyderabad',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Us (est. 1999; IIIT Act 2014) — IIIT Allahabad', url: 'https://www.iiita.ac.in/about-us' },
      { label: 'Academic Departments — IIIT Allahabad', url: 'https://www.iiita.ac.in/departments-' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIIT Allahabad admission', 'IIITA Jhalwa IT ECE BTech', 'IIIT Allahabad MBA MTech', 'IIIT Allahabad DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiit-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT-Delhi Admission Guide: JAC Delhi, UCEED, M.Tech. & PhD',
    descriptionEn:
      'Complete guide to Indraprastha Institute of Information Technology Delhi (Okhla): JAC Delhi JEE Main B.Tech., UCEED CSD, IIIT-D M.Tech. portal, Ph.D. & DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Six interdisciplinary computing, design & bio departments at Okhla',
        bodyEn:
          'Created as a state university by the Government of NCT of Delhi under the IIIT-Delhi Act, 2007 (operational 2008) in Okhla, New Delhi, IIIT-Delhi spans Computer Science & Engineering, Electronics & Communication Engineering, Computational Biology, Human-Centered Design, Mathematics, and Social Sciences & Humanities.',
        sourceUrls: [
          'https://iiitd.ac.in/about',
          'https://iiitd.ac.in/about/act',
        ],
      },
      {
        headingEn: 'JAC Delhi JEE (Main) seats plus UCEED & IIIT-Delhi UG channels',
        audience: 'domestic',
        bodyEn:
          'Unlike JoSAA IIITs, IIIT-Delhi allocates its core B.Tech. seats (with 85% reserved for Delhi-region school qualifiers and 15% for Outside Delhi, plus bonus-point provisions) through Joint Admission Counselling (JAC) Delhi.\n\nSeparately on `iiitd.ac.in`, IIIT-Delhi admits Delhi-region UCEED qualifiers into B.Tech. Computer Science & Design (CSD) and Class 12 Mathematics candidates into select B.Tech. Computer Science & Social Sciences (CSSS) seats.',
        sourceUrls: ['https://iiitd.ac.in/admission/btech/2026'],
      },
      {
        headingEn: 'Standalone M.Tech. portal (CSE, ECE, CompBio), Ph.D. & DASA',
        bodyEn:
          'IIIT-Delhi runs its own M.Tech. admissions portal (not CCMT) for CSE, ECE, and Computational Biology across GATE and non-GATE categories, alongside regular and rolling Ph.D. cycles.\n\nInternational, NRI, PIO, and OCI undergraduates apply via IIIT-Delhi’s DASA / International B.Tech. channel. Rules change frequently — verify current JAC Delhi and IIIT-Delhi brochures before acting.',
        sourceUrls: [
          'https://iiitd.ac.in/admission/mtech/2026',
          'https://iiitd.ac.in/admission/phd',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIIT-Delhi participate in JoSAA or CCMT?',
        answerEn:
          'No. IIIT-Delhi fills B.Tech. seats via JAC Delhi and its own CSD/CSSS/DASA portals, and conducts M.Tech. admissions directly on `iiitd.ac.in` rather than CCMT.',
        sourceUrls: [
          'https://iiitd.ac.in/admission/btech/2026',
          'https://iiitd.ac.in/admission/mtech/2026',
        ],
      },
      {
        questionEn: 'How can UCEED qualifiers enter IIIT-Delhi?',
        answerEn:
          'Eligible candidates holding a valid UCEED rank can apply directly through IIIT-Delhi’s B.Tech. portal for seats in B.Tech. Computer Science and Design (CSD).',
        sourceUrls: ['https://iiitd.ac.in/admission/btech/2026'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'uceed', 'gate'],
    relatedCollegeSlugs: ['iiit-delhi', 'nsut-delhi', 'iit-delhi'],
    relatedGuideSlugs: [
      'jac-delhi-counselling-process-explained',
      'how-to-get-admission-in-iit-delhi',
    ],
    sources: [
      { label: 'About IIIT-Delhi — Indraprastha Institute of Information Technology Delhi', url: 'https://iiitd.ac.in/about' },
      { label: 'IIIT-Delhi Act & Statutes', url: 'https://iiitd.ac.in/about/act' },
      { label: 'B.Tech. Admissions (JAC Delhi, UCEED & DASA) — IIIT-Delhi', url: 'https://iiitd.ac.in/admission/btech/2026' },
      { label: 'M.Tech. Admissions — IIIT-Delhi', url: 'https://iiitd.ac.in/admission/mtech/2026' },
      { label: 'Ph.D. Admissions — IIIT-Delhi', url: 'https://iiitd.ac.in/admission/phd' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIIT Delhi admission', 'IIITD JAC Delhi cutoff process', 'IIIT Delhi CSD UCEED', 'IIIT Delhi MTech Computational Biology'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiit-bangalore',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Bangalore Admission Guide: Direct B.Tech., iMTech & PG',
    descriptionEn:
      'How to apply directly to IIIT Bangalore (Electronics City): non-JoSAA JEE Main B.Tech. & 5-year Integrated M.Tech., 2-year M.Tech., M.S. by Research & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Electronics City not-for-profit deemed university (est. 1998)',
        bodyEn:
          'Established in 1998 in Electronics City, Bengaluru, International Institute of Information Technology Bangalore (IIIT-B) organises academic work across Computer Science & Engineering, Data Science & Artificial Intelligence, Electronics & Communication Engineering, Digital Humanities & Societal Systems, and Applied Sciences.',
        sourceUrls: ['https://www.iiitb.ac.in/about-us'],
      },
      {
        headingEn: 'Direct online application (non-JoSAA) for B.Tech. & Integrated M.Tech.',
        audience: 'domestic',
        bodyEn:
          'IIIT Bangalore does NOT participate in JoSAA, KCET, or COMEDK. Applicants submit a separate online form directly on `iiitb.ac.in`, where seats in four-year B.Tech. (CSE, ECE, AI & Data Science) and five-year Integrated M.Tech. (CSE, ECE) are offered strictly on JEE (Main) Paper 1 All-India CRL ranks across multiple institute rounds (with no category or state reservation).',
        sourceUrls: ['https://www.iiitb.ac.in/courses/btech-integrated-mtech'],
      },
      {
        headingEn: 'Two-year M.Tech., M.S. by Research, Integrated Ph.D. & Ph.D.',
        bodyEn:
          'Postgraduate candidates apply directly on IIIT-B’s admissions portal for two-year M.Tech. degrees in CSE, ECE, and AI & DS (using GATE scores), Digital Society / interdisciplinary tracks (accepting GATE/CUET-PG/CAT/CEED as notified), Master of Science by Research, and Integrated Ph.D. / Ph.D. fellowships.\n\nNRI and foreign-national applicants check IIIT-B’s B.Tech./iMTech brochure for international eligibility (JEE Main / SAT / equivalent rules). Rules change frequently — verify deadlines directly on `iiitb.ac.in` before acting.',
        sourceUrls: [
          'https://www.iiitb.ac.in/mtech',
          'https://www.iiitb.ac.in/courses/integrated-phd-phd-master-of-science-by-research',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can students select IIIT Bangalore inside JoSAA or KCET choice filling?',
        answerEn:
          'No. IIIT Bangalore runs its own standalone application portal using JEE (Main) Paper 1 ranks; missing IIIT-B’s direct application deadline means you cannot be considered regardless of JEE rank.',
        sourceUrls: ['https://www.iiitb.ac.in/courses/btech-integrated-mtech'],
      },
      {
        questionEn: 'What undergraduate degrees are offered on IIIT Bangalore’s portal?',
        answerEn:
          'IIIT Bangalore offers four-year B.Tech. tracks (CSE, ECE, Data Science & AI) alongside five-year dual-degree Integrated M.Tech. tracks (CSE, ECE).',
        sourceUrls: ['https://www.iiitb.ac.in/courses/btech-integrated-mtech'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'cuet-pg'],
    relatedCollegeSlugs: ['iiit-bangalore', 'iiit-hyderabad', 'iisc-bangalore'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iiit-hyderabad',
      'how-to-get-admission-in-iisc-bangalore',
    ],
    sources: [
      { label: 'About Us (1998) — IIIT Bangalore', url: 'https://www.iiitb.ac.in/about-us' },
      { label: 'B.Tech. & Integrated M.Tech. Admissions — IIIT Bangalore', url: 'https://www.iiitb.ac.in/courses/btech-integrated-mtech' },
      { label: 'Two-Year M.Tech. Programmes — IIIT Bangalore', url: 'https://www.iiitb.ac.in/mtech' },
      { label: 'M.S. by Research, Integrated Ph.D. & Ph.D. — IIIT Bangalore', url: 'https://www.iiitb.ac.in/courses/integrated-phd-phd-master-of-science-by-research' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIIT Bangalore admission', 'IIITB BTech iMTech direct portal', 'IIIT Bangalore not in JoSAA', 'IIITB MTech GATE'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiitdm-jabalpur',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIITDM Jabalpur Admission Guide: B.Tech., B.Des. & M.Des.',
    descriptionEn:
      'Step-by-step guide to PDPM IIITDM Jabalpur: JoSAA/CSAB B.Tech. (including Smart Manufacturing), UCEED B.Des., CCMT M.Tech., CEED M.Des., and Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'IT-enabled Design & Manufacturing campus in Jabalpur (2005)',
        bodyEn:
          'Founded in 2005 in Jabalpur, Madhya Pradesh, Pandit Dwarka Prasad Mishra Indian Institute of Information Technology, Design and Manufacturing (PDPM IIITDM Jabalpur) integrates Computer Science & Engineering, Electronics & Communication, Mechanical Engineering, Smart Manufacturing, the Design Discipline, Natural Sciences, and Liberal Arts.',
        sourceUrls: [
          'https://www.iiitdmj.ac.in/about_us.php',
          'https://www.iiitdmj.ac.in/academics/programme.php',
        ],
      },
      {
        headingEn: 'JoSAA B.Tech. (JEE Main) and UCEED four-year B.Des.',
        audience: 'domestic',
        bodyEn:
          'Four-year B.Tech. seats (CSE, ECE, Mechanical, and Smart Manufacturing) allocate on All-India JEE (Main) ranks through JoSAA and CSAB Special Rounds, whereas four-year Bachelor of Design (B.Des.) seats admit through UCEED counselling.',
        sourceUrls: ['https://www.iiitdmj.ac.in/academics/programme.php'],
      },
      {
        headingEn: 'CCMT M.Tech., CEED/GATE M.Des., Integrated Master+Ph.D. & DASA',
        bodyEn:
          'Postgraduate M.Tech. seats fill via GATE on CCMT, two-year Master of Design (M.Des.) seats admit CEED/GATE qualifiers through institute selection, and research scholars enter Ph.D. or Integrated Master+Ph.D. tracks.\n\nInternational and NRI undergraduate engineering applicants apply through DASA. Rules change frequently — check current UCEED, JoSAA, and IIITDMJ notices before acting.',
        sourceUrls: [
          'https://www.iiitdmj.ac.in/academics/programme.php',
          'https://www.iiitdmj.ac.in/academics/admission/Useful_Information.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance exam is required for B.Des. at IIITDM Jabalpur?',
        answerEn:
          'B.Des. admissions at PDPM IIITDM Jabalpur use UCEED scores rather than JEE (Main).',
        sourceUrls: ['https://www.iiitdmj.ac.in/academics/programme.php'],
      },
      {
        questionEn: 'What specialized manufacturing branch does IIITDM Jabalpur offer at B.Tech. level?',
        answerEn:
          'Alongside CSE, ECE, and Mechanical Engineering, IIITDM Jabalpur runs a dedicated Department and B.Tech. in Smart Manufacturing.',
        sourceUrls: ['https://www.iiitdmj.ac.in/academics/programme.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'uceed', 'gate', 'ceed'],
    relatedCollegeSlugs: ['iiitdm-jabalpur', 'iiitdm-kancheepuram', 'iiitdm-kurnool'],
    relatedGuideSlugs: [
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About Us (2005) — PDPM IIITDM Jabalpur', url: 'https://www.iiitdmj.ac.in/about_us.php' },
      { label: 'Academic Programmes (B.Tech., B.Des., M.Tech., M.Des. & Ph.D.) — IIITDM Jabalpur', url: 'https://www.iiitdmj.ac.in/academics/programme.php' },
      { label: 'Admissions Useful Information — IIITDM Jabalpur', url: 'https://www.iiitdmj.ac.in/academics/admission/Useful_Information.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIITDM Jabalpur admission', 'IIITDMJ BDes UCEED', 'IIITDM Jabalpur Smart Manufacturing', 'IIITDMJ MDes CEED'],
    tags: ['jee', 'design-fields-and-entrances', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiit-guwahati',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Guwahati Admission Guide: CSE/ECE B.Tech., M.Tech. & PhD',
    descriptionEn:
      'Applying to IIIT Guwahati (Bongora, Assam): All-India JEE Main JoSAA/CSAB B.Tech. in CSE & ECE, on-campus & online M.Tech. tracks, Ph.D., and DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Public-private IIIT campus at Bongora near Guwahati Airport',
        bodyEn:
          'Operational since August 2013 in Guwahati, Assam and declared an Institute of National Importance under the IIIT (PPP) Act 2017, IIIT Guwahati teaches across four departments: Computer Science & Engineering, Electronics & Communication Engineering, Science & Mathematics, and Humanities & Social Sciences.',
        sourceUrls: [
          'https://www.iiitg.ac.in/about-iiitg',
          'https://www.iiitg.ac.in/department',
        ],
      },
      {
        headingEn: 'All-India JoSAA & CSAB B.Tech. in CSE and ECE',
        audience: 'domestic',
        bodyEn:
          'Undergraduate intake covers four-year B.Tech. degrees in Computer Science & Engineering and Electronics & Communication Engineering, allotted strictly on All-India JEE (Main) Paper 1 ranks via JoSAA and CSAB Special Rounds.',
        sourceUrls: ['https://www.iiitg.ac.in/admissions'],
      },
      {
        headingEn: 'On-campus & online M.Tech., doctoral tracks & DASA',
        bodyEn:
          'IIIT Guwahati offers two-year M.Tech. specializations in both on-campus (CCMT / institute GATE & non-GATE rounds) and online modes for working professionals, alongside Ph.D. programmes across CSE, ECE, Mathematics, and HSS.\n\nForeign nationals, NRIs, and OCI/PIO candidates check DASA and `iiitg.ac.in/admissions` for undergraduate international seats. Rules change frequently — verify current notices and visa requirements before acting.',
        sourceUrls: [
          'https://www.iiitg.ac.in/programmes',
          'https://www.iiitg.ac.in/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIIT Guwahati offer online M.Tech. options alongside campus M.Tech.?',
        answerEn:
          'Yes. IIIT Guwahati’s Programmes page lists both on-campus and online M.Tech. modes in CSE and ECE.',
        sourceUrls: ['https://www.iiitg.ac.in/programmes'],
      },
      {
        questionEn: 'Is there an Assam Home-State quota at IIIT Guwahati?',
        answerEn:
          'No. Like all IIITs in JoSAA, IIIT Guwahati seats are allotted under the All-India seat pool.',
        sourceUrls: ['https://www.iiitg.ac.in/admissions'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['iiit-guwahati', 'iit-guwahati', 'iiit-sri-city'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-iit-guwahati',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About IIIT Guwahati (2013; IIIT PPP Act 2017)', url: 'https://www.iiitg.ac.in/about-iiitg' },
      { label: 'Academic Departments — IIIT Guwahati', url: 'https://www.iiitg.ac.in/department' },
      { label: 'Programmes (B.Tech., On-Campus/Online M.Tech. & Ph.D.) — IIIT Guwahati', url: 'https://www.iiitg.ac.in/programmes' },
      { label: 'Admissions — IIIT Guwahati', url: 'https://www.iiitg.ac.in/admissions' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIIT Guwahati admission', 'IIITG Bongora CSE ECE', 'IIIT Guwahati online MTech', 'IIIT Guwahati JoSAA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-iiit-sri-city',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIIT Sri City Admission Guide: CSE, AI & DS, ECE & DASA',
    descriptionEn:
      'Step-by-step guide to IIIT Sri City (Chittoor/Tirupati): JoSAA/CSAB B.Tech. in CSE, AI & Data Science and ECE, M.Tech., M.S. (Research), Ph.D. & DASA/SII.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'ICT-focused PPP campus inside the Sri City industrial hub',
        bodyEn:
          'Established in 2013 under the Ministry of Education PPP model in Sri City, Andhra Pradesh (north of Chennai), IIIT Sri City focuses exclusively on information technology disciplines: Computer Science & Engineering, Artificial Intelligence & Data Science, and Electronics & Communication Engineering.',
        sourceUrls: ['https://iiits.ac.in/home/about-iiit-sri-city/'],
      },
      {
        headingEn: 'All-India JEE (Main) B.Tech. in CSE, AI & DS, and ECE',
        audience: 'domestic',
        bodyEn:
          'Domestic students enter IIIT Sri City’s four-year B.Tech. cohorts in CSE, AI & Data Science, and ECE on All-India JEE (Main) ranks via JoSAA and CSAB Special Rounds.',
        sourceUrls: ['https://iiits.ac.in/admissions/'],
      },
      {
        headingEn: 'M.Tech., M.S. (Research), Ph.D. & DASA / Study in India',
        bodyEn:
          'Graduate engineers apply for two-year M.Tech. specializations, research-intensive M.S. (Research), and full-time/part-time Ph.D. programmes under IIIT Sri City notifications and CCMT/GATE tracks.\n\nInternational, NRI, and OCI/PIO undergraduate applicants enrol through DASA or Study in India (SII). Rules change frequently — confirm current brochures and visa requirements on official portals before acting.',
        sourceUrls: ['https://iiits.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which three B.Tech. branches are taught at IIIT Sri City?',
        answerEn:
          'IIIT Sri City offers B.Tech. in Computer Science & Engineering (CSE), Artificial Intelligence & Data Science (AI & DS), and Electronics & Communication Engineering (ECE).',
        sourceUrls: ['https://iiits.ac.in/admissions/'],
      },
      {
        questionEn: 'Which portals handle international B.Tech. seats at IIIT Sri City?',
        answerEn:
          'IIIT Sri City’s Admissions portal lists Direct Admission of Students Abroad (DASA) and Study in India (SII).',
        sourceUrls: ['https://iiits.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['iiit-sri-city', 'iiser-tirupati', 'iiitdm-kurnool'],
    relatedGuideSlugs: [
      'csab-special-rounds-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'About IIIT Sri City (2013 PPP)', url: 'https://iiits.ac.in/home/about-iiit-sri-city/' },
      { label: 'Admissions (UG, DASA, SII, M.Tech., MS & Ph.D.) — IIIT Sri City', url: 'https://iiits.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIIT Sri City admission', 'IIITS AI Data Science BTech', 'IIIT Sri City DASA SII', 'IIIT Sri City MS Research'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
  {
    slug: 'how-to-get-admission-in-iiitdm-kurnool',
    category: 'admissions',
    region: 'india',
    titleEn: 'IIITDM Kurnool Admission Guide: B.Tech., Dual Degree & PG',
    descriptionEn:
      'Complete guide to IIITDM Kurnool (Jagannathagattu): JoSAA/CSAB B.Tech. & 5-year Dual Degree, CCMT & self-financed M.Tech., biannual Ph.D., and DASA.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Centrally funded design & manufacturing IIIT in Kurnool',
        bodyEn:
          'Operating from its hilltop campus at Jagannathagattu in Kurnool, Andhra Pradesh as a centrally funded IIIT under the Ministry of Education, IIITDM Kurnool comprises CSE, ECE, Mechanical Engineering, and Sciences.',
        sourceUrls: ['https://iiitk.ac.in/About-IIITDMK/page'],
      },
      {
        headingEn: 'Four-year B.Tech. & five-year Dual Degree via JoSAA and CSAB',
        audience: 'domestic',
        bodyEn:
          'Undergraduate applicants qualify in JEE (Main) Paper 1 and bid on All-India ranks in JoSAA and CSAB Special Rounds for both four-year B.Tech. branches (CSE, AI & Data Science, ECE with Design & Manufacturing, Mechanical with Design & Manufacturing) and five-year B.Tech. + M.Tech. Dual Degrees.',
        sourceUrls: ['https://iiitk.ac.in/Undergraduate/page'],
      },
      {
        headingEn: 'CCMT & self-financed M.Tech., biannual Ph.D. & DASA seats',
        bodyEn:
          'M.Tech. seats admit GATE qualifiers centrally via CCMT alongside institute self-financed M.Tech. rounds, while Ph.D. written tests and interviews run twice annually (July and January sessions).\n\nForeign nationals, OCI/PIO cardholders, and eligible NRIs apply for undergraduate admission via DASA counselling. Rules change frequently — verify current JoSAA, CCMT, and DASA notices before acting.',
        sourceUrls: [
          'https://iiitk.ac.in/M.-Tech-Admissions/page',
          'https://iiitk.ac.in/Phd-Admissions-jan2027/page',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does IIITDM Kurnool offer five-year Dual Degrees through JEE Main?',
        answerEn:
          'Yes. Alongside four-year B.Tech. degrees, IIITDM Kurnool allots five-year B.Tech. + M.Tech. Dual Degree seats through JoSAA and CSAB.',
        sourceUrls: ['https://iiitk.ac.in/Undergraduate/page'],
      },
      {
        questionEn: 'Can non-CCMT candidates apply for M.Tech. at IIITDM Kurnool?',
        answerEn:
          'Alongside GATE/CCMT seats, IIITDM Kurnool’s M.Tech. Admissions page publishes separate self-financed institute rounds when seats are advertised.',
        sourceUrls: ['https://iiitk.ac.in/M.-Tech-Admissions/page'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate'],
    relatedCollegeSlugs: ['iiitdm-kurnool', 'iiitdm-jabalpur', 'iiitdm-kancheepuram'],
    relatedGuideSlugs: [
      'csab-special-rounds-explained',
      'coap-and-ccmt-mtech-counselling-through-gate-explained',
    ],
    sources: [
      { label: 'About & Departments — IIITDM Kurnool', url: 'https://iiitk.ac.in/About-IIITDMK/page' },
      { label: 'Undergraduate Programmes & DASA — IIITDM Kurnool', url: 'https://iiitk.ac.in/Undergraduate/page' },
      { label: 'M.Tech. Admissions (CCMT & Self-Financed) — IIITDM Kurnool', url: 'https://iiitk.ac.in/M.-Tech-Admissions/page' },
      { label: 'Ph.D. Admissions — IIITDM Kurnool', url: 'https://iiitk.ac.in/Phd-Admissions-jan2027/page' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['IIITDM Kurnool admission', 'IIITK Dual Degree JEE Main', 'IIITDM Kurnool MTech CCMT', 'IIITDM Kurnool DASA'],
    tags: ['jee', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-daiict-gandhinagar',
    category: 'admissions',
    region: 'india',
    titleEn: 'DA-IICT Gandhinagar Admission Guide: ACPC, JEE Main & PG',
    descriptionEn:
      'Step-by-step guide to DA-IICT Gandhinagar: Gujarat ACPC (GUJCET) vs All-India JEE Main B.Tech. seats, M.Tech., M.Sc. IT/Data Science, M.Des., Ph.D. & NRI.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'ICT, VLSI, AI/Data Science & Law campus in Gandhinagar',
        bodyEn:
          'Founded in 2001 in Gandhinagar, Gujarat, Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT) organises research and degrees across ICT, VLSI & Embedded Systems, Communications & Signal Processing, AI/ML & Data Science, Mathematics & Computing, Design, and Law.',
        sourceUrls: [
          'https://www.daiict.ac.in/about-us',
          'https://www.daiict.ac.in/programs-of-study',
        ],
      },
      {
        headingEn: 'Two domestic B.Tech. channels: Gujarat ACPC & All-India JEE Main',
        audience: 'domestic',
        bodyEn:
          'DA-IICT does not use JoSAA. Instead, Gujarat-domicile school qualifiers apply for the Gujarat quota through the Admission Committee for Professional Courses (`ACPC` using GUJCET), while candidates nationwide apply directly on `daiict.ac.in/admissions` under the All-India Category using JEE (Main) Paper 1 ranks (covering B.Tech. ICT, ICT with Computational Science, Mathematics & Computing, and Electronics & VLSI Design).',
        sourceUrls: ['https://www.daiict.ac.in/admissions'],
      },
      {
        headingEn: 'BS-MS, M.Tech., M.Sc., M.Des., Ph.D. & Foreign/NRI category',
        bodyEn:
          'DA-IICT’s own portals handle Dual-Degree BS-MS, GATE-based M.Tech., two-year M.Sc. (IT, Data Science, Agriculture Analytics), M.Des. (CEED / institute design aptitude), and Ph.D. admissions.\n\nForeign Nationals and NRI candidates apply under DA-IICT’s dedicated NRI/Foreign undergraduate category on `daiict.ac.in/admissions`. Rules change frequently — verify current ACPC and DA-IICT deadlines before acting.',
        sourceUrls: [
          'https://www.daiict.ac.in/programs-of-study',
          'https://www.daiict.ac.in/admissions',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do non-Gujarat students apply for B.Tech. at DA-IICT?',
        answerEn:
          'Candidates outside the Gujarat ACPC quota submit a separate online application directly on DA-IICT’s Admissions portal under the All-India Category using their JEE (Main) rank.',
        sourceUrls: ['https://www.daiict.ac.in/admissions'],
      },
      {
        questionEn: 'Which M.Sc. and design degrees are offered at DA-IICT?',
        answerEn:
          'DA-IICT offers M.Sc. programmes (such as IT and Data Science) and a Master of Design (M.Des.) alongside M.Tech. and Ph.D. tracks.',
        sourceUrls: ['https://www.daiict.ac.in/programs-of-study'],
      },
    ],
    relatedExamSlugs: ['gujcet', 'jee-main', 'gate', 'ceed'],
    relatedCollegeSlugs: ['daiict-gandhinagar', 'gnlu-gandhinagar', 'iiit-bangalore'],
    relatedGuideSlugs: [
      'acpc-gujarat-counselling-process-explained',
      'how-to-get-admission-in-iiit-bangalore',
    ],
    sources: [
      { label: 'About Us (2001) — DA-IICT Gandhinagar', url: 'https://www.daiict.ac.in/about-us' },
      { label: 'Programs of Study — DA-IICT Gandhinagar', url: 'https://www.daiict.ac.in/programs-of-study' },
      { label: 'Undergraduate, Postgraduate & NRI Admissions — DA-IICT', url: 'https://www.daiict.ac.in/admissions' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['DAIICT Gandhinagar admission', 'DAIICT All India JEE Main', 'DAIICT ACPC GUJCET', 'DAIICT MnC ICT VLSI'],
    tags: ['jee', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },

  // ─────────────────────────── Specialist INIs (5) ───────────────────────────
  {
    slug: 'how-to-get-admission-in-isi-kolkata',
    category: 'admissions',
    region: 'india',
    titleEn: 'ISI Kolkata Admission Guide: B.Stat., B.SDS, M.Tech. & JRF',
    descriptionEn:
      'Applying to Indian Statistical Institute (Kolkata HQ & centres): B.Stat., B.Math. & four-year B.SDS, M.Stat./M.Math./M.S., M.Tech. (CS/CrS/QROR + GATE) & JRF.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Baranagar headquarters, multi-city centres & seven divisions',
        bodyEn:
          'Founded by P. C. Mahalanobis in Kolkata in 1931 and declared an Institute of National Importance by the 1959 Parliamentary Act, Indian Statistical Institute conducts degree programmes across its Baranagar (Kolkata) headquarters and Delhi, Bengaluru, Chennai, and Tezpur centres, backed by seven scientific divisions spanning Theoretical & Applied Statistics, Mathematics, Computer & Communication Sciences, Physics & Earth Sciences, Biological Sciences, Social Sciences, and SQC & Operations Research.',
        sourceUrls: [
          'https://www.isical.ac.in/isical_web/static/about/our_founder.php',
          'https://www.isical.ac.in/isical_web/static/about/isi_society/acts_statutes_regulations.php',
        ],
      },
      {
        headingEn: 'Undergraduate B.Stat. (Hons.), B.Math. (Hons.) & 4-year B.SDS',
        audience: 'domestic',
        bodyEn:
          'Centralised ISI admissions cover three-year B.Stat. (Hons.) at Kolkata, three-year B.Math. (Hons.) at Bengaluru, and the four-year Bachelor of Statistical Data Science (B.SDS) — selected through the annual ISI Admission Test (objective + subjective mathematics papers) and interviews where prescribed, with INMO Olympiad waiver provisions.',
        sourceUrls: [
          'https://www.isical.ac.in/~deanweb/academic.html',
          'https://admission.isical.ac.in/merit-lists-and-allocation.html',
        ],
      },
      {
        headingEn: 'M.Stat., M.Math., M.S., M.Tech. (CS/CrS/QROR + GATE) & JRF',
        bodyEn:
          'Postgraduate seats span M.Stat., M.Math., M.S. (Quantitative Economics, Quality Management Science, Library & Information Science), and three AICTE-recognised M.Tech. tracks at Kolkata — Computer Science, Cryptology & Security, and Quality, Reliability & Operations Research (admitting via either the ISI Admission Test or a dedicated GATE channel) — alongside stipendiary Junior Research Fellowships (Ph.D.).\n\nOverseas applicants can sit the ISI Admission Test or apply under international rules published in the annual ISI Prospectus. Rules change frequently — verify current centre allocations on `admission.isical.ac.in` before acting.',
        sourceUrls: [
          'https://www.isical.ac.in/~deanweb/academic.html',
          'https://admission.isical.ac.in/merit-lists-and-allocation.html',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which M.Tech. programmes at ISI Kolkata have a GATE admission channel?',
        answerEn:
          'ISI Kolkata offers M.Tech. in Computer Science, Cryptology & Security, and Quality, Reliability & Operations Research, allocating seats through both the ISI Admission Test and a dedicated GATE score + interview channel.',
        sourceUrls: ['https://admission.isical.ac.in/merit-lists-and-allocation.html'],
      },
      {
        questionEn: 'What four-year undergraduate data science degree did ISI introduce alongside B.Stat. and B.Math.?',
        answerEn:
          'ISI offers the four-year Bachelor of Statistical Data Science (B.SDS) alongside its three-year B.Stat. (Hons.) and B.Math. (Hons.) degrees.',
        sourceUrls: ['https://www.isical.ac.in/~deanweb/academic.html'],
      },
    ],
    relatedExamSlugs: ['gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['isi-kolkata', 'cmi-chennai', 'iiser-kolkata'],
    relatedGuideSlugs: [
      'isi-admission-bstat-bmath-guide',
      'how-to-get-admission-in-iiser-kolkata',
    ],
    sources: [
      { label: 'Our Founder (1931) — Indian Statistical Institute, Kolkata', url: 'https://www.isical.ac.in/isical_web/static/about/our_founder.php' },
      { label: 'ISI Act 1959, Statutes & Regulations — ISI Kolkata', url: 'https://www.isical.ac.in/isical_web/static/about/isi_society/acts_statutes_regulations.php' },
      { label: 'Academic Programmes — Dean of Studies, ISI', url: 'https://www.isical.ac.in/~deanweb/academic.html' },
      { label: 'Admission Merit Lists & Seat Allocation — ISI Admission Portal', url: 'https://admission.isical.ac.in/merit-lists-and-allocation.html' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['ISI Kolkata admission', 'ISI BSDS BStat MTech Cryptology', 'ISI Kolkata GATE MTech CS', 'Indian Statistical Institute JRF'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-cmi-chennai',
    category: 'admissions',
    region: 'india',
    titleEn: 'CMI Chennai Admission Guide: B.S., M.Sc. Data Science & PhD',
    descriptionEn:
      'Step-by-step guide to Chennai Mathematical Institute (Siruseri): B.S. (Hons.) Math/CS & Math/Physics, Olympiad exemptions, M.Sc. Math/CS/Data Science & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Siruseri research campus in Mathematics, CS & Physics (1989)',
        bodyEn:
          'Founded in 1989 and located inside the Siruseri IT Park on Chennai’s southern corridor, Chennai Mathematical Institute (CMI) is a deemed-to-be university dedicated to teaching and research across Mathematics, Computer Science, and Physics.',
        sourceUrls: [
          'https://www.cmi.ac.in/about/',
          'https://www.cmi.ac.in/about/history.php',
        ],
      },
      {
        headingEn: 'B.S. (Hons.) degrees via CMI Entrance Exam or Olympiad waivers',
        audience: 'domestic',
        bodyEn:
          'Class 12 qualifiers apply to three-year/honours B.S. programmes in Mathematics and Computer Science or Mathematics and Physics through the May CMI Entrance Examination; medallists/qualifiers with strong performance in National Olympiads in Mathematics (INMO), Physics (INPhO), or Informatics (INOI) qualify for direct written-exam exemption under CMI’s admission rules.',
        sourceUrls: ['https://www.cmi.ac.in/admissions/'],
      },
      {
        headingEn: 'M.Sc. (Math, CS, Data Science) and Ph.D. national-exam tracks',
        bodyEn:
          'Bachelor’s graduates sit CMI’s subjective/analytical test (plus interviews where required) for two-year M.Sc. degrees in Mathematics, Computer Science, and Data Science.\n\nDoctoral (Ph.D.) applicants in Mathematics, CS, and Physics qualify for interviews either via the CMI Entrance Exam or via national fellowships (NBHM, JEST, GATE, CSIR/UGC-NET). International students verify exam-centre or equivalency options directly on `cmi.ac.in/admissions/` before acting.',
        sourceUrls: ['https://www.cmi.ac.in/admissions/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which National Olympiads grant direct written-test exemption for CMI B.S. (Hons.)?',
        answerEn:
          'CMI grants written-test exemption/direct interview consideration to qualifying performers in the National Olympiads in Mathematics, Physics, and Informatics.',
        sourceUrls: ['https://www.cmi.ac.in/admissions/'],
      },
      {
        questionEn: 'Which three M.Sc. programmes are offered at Chennai Mathematical Institute?',
        answerEn:
          'CMI offers two-year M.Sc. programmes in Mathematics, Computer Science, and Data Science.',
        sourceUrls: ['https://www.cmi.ac.in/admissions/'],
      },
    ],
    relatedExamSlugs: ['jest', 'gate', 'ugc-net', 'csir-net'],
    relatedCollegeSlugs: ['cmi-chennai', 'isi-kolkata', 'iit-madras'],
    relatedGuideSlugs: [
      'cmi-entrance-exam-guide',
      'how-to-get-admission-in-iit-madras',
    ],
    sources: [
      { label: 'About Us — Chennai Mathematical Institute', url: 'https://www.cmi.ac.in/about/' },
      { label: 'History (1989) — Chennai Mathematical Institute', url: 'https://www.cmi.ac.in/about/history.php' },
      { label: 'Admissions (B.S., M.Sc., Ph.D. & Olympiad Rules) — CMI', url: 'https://www.cmi.ac.in/admissions/' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['CMI Chennai admission', 'CMI BS Math CS Physics', 'CMI MSc Data Science', 'CMI Olympiad admission'],
    tags: ['research-and-phd-pathways', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-nift-delhi',
    category: 'admissions',
    region: 'india',
    titleEn: 'NIFT Delhi Admission Guide: NIFTEE B.Des., B.F.Tech. & PG',
    descriptionEn:
      'Complete guide to National Institute of Fashion Technology (New Delhi HQ): NTA NIFTEE (GAT, CAT & Situation Test), B.Des., B.F.Tech., M.Des./M.F.M. & NRI seats.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Hauz Khas headquarters & six B.Des. + B.F.Tech. departments',
        bodyEn:
          'Set up in 1986 under the Ministry of Textiles and granted statutory status by the NIFT Act 2006, National Institute of Fashion Technology’s New Delhi campus in Hauz Khas offers six four-year Bachelor of Design (B.Des.) majors — Fashion Design, Textile Design, Accessory Design, Fashion Communication, Knitwear Design, and Leather Design — alongside Bachelor of Fashion Technology (B.F.Tech. in Apparel Production) and postgraduate M.Des., M.F.M., M.F.Tech., and Ph.D. degrees.',
        sourceUrls: [
          'https://nift.ac.in/ug-programmes',
          'https://nift.ac.in/pg-programmes',
          'https://nift.ac.in/doctoral-programmes',
        ],
      },
      {
        headingEn: 'NTA NIFTEE stages (CAT, GAT, Situation Test) & NIC e-Counselling',
        audience: 'domestic',
        bodyEn:
          'Undergraduate and postgraduate candidates sit the NIFT Entrance Examination (NIFTEE) administered by NTA: B.Des. combines the Creative Ability Test (CAT) and General Ability Test (GAT) followed by the hands-on Situation Test; B.F.Tech. uses GAT alone; and M.Des., M.F.M., and M.F.Tech. combine written tests with Group Discussion / Personal Interviews, culminating in centralized NIC multi-campus e-Counselling.',
        sourceUrls: ['https://nift.ac.in/admissions'],
      },
      {
        headingEn: 'Foreign Nationals, OCI/PIO & NRI supernumerary seats',
        audience: 'international',
        bodyEn:
          'Foreign nationals, OCI/PIO cardholders, and NRI-sponsored applicants apply under NIFT’s International/NRI category using qualifying SAT (for UG) or GMAT/GRE (for PG) scores as specified in the annual NIFT Prospectus. Rules change frequently — verify current NIFTEE and NRI seat rules on `nift.ac.in/admissions` before acting.',
        sourceUrls: ['https://nift.ac.in/admissions'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do the NIFTEE exam papers differ between B.Des. and B.F.Tech.?',
        answerEn:
          'B.Des. candidates take both CAT and GAT followed by a shortlisted Situation Test, whereas B.F.Tech. (Apparel Production) candidates are evaluated solely on the GAT paper.',
        sourceUrls: ['https://nift.ac.in/admissions'],
      },
      {
        questionEn: 'Which postgraduate degrees are offered at NIFT Delhi?',
        answerEn:
          'NIFT offers two-year Master of Design (M.Des.), Master of Fashion Management (M.F.M.), and Master of Fashion Technology (M.F.Tech.), alongside its Ph.D. programme.',
        sourceUrls: [
          'https://nift.ac.in/pg-programmes',
          'https://nift.ac.in/doctoral-programmes',
        ],
      },
    ],
    relatedExamSlugs: ['niftee', 'uceed', 'ceed', 'sat', 'gmat'],
    relatedCollegeSlugs: ['nift-delhi', 'nid-ahmedabad', 'iit-delhi'],
    relatedGuideSlugs: ['how-to-get-admission-in-nid-ahmedabad'],
    sources: [
      { label: 'Admissions & NIFTEE — National Institute of Fashion Technology', url: 'https://nift.ac.in/admissions' },
      { label: 'Undergraduate Programmes (B.Des. & B.F.Tech.) — NIFT', url: 'https://nift.ac.in/ug-programmes' },
      { label: 'Postgraduate Programmes (M.Des., M.F.M. & M.F.Tech.) — NIFT', url: 'https://nift.ac.in/pg-programmes' },
      { label: 'Doctoral Programmes (Ph.D.) — NIFT', url: 'https://nift.ac.in/doctoral-programmes' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['NIFT Delhi admission', 'NIFTEE CAT GAT Situation Test', 'NIFT Hauz Khas BDes BFTech', 'NIFT MFM MDes'],
    tags: ['design-fields-and-entrances', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-jipmer-puducherry',
    category: 'admissions',
    region: 'india',
    titleEn: 'JIPMER Puducherry Admission Guide: MBBS, Nursing & INI-CET',
    descriptionEn:
      'Applying to JIPMER (Puducherry & Karaikal): NEET-UG MCC MBBS (Open, Puducherry UT & NRI/OCI pools), B.Sc. Nursing & Allied Health, INI-CET MD/MS & INI-SS.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Puducherry & Karaikal medical campuses under the 2008 INI Act',
        bodyEn:
          'Tracing its roots to the 1823 *École de Médecine de Pondichéry*, inaugurated on its 192-acre Gorimedu Puducherry campus in 1964, and declared an Institute of National Importance in 2008 under MoHFW (with an outreach campus at Karaikal), JIPMER runs 12 broad streams across medicine, surgery, super-specialties, College of Nursing, public health, and allied health sciences.',
        sourceUrls: [
          'https://jipmer.edu.in/about-us/about-jipmer',
          'https://jipmer.edu.in/about-us/general-information/history-milestones',
        ],
      },
      {
        headingEn: 'NEET-UG MBBS (Open & Puducherry pools), Nursing & Allied Health',
        audience: 'domestic',
        bodyEn:
          'MBBS seats at JIPMER Puducherry and JIPMER Karaikal are allotted via MCC central counselling on NTA NEET-UG scores across JIPMER Open-Seat and Puducherry UT Resident categories. B.Sc. Nursing and B.Sc. Allied Health Sciences seats also require qualifying NTA NEET-UG followed by JIPMER’s own online registration and counselling.',
        sourceUrls: ['https://jipmer.edu.in/academics/courses'],
      },
      {
        headingEn: 'INI-CET MD/MS/MDS, INI-SS DM/M.Ch., MPH/Ph.D. & OCI/NRI seats',
        bodyEn:
          'Postgraduate MD, MS, and MDS residencies admit twice yearly via INI-CET, and three-year DM/M.Ch. super-specialties admit via INI-SS, alongside JIPMER entrance notices for MPH, M.Sc., Post-Doctoral Fellowships, and Ph.D.\n\nOCI/NRI MBBS seats run under MCC’s JIPMER Foreign/NRI quota (requiring NEET-UG), while foreign-national sponsored PG seats require MoHFW/MEA clearance. Rules change frequently — verify MCC and JIPMER prospectuses before acting.',
        sourceUrls: ['https://jipmer.edu.in/academics/courses'],
      },
    ],
    faqs: [
      {
        questionEn: 'Does JIPMER conduct a separate MBBS entrance test, or does it use NEET-UG?',
        answerEn:
          'JIPMER MBBS seats (at both Puducherry and Karaikal) are allotted strictly on NTA NEET-UG ranks through MCC central counselling; NEET-UG scores are also used for JIPMER B.Sc. Nursing and Allied Health admissions.',
        sourceUrls: ['https://jipmer.edu.in/academics/courses'],
      },
      {
        questionEn: 'Does JIPMER MBBS have a Puducherry resident seat pool alongside All-India seats?',
        answerEn:
          'Yes. MCC counsels JIPMER MBBS seats across both the All-India JIPMER Open pool and the statutory Puducherry UT domicile pool, plus OCI/NRI seats.',
        sourceUrls: ['https://jipmer.edu.in/academics/courses'],
      },
    ],
    relatedExamSlugs: ['neet-ug', 'neet-pg'],
    relatedCollegeSlugs: ['jipmer-puducherry', 'aiims-delhi', 'sri-balaji-vidyapeeth'],
    relatedGuideSlugs: [
      'how-to-get-admission-in-aiims-delhi',
      'state-quota-vs-aiq-neet-counselling-explained',
    ],
    sources: [
      { label: 'About JIPMER (1823 origins; 2008 INI Act) — JIPMER Puducherry', url: 'https://jipmer.edu.in/about-us/about-jipmer' },
      { label: 'History & Milestones — JIPMER Puducherry', url: 'https://jipmer.edu.in/about-us/general-information/history-milestones' },
      { label: 'Academic Courses (MBBS, Nursing, Allied, INI-CET & INI-SS) — JIPMER', url: 'https://jipmer.edu.in/academics/courses' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['JIPMER Puducherry admission', 'JIPMER MBBS NEET MCC', 'JIPMER BSc Nursing Allied Health', 'JIPMER Karaikal INI CET'],
    tags: ['neet', 'medical-pg-and-specialisation', 'university-specific-admissions'],
  },
  {
    slug: 'how-to-get-admission-in-spa-vijayawada',
    category: 'admissions',
    region: 'india',
    titleEn: 'SPA Vijayawada Admission Guide: B.Arch., B.Plan., PG & DASA',
    descriptionEn:
      'Step-by-step guide to School of Planning and Architecture, Vijayawada: JEE Main Paper 2 B.Arch. & B.Plan., DASA intake, CCMT/CEED M.Arch./M.Plan. & Ph.D.',
    readMinutes: 6,
    sections: [
      {
        headingEn: 'Architecture & Planning INI on ITI Road, Vijayawada (2008)',
        bodyEn:
          'Established in 2008 by the Ministry of Education and governed as an Institute of National Importance under the SPA Act 2014 in Vijayawada, Andhra Pradesh, SPA Vijayawada (SPAV) comprises the Department of Architecture and the Department of Planning.',
        sourceUrls: ['https://www.spav.ac.in/about.php'],
      },
      {
        headingEn: 'Five-year B.Arch. (Paper 2A) & four-year B.Plan. (Paper 2B)',
        audience: 'domestic',
        bodyEn:
          'Undergraduate admission runs through JoSAA and CSAB Special Rounds on All-India JEE (Main) Paper 2 scores: Paper 2A fills the five-year, 10-semester Bachelor of Architecture (B.Arch.), while Paper 2B fills the four-year, 8-semester Bachelor of Planning (B.Plan.).',
        sourceUrls: ['https://www.spav.ac.in/courseoffered.php'],
      },
      {
        headingEn: 'M.Arch., M.Plan., MBEM, MUD, M.Des., Rolling Ph.D. & DASA',
        bodyEn:
          'Postgraduate studios include M.Arch. (Sustainable Architecture, Landscape Architecture, Architectural Conservation), MBEM (Building Engineering & Management), MUD (Urban Design), M.Des., and M.Plan. (Environmental, Urban & Regional, and Transport Planning) — admitted via CCMT (GATE/CEED) plus SPAV’s Direct/Spot PG rounds, alongside Rolling Ph.D. admissions.\n\nBoth B.Arch. and B.Plan. carry dedicated supernumerary DASA allocations for foreign nationals, OCI/PIO cardholders, and NRIs. Rules change frequently — verify current JoSAA, CCMT, and DASA notices before acting.',
        sourceUrls: [
          'https://www.spav.ac.in/courseoffered.php',
          'https://www.spav.ac.in/spavadmissions.php',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does SPA Vijayawada accept NATA or JEE Main Paper 2 for B.Arch. and B.Plan.?',
        answerEn:
          'As a centrally funded SPA participating in JoSAA and CSAB, SPA Vijayawada admits B.Arch. and B.Plan. students on JEE (Main) Paper 2A and Paper 2B ranks (plus DASA for international/NRI seats).',
        sourceUrls: ['https://www.spav.ac.in/courseoffered.php'],
      },
      {
        questionEn: 'What master’s degrees are offered at SPA Vijayawada beyond M.Arch. and M.Plan.?',
        answerEn:
          'Alongside three M.Arch. and three M.Plan. tracks, SPAV offers Master of Building Engineering & Management (MBEM), Master of Urban Design (MUD), and Master of Design (M.Des.).',
        sourceUrls: ['https://www.spav.ac.in/courseoffered.php'],
      },
    ],
    relatedExamSlugs: ['jee-main', 'gate', 'ceed'],
    relatedCollegeSlugs: ['spa-vijayawada', 'nit-andhra-pradesh', 'nit-calicut'],
    relatedGuideSlugs: [
      'b-arch-architecture-course-guide',
      'csab-special-rounds-explained',
    ],
    sources: [
      { label: 'About SPA Vijayawada (2008; SPA Act 2014)', url: 'https://www.spav.ac.in/about.php' },
      { label: 'Courses Offered (B.Arch., B.Plan., PG & DASA Intake) — SPA Vijayawada', url: 'https://www.spav.ac.in/courseoffered.php' },
      { label: 'UG, PG Spot & Rolling Ph.D. Admissions — SPA Vijayawada', url: 'https://www.spav.ac.in/spavadmissions.php' },
    ],
    lastVerified: '2026-12-01',
    keywords: ['SPA Vijayawada admission', 'SPAV BArch BPlan JEE Paper 2', 'SPA Vijayawada MPlan MBEM MUD', 'SPA Vijayawada DASA'],
    tags: ['design-arts-media', 'university-specific-admissions', 'foreign-nri-admission-routes'],
  },
];
