import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 11B (2026-12-07) — India same-region 0.37–0.39 overlap differentiation (9 guides).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE11B_INDIA_PATCHES: Record<string, GuideDifferentiationPatch> = {

  'rrb-alp-exam-guide': {
    descriptionEn:
      'Indian Railways RRB ALP recruitment guide: Matriculation + NCVT/SCVT ITI or engineering diploma eligibility, CBT-1 screening, CBT-2 Part A + qualifying Trade Part B, RDSO CBAT T-scores, and A-1 vision.',
    sections: [
      {
        headingEn: 'Safety-category Assistant Loco Pilot (ALP) footplate recruitment in Indian Railways',
        bodyEn:
          'Issued under Centralized Employment Notifications (CEN) by the Ministry of Railways, the RRB Assistant Loco Pilot (ALP) recruitment selects footplate technical crew who assist Loco Pilots in operating electric and diesel traction, monitoring cab signalling, and inspecting rolling-stock safety.\n\nUnlike non-technical clerical (RRB NTPC) or Level-1 track recruitment, ALP combines engineering/trade testing with mandatory RDSO psychometric aptitude batteries and Indian Railways’ highest visual-acuity category (A-1) — confirm zone-wise railway vacancies in the active CEN on rrcb.gov.in.',
      },
      {
        headingEn: 'Railway Recruitment Control Board (RRCB) and regional RRB zones',
        bodyEn:
          'Policy coordination rests with the Railway Recruitment Control Board (rrcb.gov.in), while candidate applications, zone selection, CBT scheduling, answer-key objections, and provisional panels run through the unified RRB portal (rrb.indianrailways.gov.in) and the 21 regional Railway Recruitment Board websites.\n\nCandidates normally select one participating RRB / Railway Zone per CEN cycle — rely solely on official RRB notifications rather than third-party vacancy rumours.',
      },
      {
        headingEn: 'Matriculation + NCVT/SCVT ITI trades, Act Apprenticeships & engineering diplomas',
        bodyEn:
          'Technical eligibility requires Matriculation / SSLC plus an NCVT/SCVT-recognised ITI certificate (or completed Course Completed Act Apprenticeship) in CEN-listed trades — such as Fitter, Electrician, Instrument Mechanic, Millwright/Maintenance Mechanic, Mechanic (Radio & TV / Electronics / Motor Vehicle / Diesel), Wireman, Tractor Mechanic, Armature & Coil Winder, Refrigeration & AC Mechanic — OR a three-year Engineering Diploma / degree in Mechanical, Electrical, Electronics, or Automobile streams as specified in the CEN Annexure.\n\nPurely civil-engineering or computer-science credentials without a listed ALP trade/stream are generally ineligible, and A-1 medical fitness forbids lasik/corneal surgery or colour-vision defects — verify every trade row, age window, and medical clause in the official CEN PDF.',
        bullets: [
          'Matriculation/SSLC + NCVT/SCVT ITI or Act Apprenticeship in notified traction/electrical/mechanical trades',
          'Or 3-year Engineering Diploma / B.E./B.Tech in Mechanical, Electrical, Electronics, or Automobile combinations per CEN',
          'Strict Indian Railway Medical Manual A-1 visual acuity (6/6 without glasses, fogging, colour & night vision)',
          'Verify age limits, OBC/SC/ST/ExSM relaxations, and CBT fee-refund rules on rrb.indianrailways.gov.in',
        ],
      },
      {
        headingEn: 'Five-stage pipeline: CBT-1, CBT-2 (Part A + Qualifying Trade Part B), RDSO CBAT, DV & A-1 Medical',
        bodyEn:
          'Selection advances sequentially across five gates. **First Stage CBT (CBT-1)** screens candidates across Mathematics, General Intelligence & Reasoning, General Science, and General Awareness on current affairs. Shortlisted candidates sit **Second Stage CBT (CBT-2)** in one sitting split into **Part A** (Mathematics, Reasoning, Basic Science & Engineering drawing/units/IT literacy, and Current Affairs — counted toward merit) and **Part B** (DGT-syllabus qualifying trade paper; failing Part B’s qualifying mark disqualifies the candidate regardless of Part A score).\n\nQualifiers then take the **Computer-Based Aptitude Test (CBAT)** — psychometric test batteries (memory, depth perception, concentration, perceptual speed, following directions) requiring a minimum T-score per battery with zero negative marking on CBAT — before composite Part A + CBAT merit shortlisting for Document Verification and Railway Hospital A-1 Medical Examination.',
        bullets: [
          'CBT-1: zone-wise shortlisting gate with negative marking on objective questions',
          'CBT-2 Part A (merit-counting Basic Science & Engineering + aptitude) + Part B (mandatory DGT trade qualifier)',
          'CBAT: RDSO psychometric batteries requiring minimum qualifying T-scores in every battery (no negative marking)',
          'Final panel: weighted CBT-2 Part A + CBAT composite followed by Document Verification & A-1 Railway Medical',
        ],
      },
      {
        headingEn: 'Balancing Basic Science & Engineering, DGT trade theory, and CBAT drills',
        bodyEn:
          'Split study time across three distinct pillars: speed and negative-marking control for CBT-1 and CBT-2 Part A (especially engineering drawing projections, levers/machines, occupational safety, and basic electricity), DGT/NCVT trade textbook mastery so Part B’s qualifying bar is cleared comfortably, and timed RDSO-pattern psychometric drills ahead of CBAT.\n\nSchedule a preliminary ophthalmic check against CEN A-1 vision rules early, and ignore any agent claiming paid railway appointments — RRB panels are strictly merit-generated.',
        bullets: [
          'Master CBT-2 Part A’s Basic Science & Engineering syllabus (drawing, units, mass/density, heat, electricity)',
          'Revise DGT syllabus theory for your chosen CBT-2 Part B trade paper',
          'Practise perceptual-speed, memory, and spatial-orientation batteries for CBAT',
          'Check unaided 6/6 vision and colour-vision criteria against the CEN medical annexure before applying',
        ],
      },
      {
        headingEn: 'Checking the live CEN PDF on rrcb.gov.in and rrb.indianrailways.gov.in',
        bodyEn:
          'Every recruitment cycle updates zone-wise ALP vacancies, normalized scoring formulas, CBT-1 to CBT-2 shortlisting multiples (commonly 15x), CBT-2 to CBAT multiples (commonly 8x), Part A/CBAT merit weights (such as 70:30), and bank-account fee-refund rules after appearing in CBT-1.\n\nRules change frequently — verify eligible ITI/diploma trades, age cut-off dates, negative-marking fractions, CBAT T-score rules, and A-1 medical norms directly in the current official CEN on rrcb.gov.in and rrb.indianrailways.gov.in before acting.',
        bullets: [
          'Annexure-listed NCVT/SCVT ITI trades and eligible engineering diploma/degree combinations',
          'Zone-wise vacancy tables, age cut-off dates, and CBT-1 attendance fee-refund terms',
          'Exact CBT-1 / CBT-2 question tables, Part B qualifying percentage, and 70:30 Part A + CBAT weighting',
          'A-1 medical & vision exclusions (including refractive-surgery rules) in the official CEN',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which technical qualifications make a candidate eligible for RRB ALP?',
        answerEn:
          'Candidates generally require Matriculation/SSLC plus an NCVT/SCVT ITI (or Act Apprenticeship) in a CEN-listed trade, or a recognized 3-year Diploma / Engineering Degree in Mechanical, Electrical, Electronics, or Automobile streams — verify the exact trade matrix in the live CEN on rrb.indianrailways.gov.in.',
      },
      {
        questionEn: 'How does the RDSO Computer-Based Aptitude Test (CBAT) work in ALP selection?',
        answerEn:
          'Delivered in English and Hindi without negative marking after CBT-2, CBAT administers multiple psychometric test batteries; candidates must clear the minimum T-score in every battery independently to remain in the composite ALP merit calculation.',
      },
      {
        questionEn: 'Why can a high CBT-2 Part A score still fail if Part B is neglected?',
        answerEn:
          'CBT-2 Part B tests DGT-aligned trade knowledge and acts as a mandatory qualifying gate — falling below Part B’s qualifying mark eliminates the candidate even with a top Part A score (confirm exact percentages in the official CEN).',
      },
      {
        questionEn: 'What does Indian Railways’ A-1 medical category require for Assistant Loco Pilots?',
        answerEn:
          'A-1 is Indian Railways’ strictest footplate medical standard, assessing physical fitness alongside unaided distant/near visual acuity, colour vision, binocular vision, field of vision, night vision, and mesopic vision — verify current exclusions in the CEN PDF.',
      },
      {
        questionEn: 'Where are official RRB ALP zone vacancies, fees, and admit cards released?',
        answerEn:
          'Exclusively on rrcb.gov.in, rrb.indianrailways.gov.in, and the 21 regional RRB portals; vacancies, age cut-offs, and fee-refund rules vary by CEN cycle.',
      },
    ],
  },
};
