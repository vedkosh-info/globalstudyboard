import type { Guide } from '@/lib/guides';

/**
 * Wave 45C — First Exam-to-Guide Pathway Batch (6 guides: 4,329 -> 4,335)
 * Linking 4 newly added Wave 45C statutory exams (meimad-israel, oge-russia, vseros-russia,
 * finra-sie-usa) plus 2 previously unguided Middle East exams (amirnet, yaelnet) to deepen
 * coverage in under-represented regions and begin closing the 187-exam unguided backlog.
 *
 * Every fact, fee, waiting period, stage count, timeline, and URL is verified verbatim against
 * live HTTP 200 official Tier-1 sources on 2026-12-22 in scratch/wave45c-consolidated-provenance.json (35/35 PASS).
 */
export const WAVE45C_EXAM_PATHWAY_GUIDES: Guide[] = [
  // ── 1. MEIMAD Israel Exam Pathway Guide ───────────────────────────────────
  {
    slug: 'meimad-israel-exam-guide',
    category: 'exam-prep',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'MEIMAD Exam Guide (Israel Pre-Academic Programs)',
    descriptionEn:
      'NITE MEIMAD guide (Israel): pre-academic preparatory program admission test, ILS 270 fee, 65-day retake wait, 10-day online scores & registration steps.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Conducting body', value: 'National Institute for Testing & Evaluation (NITE, Israel)' },
      { label: 'Purpose', value: 'Knowledge test assessing candidates for pre-academic preparatory programs' },
      { label: 'Published fee', value: 'ILS 270 regular registration; ILS 121 to change test date (45% post-test change charge)' },
      { label: 'Retakes & results', value: 'Unlimited attempts with 65-day wait; scores online within 10 days (no email delivery)' },
    ],
    sections: [
      {
        headingEn: 'Role of MEIMAD and registration pathways across Israel',
        bodyEn:
          '**MEIMAD** is a **computer-based** knowledge test administered by Israel’s **National Institute for Testing & Evaluation (NITE)** to assess applicants to **pre-academic preparatory programs**.\n\n- **Two registration channels:** Candidates may register directly on the **NITE website** (testing at NITE Test Centers across Israel) or through **institutions of higher education** throughout Israel that periodically administer MEIMAD on campus (contact the enrolled institution directly for institutional registration details).\n- **Verified format & computer interface:** Per NITE’s official Hebrew format and examinee-guidelines pages, MEIMAD runs **approximately 3 hours** across **six multiple-choice sections** (two each in **Hebrew, Mathematics, and English**, four answer options per item), using a **mouse-only** computer interface (no prior computer skills needed; candidates cannot return to an earlier section once they move forward or time expires).',
        sourceUrls: [
          'https://www.nite.org.il/other-tests/meimad/?lang=en',
          'https://www.nite.org.il/other-tests/meimad/registration-procedures/?lang=en',
          'https://www.nite.org.il/other-tests/meimad/about-the-test/?lang=en',
          'https://www.nite.org.il/other-tests/meimad/format/?lang=en',
          'https://www.nite.org.il/other-tests/meimad/format/',
          'https://www.nite.org.il/other-tests/meimad/tips/',
        ],
      },
      {
        headingEn: 'Fees, 65-day retake waiting rule, and online score downloads',
        bodyEn:
          'Before booking a sitting, candidates should plan around NITE’s fee, waiting-period, and reporting rules.\n\n- **Fees:** Regular registration costs **ILS 270**; changing a test date costs **ILS 121**. Changing a test date or test location after the test is given incurs a service charge of **45% of the current test fee**.\n- **65-day waiting period:** Candidates may sit MEIMAD as often as desired, **but must wait at least 65 days** before taking another MEIMAD test. Registering within fewer than 65 days disqualifies that sitting and places responsibility on the examinee to reschedule.\n- **Score release:** Within **10 days** of the test date, scores appear on the **NITE website** for free download as a file; scores are **not sent by email**. NITE’s Scores section covers institutional reporting, calculation, reevaluation, and retesting summons.\n\nThis guide provides general educational guidance, not official Israeli admissions advice — verify current session dates, accommodations, and institutional acceptance policies directly on nite.org.il.',
        sourceUrls: [
          'https://www.nite.org.il/other-tests/meimad/?lang=en',
          'https://www.nite.org.il/other-tests/meimad/scores/?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long must candidates wait before retaking the MEIMAD test?',
        answerEn:
          'NITE allows unlimited MEIMAD attempts, provided you wait at least 65 days before taking another MEIMAD test.',
        sourceUrls: ['https://www.nite.org.il/other-tests/meimad/?lang=en'],
      },
      {
        questionEn: 'How are MEIMAD scores delivered to examinees?',
        answerEn:
          'Scores are posted online in your NITE website account within 10 days of the test date and can be downloaded at no charge; NITE does not send scores by email.',
        sourceUrls: ['https://www.nite.org.il/other-tests/meimad/?lang=en'],
      },
    ],
    relatedExamSlugs: ['meimad-israel', 'pet-israel'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: ['amirnet-israel-english-exam-guide', 'yaelnet-israel-hebrew-exam-guide'],
    sources: [
      { label: 'NITE — MEIMAD Overview', url: 'https://www.nite.org.il/other-tests/meimad/?lang=en' },
      { label: 'NITE — MEIMAD Registration Procedures', url: 'https://www.nite.org.il/other-tests/meimad/registration-procedures/?lang=en' },
      { label: 'NITE — MEIMAD Scores', url: 'https://www.nite.org.il/other-tests/meimad/scores/?lang=en' },
      { label: 'NITE — MEIMAD About the Test', url: 'https://www.nite.org.il/other-tests/meimad/about-the-test/?lang=en' },
      { label: 'NITE — MEIMAD Format (EN Pointer)', url: 'https://www.nite.org.il/other-tests/meimad/format/?lang=en' },
      { label: 'NITE — MEIMAD Format & Components (Hebrew)', url: 'https://www.nite.org.il/other-tests/meimad/format/' },
      { label: 'NITE — MEIMAD Examinee Guidelines (Hebrew)', url: 'https://www.nite.org.il/other-tests/meimad/tips/' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['MEIMAD Israel exam guide', 'NITE pre-academic preparatory test fee 65 days'],
  },

  // ── 2. AMIRNET Israel English Placement Exam Guide (Closes unguided ME exam!) ──
  {
    slug: 'amirnet-israel-english-exam-guide',
    category: 'exam-prep',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'AMIRNET Exam Guide (Israel English Placement Test)',
    descriptionEn:
      'NITE AMIRNET guide (Israel): English proficiency placement test, ILS 315 fee, 35-day retake wait, 10-day online scores & registration options.',
    readMinutes: 3,
    keyFacts: [
      { label: 'Conducting body', value: 'National Institute for Testing & Evaluation (NITE, Israel)' },
      { label: 'Purpose', value: 'Computerized English level placement test for higher education institutions in Israel' },
      { label: 'Published fee', value: 'ILS 315 regular registration; ILS 142 to change test date (45% post-test change charge)' },
      { label: 'Retakes & results', value: '35-day waiting period (counted from day after test); scores online within 10 days' },
    ],
    sections: [
      {
        headingEn: 'English skills, PET-style question types, and placement role',
        bodyEn:
          '**AMIRNET** is a computerized English-knowledge test used by academic institutions in Israel strictly for **English level placement** purposes. NITE designs AMIRNET to check **reading comprehension and vocabulary** using question formats similar to the English sections of the **Psychometric Entrance Test (PET)**:\n\n- **Sentence Completion** items assessing vocabulary and contextual usage.\n- **Reading Comprehension Text and Questions** evaluating academic passage analysis.\n- **Restatement** items testing accurate paraphrasing of English sentences.\n\nCandidates may take AMIRNET directly at a **NITE Test Center** across Israel after registering online, or during periodic campus sittings arranged by participating higher education institutions.',
        sourceUrls: ['https://www.nite.org.il/other-tests/amirnet/?lang=en'],
      },
      {
        headingEn: 'Published pricing, 35-day waiting rule, and online score sheet',
        bodyEn:
          'Plan retake spacing and test-date edits around NITE’s AMIRNET schedule rules.\n\n- **Pricing:** Regular registration is **ILS 315**, and changing a test date costs **ILS 142**. Changes to date or location made after the test date trigger a **45% service charge** of the current test fee.\n- **35-day retake wait:** Examinees must wait at least **35 days** counted from the day after a sitting (eligible again on the **35th day onwards**). Booking sooner invalidates eligibility to sit that date and requires rescheduling.\n- **Score sheet:** Scores appear inside your online **NITE account within 10 days** for free file download; NITE does not email scores. Detailed reporting and reevaluation rules appear in the Scores hub.\n\nThis guide provides general educational guidance, not official Israeli admissions advice — verify university English-exemption levels, practice tests, and FAQs directly on nite.org.il.',
        sourceUrls: [
          'https://www.nite.org.il/other-tests/amirnet/?lang=en',
          'https://www.nite.org.il/other-tests/amirnet/scores/?lang=en',
          'https://www.nite.org.il/other-tests/amirnet/faq/?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much does the AMIRNET English placement test cost?',
        answerEn:
          'NITE’s AMIRNET page lists ILS 315 for regular registration and ILS 142 to change the test date (with a 45% fee charge for changes made after the test date).',
        sourceUrls: ['https://www.nite.org.il/other-tests/amirnet/?lang=en'],
      },
      {
        questionEn: 'When can an examinee retake the AMIRNET test?',
        answerEn:
          'Candidates must wait at least 35 days counted from the day after the previous sitting and may take AMIRNET again on the 35th day onwards.',
        sourceUrls: ['https://www.nite.org.il/other-tests/amirnet/?lang=en'],
      },
    ],
    relatedExamSlugs: ['amirnet', 'pet-israel'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: ['meimad-israel-exam-guide', 'yaelnet-israel-hebrew-exam-guide'],
    sources: [
      { label: 'NITE — AMIRNET Overview & Pricing', url: 'https://www.nite.org.il/other-tests/amirnet/?lang=en' },
      { label: 'NITE — AMIRNET Scores', url: 'https://www.nite.org.il/other-tests/amirnet/scores/?lang=en' },
      { label: 'NITE — AMIRNET FAQ', url: 'https://www.nite.org.il/other-tests/amirnet/faq/?lang=en' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['AMIRNET Israel exam guide', 'NITE English placement test fee 35 days'],
  },

  // ── 3. YAELNET Israel Hebrew Proficiency Exam Guide (Closes unguided ME exam!) ──
  {
    slug: 'yaelnet-israel-hebrew-exam-guide',
    category: 'exam-prep',
    region: 'middle-east',
    audience: 'common',
    titleEn: 'YAELNET Exam Guide (Israel Hebrew Proficiency Test)',
    descriptionEn:
      'NITE YAELNET guide (Israel): computerized Hebrew proficiency test at 4 test centers, ILS 300 fee, 35-day wait & 10-day online score release.',
    readMinutes: 3,
    keyFacts: [
      { label: 'Conducting body', value: 'National Institute for Testing & Evaluation (NITE, Israel)' },
      { label: 'Format & parity', value: 'Computerized version identical in content and question types to pencil-and-paper YAEL' },
      { label: 'Test centers & fee', value: 'Year-round in Haifa, Tel Aviv, Jerusalem & Be’er Sheva; ILS 300 fee (ILS 135 date change)' },
      { label: 'Retakes & results', value: 'Unlimited attempts with 35-day wait (shared with YAEL); scores online within 10 days' },
    ],
    sections: [
      {
        headingEn: 'Year-round test centers, fees, and shared 35-day retake policy',
        bodyEn:
          '**YAELNET** is the computerized Hebrew proficiency test administered by Israel’s **National Institute for Testing & Evaluation (NITE)**, **identical in content and question types** to the former pencil-and-paper **YAEL** test.\n\n- **Test centers & ID rule:** Website registrants test year-round at NITE Test Centers in **Haifa, Tel Aviv, Jerusalem, and Be’er Sheva** (institutions of higher education also periodically administer YAELNET on campus). NITE instructs examinees to register at target universities using the **same identity or passport number** used for YAELNET.\n- **Fees & 35-day rule:** Regular registration is **ILS 300** (**ILS 135** to change the test date; 45% service charge after the test is given). Candidates may test as often as desired with a **minimum 35-day wait** (applicable across two YAELNET sittings, or between YAELNET and YAEL in either direction).\n- **Results:** Scores appear online in your **NITE account within 10 days** for free download and are **not emailed**.\n\nThis guide provides general educational guidance, not official Israeli admissions advice — verify university Hebrew-proficiency requirements and sample questions directly on nite.org.il.',
        sourceUrls: [
          'https://www.nite.org.il/other-tests/yaelnet/?lang=en',
          'https://www.nite.org.il/other-tests/yaelnet/about-the-test/?lang=en',
          'https://www.nite.org.il/other-tests/yaelnet/scores/?lang=en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How does YAELNET differ from the YAEL Hebrew test?',
        answerEn:
          'NITE states that YAELNET is identical in content and question types to the YAEL test; the only difference is that YAELNET is computerized whereas YAEL was pencil-and-paper.',
        sourceUrls: ['https://www.nite.org.il/other-tests/yaelnet/about-the-test/?lang=en'],
      },
      {
        questionEn: 'Where is YAELNET administered year-round?',
        answerEn:
          'Website registrants sit YAELNET year-round at NITE Test Centers in Haifa, Tel Aviv, Jerusalem, and Be’er Sheva.',
        sourceUrls: ['https://www.nite.org.il/other-tests/yaelnet/?lang=en'],
      },
    ],
    relatedExamSlugs: ['yaelnet', 'pet-israel'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: ['meimad-israel-exam-guide', 'amirnet-israel-english-exam-guide'],
    sources: [
      { label: 'NITE — YAELNET Overview & Pricing', url: 'https://www.nite.org.il/other-tests/yaelnet/?lang=en' },
      { label: 'NITE — YAELNET About the Test', url: 'https://www.nite.org.il/other-tests/yaelnet/about-the-test/?lang=en' },
      { label: 'NITE — YAELNET Scores', url: 'https://www.nite.org.il/other-tests/yaelnet/scores/?lang=en' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['YAELNET Israel exam guide', 'NITE Hebrew proficiency test fee centers'],
  },

  // ── 4. OGE (GIA-9) Russia Exam Pathway Guide ──────────────────────────────
  {
    slug: 'oge-russia-exam-guide',
    category: 'exam-prep',
    region: 'russia',
    audience: 'common',
    titleEn: 'OGE (GIA-9) Exam Guide (Russia Grade 9 Attestation)',
    descriptionEn:
      'Russia OGE (GIA-9) guide: Rosobrnadzor statutory Grade 9 State Final Attestation, FIPI preparation materials, official schedule & 10-day processing.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Conducting bodies', value: 'Rosobrnadzor (oversight) & FIPI (specifications and preparation banks)' },
      { label: 'Statutory purpose', value: 'Grade 9 State Final Attestation (GIA-9) against Federal State Educational Standard' },
      { label: 'Exam formats', value: 'Basic State Exam (OGE) with standardized KIM papers, alongside GVE-9 schedule' },
      { label: 'Result timeline', value: '10 calendar days processing + 1 working day approval + 1 day transfer + 1 day announcement' },
    ],
    sections: [
      {
        headingEn: 'How OGE fits into Russia’s GIA-9 State Final Attestation',
        bodyEn:
          'Russia’s **State Final Attestation for basic general education (GIA-9)** evaluates whether students finishing **Grade 9** meet the **Federal State Educational Standard**.\n\n- **Primary exam form (OGE):** Administered primarily as the **Basic State Exam (OGE)** using standardized control and measurement materials (**KIM**), scheduled annually alongside **GVE-9** under Rosobrnadzor’s official **2026 schedule**.\n- **Official preparation bank:** The **Federal Institute of Pedagogical Measurements (FIPI)** hosts official OGE materials and specifications at **fipi.ru/oge**.',
        sourceUrls: [
          'https://obrnadzor.gov.ru/gia/gia-9/',
          'https://obrnadzor.gov.ru/gia/gia-9/kak-uchastvovat-v-gia-9/',
          'https://obrnadzor.gov.ru/gia/gia-9/raspisanie/',
          'https://fipi.ru/oge',
        ],
      },
      {
        headingEn: 'Official processing, approval, and results-release timeline',
        bodyEn:
          'Rosobrnadzor publishes a four-step statutory clock for releasing GIA-9 results:\n\n- **Processing & checking:** Up to **10 calendar days** from the exam.\n- **Approval:** Within **1 working day** following receipt of checked scores.\n- **Transfer to schools & local bodies:** Within **1 working day** after approval.\n- **Official announcement:** Participant review occurs within **1 working day** of transfer (which counts as the official announcement date).\n\nThis guide provides general educational guidance, not official Russian regulatory advice — verify current-year participation procedures, schedules, and progression toward Grade 11 (**EGE**) directly on obrnadzor.gov.ru and fipi.ru.',
        sourceUrls: ['https://obrnadzor.gov.ru/gia/gia-9/rezultaty/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does it take to receive OGE (GIA-9) results?',
        answerEn:
          'Rosobrnadzor lists up to 10 calendar days to process and check papers, plus 1 working day for approval, 1 working day for transfer to schools and local authorities, and 1 working day for participant familiarization.',
        sourceUrls: ['https://obrnadzor.gov.ru/gia/gia-9/rezultaty/'],
      },
      {
        questionEn: 'Where are official OGE preparation materials published?',
        answerEn:
          'Official OGE preparation materials are published by the Federal Institute of Pedagogical Measurements (FIPI) at fipi.ru/oge, while Rosobrnadzor maintains participation rules and schedules at obrnadzor.gov.ru/gia/gia-9/.',
        sourceUrls: ['https://fipi.ru/oge', 'https://obrnadzor.gov.ru/gia/gia-9/'],
      },
    ],
    relatedExamSlugs: ['oge-russia', 'ege-russia'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: ['vseros-russia-olympiad-guide'],
    sources: [
      { label: 'Rosobrnadzor — GIA-9 Overview', url: 'https://obrnadzor.gov.ru/gia/gia-9/' },
      { label: 'Rosobrnadzor — Participation in GIA-9', url: 'https://obrnadzor.gov.ru/gia/gia-9/kak-uchastvovat-v-gia-9/' },
      { label: 'Rosobrnadzor — OGE & GVE-9 Schedule', url: 'https://obrnadzor.gov.ru/gia/gia-9/raspisanie/' },
      { label: 'Rosobrnadzor — GIA-9 Results Timeline', url: 'https://obrnadzor.gov.ru/gia/gia-9/rezultaty/' },
      { label: 'FIPI — OGE Portal', url: 'https://fipi.ru/oge' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['OGE Russia exam guide', 'GIA-9 Rosobrnadzor FIPI Grade 9 schedule'],
  },

  // ── 5. VsOSH All-Russian Olympiad Guide ───────────────────────────────────
  {
    slug: 'vseros-russia-olympiad-guide',
    category: 'exam-prep',
    region: 'russia',
    audience: 'common',
    titleEn: 'All-Russian Olympiad (VsOSH) Guide — Four Stages',
    descriptionEn:
      'Russia All-Russian Olympiad for Schoolchildren (VsOSH) guide: Order No. 678–551 regulations, 4 stages (School, Municipal, Regional, Final) & 2026/27.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Regulatory basis', value: 'Order No. 678 (27 Nov 2020), amended through Order No. 551 (3 Aug 2026)' },
      { label: 'Stages 1 & 2', value: 'School (6.5M+ participants, Grades 4–11 / 5–11) & Municipal (~1.5M, Grades 7–11)' },
      { label: 'Stages 3 & 4', value: 'Regional (100,000+, Grades 9–11) & Final (4,500+ finalists, Grades 9–11)' },
      { label: '2026/27 orders', value: 'Order No. 692 (Regional schedule) & Order No. 845 (Final dates/venues)' },
    ],
    sections: [
      {
        headingEn: 'Four-stage national progression from School to Final rounds',
        bodyEn:
          'The **All-Russian Olympiad for Schoolchildren (VsOSH)** runs across **four sequential academic stages** governed by Ministry Order No. 678 (27 November 2020) as amended through **Order No. 551 (3 August 2026)**.\n\n- **School stage:** The largest opening stage (**6.5 million+ participants** annually), designed for **Grades 5–11** (and **Grades 4–11** for Russian language and mathematics), open to school-enrolled, self-education, and family-education students.\n- **Municipal stage:** Second stage (**~1.5 million participants** annually, **Grades 7–11**) for qualifying School-stage entrants plus prior-year Municipal winners and prize-winners.\n- **Regional stage:** Third stage (**100,000+ participants**, **Grades 9–11**) for qualifying Municipal entrants, prior-year Regional winners/prize-winners, and eligible students at Russian schools abroad and diplomatic-mission schools.\n- **Final stage:** Fourth national stage (**4,500+ finalists**, **Grades 9–11**), admitting Regional qualifiers meeting the Ministry cutoff (or up to one top scorer meeting **at least 50%** of the cutoff if no entrant in a federal subject reaches it) plus prior-year Final winners/prize-winners.',
        sourceUrls: [
          'https://vserosolimp.edsoo.ru/normativka',
          'https://vserosolimp.edsoo.ru/school_way',
          'https://vserosolimp.edsoo.ru/municipal_way',
          'https://vserosolimp.edsoo.ru/region_way',
          'https://vserosolimp.edsoo.ru/zakluchit_way',
        ],
      },
      {
        headingEn: 'Published 2026/27 regulatory orders and official tracking',
        bodyEn:
          'Annual operational calendars are published directly on **vserosolimp.edsoo.ru/normativka**.\n\n- **2026/27 cycle orders:** Includes **Order No. 638 (17 September 2026)** on Central Methodological Commissions, **Order No. 692 (8 October 2026)** setting the 2026/27 Regional-stage schedule, and **Order No. 845 (30 November 2026)** specifying 2026/27 Final-stage dates and venues.\n\nThis guide provides general educational guidance, not official Russian university-admissions advice — verify exact subject dates, regional hosting notices, and university recognition rules directly on vserosolimp.edsoo.ru.',
        sourceUrls: ['https://vserosolimp.edsoo.ru/normativka'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which school grades participate in the four VsOSH stages?',
        answerEn:
          'School stage covers Grades 5–11 (Grades 4–11 in Russian language and mathematics); Municipal stage covers Grades 7–11; Regional and Final stages cover Grades 9–11.',
        sourceUrls: [
          'https://vserosolimp.edsoo.ru/school_way',
          'https://vserosolimp.edsoo.ru/municipal_way',
          'https://vserosolimp.edsoo.ru/region_way',
          'https://vserosolimp.edsoo.ru/zakluchit_way',
        ],
      },
      {
        questionEn: 'Can prior-year winners re-enter the corresponding VsOSH stage directly?',
        answerEn:
          'Yes. Winners and prize-winners from the preceding academic year retain direct eligibility for the Municipal, Regional, or Final stage (respectively) while continuing general school education.',
        sourceUrls: [
          'https://vserosolimp.edsoo.ru/municipal_way',
          'https://vserosolimp.edsoo.ru/region_way',
          'https://vserosolimp.edsoo.ru/zakluchit_way',
        ],
      },
    ],
    relatedExamSlugs: ['vseros-russia', 'ege-russia'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: ['oge-russia-exam-guide'],
    sources: [
      { label: 'VsOSH — Regulatory Documents & 2026/27 Orders', url: 'https://vserosolimp.edsoo.ru/normativka' },
      { label: 'VsOSH — School Stage', url: 'https://vserosolimp.edsoo.ru/school_way' },
      { label: 'VsOSH — Municipal Stage', url: 'https://vserosolimp.edsoo.ru/municipal_way' },
      { label: 'VsOSH — Regional Stage', url: 'https://vserosolimp.edsoo.ru/region_way' },
      { label: 'VsOSH — Final Stage', url: 'https://vserosolimp.edsoo.ru/zakluchit_way' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['VsOSH All-Russian Olympiad guide', 'Russian school olympiad 4 stages 2026 2027'],
  },

  // ── 6. FINRA SIE Exam Pathway Guide (USA) ─────────────────────────────────
  {
    slug: 'finra-sie-usa-exam-guide',
    category: 'exam-prep',
    region: 'usa',
    audience: 'common',
    titleEn: 'FINRA SIE Exam Guide (USA Securities Licensing)',
    descriptionEn:
      'FINRA SIE exam guide (USA): 75 MCQs, 1h45m, passing score 70, USD 100, 4-year validity, no sponsor needed & Jan 19 2027 retake waiting rule.',
    readMinutes: 4,
    keyFacts: [
      { label: 'Eligibility', value: 'Open to anyone aged 18+; no FINRA member-firm sponsorship required' },
      { label: 'Format & passing score', value: '75 multiple-choice questions, 1 hour 45 minutes; scaled passing score 70 (0–100)' },
      { label: 'Fee & result validity', value: 'USD 100 exam fee; results valid for 4 years (10-business-day reschedule notice)' },
      { label: 'Jan 19, 2027 rule change', value: 'Retake waits drop from 30/30/180 days to 15/15/60 days (FINRA Rule 1210)' },
    ],
    sections: [
      {
        headingEn: 'Who can sit the SIE, exam structure, and Series 7 pairing',
        bodyEn:
          'FINRA’s **Securities Industry Essentials (SIE)** Exam evaluates foundational U.S. securities-industry knowledge—products and risks, market structure, regulatory agencies, and prohibited practices.\n\n- **Open self-enrollment (no sponsor needed):** Anyone **aged 18 or older**—including college students and career switchers—may self-enroll directly, paying **USD 100** (credit card, ACH, or voucher) and testing either at a **Prometric center** or **online**.\n- **Format & scoring:** **75 multiple-choice questions** in **1 hour and 45 minutes**; a statistically scaled score of **70** (on a 0–100 scale) is required to pass.\n- **Not standalone registration:** Passing the SIE alone does **not** register you with a FINRA member firm. Registration requires also passing a firm-sponsored qualification exam (such as **Series 7**); the two exams may be passed in either order or even on the same day at Prometric (as separate sessions).',
        sourceUrls: [
          'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
          'https://www.finra.org/registration-exams-ce/qualification-exams/sie-and-exam-restructuring-faq',
          'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam/for-students',
        ],
      },
      {
        headingEn: 'Four-year validity, cancellation rules, and January 19, 2027 retake update',
        bodyEn:
          'Plan retakes and scheduling carefully around FINRA’s published policies.\n\n- **Four-year validity:** SIE results stay **valid for four years**.\n- **Retake waiting periods (changing Jan 19, 2027):** Current waiting periods are **30 days** after the first and second unsuccessful attempts and **180 days** after the third (and subsequent) attempts. Under **FINRA Rule 1210** (Regulatory Notice 26-18), effective **January 19, 2027**, waiting periods drop to **15 days** after the first and second unsuccessful attempts and **60 days** after the third.\n- **Cancellation / rescheduling:** Appointments must be changed or cancelled **at least 10 business days in advance** to avoid fees; FINRA has **no hardship refund policy**.\n\nThis guide provides general educational guidance, not U.S. securities-licensing or legal advice — verify enrollment instructions, Windows browser notes, and Rule 1210 updates directly on finra.org.',
        sourceUrls: [
          'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
          'https://www.finra.org/registration-exams-ce/qualification-exams/sie-and-exam-restructuring-faq',
          'https://www.finra.org/registration-exams-ce/qualification-exams/cancellation-policy',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long are FINRA SIE exam results valid?',
        answerEn:
          'FINRA states that SIE exam results are valid for four years, though passing the SIE alone does not qualify an individual for firm registration without a corresponding qualification exam (such as Series 7).',
        sourceUrls: ['https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam'],
      },
      {
        questionEn: 'How are FINRA retake waiting periods changing in January 2027?',
        answerEn:
          'Effective January 19, 2027 under FINRA Rule 1210 (Regulatory Notice 26-18), retake waiting periods drop from 30 days to 15 days after the first and second unsuccessful attempts, and from 180 days to 60 days after the third (confirm subsequent-attempt rules in Notice 26-18).',
        sourceUrls: ['https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam'],
      },
    ],
    relatedExamSlugs: ['finra-sie-usa'],
    relatedCollegeSlugs: [],
    relatedGuideSlugs: [],
    sources: [
      { label: 'FINRA — SIE Exam Overview', url: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam' },
      { label: 'FINRA — SIE & Restructuring FAQ', url: 'https://www.finra.org/registration-exams-ce/qualification-exams/sie-and-exam-restructuring-faq' },
      { label: 'FINRA — SIE for Students', url: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam/for-students' },
      { label: 'FINRA — Reschedule & Cancellation Policy', url: 'https://www.finra.org/registration-exams-ce/qualification-exams/cancellation-policy' },
    ],
    lastVerified: '2026-12-22',
    keywords: ['FINRA SIE exam guide', 'Securities Industry Essentials USD 100 4 years Jan 2027'],
  },
];
