import type { GuideDifferentiationPatch } from './wave5b-differentiation-russia-me';

/**
 * Wave 12B (2026-12-07) — Russia & CIS (14 guides) + Middle East (13 guides)
 * same-region 0.35–0.37 overlap clearance (< 0.340 target).
 * Strictly preserves `lastVerified`, Tier-1 `sources`, `sourceUrls`, `audience` tags,
 * and stable `#anchor` IDs while stamping `contentUpdated: '2026-12-07'`.
 */
export const WAVE12B_RUSSIA_ME_PATCHES: Record<string, GuideDifferentiationPatch> = {
  // ── Russia & CIS (14 guides) ──────────────────────────────────────────────
  'armenia-university-admission-intakes-and-credential-evaluation': {
    descriptionEn:
      'Armenian university intake cycles (September matriculation vs February entry), Hague Apostille and consular transcript legalisation via mfa.am, credential equivalency, and ysmu.am / ielts.org verification.',
    sections: [
      {
        headingEn: 'Central educational oversight and institutional dossier review in Armenia',
        bodyEn:
          'Foreign nationals seeking degree admission in the Republic of Armenia submit academic dossiers either through institutional international-student registrars — such as Yerevan State Medical University (ysmu.am/en/) — or via ministry-coordinated foreign-applicant screening channels. Evaluators verify secondary-school completion certificates or prior bachelor parchments, passport bio-data validity, and subject-grade prerequisites tailored to the target chair.\n\nClassroom delivery in Yerevan spans Eastern Armenian, Russian, and English streams. English-stream faculties specify proficiency evidence or science placement sittings, whereas Armenian- and Russian-stream chairs assess fluency or route newcomers into preparatory language semesters; confirm exact departmental rules directly on ysmu.am/en/ and mfa.am/en/.',
        sourceUrls: ['https://www.mfa.am/en/', 'https://ysmu.am/en/'],
      },
      {
        headingEn: 'September primary matriculation versus selective February spring cohorts',
        bodyEn:
          'Armenia’s academic calendar anchors around its September autumn semester, when the broadest roster of undergraduate, specialist, and postgraduate chairs opens foreign-applicant seats. Document collection, sworn translation, and equivalency review cluster across late spring and summer ahead of autumn orientation.\n\nSelected faculties and foundation tracks additionally publish a secondary February spring intake, allowing mid-year commencement for eligible cohorts. Because spring seat availability and departmental cut-off dates are restricted to designated faculties, work backward from the exact calendar posted on ysmu.am/en/ and build buffer weeks for cross-border document authentication.',
        sourceUrls: ['https://ysmu.am/en/'],
      },
      {
        headingEn: 'Hague Apostille, consular legalisation, and Armenian equivalency appraisal',
        bodyEn:
          'Before an Armenian registrar issues final matriculation clearance, overseas school-leaving certificates and academic transcripts undergo national credential recognition to verify comparability against Armenian educational standards. Depending on whether the issuing jurisdiction participates in the 1961 Hague Apostille Convention, records require either an apostille stamp from the home competent authority or bilateral consular legalisation routed via diplomatic missions (mfa.am/en/).\n\nAuthenticated originals and grade annexes must then be rendered into Armenian through notarised translation so national recognition reviewers can audit credit hours, grading scales, and graduation entitlement.',
        bullets: [
          'Secure Hague Apostille certification or diplomatic consular legalisation (mfa.am/en/) on original diplomas and mark sheets',
          'Commission notarised Eastern Armenian translations of both the graduation parchment and full subject-grade supplement',
          'Lodge the authenticated packet for Armenian national credential equivalency review ahead of faculty registration',
          'Confirm country-specific legalisation treaties directly via the Ministry of Foreign Affairs of Armenia (mfa.am/en/)',
        ],
        sourceUrls: ['https://www.mfa.am/en/', 'https://ysmu.am/en/'],
      },
      {
        headingEn: 'English TRF verification and Armenian entry-clearance coordination',
        bodyEn:
          'English-delivered degree tracks regularly request an IELTS Academic Test Report Form (ielts.org) — where the IELTS partners recommend a two-year maximum result age — or an institutional language/science assessment set by the receiving faculty. Armenian- and Russian-delivered tracks evaluate language readiness via oral interviews or preparatory-year finals.\n\nFollowing formal admission confirmation, the host registrar transmits supporting enrolment paperwork for Armenian student entry-visa or e-visa processing and post-arrival temporary residence registration. This guide provides general educational information, not legal, immigration, or credential-licensing advice — verify current consular and recognition procedures directly on mfa.am/en/ and ysmu.am/en/.',
        sourceUrls: ['https://www.mfa.am/en/', 'https://ysmu.am/en/', 'https://www.ielts.org/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Do Armenian universities open both September and February admission intakes?',
        answerEn:
          'September serves as Armenia’s principal academic intake across faculties, while a subset of institutions and preparatory streams also open a February spring cohort. Check programme-specific opening and closing dates directly on the institution’s official portal such as ysmu.am/en/.',
        sourceUrls: ['https://ysmu.am/en/'],
      },
      {
        questionEn: 'What authentication steps apply to foreign diplomas entering Armenia?',
        answerEn:
          'Overseas secondary certificates and university transcripts typically require Hague Apostille stamping or consular legalisation (mfa.am/en/), notarised Armenian translation, and national credential-equivalency appraisal before final university matriculation.',
        sourceUrls: ['https://www.mfa.am/en/'],
      },
      {
        questionEn: 'Which instructional languages and proficiency proofs are used at Armenian faculties?',
        answerEn:
          'Courses run in Eastern Armenian, Russian, or English depending on the faculty. English-stream programmes commonly verify IELTS Academic scores (ielts.org) or institutional placement exams, whereas Armenian- and Russian-stream chairs test target-language readiness.',
        sourceUrls: ['https://ysmu.am/en/', 'https://www.ielts.org/'],
      },
      {
        questionEn: 'Why should applicants start Armenian credential evaluation weeks ahead of intake deadlines?',
        answerEn:
          'Securing home-country apostille or consular stamps, completing notarised Armenian translations, and clearing national equivalency review each add processing time; verify current diplomatic and registrar lead times on mfa.am/en/ and ysmu.am/en/.',
        sourceUrls: ['https://www.mfa.am/en/', 'https://ysmu.am/en/'],
      },
    ],
  },

  'studying-psychology-in-russia-and-cis-degree-structure': {
    descriptionEn:
      'Psychology higher-education architectures in Russia and Kazakhstan/CIS — Bakalavriat, Magistratura, and single-tier Clinical Psychology Spetsialitet tracks, psychodiagnostic practicums, and studyinrussia.ru / farabi.university checks.',
    sections: [
      {
        headingEn: 'Bakalavriat, Magistratura, and single-tier Spetsialitet psychology tracks',
        bodyEn:
          'Behavioural and psychological sciences across Russian federal universities (studyinrussia.ru/en/) and Central Asian national institutions such as Al-Farabi Kazakh National University (farabi.university) sit within dedicated Faculties of Psychology or broader Philosophy, Pedagogy, and Social-Science schools. Matriculating cohorts declare an educational direction code at entry, locking in foundational neuroanatomy, experimental psychophysics, and statistical psychometrics from Year 1.\n\nTwo structural models operate side by side: a two-tier Bakalavriat (bachelor) plus Magistratura (master) sequence used across Kazakhstan and general Russian chairs, and a continuous multi-year Russian Spetsialitet diploma retained for clinical, forensic, and service-psychology profiles. Audit exact qualification codes and credit totals on studyinrussia.ru/en/ and farabi.university.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Experimental, organisational, pedagogical, and clinical psychology profiles',
        bodyEn:
          'General and experimental profiles train undergraduates in cognitive processes, developmental lifespan research, personality psychometrics, mathematical data analysis, and laboratory research design. Applied profiles branch into organisational/HR diagnostics, pedagogical and child counselling, and social-communication research.\n\nClinical psychology (klinicheskaya psikhologiya) forms a separate health-adjacent specialization incorporating pathopsychology, neuropsychological rehabilitation, psychosomatics, and supervised psychiatric or neurological clinic practicums. Because statutory titles such as clinical psychologist, psychotherapist, or licensed counsellor are governed by national health and professional boards, never assume automatic cross-border licensure; this guide provides general educational information, not legal or professional-licensing advice — verify practice statutes with the competent regulator where you intend to work.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Linguistic fluency for verbal psychodiagnostics and Podfak preparation',
        bodyEn:
          'Administering standardized verbal test batteries, conducting diagnostic client interviews, and interpreting qualitative case protocols demand advanced command of the classroom and clinic tongue. While selected master cohorts and international faculties at institutions like Al-Farabi KazNU (farabi.university) or major Russian campuses publish English-delivered tracks, undergraduate clinical and pedagogical chairs run predominantly in Russian or the host republic’s state tongue.\n\nCandidates entering Russian- or Kazakh-delivered cohorts without certified fluency typically spend an initial academic year in a preparatory faculty (podgotovitelny fakultet), mastering academic syntax, biology, and social-science terminology ahead of Year-1 matriculation.',
        bullets: [
          'Verify on studyinrussia.ru/en/ or farabi.university whether lectures and clinic practicums run in Russian, Kazakh, or English',
          'Factor in a 9-to-12-month preparatory faculty (podfak) year when targeting Russian- or national-medium psychology chairs',
          'Inspect clinical Spetsialitet syllabi for mandatory hospital pathopsychology and neuropsychology practicum hours',
          'Check Magistratura prerequisite credits if transitioning from a non-psychology undergraduate discipline',
        ],
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Rossotrudnichestvo quota selection versus direct faculty contract entry',
        bodyEn:
          'Foreign citizens targeting Russian state psychology faculties can compete for state-funded tuition places via the Rossotrudnichestvo selection portal (education-in-russia.com) or lodge fee-paying contract dossiers directly with university international admissions offices listed on studyinrussia.ru/en/ (and directly on farabi.university for Almaty cohorts). Entrance screening commonly pairs biology, mathematics, or social-studies assessments with language verification.\n\nConsult only primary ".ru" and ".university" admissions bulletins for active intake windows and fee schedules, and reject any intermediary claiming assured seats or scholarship awards.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Are English-delivered psychology degrees available in Russia and Kazakhstan?',
        answerEn:
          'Selected universities — particularly at Magistratura level and at internationalized campuses such as Al-Farabi Kazakh National University (farabi.university) or major Russian research institutions (studyinrussia.ru/en/) — run English-medium cohorts, though most clinical tracks require Russian or the host state tongue.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        questionEn: 'How does Russia’s Clinical Psychology Spetsialitet differ from a Bakalavriat track?',
        answerEn:
          'A Bakalavriat degree covers foundational cognitive, developmental, and social psychology ahead of optional Magistratura specialization, whereas Russia’s single-tier Clinical Psychology Spetsialitet integrates extended neuropsychological, pathopsychological, and supervised healthcare-clinic practicums; confirm exact syllabi on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Why is preparatory language training emphasized for psychology applicants?',
        answerEn:
          'Psychodiagnostic interviewing, normed verbal questionnaires, and seminar case discussions require nuanced linguistic comprehension, so non-fluent entrants into Russian- or Kazakh-taught tracks normally complete a preparatory faculty year first.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        questionEn: 'Does a Russian or CIS psychology diploma automatically license clinical practice abroad?',
        answerEn:
          'No — clinical counselling and psychological practice titles are regulated independently by each jurisdiction’s statutory health or psychology board. Verify supervised-hour and exam conversion rules directly with your target country’s licensing authority.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Where do foreign applicants submit Russian state-quota psychology applications?',
        answerEn:
          'Russian government-quota candidates register through the official state portal education-in-russia.com, whereas fee-paying contract applicants and Kazakh applicants apply directly via institutional registrars referenced on studyinrussia.ru/en/ and farabi.university.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
    ],
  },

  'ballet-and-dance-training-in-russia-cis': {
    descriptionEn:
      'Classical ballet academies and university choreography degrees in Russia and Kazakhstan/CIS — juvenile conservatory vs tertiary pedagogy tracks, barre/allegro jury auditions, and education-in-russia.com verification.',
    sections: [
      {
        headingEn: 'Vocational choreographic academies versus tertiary pedagogy and staging chairs',
        bodyEn:
          'Classical ballet and concert dance education across the Russian Federation (studyinrussia.ru/en/) and CIS arts faculties — including choreographic and cultural chairs at institutions such as Al-Farabi Kazakh National University (farabi.university) — bifurcates into two distinct institutional forms. Specialized vocational choreographic schools (khoreograficheskie uchilishcha) train young dancers full-time in Vaganova-rooted classical technique alongside general school subjects over multi-year conservatory cycles.\n\nBy contrast, higher-education institutes of culture, conservatory faculties, and university arts departments enrol post-secondary applicants into Bakalavriat and Magistratura diplomas in ballet pedagogy, choreographic staging (balletmeister studies), folk-character repertoire, and dance history. Match your age and prior conservatory hours against the exact tier published on studyinrussia.ru/en/ before preparing an audition dossier.',
        bullets: [
          'Vocational choreographic academies: multi-year classical ballet conservatory training commencing in juvenile cohorts',
          'Tertiary Bakalavriat and Magistratura chairs: choreographic staging, rehearsal pedagogy, and dance scholarship',
          'Short-term masterclasses and summer ballet intensives: non-degree studio fellowships hosted by individual academies',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Entry-age brackets and anatomical-kinesthetic screening criteria',
        bodyEn:
          'Vocational classical ballet conservatories enforce strict chronological entry brackets tied to skeletal maturation and progressive pointe/partnering technique, whereas adult university choreography and pedagogy chairs require completed secondary education plus documented prior studio training.\n\nJury panels routinely pair artistic screening with anatomical and physiological checks assessing hip turnout, plantar instep arch, Achilles and hamstring pliability, spinal alignment, elevation ballon, and rhythmic phrasing. Because physical benchmarks and medical-clearance forms are set independently by each academy’s artistic commission, inspect official prospectus notices directly via studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Studio barre, centre adagio/allegro, and video pre-screening juries',
        bodyEn:
          'Selection hinges on practical creative trials conducted before a choreographic commission. Studio rounds normally progress through classical barre exercises, centre adagio, pirouettes, petit and grand allegro combinations, pointe or male virtuosic variations, and — for future balletmeisters — original choreographic etude staging and musical-score analysis.\n\nSeveral academies permit overseas candidates to upload unedited full-body studio video reels (shot in regulation practice attire following exact camera-framing rules) as a Round-1 filter prior to on-site stage finals, while others mandate live studio attendance for every round. Confirm annual jury dates and video specifications on the academy’s official website.',
        bullets: [
          'Classical barre sequences and centre adagio/allegro combinations observed by a conservatory jury',
          'Prepared classical repertoire variation or original choreographic staging etude (for balletmeister tracks)',
          'Anatomical turnout, extension, rhythmic ear, and partnering coordination appraisal',
          'Unedited Round-1 video reel upload where explicitly authorised by the host academy’s foreign-admissions office',
        ],
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Russian studio terminology, theoretical coursework, and quota channels',
        bodyEn:
          'While studio coaching relies on French-derived classical ballet vocabulary and physical demonstration, degree-level lectures in musicology, libretto dramaturgy, anatomical biomechanics, and pedagogy run predominantly in Russian (or Kazakh/Russian in Kazakhstan). Non-Russian speakers entering tertiary dance faculties frequently complete a preparatory Russian year first.\n\nApplicants targeting Russian state-funded artistic quota seats register via Rossotrudnichestvo’s portal (education-in-russia.com) alongside creative-trial uploads, whereas fee-paying trainees contract directly with the host conservatory’s foreign-student department (studyinrussia.ru/en/, farabi.university).',
        bullets: [
          'Verify Russian or host-language fluency thresholds for musicology, biomechanics, and dance-pedagogy lectures',
          'Check whether a preparatory Russian year precedes Year-1 choreography coursework',
          'Prepare apostilled or consular-legalised academic transcripts alongside orthopaedic/cardiac fitness certificates',
          'Submit quota applications via education-in-russia.com or direct contract files to the academy registrar',
        ],
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Rehearsal conditioning timelines and official verification',
        bodyEn:
          'Schedule variation coaching, medical fitness clearances, and video filming several months ahead of creative-trial windows, leaving calendar slack for visa-invitation issuance after jury results. Artistic commissions rank candidates strictly on studio execution — reject any recruiter claiming paid seat reservations or assured stipends.\n\nThis guide provides general educational information, not legal, immigration, or medical advice — verify current audition statutes, age brackets, and entry-visa steps directly on education-in-russia.com, studyinrussia.ru/en/, and farabi.university.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do entry-age rules differ between ballet academies and university choreography degrees?',
        answerEn:
          'Vocational classical ballet conservatories admit school-age trainees into multi-year performance diplomas under strict age brackets, whereas university Bakalavriat and Magistratura chairs in choreography and ballet pedagogy admit secondary-school graduates and experienced dancers; verify exact age rules on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'What exercises are evaluated during a Russian or CIS ballet jury examination?',
        answerEn:
          'Panels typically evaluate classical barre work, centre adagio and allegro combinations, musicality, anatomical turnout/flexibility, and either a solo repertoire variation or an original staging etude for choreography candidates.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Do choreographic schools allow overseas applicants to audition by video reel?',
        answerEn:
          'Selected conservatories use unedited video reels as an initial foreign-applicant filter before live stage finals, while others require on-campus attendance for all rounds; check active rules directly with the host academy.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Is Russian fluency required for tertiary ballet pedagogy and choreography degrees?',
        answerEn:
          'Studio rehearsals combine physical demonstration with classical ballet terms, but degree seminars in dance history, music analysis, anatomy, and teaching methodology are taught in Russian (or local CIS languages), often requiring prior preparatory-year study.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        questionEn: 'Can foreign dancers compete for Russian government tuition quotas in choreography?',
        answerEn:
          'Yes — eligible foreign nationals apply through the official Rossotrudnichestvo portal education-in-russia.com and must also pass the receiving conservatory’s creative studio trials; direct fee-paying contracts remain an alternative.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
    ],
  },

  'fine-and-applied-arts-portfolio-russia-cis': {
    descriptionEn:
      'Fine-art ateliers, monumental painting, restoration, and industrial/graphic design portfolios in Russia and CIS — plaster-cast chiaroscuro, proctored easel exams, and education-in-russia.com / studyinrussia.ru checks.',
    sections: [
      {
        headingEn: 'Academic easel ateliers, conservation workshops, and industrial design chairs',
        bodyEn:
          'Visual-arts higher education in the Russian Federation (studyinrussia.ru/en/) and CIS university faculties (including design and cultural departments at campuses such as Al-Farabi Kazakh National University, farabi.university) separates fine-art ateliers from applied-design studios at entry. Fine-art Spetsialitet and Bakalavriat chairs cover easel and monumental painting, figurative sculpture, etching/lithography printmaking, and easel/architectural artefact restoration.\n\nApplied-arts departments train industrial product designers, graphic and typography communicators, textile/ceramic artisans, and environmental-interior spatial planners. Because admission juries tailor studio exam tasks to the exact chair code selected, inspect programme durations and workshop tracks on studyinrussia.ru/en/ and farabi.university before assembling plates.',
        bullets: [
          'Academic fine arts: easel/monumental painting, figurative sculpture, printmaking graphics, and easel/heritage restoration',
          'Industrial and communication design: typography, branding graphics, product ergonomics, and interior environments',
          'Decorative-applied crafts: architectural ceramics, artistic metalwork, glass, and textile weaving',
          'Stage scenography and book-illustration chairs requiring narrative storyboard sequences',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
      {
        headingEn: 'Structuring an academic portfolio: observational graphite and chromatic studies',
        bodyEn:
          'Russian and CIS visual-arts commissions place heavy diagnostic weight on classical observational draughtsmanship rather than purely conceptual mood-boards. Strong fine-art folders showcase tonal graphite or charcoal renderings of antique plaster-cast heads, live portrait sitters, contrapposto life figures, anatomical écorché studies, and multi-texture drapery still-lifes demonstrating volumetric construction and linear perspective.\n\nComplement observational drawings with oil, tempera, watercolour, or gouache colour-harmony studies alongside original thematic compositions, maquette photographs, or typographic/CAD sheets aligned to your chosen chair. Adhere strictly to the host institute’s published plate count, sheet dimensions, and mounting brief.',
        bullets: [
          'Tonal graphite/charcoal constructive drawings: antique plaster casts, anatomical portraits, and life-figure studies',
          'Chromatic easel studies in oil, tempera, gouache, or watercolour demonstrating light-temperature control',
          'Thematic multi-figure or spatial compositions tailored to your declared atelier',
          'Industrial, graphic, or interior project boards (orthographic projections, maquettes, vector layouts) for design chairs',
          'Observational field sketchbooks showing iterative compositional thumbnails when requested by the brief',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Proctored multi-hour easel drawing, painting, and composition entrance exams',
        bodyEn:
          'Portfolio clearance alone rarely completes fine-art selection: most state art institutes administer proctored, multi-session studio entrance examinations (tvorcheskie ispytaniya). Candidates work at studio easels over timed sittings to execute a constructive graphite drawing from a live model or plaster cast, a still-life painting study, and an original prompt-driven composition (or technical drafting/project board for applied design).\n\nProctored easel sittings verify authentic hand-eye proportioning and tonal control independently of submitted folders. Confirm whether overseas entrants sit remote proctored rounds or must attend Moscow, Saint Petersburg, or Almaty studios in person, and check permitted paper formats and pigments on the academy’s official site.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Colour-accurate digital reproduction, physical folios, and consular lead times',
        bodyEn:
          'Where electronic pre-screening applies, photograph easel works under even, glare-free lighting with neutral colour balance, crop out background clutter, and caption every image with title, year, substrate dimensions (in centimetres), and medium (for example, graphite on paper or oil on canvas) inside the exact PDF or image resolution caps prescribed by the chair.\n\nIf on-campus easel exams and physical folio inspection are compulsory, align air travel, paper-stretching supplies, and apostilled/translated school diploma packets months ahead of summer creative-trial calendars.',
        bullets: [
          'Audit exact plate counts, sheet sizes (A2/A3), and medium rules on the faculty’s official admissions bulletin',
          'Capture glare-free, colour-neutral digital reproductions captioned with dimensions, date, and technique',
          'Comply strictly with portal megabyte limits and PDF/JPEG file-naming schemas',
          'Verify remote-proctoring availability versus compulsory in-person studio attendance well before summer sittings',
          'Complete transcript apostille/consular legalisation and visa-invitation steps parallel to portfolio assembly',
        ],
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Art-history seminars in Russian, Rossotrudnichestvo quotas, and official portals',
        bodyEn:
          'Although atelier critiques centre on visual work, mandatory degree lectures in art historiography, iconographic analysis, perspective geometry, and pigment chemistry are normally delivered in Russian (or Kazakh/Russian in Kazakhstan), making a preparatory Russian faculty year standard for non-fluent entrants.\n\nForeign applicants may seek Russian state-quota places via education-in-russia.com (pairing dossier screening with academy creative trials) or apply on direct tuition contracts via institutional portals listed on studyinrussia.ru/en/ and farabi.university. Reject any commercial agent claiming assured studio admission. This guide provides general educational information, not legal, immigration, or financial advice — verify active briefs and deadlines directly on education-in-russia.com, studyinrussia.ru/en/, and farabi.university.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Russian and CIS art juries emphasize plaster-cast and life drawing in portfolios?',
        answerEn:
          'Academic ateliers assess volumetric construction, anatomical proportion, perspective geometry, and chiaroscuro tonal modelling through observational graphite studies of plaster casts, still-lifes, and live sitters alongside colour and composition plates.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Must visual-arts applicants sit supervised studio exams after passing portfolio review?',
        answerEn:
          'Yes at most state art academies and university design chairs: shortlisted candidates complete timed, proctored easel sittings in drawing, painting, and thematic or design composition to demonstrate unassisted studio proficiency.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'How should artworks be captioned for digital pre-screening uploads?',
        answerEn:
          'Shoot evenly lit, colour-accurate images and label every plate with title, completion year, physical dimensions in centimetres, and exact medium according to the file-size and PDF rules on the institution’s official portal.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Is a Russian preparatory year useful before starting a fine-arts or design degree?',
        answerEn:
          'Yes when entering Russian-medium ateliers, because art history, aesthetics, materials chemistry, and diploma-thesis defences run in Russian; check preparatory-faculty pathways on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Where do overseas visual-arts candidates lodge quota versus contract applications?',
        answerEn:
          'Russian government-quota candidates apply on education-in-russia.com and sit the host academy’s creative trials, whereas fee-paying contract applicants and CIS applicants submit directly through institutional websites referenced on studyinrussia.ru/en/ and farabi.university.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/', 'https://farabi.university/'],
      },
    ],
  },

  'english-vs-russian-medium-programs': {
    descriptionEn:
      'Side-by-side comparison of direct-entry English-delivered degrees vs podfak-backed Russian-delivered curricula at MIPT and Russian universities — catalogue breadth, 4-vs-5-year horizons, IELTS/TOEFL rules, and mipt.ru / studyinrussia.ru verification.',
    sections: [
      {
        headingEn: 'Framing the instructional-track trade-off: calendar speed versus chair breadth',
        bodyEn:
          'Prospective entrants evaluating Russian technical and classical institutions — such as the Moscow Institute of Physics and Technology (mipt.ru/english/) and state campuses indexed on studyinrussia.ru/en/ — choose between two distinct curricular tracks: direct Year-1 matriculation into an English-delivered cohort, or enrolment into a Russian-delivered degree usually preceded by a preparatory language-and-science year.\n\nEach pathway alters total years to graduation, eligible departmental specialisms, laboratory integration, and pre-departure exam preparation. Weigh those concrete trade-offs against your current proficiency and target chair rather than treating either track as universally superior.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
      {
        headingEn: 'Direct-entry English-delivered cohorts: MIPT STEM tracks and score validity',
        bodyEn:
          'Research-intensive faculties — exemplified by English-taught bachelor and MSc tracks in applied physics, mathematics, aerospace, computer science, and biotechnology at MIPT (mipt.ru/english/) alongside curated programmes on studyinrussia.ru/en/ — let English-proficient candidates start credit-bearing major modules immediately in Semester 1 without adding a preparatory year.\n\nAdmissions committees normally verify academic English via ETS TOEFL iBT (valid for exactly two years from the test date, after which ETS ceases score reporting), IELTS Academic (where the IELTS partners recommend a two-year maximum result age), or an internal faculty oral/written interview alongside physics/mathematics entrance papers. Because English-delivered seats cover a selected subset of chairs, confirm programme-level availability on mipt.ru/english/ and studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
      {
        headingEn: 'Russian-delivered curricula and the Podgotovitelny Fakultet (Podfak) bridge',
        bodyEn:
          'Selecting Russian as your degree medium unlocks virtually the entire national register of Bakalavriat, five-year-plus engineering/clinical Spetsialitet, and Magistratura chairs across every federal district. Candidates without prior Russian fluency first complete a 9-to-12-month preparatory faculty (podgotovitelny fakultet or podfak), pairing intensive Russian grammar and scientific-profile vocabulary (engineering, natural-science, biomedical, economics, or humanities streams) before sitting Year-1 entry finals.\n\nAdding a podfak year extends your overall stay and tuition/hostel budget by one academic cycle, yet equips graduates to read Russian technical monographs, collaborate in domestic R&D laboratories, and navigate municipal internships and clinical wards independently.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Four-variable decision matrix for technical, clinical, and graduate applicants',
        bodyEn:
          'Compare both tracks systematically across four operational dimensions before locking in applications. If your exact specialization runs 100% in English at an institution like MIPT (mipt.ru/english/) and you already hold reportable TOEFL iBT or current IELTS credentials plus strong subject scores, direct English entry compresses time-to-degree. Conversely, if your desired niche chair runs solely in Russian — or your discipline involves patient-facing hospital rotations or domestic industrial placements — budgeting for the podfak-to-Russian pathway avoids mid-degree linguistic bottlenecks.',
        bullets: [
          'Catalogue coverage: audit studyinrussia.ru/en/ and mipt.ru/english/ to verify whether your exact chair teaches every year in English',
          'Calendar & outlay horizon: weigh direct 4-year bachelor / 2-year MSc completion against adding a 1-year podfak foundation cycle',
          'Testing readiness: check ETS 24-month TOEFL iBT validity and IELTS 24-month partner recency guidance against internal faculty interviews',
          'Practical immersion: account for Russian laboratory teamwork, industrial practicums, or clinical ward communication outside lecture halls',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
      {
        headingEn: 'Auditing official syllabi and avoiding partial-translation surprises',
        bodyEn:
          'Before signing an enrolment contract, verify in writing on the faculty’s official ".ru" prospectus that lectures, laboratory manuals, semester examinations, and final thesis defences match your expected medium from Year 1 through graduation, and check whether English-stream cohorts still take compulsory beginner Russian credits for campus life.\n\nThis guide provides general educational information, not legal, immigration, or financial advice — verify current admission exams, podfak tuition schedules, and language thresholds directly on studyinrussia.ru/en/ and mipt.ru/english/.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do total study timelines differ between English-medium and Russian-medium routes?',
        answerEn:
          'Direct-entry English cohorts (such as English-delivered BSc/MSc tracks at mipt.ru/english/) begin Year-1 degree modules immediately, whereas non-Russian speakers choosing Russian-delivered degrees typically add an initial 9-to-12-month preparatory faculty (podfak) year first.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
      {
        questionEn: 'What score-validity rules apply when submitting TOEFL iBT or IELTS Academic to Russian faculties?',
        answerEn:
          'ETS reports TOEFL iBT scores for two years from the test date, while the IELTS partners recommend a two-year maximum result age; individual admissions offices such as mipt.ru/english/ also publish exact subscore thresholds or internal interview waivers.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
      {
        questionEn: 'What subject profiles are taught during a Russian preparatory faculty (podfak) year?',
        answerEn:
          'Podfak cohorts combine intensive Russian language classes with profile-specific terminology in engineering/physics, biomedical sciences, economics, or humanities so entrants can follow first-year university lectures; confirm profile tracks on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Which offers wider departmental choice: Russian-delivered or English-delivered study?',
        answerEn:
          'Russian-delivered study spans nearly every accredited chair nationwide, whereas full English delivery concentrates in designated STEM, business, and General Medicine cohorts; verify exact medium per chair on studyinrussia.ru/en/ and mipt.ru/english/.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://mipt.ru/english/'],
      },
    ],
  },

  'how-to-study-in-kyrgyzstan': {
    descriptionEn:
      'Applicant roadmap for Bishkek higher education — AUCA liberal-arts dossier & math/essay exams (auca.kg), Manas-OSYM / ORT vs KNU and IHSM direct admissions, KGS/USD budgeting, and nmc.org.in / neet.nta.nic.in checks.',
    sections: [
      {
        headingEn: 'Navigating Bishkek’s four distinct university charters and entry gates',
        bodyEn:
          'Prospective international entrants targeting Bishkek encounter four distinct governance charters inside the Kyrgyz Republic: US-partnered liberal-arts education at the American University of Central Asia (AUCA, auca.kg/en/admissions/), intergovernmental treaty campuses at Kyrgyz-Turkish Manas University, comprehensive state faculties at Kyrgyz National University named after Jusup Balasagyn (KNU), and dedicated medical institutes such as the International Higher School of Medicine (IHSM).\n\nWhereas Kyrgyz school-leavers sit the domestic General State Examination (ORT) — and Manas applicants compete via Manas-OSYM or ORT placement — non-citizen applicants normally enter through institution-specific international dossiers, AUCA undergraduate/graduate admissions exams, or IHSM verbal science interviews.',
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        headingEn: 'Classroom mediums across Bishkek: AUCA English cohorts versus Russian, Kyrgyz, and Turkish streams',
        bodyEn:
          'Medium of delivery follows each campus charter rather than a uniform national rule. AUCA conducts its credit-hour bachelor and postgraduate seminars in English (auca.kg/en/admissions/); Kyrgyz-Turkish Manas University pairs Kyrgyz and Turkish instruction supported by a foundation language year; KNU teaches primarily in Russian and Kyrgyz; and IHSM runs English-delivered MD cohorts paired with clinical Russian/Kyrgyz patient-communication classes.\n\nFor AUCA entry, overseas candidates document English readiness via institutional AUCA admissions exams, ETS TOEFL iBT (reportable for two years from test date), or IELTS Academic (two-year partner-recommended window); verify live cut-offs directly on auca.kg/en/admissions/.',
        bullets: [
          'AUCA (Bishkek): English-delivered liberal-arts and graduate curricula assessed via AUCA admissions exams or TOEFL/IELTS',
          'Kyrgyz-Turkish Manas University: Kyrgyz- and Turkish-delivered faculties entered via Manas-OSYM / special talent / ORT channels',
          'Jusup Balasagyn KNU & IHSM: Russian/Kyrgyz state chairs plus English-stream General Medicine requiring verbal/science screening',
        ],
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        headingEn: 'Assembling a Bishkek dossier: AUCA testing, notarised translations, and apostilles',
        bodyEn:
          'Application workflows run directly through each Bishkek registrar. An AUCA undergraduate submission on auca.kg/en/admissions/ combines secondary grade ledgers, personal essay composition, quantitative mathematics assessment, and English testing, whereas KNU and IHSM foreign-student offices review secondary science marksheets alongside institutional interviews.\n\nTo clear Kyrgyz Ministry credential registration after acceptance, overseas graduation parchments require either Hague Apostille certification or consular endorsement from the issuing country, paired with notarised Russian or Kyrgyz translation.',
        bullets: [
          'Audit priority and regular intake dates plus mathematics/essay exam schedules on auca.kg/en/admissions/ or target ".kg" domains',
          'Arrange Hague Apostille or diplomatic consular authentication on original Grade-12 or bachelor certificates before departure',
          'Prepare notarised Russian or Kyrgyz translations of transcripts and passport bio-data pages for ministry matriculation',
          'Sit institutional placement components (AUCA admissions exams or IHSM verbal/science interview) directly through official channels',
        ],
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        headingEn: 'Kyrgyz student e-Visa sponsorship and post-arrival Bishkek address logging',
        bodyEn:
          'Once an enrolment order or admission contract is issued, the host Bishkek international office lodges study-visa sponsorship approval so the incoming student can secure Kyrgyz student entry clearance via official consular or e-Visa portals. Upon landing at Manas International Airport, foreign students must complete local municipal address registration within the statutory day limit.\n\nThis guide provides general educational information, not legal, immigration, financial, or medical-licensing advice — verify current Kyrgyz entry-clearance and registration timelines through official Kyrgyz government channels and auca.kg/en/admissions/ prior to booking travel.',
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        headingEn: 'AUCA merit/need aid, KGS/USD fee ledgers, and statutory NMC / NEET checks',
        bodyEn:
          'Financial structures diverge sharply across Bishkek: treaty-funded seats at Manas follow intergovernmental rules, AUCA publishes transparent USD/KGS schedules alongside merit and need-based financial-aid applications on auca.kg/en/admissions/, and state/private faculties bill annual contract tariffs.\n\nIndian nationals evaluating General Medicine at IHSM or Kyrgyz state faculties must qualify in NTA NEET-UG (neet.nta.nic.in — treated by NMC as valid three years from result declaration for overseas entry) prior to matriculation, and must audit 5-year versus 6-year Kyrgyz MD curricula, continuous 12-month single-campus clerkships, and Kyrgyz practice-registration parity directly against NMC Foreign Medical Graduate Licentiate rules on nmc.org.in.',
        sourceUrls: ['https://www.auca.kg/en/admissions/', 'https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How does AUCA undergraduate admission in Bishkek evaluate overseas applicants?',
        answerEn:
          'AUCA reviews secondary transcripts alongside its own AUCA admissions exams (essay, English, and mathematics) or accepted TOEFL iBT / IELTS Academic scores and financial-aid forms submitted via auca.kg/en/admissions/.',
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        questionEn: 'When do applicants in Kyrgyzstan sit ORT or Manas-OSYM exams versus direct institutional entry?',
        answerEn:
          'ORT is Kyrgyzstan’s domestic school-leaver exam and Manas-OSYM governs Kyrgyz-Turkish Manas placements, whereas non-citizen international candidates at AUCA, KNU, or IHSM normally apply via direct institutional international channels.',
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
      {
        questionEn: 'Why must Indian applicants compare 5-year and 6-year Kyrgyz medical tracks against nmc.org.in?',
        answerEn:
          'Alongside mandatory pre-admission NEET-UG qualification (neet.nta.nic.in, valid three years from declaration for MBBS abroad), Indian licensure requires strict compliance with NMC FMGL minimum academic months, 12-month same-institution clerkship, and local Kyrgyz registration parity on nmc.org.in.',
        sourceUrls: ['https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
      {
        questionEn: 'What arrival step follows Kyrgyz student e-Visa entry into Bishkek?',
        answerEn:
          'After entering under university-backed Kyrgyz student visa clearance, foreign students must complete mandatory local address registration within the statutory post-arrival window coordinated by their campus international office.',
        sourceUrls: ['https://www.auca.kg/en/admissions/'],
      },
    ],
  },

  'how-to-study-in-armenia': {
    descriptionEn:
      'Studying in Yerevan across AUA, YSU, Russian-Armenian University, and Mkhitar Heratsi YSMU — SAT/ACT/IELTS vs science entrance papers, Armenian/Russian/English campuses, residency steps, and ysmu.am / nmc.org.in checks.',
    sections: [
      {
        headingEn: 'Yerevan’s four higher-education models: state, dual-charter, US-accredited, and medical',
        bodyEn:
          'Tertiary study in the Republic of Armenia concentrates in Yerevan across four distinct institutional profiles: classical Armenian public faculties at Yerevan State University (YSU), intergovernmental dual-standard chairs at Russian-Armenian University (RAU), US-modeled English-only undergraduate and graduate faculties at the American University of Armenia (AUA), and public health-sciences training at Yerevan State Medical University (ysmu.am).\n\nWhile Armenian domestic school-leavers enter state undergraduate seats via unified examinations administered by Armenia’s Assessment and Testing Center (ATC), overseas nationals apply directly through each Yerevan campus’s foreign-admissions office.',
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        headingEn: 'Campus language profiles across AUA, YSU, RAU, and YSMU',
        bodyEn:
          'Instructional language in Yerevan tracks each institution’s academic charter. AUA delivers its bachelor and master portfolio in English, assessing applicants via IELTS Academic, TOEFL iBT (graduate), or the AUA Standardized English Assessment alongside SAT or ACT math/verbal scores for undergraduates. YSU teaches primarily in Eastern Armenian (with selected English postgraduate cohorts), whereas RAU operates under joint Russian and Armenian educational standards.\n\nAt YSMU (ysmu.am), foreign medical, dental, and pharmacy cohorts can enrol in English-, Russian-, or Armenian-delivered streams, subject to institutional placement verification.',
        bullets: [
          'American University of Armenia (Yerevan): English-delivered degrees using IELTS/TOEFL/AUA assessment plus SAT or ACT for undergraduates',
          'Yerevan State University & Russian-Armenian University: Armenian- and Russian-standard chairs with campus master/entrance assessments',
          'Yerevan State Medical University (ysmu.am): English, Russian, and Armenian health-science streams with two-subject science testing',
        ],
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        headingEn: 'Direct Yerevan campus applications and subject entrance testing',
        bodyEn:
          'Foreign applicants lodge dossiers directly on the target ".am" registrar portal rather than a single national clearinghouse. Assessment formats differ sharply by campus: AUA evaluates standardized test score sends (SAT/ACT, IELTS/TOEFL) and essays; RAU and YSU administer departmental master or dual-standard entrance papers; and YSMU (ysmu.am) examines international entrants across two science subjects chosen from Physics, Chemistry, and Biology.\n\nPrepare apostilled or consular-endorsed secondary certificates, full subject transcripts, and notarised Armenian translations ahead of departmental cut-off dates.',
        bullets: [
          'Match your exam calendar to the campus: SAT/ACT + IELTS/TOEFL at AUA vs two-subject PCB tests at YSMU (ysmu.am)',
          'Obtain Hague Apostille or consular authentication on school diplomas and degree transcripts prior to submission',
          'Upload scanned originals and notarised translations directly through the official Yerevan university portal',
          'Complete scheduled online or on-campus science papers, master exams, or admissions interviews',
        ],
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        headingEn: 'Republic of Armenia student entry clearance and Yerevan residency registration',
        bodyEn:
          'Once an Armenian university confirms matriculation eligibility, its foreign-student office coordinates supporting documentation for Armenian entry clearance (consular visa or e-visa where eligible) and guides newly arrived students through local health checks and one-year student temporary-residence card issuance in Yerevan.\n\nThis guide provides general educational information, not legal, immigration, financial, or medical-licensing advice — verify active entry-visa categories and residence-card procedures with official Republic of Armenia authorities and ysmu.am before travelling.',
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        headingEn: 'AMD/USD tuition verification and statutory India-side NMC / NEET rules',
        bodyEn:
          'Annual contract tariffs in Armenian Dram (AMD) or USD equivalents, hostel availability, and institutional merit waivers (such as AUA scholarship tiers) are published per academic session on each Yerevan campus website. Never pay third-party brokers claiming assured seats or stipend awards.\n\nIndian applicants targeting General Medicine in Yerevan must hold a valid qualifying NTA NEET-UG result (neet.nta.nic.in — recognised by NMC for three years from result declaration for overseas study) before admission and verify curriculum length, single-institution clinical clerkship rules, and post-graduation FMGE/NExT screening rules directly on nmc.org.in.',
        sourceUrls: ['https://www.ysmu.am', 'https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do entrance exams differ between American University of Armenia and YSMU in Yerevan?',
        answerEn:
          'AUA evaluates English proficiency (IELTS, TOEFL iBT, or AUA assessment) alongside SAT or ACT scores for undergraduates, whereas YSMU (ysmu.am) tests international medical applicants in two science subjects selected from Physics, Chemistry, and Biology.',
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        questionEn: 'Do overseas applicants sit Armenia’s ATC Unified State Examinations?',
        answerEn:
          'Armenia’s Assessment and Testing Center (ATC) unified exams govern domestic undergraduate admission at state campuses such as YSU, whereas foreign nationals apply through direct institutional international channels; confirm exact tracks on the university’s ".am" site.',
        sourceUrls: ['https://www.ysmu.am'],
      },
      {
        questionEn: 'What statutory Indian rules apply before starting General Medicine in Armenia?',
        answerEn:
          'Indian citizens must qualify in NTA NEET-UG (neet.nta.nic.in, valid three years from declaration for MBBS abroad) prior to enrolment and verify full compliance with NMC Foreign Medical Graduate Licentiate criteria and screening exams on nmc.org.in.',
        sourceUrls: ['https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
      {
        questionEn: 'How is legal student stay maintained after arriving in Yerevan?',
        answerEn:
          'Following admission-backed entry into Armenia, enrolled foreign students complete local medical screening and apply through their university’s international office for an Armenian student temporary-residence card.',
        sourceUrls: ['https://www.ysmu.am'],
      },
    ],
  },

  'frequently-asked-questions-about-studying-in-russia-cis': {
    descriptionEn:
      'Rapid-triage Q&A handbook for Russia, Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia — Rossotrudnichestvo quotas vs dogovor contracts, podfak & TOEFL/IELTS windows, migration cards, and studyinrussia.ru / nmc.org.in checks.',
    sections: [
      {
        headingEn: 'Scope of this Eurasian rapid-triage verification handbook',
        bodyEn:
          'Prospective entrants comparing higher education across the Russian Federation (studyinrussia.ru/en/) alongside sovereign CIS jurisdictions — Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia — confront distinct national ministries, currency ledgers, and admission portals rather than a single regional clearinghouse.\n\nEach block below isolates the recurring operational questions applicants raise first — contract versus quota seating, classroom linguistics, border migration cards, and statutory clinical licensure — and directs you to primary Tier-1 portals where live annual decrees are published.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'State-quota competitions versus direct Dogovor contract dossiers',
        bodyEn:
          'Two parallel entry lanes operate across Russian state universities on studyinrussia.ru/en/: competitive Russian Federation government-quota awards (Covering tuition via Rossotrudnichestvo screening) and fee-paying bilateral enrolment contracts (dogovor) signed directly with a university’s foreign-admissions registrar. Neighboring CIS republics likewise run direct institutional international portals alongside intergovernmental treaty seats.\n\nEvery faculty sets its own transcript notarisation, apostille/consular legalisation, and subject-exam or interview sequence — never extrapolate one campus’s dossier checklist to another.',
        bullets: [
          'Russian state-quota lane: annual competitive selection administered through official federal channels (studyinrussia.ru/en/)',
          'Direct contract (dogovor) lane: bilateral tuition agreement signed directly with the admitting Russian or CIS registrar',
          'Dossier authentication: Hague Apostille or consular stamps plus notarised target-language translations per republic',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Podfak foundation cycles, IELTS/TOEFL score windows, and annual fee tables',
        bodyEn:
          'Courses run in Russian, in the host republic’s state tongue (Kazakh, Uzbek, Kyrgyz, Armenian), or in designated English-stream cohorts. English-stream registrars commonly inspect ETS TOEFL iBT scores (valid for two years from test date) or IELTS Academic TRFs (two-year IELTS partner recency recommendation), whereas non-speakers targeting Russian/national chairs enrol first in a 9-to-12-month preparatory faculty (podgotovitelny fakultet).\n\nAnnual contract tariffs and campus hostel rates are published per chair in local sovereign currencies or USD benchmarks on official university domains; disregard round-number fee tables circulated on third-party blogs.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'University visa invitations, border migration cards, and municipal registration',
        bodyEn:
          'Student entry clearance follows formal admission: in Russia, the host institution requests a Ministry of Internal Affairs / MFA electronic visa invitation so the candidate obtains a study visa at a diplomatic post, collects a migration card at border control, and completes municipal migration registration (migratsionny uchet) within statutory working days of hostel check-in. CIS neighbours enforce analogous e-visa/entry-visa and local address-logging clocks.\n\nThis guide provides general educational information, not legal, immigration, financial, or medical-licensing advice — verify active border and migration-registration rules on official government portals and studyinrussia.ru/en/ before departure.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Merit stipends, diploma apostilles, and India-side NMC / NEET medical mandates',
        bodyEn:
          'Official tuition waivers and academic stipends are awarded strictly on published merit and competition criteria; treat any broker soliciting fees for assured scholarships or seats as fraudulent. Cross-border diploma usability for postgraduate study or employment rests on bilateral recognition treaties, state accreditation registers, and apostille stamping.\n\nFor Indian citizens pursuing General Medicine / MD Physician tracks anywhere in Russia or the CIS, prior NTA NEET-UG qualification (neet.nta.nic.in/ — carrying three-year abroad validity from declaration per NMC) is compulsory, and every curriculum/clerkship/host-licensing parameter plus post-return screening exam and Indian internship is governed exclusively by the National Medical Commission (nmc.org.in/).',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.nmc.org.in/', 'https://neet.nta.nic.in/'],
      },
      {
        headingEn: 'Cross-checking primary .ru and CIS institutional domains',
        bodyEn:
          'Treat studyinrussia.ru/en/, verified institutional domains, neet.nta.nic.in/, and nmc.org.in/ as your sole authoritative records when auditing state accreditation certificates, fee contracts, and licensure Gazette notices.\n\nConfirm that every payment invoice names the university’s official treasury or bank beneficiary directly before wiring funds.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.nmc.org.in/', 'https://neet.nta.nic.in/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What separates Russian quota admission from direct contract (dogovor) admission?',
        answerEn:
          'Government-quota awards cover state-university tuition through official federal competition (studyinrussia.ru/en/), whereas direct dogovor applicants sign annual fee-paying study contracts directly with the admitting faculty registrar after clearing its entry checks.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'How long do TOEFL iBT and IELTS Academic results remain usable for English-stream CIS tracks?',
        answerEn:
          'ETS reports TOEFL iBT scores for two years from the test date, and the IELTS partners recommend accepting IELTS results for up to two years; candidates without required Russian or English scores may instead enter a preparatory faculty year where offered.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Why should tuition and hostel budgets only be read from primary university domains?',
        answerEn:
          'Russian and CIS institutions revise contract tariffs and dormitory charges each academic cycle in sovereign currencies, and official state awards follow published academic competition rules — never pay intermediaries claiming assured seats or stipends.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Which statutory Indian bodies govern MBBS-equivalent study in Russia or the CIS?',
        answerEn:
          'Pre-admission NEET-UG qualification is conducted by NTA (neet.nta.nic.in/, treated as valid three years from declaration for overseas MBBS), while foreign-degree duration, clerkship, host-country registration parity, screening exams, and Indian internship rules rest exclusively with NMC (nmc.org.in/).',
        sourceUrls: ['https://www.nmc.org.in/', 'https://neet.nta.nic.in/'],
      },
      {
        questionEn: 'What post-arrival compliance step is mandatory after crossing the Russian or CIS border?',
        answerEn:
          'Incoming foreign students retain their border migration card or entry stamp and immediately submit passport and visa paperwork to their university international office to complete municipal migration/address registration within the statutory day limit.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
    ],
  },

  'common-questions-about-mbbs-abroad-for-indian-students': {
    descriptionEn:
      'Troubleshooting FAQ dossier for Indian candidates comparing Russia and CIS medical faculties — Lechebnoe Delo Specialist diplomas, 3-year NEET-UG recency (neet.nta.nic.in), nmc.org.in Gazette audits, and natboard.edu.in reports.',
    sections: [
      {
        headingEn: 'Why pre-admission NEET-UG qualification cannot be deferred to Year 2',
        bodyEn:
          'One recurring misconception among families exploring Eurasian medical faculties (such as Russian state medical universities or Astana, Tashkent, Minsk, and Yerevan campuses) is assuming NEET-UG is required only for domestic Indian seats. Under statutory notifications enforced via neet.nta.nic.in and nmc.org.in, any Indian national or OCI applicant who eventually intends to register on an Indian medical roll must hold an eligible NEET-UG scorecard dated prior to overseas matriculation.\n\nUnlike single-session domestic counselling, overseas entrants enjoy a three-year usability horizon counted from NEET-UG result publication — confirm active category percentiles and 10+2 science prerequisites on neet.nta.nic.in and nmc.org.in before wiring any seat deposit.',
        sourceUrls: ['https://neet.nta.nic.in', 'https://www.nmc.org.in'],
      },
      {
        headingEn: 'Steps between an overseas Lechebnoe Delo diploma and domestic medical practice',
        bodyEn:
          'Earning a Russian six-year General Medicine (Lechebnoe Delo) Specialist diploma or Eurasian MD degree does not automatically authorize independent patient care upon landing back in New Delhi or Mumbai. Graduates first sit the statutory screening assessment conducted through natboard.edu.in (historically the twice-yearly Foreign Medical Graduate Examination, or the notified National Exit Test transition).\n\nClearing that assessment unlocks a twelve-month supervised hospital rotation in India ahead of permanent enrollment on a provincial medical register.',
        bullets: [
          'Sit the statutory post-degree medical screening paper scheduled on natboard.edu.in (subject to notified NExT transition circulars)',
          'Finish twelve months of supervised domestic hospital training at an approved Indian teaching facility',
          'Apply for provisional and permanent practitioner credentials through your provincial medical register under nmc.org.in norms',
        ],
        sourceUrls: ['https://www.nmc.org.in', 'https://natboard.edu.in'],
      },
      {
        headingEn: 'Evaluating bilingual trap risks, campus-lock rules, and host-country practitioner rights',
        bodyEn:
          'Before signing an overseas enrolment contract, verify four structural pillars under India’s November 2021 Gazette rules (nmc.org.in): a classroom-and-clinic span of at least 4.5 years (54 months), twelve months of supervised hospital training inside the identical overseas university, unbroken English-medium instruction throughout all six years (eliminating legacy 3+3 bilingual tracks that switched into Russian mid-degree), and zero inter-university migration once classes begin.\n\nEqually vital, confirm that the host country grants foreign graduates legal eligibility to qualify for medical registration in that jurisdiction, while treating Slavic or Central Asian language lessons strictly as supplementary patient-history communication tools.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        headingEn: 'Document legalisation folder and direct university bank-wire safeguards',
        bodyEn:
          'Prepare a clean archival binder before departure: original Secondary and Senior Secondary certificates showing Physics, Chemistry, Biology/Biotechnology, and English marks, your archival NEET-UG scorecard downloaded from neet.nta.nic.in, Ministry of External Affairs Apostille stamps, certified translations, immunization/medical records, and an official dean’s letter confirming unbroken English delivery.\n\nRemit annual or semester fees exclusively via SWIFT bank transfer into the state university’s treasury account rather than paying multi-year lump sums to private intermediaries.',
        sourceUrls: ['https://neet.nta.nic.in', 'https://www.nmc.org.in'],
      },
      {
        headingEn: 'Using official natboard.edu.in statistical bulletins to filter marketing claims',
        bodyEn:
          'Rather than trusting glossy recruitment flyers, download historical university-by-university screening performance tables published by NBEMS at natboard.edu.in and cross-read country alerts posted on nmc.org.in. Refuse any agency advertising split-campus online semesters, mid-course country switches, or assured registration outcomes.\n\nThis guide provides general educational information, not legal, immigration, financial, or medical-licensing advice — verify current statutory notifications directly on nmc.org.in, neet.nta.nic.in, and natboard.edu.in.',
        sourceUrls: ['https://neet.nta.nic.in', 'https://www.nmc.org.in', 'https://natboard.edu.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'For how many years can an eligible NEET-UG scorecard support overseas medical entry?',
        answerEn:
          'Under study-abroad rules published on nmc.org.in, an eligible NEET-UG scorecard (neet.nta.nic.in) remains usable for three years from its declaration date when commencing an undergraduate medical degree abroad.',
        sourceUrls: ['https://neet.nta.nic.in', 'https://www.nmc.org.in'],
      },
      {
        questionEn: 'Why are mid-degree transfers between two foreign medical universities prohibited?',
        answerEn:
          'India’s November 2021 Gazette framework (nmc.org.in) requires completing both the full academic programme and the twelve-month overseas hospital training at one single institution without switching campuses or countries.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        questionEn: 'Where are official university-wise screening exam pass percentages published?',
        answerEn:
          'Download official institution-level and country-level screening performance PDFs directly from the National Board of Examinations in Medical Sciences portal at natboard.edu.in.',
        sourceUrls: ['https://natboard.edu.in'],
      },
      {
        questionEn: 'How do Russian or Eurasian language classes fit inside a 100% English-taught medical degree?',
        answerEn:
          'Formal lectures, laboratories, and examinations must run entirely in English throughout the degree (nmc.org.in), while introductory local-language classes enable students to converse with ward patients during clinical rotations.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
    ],
  },

  'mbbs-in-armenia-for-indian-students': {
    descriptionEn:
      'Mkhitar Heratsi YSMU & Yerevan 6-year MD Physician pathway for Indian candidates — 36-month NEET-UG gate (neet.nta.nic.in), Heratsi/Muratsan clinical complexes, NMC FMGL 2021 clauses (nmc.org.in), and NBEMS licensure (natboard.edu.in).',
    sections: [
      {
        headingEn: 'Pre-departure NTA NEET-UG eligibility gate and 36-month declaration window',
        bodyEn:
          'Before lodging a Yerevan medical dossier, Indian nationals and OCI cardholders intending to seek an Indian practitioner licence must hold an eligible NTA NEET-UG rank sheet (neet.nta.nic.in). Under India’s statutory medical-education regime (nmc.org.in), qualifying in NEET-UG ahead of initial matriculation is an absolute statutory precondition — sitting NEET after starting Year-1 classes in Yerevan will not cure ineligibility.\n\nNMC study-abroad rules recognise an eligible NEET-UG result for thirty-six months counted from result announcement; cross-verify active category cut-offs and Class-12 Physics-Chemistry-Biology-English subject minimums directly on neet.nta.nic.in and nmc.org.in.',
        sourceUrls: ['https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Verifying Yerevan 72-month MD Physician syllabi against NMC Gazette November 2021 clauses',
        bodyEn:
          'In Yerevan, medical training centres on Mkhitar Heratsi Yerevan State Medical University (YSMU) alongside state-licensed Yerevan faculties awarding the six-year (360-ECTS / 72-month) integrated Doctor of Medicine (MD Physician) diploma. Prior to wiring tuition, Indian entrants must audit every clause of NMC’s Foreign Medical Graduate Licentiate (FMGL) Gazette notification on nmc.org.in: at least fifty-four months of classroom and bedside study, twelve consecutive months of clerkship inside the exact same Yerevan institution, 100% English-stream academic delivery, zero inter-campus transfer, and legal eligibility to register and practise medicine inside Armenia comparable to local Armenian graduates.\n\nObtain written syllabus and Armenian post-graduation licensing confirmation from the Yerevan registrar and compare it against live country notices on nmc.org.in.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        headingEn: 'YSMU dual-science entrance papers, Heratsi/Muratsan wards, and AMD treasury schedules',
        bodyEn:
          'Whereas Armenian secondary graduates compete through domestic Unified State Examinations, YSMU screens overseas candidates via two science papers selected out of Physics, Chemistry, and Biology alongside apostilled 10+2 mark sheets, birth records, passport scans, and the NEET-UG rank card.\n\nPre-clinical morphology, biochemistry, pathology, and pharmacology modules transition into bedside propaedeutics and surgical/paediatric postings across YSMU’s Heratsi No. 1 and Muratsan university hospital complexes in Yerevan, where Eastern Armenian patient-communication classes equip English-stream trainees to record clinical histories. Pay Armenian Dram (AMD) tuition strictly to the institution’s official bank account rather than cash sub-agents.',
        bullets: [
          'Secure a qualifying NTA NEET-UG rank sheet (neet.nta.nic.in) within the 36-month pre-enrolment validity window',
          'Audit 54-month coursework + 12-month same-institution Yerevan clerkship + Armenian licensure parity on nmc.org.in',
          'Prepare for YSMU’s two-subject science entrance test (choosing two out of Physics, Chemistry, and Biology) with apostilled records',
          'Complete Eastern Armenian bedside-anamnesis coursework required for Heratsi and Muratsan teaching-hospital wards',
        ],
        sourceUrls: ['https://www.nmc.org.in', 'https://neet.nta.nic.in'],
      },
      {
        headingEn: 'Yerevan consular entry, Migration Service student cards, and polyclinic screening',
        bodyEn:
          'Following formal admission issuance in Yerevan, incoming students secure Republic of Armenia entry clearance via official diplomatic or electronic-visa channels and subsequently complete local polyclinic health screening plus one-year student temporary-residency card filing through Yerevan’s Migration and Citizenship Service with campus registrar support.\n\nThis guide provides general educational information, not legal, immigration, financial, or medical-licensing advice — verify active Armenian residency rules with official Armenian authorities and check medical-licensing notifications directly on nmc.org.in, neet.nta.nic.in, and natboard.edu.in.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        headingEn: 'NBEMS institution-wise pass-rate audits, FMGE/NExT licensure, and Indian CRMI',
        bodyEn:
          'Graduating from a Yerevan medical faculty initiates, rather than concludes, India-side licensing: returnees must sit the statutory screening assessment conducted by NBEMS (FMGE on natboard.edu.in / notified NExT transition under NMC), followed by twelve months of Compulsory Rotating Medical Internship (CRMI) inside an approved Indian teaching hospital ahead of State Medical Council enrolment.\n\nInspect NBEMS’s published college-by-college Armenian FMGE pass-percentage tables on natboard.edu.in before committing to any Yerevan seat.',
        sourceUrls: ['https://www.nmc.org.in', 'https://natboard.edu.in'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which entrance subjects does Yerevan State Medical University test for overseas entrants?',
        answerEn:
          'International applicants to YSMU complete institutional science assessments in two subjects chosen from Physics, Chemistry, and Biology, alongside mandatory NTA NEET-UG qualification (neet.nta.nic.in) for Indian citizens.',
        sourceUrls: ['https://neet.nta.nic.in', 'https://www.nmc.org.in'],
      },
      {
        questionEn: 'Where do YSMU clinical rotations take place and why is Eastern Armenian taught?',
        answerEn:
          'Bedside clerkships run across Yerevan teaching hospitals including the Heratsi No. 1 and Muratsan university hospital complexes; Eastern Armenian language modules enable English-stream trainees to interview Armenian-speaking patients.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        questionEn: 'What specific NMC FMGL clauses must Indian candidates verify for an Armenian MD?',
        answerEn:
          'Audit nmc.org.in to confirm at least 54 months of English-delivered study, 12 consecutive months of same-campus clerkship, zero institutional transfer, and full legal parity to register as a medical practitioner in Armenia.',
        sourceUrls: ['https://www.nmc.org.in'],
      },
      {
        questionEn: 'How can families evaluate historical Indian screening outcomes for Armenian medical colleges?',
        answerEn:
          'Download the official institution-wise FMGE pass-rate reports published by NBEMS on natboard.edu.in and reviewpost-graduation CRMI internship requirements on nmc.org.in before applying.',
        sourceUrls: ['https://www.nmc.org.in', 'https://natboard.edu.in'],
      },
    ],
  },

  'budgeting-and-living-costs-in-russia-cis': {
    descriptionEn:
      'Multi-currency student cashflow worksheet across Russia and CIS (RUB, KZT, UZS, KGS, AMD) — Semester-1 winter/onboarding outlays vs obshchezhitie hostel ledgers, quota stipends, and studyinrussia.ru / education-in-russia.com verification.',
    sections: [
      {
        headingEn: 'Separating Semester-1 onboarding outlays from recurring monthly cashflow',
        bodyEn:
          'Sound financial planning across the Russian Federation (studyinrussia.ru/en/) and neighbouring CIS university hubs splits student expenditure into two separate ledgers: one-time Semester-1 onboarding outlays and nine-to-twelve-month recurring living disbursements. Currency denominations vary by sovereign state — Russian Roubles (RUB), Kazakhstani Tenge (KZT), Uzbekistani Som (UZS), Kyrgyzstani Som (KGS), and Armenian Dram (AMD) — so build your spreadsheet in the host currency plus an exchange-rate contingency cushion.\n\nMetropolitan research centres such as Moscow and Saint Petersburg carry markedly steeper private rental and service tariffs than regional Russian university cities (Tomsk, Kazan, Voronezh, Samara) or secondary CIS campuses; benchmark current figures exclusively via studyinrussia.ru/en/ and your admitting campus’s foreign-student directorate.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://education-in-russia.com/'],
      },
      {
        headingEn: 'Six core ledger lines: Obshchezhitie hostels, DMS medical cover, and sub-zero kit',
        bodyEn:
          'Allocation to a university-managed corridor-type or block-type dormitory (obshchezhitie) — standard for state-quota scholars selected via education-in-russia.com and widely offered to contract entrants — compresses monthly housing outlays compared with leasing a commercial flat requiring broker commissions and multi-month security deposits.\n\nPair housing lines with compulsory annual voluntary medical-insurance policies (DMS in Russia or host-state equivalents), municipal student transit smartcards, campus refectory (stolovaya) meals plus self-catered staples, telecom data plans, and rated continental-winter thermal coats and non-slip boots.',
        bullets: [
          'Campus dormitory (obshchezhitie) bed fee versus off-campus flat lease, utility meters, and tenancy deposit',
          'Mandatory annual foreign-student medical insurance (DMS policy) and statutory arrival medical/biometric checks',
          'Campus refectory (stolovaya) hot meals and supermarket staples',
          'Concessionary student municipal metro, tram, and bus smartcard top-ups',
          'Semester-1 setup reserve: rated sub-zero winter outerwear, notarised document translations, and hostel linen/kitchenware',
          'Domestic payment-card maintenance, mobile data tariff, and 10–15% FX-movement reserve',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://education-in-russia.com/'],
      },
      {
        headingEn: 'Cross-border payment rails and Rossotrudnichestvo quota cost offsets',
        bodyEn:
          'Candidates awarded a Russian government quota through education-in-russia.com receive state-covered degree (and preparatory podfak) tuition alongside a baseline monthly academic stipend and subsidised dormitory eligibility, though personal groceries, DMS health cover, airfare, and winter kit remain self-funded.\n\nBefore travelling, verify active cross-border remittance channels and domestic bank-card onboarding procedures directly with your host university’s international office so Semester-1 funds remain accessible upon arrival without relying on informal couriers.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://education-in-russia.com/'],
      },
      {
        headingEn: 'Practical cost-control habits without breaching statutory insurance or visa rules',
        bodyEn:
          'Routine savings come from retaining campus obshchezhitie allocation, activating student transit passes once your student ID (studenchesky bilet) is issued, using departmental textbook lending libraries, and purchasing insulated winter garments locally suited to continental sub-zero temperatures. Never economise by allowing mandatory DMS medical insurance or visa/migration renewals to lapse.\n\nThis guide provides general educational information, not financial, legal, or immigration advice — verify active hostel tariffs, DMS insurance schedules, and payment instructions directly on studyinrussia.ru/en/, education-in-russia.com, and your admitting university’s official website.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://education-in-russia.com/'],
      },
    ],
    faqs: [
      {
        questionEn: 'What upfront Semester-1 expenses catch incoming Russia and CIS students off guard?',
        answerEn:
          'Arrival month concentrates mandatory DMS health-insurance purchase, statutory medical/biometric checks, notarised passport/diploma translations, hostel deposits, and sub-zero winter outerwear alongside initial groceries; verify campus-specific checklists on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'What does a Rossotrudnichestvo Russian state quota cover versus self-funded living outlays?',
        answerEn:
          'Quota awards via education-in-russia.com waive state-university tuition (including preparatory podfak where needed), provide a modest state stipend, and grant subsidised obshchezhitie hostel access, while airfare, annual DMS medical insurance, food, and winter clothing stay student-funded.',
        sourceUrls: ['https://education-in-russia.com/', 'https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Why does obshchezhitie dormitory allocation alter monthly RUB or KZT budgets so sharply?',
        answerEn:
          'State-university dormitories charge regulated student bed tariffs without commercial agency fees, whereas private city rentals in Moscow, Saint Petersburg, or Astana/Almaty require market rent, utilities, and security deposits.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'How should international families verify payment rails and live hostel charges?',
        answerEn:
          'Consult the admitting university’s official ".ru" or CIS treasury office alongside studyinrussia.ru/en/ for current semester hostel fees and supported cross-border bank transfer / domestic card-issuance steps.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
    ],
  },

  'english-taught-programs-and-ielts-toefl-russia-cis': {
    descriptionEn:
      'Auditing English-stream degrees across Russia, Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia — ETS 24-month TOEFL iBT validity (ets.org) vs IELTS 24-month partner guidance (ielts.org), MOI waivers, and studyinrussia.ru verification.',
    sections: [
      {
        headingEn: 'Where full English-stream cohorts cluster across Russia and the CIS',
        bodyEn:
          'Across Russian federal/national-research campuses (studyinrussia.ru/en/) and peer institutions in Kazakhstan, Uzbekistan, Kyrgyzstan, and Armenia, 100% English-delivered degree cohorts cluster in specific academic niches rather than spanning every faculty chair. Coverage is densest in MSc and PhD STEM laboratories (computational data science, photonics, petroleum geoscience, aerospace), international economics/management schools, autonomous English-chartered campuses in Astana, Tashkent, Bishkek, and Yerevan, and designated 6-year General Medicine streams.\n\nBecause an institution may teach one MSc profile entirely in English while running sister chairs in Russian or a national CIS language, audit syllabus language semester-by-semester on the host registrar’s official website.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'IELTS Academic TRF verification versus ETS TOEFL iBT 24-month reporting rules',
        bodyEn:
          'Admissions committees governing English-stream cohorts verify academic reading, listening, speaking, and writing readiness through standardized score sends, prior-medium waivers, or proctored departmental interviews. When submitting international test certificates, observe the distinct validity rules published by each testing body: ETS holds TOEFL iBT scores (ets.org/toefl.html) valid for exactly two years from the test date and neither reports nor transmits scores once twenty-four months pass, whereas on IELTS Academic (ielts.org/) the IELTS partners recommend a two-year maximum acceptance window while receiving registrars verify Test Report Form (TRF) numbers digitally.\n\nConfirm whether your target chair mandates institutional ETS DI-code delivery, TRF upload, prior English Medium of Instruction (MOI) school attestation, or a live video oral screening.',
        bullets: [
          'TOEFL iBT (ets.org/toefl.html): strictly valid for 24 months from the test date; ETS ceases score reporting thereafter',
          'IELTS Academic (ielts.org/): 24-month maximum result age recommended by the IELTS partners; verified via official TRF number',
          'Alternative faculty gates: prior English-medium degree/school attestation or live video oral/written placement sittings where permitted',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
      {
        headingEn: 'Why subscore bands diverge across bachelor, MSc, and autonomous CIS campuses',
        bodyEn:
          'No region-wide IELTS band or TOEFL iBT total governs Russia and the CIS. Autonomous English-only research and liberal-arts universities in Astana, Bishkek, Tashkent, or Yerevan typically enforce strict overall and per-section (writing/speaking) cut-offs comparable to North American or European faculties, whereas technical Russian Magistratura chairs on studyinrussia.ru/en/ may pair moderate score floors with mathematical or portfolio interviews.\n\nRead the active cycle’s exact overall and component minimums directly on the target programme’s admissions bulletin rather than relying on multi-country summary tables.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
      {
        headingEn: 'Spotting bilingual split-curriculum traps before signing an enrolment contract',
        bodyEn:
          'Before accepting an offer labelled "international track," verify in writing whether all years — lectures, laboratory protocols, semester oral/written exams, clinical clerkships, and final dissertation defence — run in English, or whether instruction transitions into Russian or a local CIS tongue after Year 2 or Year 3.\n\nNote that genuine 100% English-delivered medical and technical programmes still commonly include compulsory beginner Russian or national-language communication credits so students can interact with hospital patients and municipal services; for Indian medical entrants, remember that split-language bilingual degrees violate statutory single-medium English rules.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        headingEn: 'Scheduling test sittings and verifying current test-centre logistics',
        bodyEn:
          'Book authorized test-centre or accepted home-edition sittings via ielts.org/ and ets.org/toefl.html early enough for electronic score transmission to clear ahead of scholarship and visa-invitation cut-offs, checking explicitly whether your target university accepts or excludes online at-home editions.\n\nReject any third-party recruiter claiming score-free backdoor entry into test-mandated cohorts. This guide provides general educational information, not legal, immigration, or admissions advice — verify active test editions, score codes, and medium-of-instruction confirmations directly on studyinrussia.ru/en/, ielts.org/, and ets.org/toefl.html.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do TOEFL iBT and IELTS Academic validity rules differ when applying to Russia/CIS faculties?',
        answerEn:
          'Under ETS policy (ets.org/toefl.html), TOEFL iBT results remain valid for two years from the test date and cannot be dispatched by ETS afterward, whereas the IELTS partners (ielts.org/) recommend a two-year acceptance window while each university sets its own score-recency rule.',
        sourceUrls: ['https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
      {
        questionEn: 'Do Russian or CIS universities accept TOEFL Home Edition or IELTS Online?',
        answerEn:
          'Acceptance of remote-proctored editions versus physical test-centre sittings is decided independently by each university registrar; verify accepted test formats on the faculty’s official admissions page before booking on ielts.org/ or ets.org/toefl.html.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
      {
        questionEn: 'What should applicants verify to ensure an "English-stream" course does not switch languages mid-degree?',
        answerEn:
          'Confirm in the written study contract and official ".ru" or CIS syllabus (studyinrussia.ru/en/) that lectures, exams, and thesis defence remain in English across every academic year rather than shifting to Russian after junior semesters.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Can applicants without IELTS or TOEFL still qualify for certain English-taught Russia/CIS courses?',
        answerEn:
          'Depending on institutional statutes, certain Russian and CIS faculties accept certified prior English-medium schooling records or administer their own proctored oral/written English exam, while autonomous campuses enforce mandatory external IELTS/TOEFL scores.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://www.ielts.org/', 'https://www.ets.org/toefl.html'],
      },
    ],
  },

  'student-life-in-kazakhstan-and-cis': {
    descriptionEn:
      'Campus life in Astana, Almaty, and Central Asian university hubs — Nazarbayev University skywalk residential colleges (nu.edu.kz), Al-Farabi KazNU Kazgugrad campus, IIN/SIM & migration logging, and studyinkz.kz checks.',
    sections: [
      {
        headingEn: 'Astana and Almaty campus architectures as anchors of Central Asian student life',
        bodyEn:
          'Everyday academic and residential routines in the Republic of Kazakhstan (studyinkz.kz/en) — and across neighbouring Central Asian and South Caucasus university cities — revolve around two contrasting campus archetypes. In Astana, Nazarbayev University (nu.edu.kz/en) operates a self-contained, English-speaking residential enclave connected by climate-controlled indoor skywalks engineered for sub-zero steppe winters, whereas in Almaty, Al-Farabi Kazakh National University’s Kazgugrad campus spans a green urban district beneath the Trans-Ili Alatau foothills alongside city metro and trolleybus corridors.\n\nAcross both settings, an institutional Department of International Cooperation coordinates airport arrival briefings, hostel check-in, and statutory civil-registration paperwork.',
        bullets: [
          'Astana residential model (nu.edu.kz/en): enclosed skywalk academic blocks, on-site residence halls, and English-medium research societies',
          'Almaty urban-district model (studyinkz.kz/en): Kazgugrad faculty complexes integrated with municipal transit and multilingual student life',
          'Dedicated international-student directorates handling migration notification, hostel allocation, and peer-mentor onboarding',
        ],
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        headingEn: 'On-campus residence halls, climate control, and private Almaty/Astana leases',
        bodyEn:
          'Kazakh public and autonomous universities maintain centrally heated student residence halls (Dom Studentov / residential blocks) equipped for continental winters — critical in Astana where January temperatures plunge sharply below freezing — while private flat-shares in Almaty’s Bostandyk or Medeu districts or Astana’s Left Bank appeal to senior cohorts.\n\nRoom occupancy tiers, annual KZT accommodation contracts, mandatory chest-radiography/medical-clearance check-in slips, and tenancy-host notifications vary by institution; confirm exact room allocation and tariff tables directly through your university housing portal on nu.edu.kz/en or studyinkz.kz/en.',
        bullets: [
          'Confirm residence-hall room allocation and medical check-in paperwork with the campus housing directorate before flying',
          'Verify that any off-campus landlord agrees in writing to complete host-address migration notification for foreign tenants',
          'Budget for continental winter gear tailored to Astana steppe winds or Almaty winter snowfalls',
        ],
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        headingEn: 'Post-arrival migration notification, Kazakh IIN tax numbers, and IMEI SIM linking',
        bodyEn:
          'Administrative setup during Week 1 in Kazakhstan follows a strict statutory sequence coordinated by your host campus registrar: logging foreign-arrival notification with migration authorities within prescribed calendar days, obtaining a Kazakh Individual Identification Number (IIN) through a Public Service Centre (TsON), opening a local KZT debit/QR banking account, and registering your passport, IIN, and handset IMEI code to keep a local mobile SIM active.\n\nComparable post-arrival address-logging clocks apply across Kyrgyzstan, Uzbekistan, and Armenia. This guide provides general educational information, not legal, immigration, or financial advice — verify active C9 study-visa, migration-notification, and IIN rules on official Republic of Kazakhstan government portals and studyinkz.kz/en.',
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        headingEn: 'Multilingual classrooms, credit-hour workloads, and campus facilities',
        bodyEn:
          'Kazakhstan operates a Bologna three-cycle credit architecture (Bachelor, Master, PhD) across Kazakh-, Russian-, and English-delivered streams. Nazarbayev University (nu.edu.kz/en) conducts degree teaching and assessment in English (requiring IELTS Academic or TOEFL iBT, plus GRE or GMAT Focus on designated graduate tracks), whereas national universities such as Al-Farabi KazNU run multilingual streams entered via international admissions interviews alongside Russian/Kazakh foundation courses.\n\nCampuses provide digital research libraries, athletic complexes, subsidised student dining halls, primary polyclinic posts, and student-governed robotics, debate, and cultural clubs.',
        bullets: [
          'Bologna ECTS-aligned semester calendars across Astana and Almaty campuses (studyinkz.kz/en)',
          '24/7 academic libraries, indoor winter sports halls, campus clinics, and student-run societies',
          'Everyday urban navigation assisted by basic Russian or Kazakh phrases alongside transit/payment apps',
        ],
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        headingEn: 'Verifying live campus handbooks before departure',
        bodyEn:
          'Consult nu.edu.kz/en for Astana residential-college regulations and studyinkz.kz/en (Ministry of Science and Higher Education platform) for accredited Kazakh public and private university profiles.\n\nAlways rely on written arrival instructions emailed by your admitting university’s international office rather than informal social-media threads.',
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
    ],
    faqs: [
      {
        questionEn: 'Why do international students in Kazakhstan apply for an IIN number shortly after arrival?',
        answerEn:
          'An Individual Identification Number (IIN) issued via Kazakh Public Service Centres (TsON) is required to open local KZT bank cards, link your mobile SIM and phone IMEI, and access digital public/campus services; follow your campus international office’s Week-1 checklist.',
        sourceUrls: ['https://studyinkz.kz/en'],
      },
      {
        questionEn: 'How do Astana and Almaty campus environments differ for overseas students?',
        answerEn:
          'Astana features modern skywalk-linked residential campuses such as Nazarbayev University (nu.edu.kz/en) built for severe continental winters, whereas Almaty’s university districts sit in a milder mountain-foothill metropolis with extensive urban transit; verify housing options on studyinkz.kz/en.',
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        questionEn: 'Which languages are used inside Kazakh university classrooms and off campus?',
        answerEn:
          'Nazarbayev University teaches fully in English, and national campuses like Al-Farabi KazNU offer English, Kazakh, and Russian tracks (studyinkz.kz/en), while Russian and Kazakh remain the primary everyday tongues across municipal shops and transport.',
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
      {
        questionEn: 'Who submits post-arrival migration notification for foreign students in Kazakhstan?',
        answerEn:
          'Your admitting university (and your dormitory administration or private landlord) coordinates statutory host-side migration notification within days of border entry — report your arrival immediately to the campus international office.',
        sourceUrls: ['https://nu.edu.kz/en', 'https://studyinkz.kz/en'],
      },
    ],
  },

  'studying-in-russia-cis-vs-other-destinations': {
    descriptionEn:
      'Structural benchmarking of Russia and Kazakhstan/CIS (studyinrussia.ru, nu.edu.kz) against Anglophone and Schengen systems — RUB/KZT contract & quota models, podfak vs IELTS/TOEFL gates, Spetsialitet vs Bologna degrees, and licensure portability.',
    sections: [
      {
        headingEn: 'Benchmarking structural education variables rather than country headlines',
        bodyEn:
          'Evaluating the Russian Federation (studyinrussia.ru/en/) and Eurasian Bologna systems such as Kazakhstan (exemplified by Nazarbayev University, nu.edu.kz/) against Anglophone (United States, United Kingdom, Canada, Australia) or Schengen European study destinations requires comparing concrete statutory mechanics: degree cycle architecture, state tuition subsidies, preparatory-language buffers, and cross-border professional licensing.\n\nNo jurisdiction dominates across all disciplines; build an objective side-by-side matrix tied to your exact major, graduation horizon, and target post-study labour market.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        headingEn: 'State-subsidised quotas and RUB/KZT contracts versus Anglophone international fee bands',
        bodyEn:
          'Anglophone public universities generally bill non-resident international undergraduates unsubsidised tuition multiples alongside higher metropolitan housing outlays. By contrast, Russia allocates thousands of annual state-funded government-quota places waiving tuition and offering subsidised obshchezhitie dormitories (studyinrussia.ru/en/), while fee-paying RUB/KZT contract tariffs and merit-funded fellowships at research campuses such as Nazarbayev University (nu.edu.kz/) follow distinct domestic cost bases.\n\nBecause net outlay hinges on exact chair fees, currency fluctuations, and living-cost tiers (Moscow vs regional cities), compare current official fee schedules per programme rather than generic country averages.',
        bullets: [
          'Audit published annual contract tariffs in RUB, KZT, USD, GBP, or EUR directly on each shortlisted faculty’s treasury page',
          'Compare competitive state-quota waivers (studyinrussia.ru/en/) and Astana merit fellowships (nu.edu.kz/) against Western merit/need aid',
          'Contrast subsidised state-university hostel beds against private student-housing markets abroad',
        ],
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        headingEn: 'Podfak preparatory immersion versus direct IELTS/TOEFL Anglophone admission',
        bodyEn:
          'Studying in the UK, USA, Canada, or Australia places you in an English-speaking civic and academic setting from Day 1, gated upfront by standardized English thresholds — ETS TOEFL iBT (two-year validity from test date) or IELTS Academic (two-year IELTS partner recency recommendation). Across Russia and the CIS, full English-medium delivery operates at autonomous campuses such as nu.edu.kz/ and in selected STEM/medical cohorts on studyinrussia.ru/en/, whereas the widest chair catalogue runs in Russian or national CIS languages.\n\nEntering a Russian-medium chair adds a 9-to-12-month preparatory faculty (podfak) year, trading an extra calendar year for full bilateral technical fluency.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        headingEn: 'Spetsialitet and Bologna degree structures versus centralized Western clearinghouses',
        bodyEn:
          'Application mechanics diverge sharply: UK undergraduates route through UCAS caps, US freshmen navigate Common App holistic review, and Continental European states use national portals (Uni-Assist, Parcoursup), whereas CIS and Russian applicants generally lodge direct institutional dossiers or compete in Russia’s federal quota portal (studyinrussia.ru/en/) alongside faculty subject exams or Olympiads.\n\nStructurally, Kazakhstan aligns with three-cycle Bologna ECTS degrees (nu.edu.kz/), while Russia operates four-year Bakalavriat and two-year Magistratura tracks parallel to five-to-six-year single-tier Spetsialitet diplomas in engineering, clinical medicine, and arts.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        headingEn: 'Post-study work rights, consular sponsorship, and regulated-profession licensing',
        bodyEn:
          'Several Anglophone and Schengen states publish defined post-graduation open work-permit schemes (such as UK Graduate visas, Canadian PGWP, or European job-seeker permits), whereas post-study employment in Russia and CIS republics follows national work-permit exemptions, Eurasian Economic Union rules, or employer-sponsored visa statutes that must be verified country by country.\n\nFor regulated professions — clinical medicine, dentistry, architecture, pharmacy, and chartered engineering — home-country statutory boards (for example India’s NMC FMGL rules or North American/UK medical councils) enforce identical or country-specific licensing exams regardless of where you studied. This guide provides general educational information, not legal, immigration, financial, or professional-licensing advice — verify visa, work-right, and recognition statutes directly on official government and regulator portals alongside studyinrussia.ru/en/ and nu.edu.kz/.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        headingEn: 'Executing a programme-by-programme scorecard across shortlisted faculties',
        bodyEn:
          'Replace broad region-vs-region debates with a five-column comparison table scoring two specific Russian/CIS offers (from studyinrussia.ru/en/ or nu.edu.kz/) against two specific European, Asian, or Anglophone offers across: (1) accredited syllabus & laboratory depth, (2) total multi-year net cost including any podfak year, (3) classroom and municipal language fit, (4) post-study visa/work statutes, and (5) home-regulator diploma equivalency.\n\nVerify every cell directly from primary university and ministerial websites prior to paying deposits.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do degree structures in Russia and Kazakhstan compare with UK or US degrees?',
        answerEn:
          'Kazakhstan (nu.edu.kz/) follows a three-cycle Bologna Bachelor-Master-PhD model, whereas Russia (studyinrussia.ru/en/) combines four-year Bakalavriat and two-year Magistratura degrees with five-to-six-year single-tier Spetsialitet diplomas in clinical, engineering, and creative fields.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        questionEn: 'Why must applicants factor in the podfak year when comparing total costs against Western degrees?',
        answerEn:
          'If your target Russian or CIS chair is taught in Russian rather than English, completing a 9-to-12-month preparatory faculty (podfak) adds one year of living outlays (and contract tuition unless covered by a state quota) to your overall graduation timeline.',
        sourceUrls: ['https://studyinrussia.ru/en/'],
      },
      {
        questionEn: 'Are fully English-delivered research universities available inside the CIS region?',
        answerEn:
          'Yes — autonomous institutions such as Nazarbayev University in Astana (nu.edu.kz/) conduct teaching and research in English using IELTS Academic or TOEFL iBT entry gates, alongside English-taught STEM and MSc tracks indexed on studyinrussia.ru/en/.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
      {
        questionEn: 'How should applicants compare cross-border diploma recognition across destinations?',
        answerEn:
          'Check state accreditation registers in the study country alongside bilateral recognition conventions, apostille requirements, and statutory licensing-board rules (such as medical or engineering regulators) in the exact jurisdiction where you intend to work or pursue a PhD.',
        sourceUrls: ['https://studyinrussia.ru/en/', 'https://nu.edu.kz/'],
      },
    ],
  },

  'national-id-cards-for-students-in-the-gulf': {
    descriptionEn:
      'Biometric civil residence smartcards across the GCC — UAE Emirates ID (ICP), Saudi Muqeem/Absher Iqama, Qatar QID, Bahrain iGA CPR, Oman Resident Card, and Kuwait PACI Civil ID.',
    sections: [
      {
        headingEn: 'Biometric civil smartcards versus passport entry-visa foils',
        bodyEn:
          'Once a Gulf higher-education sponsor converts an arrival entry permit into student residency, civil-registry authorities issue a chip-enabled national residence identity smartcard rather than relying on a paper passport foil. Across all six GCC states, this physical or mobile-wallet credential serves as the primary statutory proof of lawful student domicile.\n\nTelecom KYC onboarding, retail bank IBAN activation, municipal lease registration (such as Ejari or Tawtheeq), outpatient clinic check-in, and automated e-Gate border lanes all query your civil identity number. This guide provides general educational information, not legal or immigration advice — confirm active smartcard regulations directly on u.ae, icp.gov.ae, my.gov.sa, portal.www.gov.qa, and iga.gov.bh.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
          'https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a',
        ],
      },
      {
        headingEn: 'Issuing registries and statutory card nomenclature across the six GCC states',
        bodyEn:
          'Each Gulf state operates an independent civil-information database and digital identity app linked to interior or eGovernment ministries:',
        bullets: [
          'United Arab Emirates — Emirates ID issued by the Federal Authority for Identity, Citizenship, Customs and Port Security (icp.gov.ae, u.ae) via a unified residency-and-ID dossier',
          'Saudi Arabia — Resident Identity (Iqama) tied to university sponsorship and administered on Absher and Muqeem (my.gov.sa)',
          'Qatar — Qatar ID (QID) issued by the Ministry of Interior as standalone residency proof replacing passport stickers (portal.www.gov.qa)',
          'Bahrain — Central Population Registry (CPR) Identity Card managed by the Information & eGovernment Authority (iga.gov.bh)',
          'Oman — Resident Card administered by Royal Oman Police Directorate General of Civil Status',
          'Kuwait — Civil ID issued by the Public Authority for Civil Information (PACI)',
        ],
        sourceUrls: [
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
          'https://my.gov.sa/en/services/116997',
          'https://portal.www.gov.qa/wps/portal/labor/topicsEN/Visas%20and%20Official%20Documents/Residence%20Permit%20and%20QID',
          'https://www.iga.gov.bh/en/category/id-card-and-civil-record-services',
        ],
      },
      {
        headingEn: 'Onshore medical screening, biometric capture, and unified university sponsorship',
        bodyEn:
          'Incoming students rarely lodge standalone civil-ID applications prior to landing. Instead, your admitting university’s visa compliance desk initiates the unified dossier using an official certificate of enrolment or admission (as specified on ICP’s New Identity Card Issuance service at icp.gov.ae).\n\nCard printing unlocks only after onshore arrival, authorised government medical-fitness clearance, and ten-print biometric fingerprint plus facial capture at a designated service centre. Because smartcard expiry mirrors student-residency validity, card and residency expiration dates move in lockstep.',
        sourceUrls: [
          'https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a',
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
        ],
      },
      {
        headingEn: 'Everyday KYC, e-Gate transit, and campus systems unlocked by your civil ID number',
        bodyEn:
          'Holding an active physical smartcard (and its verified digital-wallet counterpart) enables essential onshore infrastructure:',
        bullets: [
          'Completing central-bank KYC checks for a student current/debit account and local IBAN',
          'Activating postpaid or prepaid mobile SIMs and residential fibre broadband in your legal name',
          'Registering off-campus residential tenancies or university residence hall contracts',
          'Presenting health-insurance policy linkage at licensed hospitals and outpatient clinics',
          'Clearing smart airport e-Gates upon re-entry without queuing for manual stamping',
          'Authenticating national single-sign-on portals and proctored examination check-ins',
        ],
        sourceUrls: [
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
          'https://portal.www.gov.qa/wps/portal/labor/topicsEN/Visas%20and%20Official%20Documents/Residence%20Permit%20and%20QID',
        ],
      },
      {
        headingEn: 'Lost-card replacement workflows, sponsor record updates, and custody duties',
        bodyEn:
          'Several GCC jurisdictions mandate carrying valid civil identification when off campus and levy administrative late penalties if a card lapses unrenewed or remains unreported after loss. Should a card be misplaced, damaged, or stolen, file an immediate replacement request through the issuing registry (such as ICP smart services, Absher, Metrash2/Hukoomi, or iGA).\n\nWhenever you transfer institutions, switch degree levels, or update passport particulars, notify your university visa liaison promptly so civil-registry records stay synchronised.',
        sourceUrls: [
          'https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a',
          'https://www.iga.gov.bh/en/category/id-card-and-civil-record-services',
        ],
      },
      {
        headingEn: 'Checking live card-issuance tariffs and biometric centre rules at the source',
        bodyEn:
          'Issuance charges, courier pickup procedures, and medical-screening clinic lists vary across countries — and inside the UAE between federal ICP centres and Dubai residency channels — so consult primary eGovernment portals directly before booking travel.\n\nBookmark icp.gov.ae and u.ae for the UAE, my.gov.sa for Saudi Arabia, portal.www.gov.qa for Qatar, and iga.gov.bh for Bahrain alongside your university’s international student handbook.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
          'https://my.gov.sa/en/services/116997',
          'https://portal.www.gov.qa/wps/portal/labor/topicsEN/Visas%20and%20Official%20Documents/Residence%20Permit%20and%20QID',
          'https://www.iga.gov.bh/en/category/id-card-and-civil-record-services',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does an incoming student lodge the GCC civil ID request independently before travel?',
        answerEn:
          'Ordinarily your sponsoring university initiates the unified residence-and-ID file using your passport and enrolment certificate, while you complete onshore medical screening and biometric capture after arrival; confirm exact handoffs with your campus visa desk.',
        sourceUrls: ['https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a'],
      },
      {
        questionEn: 'Why must students keep their Emirates ID, Iqama, QID, or CPR accessible off campus?',
        answerEn:
          'Civil-identity smartcards are required across banking KYC, SIM registration, clinic intake, tenancy portals, and airport e-Gates, and carrying valid ID is a statutory obligation in multiple GCC states — check your host state’s portal for exact rules.',
        sourceUrls: ['https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id'],
      },
      {
        questionEn: 'How does civil smartcard expiry relate to my student residency permit?',
        answerEn:
          'Smartcard validity is bound directly to the underlying student residence permit; once residency expires or is cancelled upon graduation, the civil card ceases to be valid until renewed or closed.',
        sourceUrls: ['https://portal.www.gov.qa/wps/portal/labor/topicsEN/Visas%20and%20Official%20Documents/Residence%20Permit%20and%20QID'],
      },
      {
        questionEn: 'What procedure applies if an Emirates ID, QID, or CPR card is misplaced or damaged?',
        answerEn:
          'Report the loss immediately and order a replacement smartcard through the issuing authority’s digital portal (for example ICP in the UAE, Hukoomi/MOI in Qatar, or iGA in Bahrain) so banking and telecom access are not interrupted.',
        sourceUrls: [
          'https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e5a',
          'https://www.iga.gov.bh/en/category/id-card-and-civil-record-services',
        ],
      },
      {
        questionEn: 'Where are current biometric service charges and required enrolment certificates published?',
        answerEn:
          'Card tariffs and documentary checklists differ by state and update periodically — check icp.gov.ae, my.gov.sa, portal.www.gov.qa, or iga.gov.bh rather than relying on third-party fee tables.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id',
          'https://my.gov.sa/en/services/116997',
        ],
      },
    ],
  },

  'how-to-check-a-gulf-university-is-officially-recognised': {
    descriptionEn:
      'Four-step due-diligence workflow for verifying institutional licensure and degree-level accreditation on UAE CAA, Dubai KHDA, Study in Saudi, and Qatar MoEHE registers prior to paying deposits.',
    sections: [
      {
        headingEn: 'Dual verification before paying tuition deposits: institutional licence plus degree entry',
        bodyEn:
          'Before wiring an application fee or seat deposit to any higher-education provider across the six GCC jurisdictions (UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait), run a two-layer audit on government databases: confirm first that the provider holds an active institutional operating licence, and second that your exact degree title carries programmatic accreditation.\n\nMarketing prospectuses, commercial league tables, and recruitment agents never establish statutory degree validity. This guide provides general educational information, not legal or professional-licensing advice — inspect primary registers directly at caa.ae, web.khda.gov.ae/en/, studyinsaudi.sa/en, and edu.gov.qa/en/.',
        sourceUrls: ['https://www.caa.ae/', 'https://web.khda.gov.ae/en/'],
      },
      {
        headingEn: 'Step 1 — Pinpoint the statutory register governing your campus location',
        bodyEn:
          'Because every GCC state (and within the UAE, federal onshore versus Dubai free-zone jurisdictions) maintains its own statutory directory, open the exact database tied to the physical teaching site:',
        bullets: [
          'UAE federal register — Commission for Academic Accreditation (caa.ae) under MoHESR',
          'Dubai free-zone & private higher-education directory — Knowledge and Human Development Authority (web.khda.gov.ae/en/)',
          'Saudi Arabia — Ministry of Education Study in Saudi directory (studyinsaudi.sa/en) alongside ETEC/NCAAA listings',
          'Qatar — Ministry of Education and Higher Education higher-education directory (edu.gov.qa/en/)',
        ],
        sourceUrls: [
          'https://www.caa.ae/',
          'https://web.khda.gov.ae/en/',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/',
        ],
      },
      {
        headingEn: 'Step 2 — Match exact legal entity name, degree award level, and concentration',
        bodyEn:
          'Query the provider under its full registered legal title rather than an informal acronym, then drill down into its approved academic catalogue. Institutional licensure alone does not automatically cover newly launched majors or unaccredited concentrations.\n\nVerify that the award nomenclature (for example BSc versus Bachelor of Applied Science), study mode, and delivery campus match your offer letter word for word.',
        bullets: [
          'Query the complete legal name of the awarding university or college',
          'Locate the exact degree title, level, and major concentration on the active list',
          'Check that the listed campus emirate or city matches your physical teaching site',
          'Confirm the entry shows active accreditation rather than suspended or teach-out status',
        ],
        sourceUrls: ['https://www.caa.ae/', 'https://web.khda.gov.ae/en/'],
      },
      {
        headingEn: 'Step 3 — Audit transnational branch campuses and home-country equivalency rules',
        bodyEn:
          'When evaluating an overseas branch campus operating inside a Gulf education zone, verify two separate records: local host-zone authorization (such as KHDA permit listing in Dubai or Qatar MoEHE approval) AND the home parent university’s quality-assurance register in its country of charter (for example UK QAA/OfS, Australian TEQSA, or US regional institutional accreditation).\n\nIf you plan to sit civil-service exams, postgraduate admissions, or statutory clinical/engineering boards in your country of citizenship, separately check that authority’s foreign-degree equivalence rules.',
        sourceUrls: ['https://web.khda.gov.ae/en/', 'https://www.edu.gov.qa/en/'],
      },
      {
        headingEn: 'Step 4 — Request direct register URLs and reject paid seat-promise pressure',
        bodyEn:
          'Whenever a course title cannot be located on the public portal, email the university registrar requesting the direct government register URL and decree or permit reference in writing before remitting funds.\n\nTreat countdown fee pressure or third-party claims of assured admission in exchange for agency commissions as red flags — legitimate licensed universities publish transparent accreditation links and never sell seats.',
        bullets: [
          'Request the exact caa.ae, web.khda.gov.ae, studyinsaudi.sa, or edu.gov.qa listing URL in writing',
          'Withhold tuition transfers until both institutional and degree-level entries are verified',
          'Reject agents claiming paid seat reservations outside official university portals',
          'Archive PDF or dated screenshots of the official register entry with your offer dossier',
        ],
        sourceUrls: ['https://www.caa.ae/', 'https://studyinsaudi.sa/en'],
      },
    ],
    faqs: [
      {
        questionEn: 'How can an applicant verify whether a Gulf university degree holds official recognition?',
        answerEn:
          'Look up both the institution’s active licence and the exact degree title on the host jurisdiction’s statutory portal — such as caa.ae and web.khda.gov.ae/en/ in the UAE, studyinsaudi.sa/en in Saudi Arabia, or edu.gov.qa/en/ in Qatar.',
        sourceUrls: ['https://www.caa.ae/', 'https://web.khda.gov.ae/en/'],
      },
      {
        questionEn: 'Why is an institutional licence lookup insufficient without checking the specific degree title?',
        answerEn:
          'A licensed institution may hold programmatic accreditation for established faculties while a newer major is still under review or unaccredited; match the exact award title, level, and campus.',
        sourceUrls: ['https://www.caa.ae/'],
      },
      {
        questionEn: 'What action should I take if a proposed major does not appear on the ministry portal?',
        answerEn:
          'Pause any fee transfer and ask the university admissions registrar to supply the direct link or official accreditation reference on the government register before proceeding.',
        sourceUrls: ['https://www.caa.ae/', 'https://www.edu.gov.qa/en/'],
      },
      {
        questionEn: 'Does host-country accreditation in the GCC automatically establish home-country equivalence?',
        answerEn:
          'No — domestic recognition in your country of citizenship or future practice is governed by your home ministry or professional licensing council, which you must check independently.',
        sourceUrls: ['https://studyinsaudi.sa/en', 'https://www.edu.gov.qa/en/'],
      },
    ],
  },

  'free-zone-and-licensed-branch-institutions-in-the-uae-explained': {
    descriptionEn:
      'Jurisdictional split between federal MoHESR/CAA onshore accreditation and Dubai KHDA free-zone branch-campus licensing in the UAE — dual oversight, home-charter degrees, and public attestation implications.',
    sections: [
      {
        headingEn: 'Federal onshore jurisdiction versus emirate-level education free zones',
        bodyEn:
          'Higher education inside the United Arab Emirates operates across two distinct statutory perimeters: the federal onshore framework governed by the Ministry of Higher Education and Scientific Research (mohesr.gov.ae/en/) through its Commission for Academic Accreditation (caa.ae), and designated academic free zones overseen by emirate-level authorities.\n\nIn Dubai — particularly within Dubai Knowledge Park and Dubai International Academic City — transnational branch campuses and zone-based providers fall under the licensing remit of the Knowledge and Human Development Authority (web.khda.gov.ae/en/). This guide provides general educational information, not legal advice — check active statutory listings on caa.ae, web.khda.gov.ae/en/, mohesr.gov.ae/en/, and u.ae.',
        sourceUrls: [
          'https://www.caa.ae/',
          'https://web.khda.gov.ae/en/',
          'https://www.mohesr.gov.ae/en/',
        ],
      },
      {
        headingEn: 'Onshore federal universities and CAA programmatic accreditation under MoHESR',
        bodyEn:
          'Federal public institutions and onshore-chartered private universities submit both institutional governance and individual degree syllabi to the Commission for Academic Accreditation (caa.ae). Once approved, their awards enter the federal MoHESR national register automatically.\n\nApplicants targeting UAE federal public-sector employment, onshore regulated licensure, or inter-university credit mobility into federal institutions commonly prioritise CAA-listed awards verified directly on caa.ae.',
        sourceUrls: ['https://www.caa.ae/', 'https://www.mohesr.gov.ae/en/'],
      },
      {
        headingEn: 'Dubai free-zone academic permits, KHDA quality review, and home-campus charters',
        bodyEn:
          'International branch campuses situated inside Dubai’s academic free zones typically award the degree parchment of their overseas parent university (for instance a British, Australian, Indian, or European home charter) while operating locally under an Academic Authorization Permit issued by KHDA (web.khda.gov.ae/en/).\n\nKHDA’s University Quality Assurance International Board audits equivalence between the Dubai branch and the home-country parent senate, and certain free-zone branches additionally apply for dual federal CAA licensure.',
        bullets: [
          'Dubai Knowledge Park & Dubai International Academic City providers operate under KHDA permits (web.khda.gov.ae/en/)',
          'Transnational branch campuses confer diplomas under their overseas home university’s statutory charter',
          'Selected branch campuses obtain dual KHDA authorization and federal CAA programmatic accreditation (caa.ae)',
          'Verify every oversight layer separately rather than assuming uniform UAE-wide status',
        ],
        sourceUrls: ['https://web.khda.gov.ae/en/', 'https://www.caa.ae/'],
      },
      {
        headingEn: 'Mapping licensing jurisdiction to post-graduation attestation and career use',
        bodyEn:
          'Choosing between an onshore CAA degree and a KHDA-licensed overseas branch diploma hinges on where your credential must be certified after graduation. KHDA certifies degrees awarded by Dubai-permitted free-zone campuses within Dubai, whereas federal MoHESR attestation and overseas ministry equivalency distinguish between UAE national degrees and foreign branch awards.\n\nBefore accepting an offer, define your downstream goals — Dubai private-sector hiring, UAE federal government service, or postgraduate entry abroad — and ask the registrar to confirm in writing which stamps the diploma qualifies for.',
        bullets: [
          'Clarify whether your career path requires federal MoHESR/CAA status, KHDA certification, or overseas parent-charter recognition',
          'Confirm on caa.ae whether a free-zone branch also holds optional federal CAA programme accreditation',
          'Check home-country foreign-campus equivalency rules if returning outside the UAE after graduation',
          'Obtain written confirmation of awarding senate and regulatory permits prior to enrolment',
        ],
        sourceUrls: [
          'https://web.khda.gov.ae/en/',
          'https://www.mohesr.gov.ae/en/',
          'https://u.ae/en/information-and-services/education',
        ],
      },
      {
        headingEn: 'Executing a side-by-side CAA, KHDA, and parent-regulator lookup',
        bodyEn:
          'Run three rapid checks before remitting tuition: query caa.ae for federal onshore or dual-accredited programmes, query web.khda.gov.ae/en/ Higher Education Directory for Dubai free-zone campuses, and inspect the overseas parent university’s home national regulator where a transnational degree is awarded.\n\nBecause permit scopes and dual-accreditation agreements evolve each academic cycle, re-verify live register entries on u.ae, mohesr.gov.ae/en/, caa.ae, and web.khda.gov.ae/en/ directly.',
        sourceUrls: [
          'https://www.caa.ae/',
          'https://web.khda.gov.ae/en/',
          'https://u.ae/en/information-and-services/education',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do Dubai academic free zones differ legally from onshore UAE university campuses?',
        answerEn:
          'Onshore UAE universities are licensed and programme-accredited federally by MoHESR’s Commission for Academic Accreditation (caa.ae), whereas Dubai free-zone branch campuses operate under emirate-level KHDA academic permits (web.khda.gov.ae/en/) unless they also secure dual CAA accreditation.',
        sourceUrls: ['https://www.caa.ae/', 'https://web.khda.gov.ae/en/'],
      },
      {
        questionEn: 'Who confers the degree parchment at a KHDA-permitted international branch campus?',
        answerEn:
          'Most Dubai free-zone branch campuses confer the degree of their overseas parent university audited against home-campus standards by KHDA, though some providers also hold dual federal CAA accreditation — check both directories.',
        sourceUrls: ['https://web.khda.gov.ae/en/', 'https://www.caa.ae/'],
      },
      {
        questionEn: 'Can an institution hold both KHDA licensing and federal CAA accreditation?',
        answerEn:
          'Yes — several Dubai-based private and branch universities appear on both web.khda.gov.ae/en/ and caa.ae; always search your exact programme title on both portals to confirm.',
        sourceUrls: ['https://www.caa.ae/', 'https://web.khda.gov.ae/en/'],
      },
      {
        questionEn: 'Where do I check current UAE higher-education jurisdiction rules officially?',
        answerEn:
          'Consult u.ae/en/information-and-services/education, mohesr.gov.ae/en/, caa.ae, and web.khda.gov.ae/en/ before paying any admission deposit.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://www.mohesr.gov.ae/en/',
        ],
      },
    ],
  },

  'how-to-choose-a-gulf-country-to-study-in': {
    descriptionEn:
      'Decision matrix for shortlisting among the six GCC states (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait) — portal architecture, institution mix, Arabic/English delivery, and sponsorship mechanics.',
    sections: [
      {
        headingEn: 'Six sovereign GCC higher-education jurisdictions rather than one unified market',
        bodyEn:
          'Applicants referring to the Gulf are actually comparing six sovereign Gulf Cooperation Council (GCC) regulatory systems — the United Arab Emirates, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait — each operating distinct ministry portals, currency regimes (AED, SAR, QAR, OMR, BHD, KWD), quality-assurance agencies, and student-residency statutes.\n\nFiltering down to one or two target states before comparing individual faculties prevents incompatible paperwork. This guide provides general educational information, not immigration or financial advice — verify national rules on u.ae, mohesr.gov.ae/en, studyinsaudi.sa/en, and edu.gov.qa/en/Pages/default.aspx.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Six structural filters that differentiate UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait',
        bodyEn:
          'Score each GCC state against six structural criteria in order of your non-negotiable constraints, verifying live figures per cycle on official portals:',
        bullets: [
          'Application architecture — decentralized direct institutional portals (UAE, Qatar, Oman/Bahrain/Kuwait) versus Saudi Arabia’s centralized Study in Saudi gateway (studyinsaudi.sa/en)',
          'Institutional ecosystem — transnational branch hubs (Dubai DIAC/DKP, Doha Education City) versus large state research campuses',
          'Language of delivery — English-medium STEM/business/medical faculties versus Arabic-medium law, humanities, and education chairs',
          'Currency and net cost — annual tuition plus metropolitan housing across AED, SAR, QAR, OMR, BHD, and KWD budgets',
          'Residency sponsorship workflow — campus-sponsored student visas, onshore medical tests, and work-restriction rules',
          'Downstream licensure portability — statutory accreditation registers (MoHESR/CAA, ETEC/NCAAA, Qatar MoEHE) and home-country equivalency',
        ],
        sourceUrls: [
          'https://www.mohesr.gov.ae/en',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Aligning institutional models across UAE, Qatar, Saudi Arabia, and the eastern/northern GCC',
        bodyEn:
          'Structural strengths cluster differently across the peninsula. Candidates seeking dense concentrations of overseas branch campuses alongside private and federal universities frequently benchmark the UAE (u.ae/en/information-and-services/education) and Qatar’s Education City / public ecosystem (edu.gov.qa/en/Pages/default.aspx). Candidates prioritising comprehensive state-subsidised public research campuses and centralized ministry scholarship tracks examine Saudi Arabia via studyinsaudi.sa/en.\n\nMeanwhile, Oman, Bahrain, and Kuwait combine national public universities with specialized medical, maritime, polytechnic, and American/British-affiliated private colleges that merit direct faculty-level comparison.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Shortlisting two jurisdictions and validating programme accreditation',
        bodyEn:
          'Narrow your search to two GCC states, pull three accredited departments offering your exact major in each, and audit them solely through primary ministry and university websites.\n\nConfirm programmatic accreditation early — via MoHESR (mohesr.gov.ae/en) in the UAE, Study in Saudi (studyinsaudi.sa/en) in Saudi Arabia, or Qatar MoEHE (edu.gov.qa/en/Pages/default.aspx) — before submitting transcripts or deposits.',
        sourceUrls: [
          'https://www.mohesr.gov.ae/en',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/Pages/default.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does one GCC country outrank the others across every academic discipline?',
        answerEn:
          'No — fit depends on whether you want transnational branch campuses, centralized state-university scholarship tracks, specific STEM or clinical laboratories, or lower secondary-city housing costs; benchmark concrete departments on official portals.',
        sourceUrls: ['https://u.ae/en/information-and-services/education', 'https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'Why narrow down the GCC jurisdiction before comparing individual faculties?',
        answerEn:
          'Each of the six GCC states enforces separate school-certificate equivalency rules, currency cost structures, ministry portals, and student-residency sponsorship procedures.',
        sourceUrls: ['https://www.mohesr.gov.ae/en', 'https://www.edu.gov.qa/en/Pages/default.aspx'],
      },
      {
        questionEn: 'Can an international candidate submit applications in multiple GCC states simultaneously?',
        answerEn:
          'Yes — because no GCC-wide clearinghouse exists, submitting a Study in Saudi file (studyinsaudi.sa/en) does not restrict parallel direct applications to universities in the UAE, Qatar, Oman, Bahrain, or Kuwait.',
        sourceUrls: ['https://studyinsaudi.sa/en', 'https://u.ae/en/information-and-services/education'],
      },
      {
        questionEn: 'Where do I verify ministry oversight before accepting an offer in the UAE, Saudi Arabia, or Qatar?',
        answerEn:
          'Check mohesr.gov.ae/en and u.ae for the UAE, studyinsaudi.sa/en for Saudi Arabia, and edu.gov.qa/en/Pages/default.aspx for Qatar, plus your home country’s equivalency board if returning home later.',
        sourceUrls: [
          'https://www.mohesr.gov.ae/en',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en/Pages/default.aspx',
        ],
      },
    ],
  },

  'will-my-school-board-be-recognized-by-gulf-universities': {
    descriptionEn:
      'Secondary school-leaving credential mapping across GCC universities — CBSE/CISCE, British IGCSE+A-Level/AS, IB Diploma, American High School Diploma, and UAE MoE / GCC high-school equivalency certificates.',
    sections: [
      {
        headingEn: 'Curriculum-specific credential mapping rather than blanket board yes/no lists',
        bodyEn:
          'Admissions registrars across the UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait routinely evaluate diverse expatriate and overseas secondary curricula — including Indian CBSE and CISCE (ICSE/ISC), British GCSE/IGCSE paired with AS/A-Levels, the International Baccalaureate (IB) Diploma, American High School Diplomas, and Arab/national Thanaweya certificates.\n\nEvaluation centres on two technical questions: how your board’s grading scale converts into faculty subject minimums, and whether a ministry Certificate of Equivalency is mandatory prior to matriculation. This guide provides general educational information, not legal advice — check active rules on moe.gov.ae/en, u.ae, studyinsaudi.sa/en, and edu.gov.qa/en.',
        sourceUrls: [
          'https://www.moe.gov.ae/en',
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
        ],
      },
      {
        headingEn: 'Ministry high-school certificate equalization and legalisation chains',
        bodyEn:
          'Secondary diplomas issued outside the host state’s national curriculum — or earned abroad — frequently require formal equalization plus diplomatic or apostille attestation before final university registration. In the UAE, the Ministry of Education administers digital High-School Certificate Equalization (detailed on u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates and moe.gov.ae/en), checking total years of schooling, accredited school status, and subject stream rules.\n\nSaudi Arabia (studyinsaudi.sa/en) and Qatar (edu.gov.qa/en) enforce parallel ministry authentication workflows whose document chains differ by issuing country.',
        bullets: [
          'Confirm whether your curriculum requires host-ministry High-School Certificate Equalization before Semester 1 census',
          'Verify minimum completed schooling years (for example 12-year completion rules on British and international tracks)',
          'Allow lead time for issuing-board verification, foreign-ministry stamps, or Hague Apostille / embassy legalisation',
          'Check STEM/Medicine stream subject mandates (such as senior-year Physics, Chemistry, Biology, or Calculus)',
        ],
        sourceUrls: [
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en',
        ],
      },
      {
        headingEn: 'How CBSE/ISC, British A-Levels, US High School Diplomas, and IB Diplomas are read',
        bodyEn:
          'Indian CBSE Class XII and CISCE ISC mark sheets are assessed on overall percentage aggregate plus individual theory/practical marks in prerequisite subjects. British-curriculum files combine a specified count of IGCSE/GCSE passes with advanced-level passes at AS or full A-Level (verify exact subject counts per faculty, as medicine and engineering enforce strict A-Level science rules).\n\nAmerican-curriculum diplomas are evaluated alongside multi-year cumulative GPA, accredited school transcripts, and — at several universities or ministry equalization desks — SAT/AP subject benchmarks, whereas IB candidates must distinguish full IB Diploma completion (with HL subject minimums) from standalone IB Course Certificates.',
        sourceUrls: [
          'https://www.moe.gov.ae/en',
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
        ],
      },
      {
        headingEn: 'Assembling a board-specific secondary dossier ahead of intake deadlines',
        bodyEn:
          'Compile certified final board pass certificates, Grades 10–12 (or Years 11–13) official transcripts, school accreditation proof where requested for US/private curricula, and verified English/aptitude scores.\n\nBecause conversion tables and provisional-admission grace windows for pending August board results vary by campus, download the curriculum-specific table from your target university’s undergraduate admissions page alongside moe.gov.ae/en, studyinsaudi.sa/en, or edu.gov.qa/en.',
        bullets: [
          'Official final secondary board pass certificate plus multi-year transcripts',
          'Ministry High-School Equivalency submission receipt or completed equalization certificate',
          'Required chain of board, ministry, or consular attestations for cross-border certificates',
          'Curriculum-specific standardized score reports (such as SAT, AP, or English proficiency) if stipulated',
        ],
        sourceUrls: [
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
          'https://studyinsaudi.sa/en',
          'https://www.edu.gov.qa/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How are Indian CBSE Class XII and ISC mark sheets evaluated by GCC universities?',
        answerEn:
          'Registrars evaluate your overall Class XII percentage alongside subject-level marks (for example Mathematics, Physics, Chemistry, or Biology for STEM/health degrees) and require applicable ministry attestation/equivalency; verify exact percentage bands on each university site.',
        sourceUrls: ['https://www.moe.gov.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'What is UAE High-School Certificate Equalization and who needs it?',
        answerEn:
          'Administered through moe.gov.ae/en and u.ae, equalization certifies that a private-curriculum or foreign secondary diploma meets UAE statutory secondary-completion standards required for onshore degree matriculation.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
          'https://www.moe.gov.ae/en',
        ],
      },
      {
        questionEn: 'Is there a single GCC-wide grade conversion formula across IB, A-Levels, and US GPA?',
        answerEn:
          'No — each university senate and national education ministry publishes its own curriculum equivalence chart and HL/A-Level subject rules; inspect the exact table for your major.',
        sourceUrls: ['https://www.moe.gov.ae/en', 'https://www.edu.gov.qa/en'],
      },
      {
        questionEn: 'Can IB Course Certificate holders apply on the same footing as full IB Diploma graduates?',
        answerEn:
          'Rules differ sharply by institution and ministry equalization category — several public and regulated faculties require the full IB Diploma with specific HL subjects, so check u.ae, studyinsaudi.sa/en, edu.gov.qa/en, and your target university before applying.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education/school-education-k-12/equalising-high-school-certificates',
          'https://www.edu.gov.qa/en',
        ],
      },
    ],
  },

  'how-to-apply-to-universities-in-the-uae': {
    descriptionEn:
      'Direct institutional application workflow across UAE federal, private, and free-zone universities (NYUAD, Khalifa University, UAEU, AUS, AUD, University of Sharjah) — CAA/KHDA checks, English/SAT/DELF tests, and ICP student visas.',
    sections: [
      {
        headingEn: 'Decentralized institutional portals across the UAE’s seven emirates',
        bodyEn:
          'Spanning Abu Dhabi, Dubai, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain, the United Arab Emirates combines federal public institutions (such as United Arab Emirates University in Al Ain, Zayed University, and Higher Colleges of Technology), research-intensive campuses (Khalifa University, NYU Abu Dhabi), non-profit/private universities (American University of Sharjah, University of Sharjah, Abu Dhabi University, American University in Dubai, Ajman University), and French- or British-chartered campuses (such as Sorbonne University Abu Dhabi).\n\nInternational candidates apply directly through each institution’s online admissions portal rather than a single clearinghouse (for example NYU Abu Dhabi evaluates Common Application files, while Khalifa University and AUS operate dedicated institutional portals).',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://www.moe.gov.ae/En/Pages/Home.aspx',
        ],
      },
      {
        headingEn: 'Pre-application statutory check: federal CAA registers versus Dubai KHDA permits',
        bodyEn:
          'Prior to submitting an online file, confirm which regulatory framework governs your target campus and degree. Onshore federal and private universities accredit individual degree programmes federally under the Commission for Academic Accreditation within MoHESR/MoE (moe.gov.ae/En/Pages/Home.aspx, u.ae/en/information-and-services/education).\n\nInside Dubai’s academic free zones, private and transnational branch campuses operate under Knowledge and Human Development Authority academic permits (khda.gov.ae/en), with some holding dual CAA accreditation.',
        bullets: [
          'Federal onshore degree accreditation — Commission for Academic Accreditation under MoE/MoHESR (moe.gov.ae/En/Pages/Home.aspx)',
          'Dubai academic free-zone & private campus licensing — KHDA Higher Education Directory (khda.gov.ae/en)',
          'Verify your exact degree title and campus emirate before remitting non-refundable application fees',
        ],
        sourceUrls: [
          'https://www.moe.gov.ae/En/Pages/Home.aspx',
          'https://www.khda.gov.ae/en',
          'https://u.ae/en/information-and-services/education',
        ],
      },
      {
        headingEn: 'Curriculum transcripts, IELTS/TOEFL/DELF language gates, and SAT/GRE options',
        bodyEn:
          'Undergraduate evaluation pairs Grade 12 secondary credentials (plus UAE Ministry of Education High-School Equivalency where required) with language and quantitative benchmarks tailored to each institution: English-medium faculties commonly require IELTS Academic (two-year partner validity recommendation) or ETS TOEFL iBT (two-year validity), whereas French-medium undergraduate tracks at Sorbonne University Abu Dhabi require DELF/DALF/TCF B2 unless holding a French Baccalaureate.\n\nQuantitative testing also varies by campus — Khalifa University, Zayed University, AUS, AUD, and HCT specify SAT Math or placement pathways for certain curricula, NYU Abu Dhabi maintains test-optional SAT/ACT review, and postgraduate degrees may request GRE or GMAT Focus scores.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://www.moe.gov.ae/En/Pages/Home.aspx',
        ],
      },
      {
        headingEn: 'Uploading attested dossiers, portal fee submission, and conditional offers',
        bodyEn:
          'Assemble scanned secondary or bachelor’s transcripts, passport bio-data page (typically requiring at least six months’ validity for visa issuance), digital photographs, official test-agency score deliveries, and — for architecture, design, or research degrees — portfolios, statements of purpose, or referee contacts.\n\nTrack portal milestones closely: conditional offers issued on predicted final-year grades convert to unconditional enrolment only after certified final board results and required attestations are verified.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
      {
        headingEn: 'AED tuition schedules, campus-sponsored student residence permits, and official verification',
        bodyEn:
          'Annual or per-credit AED tuition schedules, 5% VAT rules where applicable, and merit-scholarship deadlines are published individually by each UAE university treasury. Once you accept an offer and pay the seat deposit, the university’s student-visa office initiates your UAE entry permit, onshore medical fitness screening, and Emirates ID issuance.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm active UAE student-residency rules and accreditation listings directly on u.ae/en/information-and-services/education, moe.gov.ae/En/Pages/Home.aspx, and khda.gov.ae/en.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://www.khda.gov.ae/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does the UAE use a single centralized application portal for international students?',
        answerEn:
          'No — international candidates apply directly on each UAE university’s official admissions portal (or Common App for campuses such as NYU Abu Dhabi) and may lodge applications to multiple emirates concurrently.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
      {
        questionEn: 'How do federal CAA accreditation and Dubai KHDA licensing interact for UAE applicants?',
        answerEn:
          'Onshore UAE degree programmes carry federal CAA accreditation under MoE/MoHESR (moe.gov.ae/En/Pages/Home.aspx), while Dubai academic free-zone branch campuses operate under KHDA permits (khda.gov.ae/en), with select providers holding both.',
        sourceUrls: ['https://www.moe.gov.ae/En/Pages/Home.aspx', 'https://www.khda.gov.ae/en'],
      },
      {
        questionEn: 'Which standardized and language tests appear across UAE university admissions?',
        answerEn:
          'English-medium degrees typically require IELTS Academic or TOEFL iBT (plus SAT Math, GRE, or GMAT Focus on specified tracks at campuses like Khalifa University or AUS, while Sorbonne Abu Dhabi uses DELF/DALF B2 for French tracks); check exact programme pages.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
      {
        questionEn: 'How is a UAE international student visa arranged after accepting an admission offer?',
        answerEn:
          'Admitting UAE universities ordinarily sponsor student entry permits and guide onshore medical screening and Emirates ID registration; verify current federal immigration rules on u.ae.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
    ],
  },

  'how-to-apply-to-universities-in-saudi-arabia': {
    descriptionEn:
      'Saudi Arabia university admissions via the Ministry of Education Study in Saudi gateway (studyinsaudi.sa) versus direct autonomous portals (KAUST, KFUPM SAT Track, Alfaisal, Effat, Dar Al-Hekma, Al Yamamah).',
    sections: [
      {
        headingEn: 'Saudi Ministry of Education governance across public, research, and private campuses',
        bodyEn:
          'Overseen by Saudi Arabia’s Ministry of Education (moe.gov.sa/en/Pages/default.aspx) alongside national quality-assurance accreditation under ETEC/NCAAA, the Kingdom’s university sector encompasses provincial public universities (such as King Saud University in Riyadh), STEM-intensive institutions (King Fahd University of Petroleum and Minerals in Dhahran and graduate-only KAUST in Thuwal), and private universities in Riyadh and Jeddah (Alfaisal University, Al Yamamah University, Effat University, Dar Al-Hekma University).\n\nProspective students should transact strictly on official Ministry and .edu.sa portals rather than commercial intermediaries.',
        sourceUrls: [
          'https://studyinsaudi.sa/en',
          'https://moe.gov.sa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Unified Ministry gateway: Study in Saudi (studyinsaudi.sa/en)',
        bodyEn:
          'For overseas non-Saudi applicants targeting participating public universities, the Ministry of Education operates the unified Study in Saudi portal (studyinsaudi.sa/en). Inside one single-sign-on account, applicants filter participating public campuses and bachelor’s/postgraduate majors, upload legalized academic dossiers, indicate funded-grant versus fee-paying preferences, and monitor security/ministry clearance stages.\n\nBecause unified submission windows open and close on fixed annual dates, monitor studyinsaudi.sa/en directly.',
        sourceUrls: ['https://studyinsaudi.sa/en'],
      },
      {
        headingEn: 'Routing by applicant status: Study in Saudi versus KFUPM SAT Track, KAUST, and private portals',
        bodyEn:
          'Your exact application channel depends on both institutional charter and whether you reside overseas or hold an existing Saudi Iqama inside the Kingdom:',
        bullets: [
          'Overseas international entry to participating public universities — unified Study in Saudi portal (studyinsaudi.sa/en)',
          'Autonomous & specialized direct tracks — KAUST graduate portal (Thuwal), KFUPM undergraduate SAT Track / graduate admissions (Dhahran), and private universities (Alfaisal, Effat, Dar Al-Hekma, Al Yamamah)',
          'Saudi nationals & Iqama-holding domestic residents — check Qiyas Qudurat (GAT), Tahsili, and STEP requirements on university or unified regional portals',
        ],
        sourceUrls: [
          'https://studyinsaudi.sa/en',
          'https://moe.gov.sa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Qiyas/SAT quantitative tracks, IELTS/TOEFL/GRE validity, and document legalisation',
        bodyEn:
          'Where non-resident international tracks waive Arabic-medium Qiyas Qudurat and Tahsili exams — for example on King Saud University’s international SAT option or KFUPM’s SAT Track — applicants submit official College Board SAT scores alongside IELTS Academic, ETS TOEFL iBT (two-year ETS reporting window), or Duolingo/PTE where accepted. Graduate research files at KAUST or KFUPM evaluate transcripts, faculty references, statements of purpose, and optional five-year-reportable ETS GRE General or GMAT Focus scores.\n\nAll foreign secondary certificates and degrees require prescribed attestation chains alongside passport validity and medical certificates; verify exact checklists on studyinsaudi.sa/en and each .edu.sa admissions office.',
        sourceUrls: [
          'https://studyinsaudi.sa/en',
          'https://moe.gov.sa/en/Pages/default.aspx',
        ],
      },
      {
        headingEn: 'Educational visa sponsorship, onshore Iqama onboarding, and official verification',
        bodyEn:
          'Once a final admission notice and ministry clearance number are issued, the admitting Saudi university coordinates educational-visa authorization for consular stamping, followed after arrival by medical screening and Resident Identity (Iqama) issuance.\n\nThis guide provides general educational information, not legal, financial, or immigration advice — confirm active cycle dates, age limits, fee schedules, and visa rules directly on studyinsaudi.sa/en and moe.gov.sa/en/Pages/default.aspx, and reject any third party claiming paid seat reservations.',
        sourceUrls: [
          'https://studyinsaudi.sa/en',
          'https://moe.gov.sa/en/Pages/default.aspx',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which official portal handles overseas applications to Saudi public universities?',
        answerEn:
          'Start on the Ministry of Education’s unified Study in Saudi gateway (studyinsaudi.sa/en), while checking direct institutional portals for autonomous campuses such as KAUST, KFUPM specific tracks, and private universities.',
        sourceUrls: ['https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'How do testing rules differ between Saudi-resident school-leavers and overseas international applicants?',
        answerEn:
          'Domestic and Iqama-resident tracks commonly require ETEC Qiyas Qudurat (GAT), Tahsili, or STEP scores, whereas several international non-resident tracks (such as KFUPM SAT Track or KSU international undergraduate entry) accept SAT plus IELTS/TOEFL — verify your exact category.',
        sourceUrls: ['https://studyinsaudi.sa/en', 'https://moe.gov.sa/en/Pages/default.aspx'],
      },
      {
        questionEn: 'Are STEM, energy, and medical degrees in Saudi Arabia delivered in English?',
        answerEn:
          'Yes — engineering, computing, petroleum/sciences, medicine, and business faculties at campuses like KAUST, KFUPM, Alfaisal, and public STEM colleges teach in English and require IELTS Academic or TOEFL iBT, whereas humanities tracks often run in Arabic.',
        sourceUrls: ['https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'Where are official intake windows and tuition or scholarship terms published for Saudi campuses?',
        answerEn:
          'Consult studyinsaudi.sa/en and each university’s official .edu.sa admissions portal directly each academic year.',
        sourceUrls: ['https://studyinsaudi.sa/en', 'https://moe.gov.sa/en/Pages/default.aspx'],
      },
    ],
  },

  'how-to-get-admission-in-mbzuai': {
    descriptionEn:
      'Applying to Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) in Masdar City, Abu Dhabi — MSc, PhD, and BSc AI departments, quantitative prerequisites, online screening/interviews, and mbzuai.ac.ae steps.',
    sections: [
      {
        headingEn: 'Masdar City’s specialized AI research university: MSc, PhD, and undergraduate AI tracks',
        bodyEn:
          'Located in Masdar City, Abu Dhabi, the Mohamed bin Zayed University of Artificial Intelligence (mbzuai.ac.ae) is an English-medium research university dedicated specifically to artificial intelligence and computational sciences. Its academic departments span Machine Learning, Computer Vision, Natural Language Processing, Robotics, Computer Science, and Statistics & Data Science at Master of Science (M.Sc.) and Doctor of Philosophy (Ph.D.) level, alongside a newer Bachelor of Science in AI.\n\nBecause departmental offerings and intake deadlines update every admissions cycle, consult mbzuai.ac.ae/study/ directly before preparing your file.',
        sourceUrls: ['https://mbzuai.ac.ae/', 'https://mbzuai.ac.ae/study/'],
      },
      {
        headingEn: 'Quantitative STEM prerequisites, research alignment, and degree-level selection',
        bodyEn:
          'Admission to MBZUAI’s M.Sc. and Ph.D. cohorts is competitive and anchored in prior mathematical and algorithmic preparation — linear algebra, multivariable calculus, probability/statistics, data structures, and Python/C++ scientific programming — evidenced through accredited STEM transcripts.\n\nDoctoral applicants additionally formulate a focused research statement aligned with active Masdar City faculty labs (and check whether their target track requires a prior master’s degree or permits direct bachelor-to-PhD entry on mbzuai.ac.ae/study/).',
        bullets: [
          'Select your exact department (ML, CV, NLP, Robotics, CS, or Statistics & Data Science) and degree tier',
          'Audit transcript coverage of linear algebra, calculus, probability, and algorithmic programming',
          'Prepare an original research statement (PhD) or statement of purpose (MSc) tailored to MBZUAI faculty labs',
          'Line up academic or research referees early so letters upload directly before the portal cutoff',
        ],
        sourceUrls: ['https://mbzuai.ac.ae/study/'],
      },
      {
        headingEn: 'Direct portal dossier, IELTS/TOEFL recency, optional GRE, and technical screening',
        bodyEn:
          'Candidates submit applications exclusively through MBZUAI’s online portal (linked from mbzuai.ac.ae/study/) with official transcripts, degree certificates, referee nominations, CV/publications, and English-proficiency scores — ETS TOEFL iBT (valid two years from test date) or IELTS Academic (two-year IELTS partner recency recommendation) unless eligible for an official waiver.\n\nETS GRE General scores (reportable for five years) are optional or recommended depending on track, and shortlisted candidates may be invited to complete an online technical/mathematics entry exam and faculty admissions interview.',
        sourceUrls: ['https://mbzuai.ac.ae/study/', 'https://mbzuai.ac.ae/'],
      },
      {
        headingEn: 'Institutional fellowship terms and fraud-prevention cautions',
        bodyEn:
          'MBZUAI publishes institutional fellowship support for admitted full-time graduate researchers on mbzuai.ac.ae/study/; exact coverage components, campus housing arrangements, and academic continuation obligations are governed by the annual offer contract.\n\nNever remit money to external agents claiming fast-track selection or assured fellowships — MBZUAI conducts merit review solely through its official admissions portal.',
        sourceUrls: ['https://mbzuai.ac.ae/study/', 'https://mbzuai.ac.ae/'],
      },
      {
        headingEn: 'Abu Dhabi student-residency onboarding and official verification',
        bodyEn:
          'Following unconditional offer acceptance, MBZUAI’s student-services team coordinates UAE student entry-permit sponsorship, Abu Dhabi medical-fitness clearance, and federal ICP Emirates ID registration ahead of orientation.\n\nThis guide provides general educational information, not immigration or financial advice — verify current admission criteria, technical-exam rules, and fellowship terms directly on mbzuai.ac.ae and mbzuai.ac.ae/study/.',
        sourceUrls: ['https://mbzuai.ac.ae/', 'https://mbzuai.ac.ae/study/'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which degree levels and AI departments operate at MBZUAI in Abu Dhabi?',
        answerEn:
          'MBZUAI runs English-medium M.Sc. and Ph.D. research degrees across departments such as Machine Learning, Computer Vision, Natural Language Processing, Robotics, Computer Science, and Statistics & Data Science, plus an undergraduate B.Sc. in AI — check mbzuai.ac.ae/study/ for active intakes.',
        sourceUrls: ['https://mbzuai.ac.ae/study/'],
      },
      {
        questionEn: 'Where should admitted candidates verify current MBZUAI graduate funding terms?',
        answerEn:
          'Review the active graduate fellowship policy directly on mbzuai.ac.ae/study/ and inside your official admission contract, as benefits and continuation rules are set per academic cycle.',
        sourceUrls: ['https://mbzuai.ac.ae/study/'],
      },
      {
        questionEn: 'How are GRE General, TOEFL iBT, and technical screening handled in MBZUAI admissions?',
        answerEn:
          'IELTS Academic or TOEFL iBT scores (within two-year validity) are required unless officially waived, GRE General (five-year ETS reportability) is optional/track-dependent, and applicants may sit MBZUAI’s online mathematics/programming screening test and interview.',
        sourceUrls: ['https://mbzuai.ac.ae/study/'],
      },
      {
        questionEn: 'What undergraduate coursework prepares a competitive MBZUAI M.Sc. or Ph.D. applicant?',
        answerEn:
          'Strong grades in linear algebra, calculus, probability and statistics, data structures/algorithms, and Python or C++ coding, paired with research projects or publications for PhD tracks; confirm exact prerequisites on mbzuai.ac.ae/study/.',
        sourceUrls: ['https://mbzuai.ac.ae/study/'],
      },
    ],
  },

  'universities-in-oman-bahrain-and-kuwait': {
    descriptionEn:
      'Higher-education ecosystems in Oman, Bahrain, and Kuwait — Sultan Qaboos University & Omani private/UTAS campuses, University of Bahrain & HEC/RCSI/Polytechnic providers, and Kuwait University & PUC-licensed colleges.',
    sections: [
      {
        headingEn: 'Comparing public national campuses and licensed private providers in Oman, Bahrain, and Kuwait',
        bodyEn:
          'Beyond the UAE, Saudi Arabia, and Qatar, the remaining three GCC states — the Sultanate of Oman, the Kingdom of Bahrain, and the State of Kuwait — each pair a comprehensive public national university with specialized polytechnics, medical schools, and internationally affiliated private universities.\n\nBecause tuition policies, non-citizen seat quotas at public institutions, and English-versus-Arabic teaching mediums vary across Muscat, Sakhir/Manama, and Kuwait City, inspect each institution’s primary portal directly.',
        sourceUrls: [
          'https://www.squ.edu.om',
          'https://www.uob.edu.bh',
          'https://moe.gov.bh/en/',
        ],
      },
      {
        headingEn: 'Sultanate of Oman — Sultan Qaboos University, UTAS, and MOHERI-regulated private universities',
        bodyEn:
          'Located in Al Khoudh in Muscat Governorate, Sultan Qaboos University (squ.edu.om) leads Oman’s public research sector across Engineering, Science, Medicine & Health Sciences, Agricultural & Marine Sciences, Nursing, Economics & Political Science, Arts & Social Sciences, Education, and Law (with STEM, clinical, and business faculties teaching in English and select humanities/law streams in Arabic, often preceded by Centre for Preparatory Studies placement).\n\nAcross Muscat, Sohar, and Salalah, international students also apply to the public University of Technology and Applied Sciences (UTAS) and MOHERI-supervised private universities including Sohar University, Dhofar University, Muscat University, and the National University of Science and Technology.',
        sourceUrls: ['https://www.squ.edu.om'],
      },
      {
        headingEn: 'Kingdom of Bahrain — University of Bahrain (Sakhir), Bahrain Polytechnic, and HEC private campuses',
        bodyEn:
          'Headquartered at Sakhir, the public University of Bahrain (uob.edu.bh) delivers English- and Arabic-taught bachelor’s and postgraduate programmes across Engineering, Information Technology, Science, Business Administration, Health & Sport Sciences, Arts, and Law, alongside Isa Town’s applied Bahrain Polytechnic (which uses dedicated English and Mathematics entry tests).\n\nUnder Bahrain’s Ministry of Education and Higher Education Council (moe.gov.bh/en/), international cohorts also enrol at RCSI Medical University of Bahrain in Busaiteen (using IELTS/TOEFL and Casper for Medicine), Ahlia University and Euro University of Bahrain in Manama, Arabian Gulf University, and Applied Science University.',
        sourceUrls: ['https://www.uob.edu.bh', 'https://moe.gov.bh/en/'],
      },
      {
        headingEn: 'State of Kuwait — Kuwait University (Sabah Al-Salem University City) and private STEM/liberal-arts colleges',
        bodyEn:
          'Kuwait University operates bilingual faculties where Medicine, Dentistry, Pharmacy, Allied Health, Engineering & Petroleum, and Science instruct primarily in English (using Kuwait University Aptitude Tests plus English proficiency), whereas Law, Arts, and Education instruct largely in Arabic.\n\nFor broader international intake in English, Kuwait’s Private Universities Council oversees campuses such as the American University of Kuwait in Salmiya (ACCUPLACER or IELTS/TOEFL/SAT exemptions), American University of the Middle East in Egaila, Australian University in Mishref, and Kuwait College of Science and Technology in Doha.',
        sourceUrls: ['https://moe.gov.bh/en/', 'https://www.uob.edu.bh'],
      },
      {
        headingEn: 'Direct admission dossiers, two-year IELTS/TOEFL validity, and student residency rules',
        bodyEn:
          'Applicants lodge transcripts, secondary equivalency certificates, passport copies, and two-year-valid IELTS Academic or ETS TOEFL iBT scores (or institutional placement tests) directly with each university’s admissions deanship. Note that national public campuses in Oman and Kuwait enforce tighter non-citizen seat quotas than private or branch universities.\n\nStudent entry visas and onshore Resident/CPR/Civil ID cards are processed through Royal Oman Police, Bahrain NPRA/iGA, or Kuwait MOI/PACI under university sponsorship. This guide provides general educational information, not immigration or legal advice — verify current admission quotas, OMR/BHD/KWD fees, and visa rules on squ.edu.om, uob.edu.bh, and moe.gov.bh/en/.',
        sourceUrls: [
          'https://www.squ.edu.om',
          'https://www.uob.edu.bh',
          'https://moe.gov.bh/en/',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which institutions anchor higher education across Oman, Bahrain, and Kuwait?',
        answerEn:
          'Public national provision is led by Sultan Qaboos University (squ.edu.om) and UTAS in Oman, University of Bahrain (uob.edu.bh) and Bahrain Polytechnic in Bahrain, and Kuwait University in Kuwait, complemented in all three states by licensed private and medical universities.',
        sourceUrls: ['https://www.squ.edu.om', 'https://www.uob.edu.bh'],
      },
      {
        questionEn: 'How does language of instruction split across faculties at Kuwait University and SQU?',
        answerEn:
          'Engineering, medicine, health sciences, computing, and natural sciences teach predominantly in English, whereas law, Arabic literature, education, and selected humanities teach in Arabic — confirm medium of delivery per college before applying.',
        sourceUrls: ['https://www.squ.edu.om'],
      },
      {
        questionEn: 'Do public and private universities in Oman, Bahrain, and Kuwait admit international passport holders?',
        answerEn:
          'Private universities and medical/branch campuses actively recruit international cohorts directly, while national public universities admit non-citizens under specific international-seat quotas or bilateral exchange/scholarship categories; check eligibility on each campus site.',
        sourceUrls: ['https://www.squ.edu.om', 'https://www.uob.edu.bh', 'https://moe.gov.bh/en/'],
      },
      {
        questionEn: 'Where do applicants confirm accreditation and current entry requirements across these three states?',
        answerEn:
          'Verify directly on squ.edu.om (plus Oman MOHERI), uob.edu.bh and moe.gov.bh/en/ (Bahrain HEC), and Kuwait’s Ministry of Higher Education / PUC registers.',
        sourceUrls: ['https://www.squ.edu.om', 'https://www.uob.edu.bh', 'https://moe.gov.bh/en/'],
      },
    ],
  },

  'popular-courses-to-study-in-the-gulf': {
    descriptionEn:
      'Academic discipline clusters across GCC universities — petroleum & renewable engineering, AI & cybersecurity, clinical medicine & health sciences, aviation/logistics & AACSB business, and architecture.',
    sections: [
      {
        headingEn: 'Mapping high-enrolment degree clusters across GCC higher education',
        bodyEn:
          'Across the United Arab Emirates (u.ae/en), Saudi Arabia (studyinsaudi.sa/en, moe.gov.sa/en), Qatar, Oman, Bahrain, and Kuwait, English-medium degree provision concentrates heavily in applied STEM, computational research, health professions, built environment, and commerce, alongside Arabic- and bilingual-medium humanities and law.\n\nHighlighting widely offered degree clusters is an inventory of laboratory and faculty capacity — never a ranking or an assurance of post-study employment. Confirm active syllabi and accreditation per institution prior to applying.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        headingEn: 'Seven major discipline clusters offered at accredited GCC campuses',
        bodyEn:
          'Prospective undergraduates and postgraduates most frequently compare seven academic clusters across Gulf faculties:',
        bullets: [
          'Energy, Chemical, Aerospace & Civil Engineering — hydrocarbon processing, solar/hydrogen systems, desalination, and smart infrastructure',
          'Artificial Intelligence, Robotics, Cybersecurity & Software Engineering — dedicated BSc, MSc, and PhD computing tracks',
          'Commerce, Finance, Supply-Chain Logistics & Hospitality — BBA, MSc Finance, accounting, and executive MBA curricula',
          'Medicine (MD/MBBS), Dental Surgery, Pharmacy, Nursing & Allied Health — clinical simulation and teaching-hospital degrees',
          'Architecture, Urban Planning, Interior Design & Visual Media — studio-based NAAB/RIBA-benchmarked or local design degrees',
          'Physical, Marine, Desert-Agriculture & Environmental Sciences — coastal ecology, materials science, and genomics',
          'International Relations, Law, Translation, Media & Education — offered in English, Arabic, or French depending on charter',
        ],
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en', 'https://www.moe.gov.sa/en'],
      },
      {
        headingEn: 'Examples of specialized research and professional faculties in the catalogue',
        bodyEn:
          'Distinct campuses anchor specific technical niches: petroleum, minerals, aerospace, and chemical engineering laboratories are central at King Fahd University of Petroleum and Minerals in Dhahran and Khalifa University in Abu Dhabi; dedicated graduate AI research (machine learning, computer vision, NLP, robotics) defines MBZUAI in Masdar City.\n\nMeanwhile, comprehensive architecture, engineering, and business schools operate at campuses such as the American University of Sharjah alongside public and transnational medical colleges across the UAE, Saudi Arabia, Qatar, Bahrain, and Oman. Always inspect current lab facilities and faculty rosters on official .ac.ae and .edu.sa pages.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        headingEn: 'Auditing professional accreditation, clinical licensing, and co-op studio depth',
        bodyEn:
          'Rather than picking a major by buzzword, evaluate technical depth and downstream portability: check whether engineering degrees hold international Washington Accord / ABET equivalence alongside ministry accreditation, whether clinical MD/MBBS or nursing curricula satisfy both host-health-authority internship rules and home-country licensing boards (such as NMC FMGL or UK/US exams), and whether computing or business courses embed credit-bearing industrial placements.\n\nVerify prerequisites early — senior Calculus and Physics gate engineering/AI, while Biology and Chemistry gate clinical degrees.',
        bullets: [
          'Cross-check both national ministry accreditation and international disciplinary board recognition (such as ABET or AACSB)',
          'Verify clinical rotation hospitals and home-country medical/nursing council eligibility before enrolling in health degrees',
          'Match IELTS Academic / TOEFL iBT (two-year validity) and SAT/GRE quantitative thresholds to your target major',
          'Compare multi-year studio, lab, and clinical surcharges alongside base annual tuition',
        ],
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.sa/en'],
      },
      {
        headingEn: 'Cycle-by-cycle fee verification and employment-claim realism',
        bodyEn:
          'Seat quotas, per-credit tariffs, and merit fellowships update every academic cycle, and Gulf student-residency sponsorship carries strict statutory employment rules — no university degree promises a work permit or job offer upon graduation.\n\nThis guide provides general educational information, not career, financial, or immigration advice — confirm active curriculum structures, fees, and residency regulations directly on u.ae/en, studyinsaudi.sa/en, and moe.gov.sa/en.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en', 'https://www.moe.gov.sa/en'],
      },
    ],
    faqs: [
      {
        questionEn: 'Which Gulf university disciplines instruct primarily in English versus Arabic?',
        answerEn:
          'Engineering, computing/AI, medicine, allied health, architecture, and business programs instruct predominantly in English (requiring IELTS Academic or TOEFL iBT), whereas domestic civil law, Arabic letters, and select education majors run in Arabic.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'How should a student compare engineering or AI majors across UAE and Saudi campuses?',
        answerEn:
          'Compare national ministry accreditation, ABET or disciplinary status, undergraduate research or co-op lab access (for example at Khalifa University, KFUPM, AUS, or graduate-level MBZUAI), and total multi-year net cost on official portals.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'Do STEM and AI faculties in the Gulf offer merit scholarships to international applicants?',
        answerEn:
          'Several public, research, and private campuses publish merit tuition discounts or graduate research fellowships on official portals (such as studyinsaudi.sa/en or institutional aid pages); check annual eligibility rules directly and avoid fee-charging agents.',
        sourceUrls: ['https://studyinsaudi.sa/en', 'https://www.moe.gov.sa/en'],
      },
      {
        questionEn: 'Does graduating from an accredited Gulf degree automatically confer a local work visa?',
        answerEn:
          'No — post-graduation employment requires securing a qualifying job offer and transitioning to employer or statutory work-residency sponsorship under current national labour and immigration laws.',
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.sa/en'],
      },
    ],
  },

  'entrance-tests-for-gulf-universities-overview': {
    descriptionEn:
      'Standardized aptitude, national placement, and English-proficiency tests across GCC admissions — College Board SAT, ACT, UAE EmSAT legacy/ministry transition rules, Qiyas GAT/Tahsili, IELTS Academic, and TOEFL iBT.',
    sections: [
      {
        headingEn: 'Decentralized institution-and-major testing matrices rather than one GCC exam',
        bodyEn:
          'The six GCC states do not administer a single unified college entrance examination. Instead, testing requirements are set per institution, degree tier, and secondary school curriculum — combining English-proficiency certificates with quantitative aptitude scores or campus placement sittings.\n\nAlways look up the exact test matrix for your target intake year on the admitting faculty’s official website alongside u.ae/en/information-and-services/education, emsat.moe.gov.ae, satsuite.collegeboard.org/sat, and ielts.org.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://emsat.moe.gov.ae/emsat/default.aspx',
        ],
      },
      {
        headingEn: 'Four test categories encountered across UAE, Saudi, Qatari, Omani, Bahraini, and Kuwaiti campuses',
        bodyEn:
          'Admissions checklists across the Gulf draw from four distinct assessment families:',
        bullets: [
          'International quantitative & college-readiness exams — digital College Board SAT (satsuite.collegeboard.org/sat) and ACT, widely used by American-curriculum campuses, NYUAD/Georgetown/CMU-Q/TAMU-Q style holistic or STEM reviews, and Saudi international tracks such as KFUPM SAT Track',
          'National ministry assessments — UAE Ministry of Education EmSAT workflows (check active MoE policy updates on emsat.moe.gov.ae and u.ae, as undergraduate/postgraduate EmSAT mandates have been restructured in favour of institutional/international benchmarks on many tracks) and Saudi ETEC Qiyas Qudurat/Tahsili',
          'English-proficiency certifications — IELTS Academic (ielts.org, two-year partner validity recommendation) and ETS TOEFL iBT (two-year reporting validity)',
          'Campus-proctored placement & clinical situational tests — ACCUPLACER math/English sittings, Bahrain Polytechnic or KCST math/physics papers, and Casper or MMI interviews for medical colleges',
        ],
        sourceUrls: [
          'https://emsat.moe.gov.ae/emsat/default.aspx',
          'https://satsuite.collegeboard.org/sat',
          'https://www.ielts.org',
        ],
      },
      {
        headingEn: 'Why testing rules diverge by school curriculum, charter model, and major',
        bodyEn:
          'Two applicants targeting the same Gulf city often face different exam checklists. An American High School Diploma graduate applying to Engineering in Sharjah or Dhahran may need official SAT Math delivery, whereas a British A-Level Physics/Mathematics candidate at the same faculty may satisfy quantitative prerequisites via A-Level grades plus IELTS Academic.\n\nSimilarly, French-medium tracks (such as Sorbonne Abu Dhabi) test French B2 rather than English, and clinical MD/MBBS degrees layer science subject minimums and structured interviews onto language thresholds.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://satsuite.collegeboard.org/sat',
        ],
      },
      {
        headingEn: 'Score-validity windows, direct agency reporting codes, and foundation-bridge waivers',
        bodyEn:
          'Verify score-recency rules before booking test dates: ETS reports TOEFL iBT scores strictly for 24 months from the test date, and IELTS partners (ielts.org) recommend a two-year validity ceiling, whereas College Board SAT and ACT carry no fixed expiry but caution on scores older than five years (and individual Gulf universities frequently enforce two-to-three-year recency rules on SAT).\n\nOrder direct electronic score transmission using each university’s exact ETS/College Board DI code rather than uploading unverified PDF printouts.',
        bullets: [
          'Check whether your faculty mandates direct agency score delivery prior to the application cutoff',
          'Confirm TOEFL iBT (2-year ETS validity) and IELTS Academic (2-year standard window) test-centre acceptability (several campuses refuse Home/Online editions)',
          'Verify whether falling one band below direct-entry English routes you into a credit-bearing or non-credit General Foundation Programme',
          'Treat published score minimums as eligibility floors rather than offers of admission',
        ],
        sourceUrls: ['https://satsuite.collegeboard.org/sat', 'https://www.ielts.org'],
      },
      {
        headingEn: 'Sequencing exam sittings ahead of scholarship and visa sponsorship milestones',
        bodyEn:
          'Early-action merit scholarships and competitive medical/engineering cohorts often close months before regular admission or visa-sponsorship deadlines, so schedule digital SAT and IELTS/TOEFL sittings at least six to eight weeks ahead of your earliest target cutoff.\n\nThis guide provides general educational information, not admission or immigration advice — confirm active testing waivers, accepted editions, and minimum bands directly on u.ae, emsat.moe.gov.ae, satsuite.collegeboard.org/sat, ielts.org, and your target university’s admissions portal.',
        sourceUrls: [
          'https://u.ae/en/information-and-services/education',
          'https://www.ielts.org',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do all six GCC countries share a single standardized university entrance exam?',
        answerEn:
          'No — each university and faculty specifies its own combination of IELTS Academic or TOEFL iBT, SAT/ACT, national ministry tests (such as Saudi Qiyas or UAE MoE frameworks), or campus placement exams.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
      {
        questionEn: 'How long do IELTS Academic, TOEFL iBT, and SAT scores remain valid for Gulf admissions?',
        answerEn:
          'TOEFL iBT is reportable by ETS for two years and IELTS partners (ielts.org) recommend a two-year validity window; SAT (satsuite.collegeboard.org/sat) has no College Board expiry, though individual Gulf universities often require recent sittings.',
        sourceUrls: ['https://satsuite.collegeboard.org/sat', 'https://www.ielts.org'],
      },
      {
        questionEn: 'Does clearing the minimum IELTS or SAT cutoff assure an admission offer?',
        answerEn:
          'No — meeting minimum test bands establishes baseline eligibility for review alongside secondary subject grades, cohort capacity, and interviews where applicable.',
        sourceUrls: ['https://u.ae/en/information-and-services/education'],
      },
      {
        questionEn: 'Are at-home online English tests accepted identically to test-centre IELTS Academic or TOEFL iBT?',
        answerEn:
          'Not universally — several GCC ministries and universities accept only proctored test-centre IELTS Academic or TOEFL iBT sittings, so verify accepted test editions on your target university’s official admissions page before booking.',
        sourceUrls: ['https://www.ielts.org', 'https://u.ae/en/information-and-services/education'],
      },
    ],
  },

  'cost-of-living-for-students-in-the-uae': {
    descriptionEn:
      'Emirate-by-emirate student living outlays in the UAE — Dubai & Abu Dhabi vs Sharjah, Ajman & Ras Al Khaimah housing, RTA Nol / Hafilat transit cards, district cooling & DEWA/ADDC utilities, and mandatory visa health cover.',
    sections: [
      {
        headingEn: 'Why UAE student living outlays swing sharply across the seven emirates',
        bodyEn:
          'Monthly non-tuition expenditure in the United Arab Emirates is shaped heavily by emirate and district geography. Prime metropolitan zones in Dubai (such as Dubai Knowledge Park / Marina corridors or Academic City commutes) and Abu Dhabi Island command substantially higher residential rents than university neighbourhoods in Sharjah (University City), Ajman, Al Ain, or Ras Al Khaimah.\n\nBecause rental contracts, district-cooling tariffs, and mandatory visa medical-insurance premiums move each academic year, model low-to-high AED bands verified against u.ae/en and your campus housing office rather than relying on static blogs.',
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.ae/en'],
      },
      {
        headingEn: 'Six recurring AED cost lines in an onshore UAE student budget',
        bodyEn:
          'Break your annual nine-to-twelve-month UAE stay into six concrete AED ledger lines:',
        bullets: [
          'Campus residence halls or shared apartments — single vs twin occupancy dorms, or off-campus tenancy deposits plus municipal registration (Ejari in Dubai / Tawtheeq in Abu Dhabi)',
          'District cooling (chiller), electricity, water & broadband — check whether chiller/AC charges are bundled in dormitory fees or billed separately via DEWA, TAQA/ADDC, or SEWA',
          'Self-catered groceries & campus meal plans — hypermarket cooking versus food-court and delivery spend',
          'Emirate public transit — Dubai RTA Metro/Tram/Bus using student-discounted Nol cards, Abu Dhabi Hafilat bus passes, or campus shuttle routes',
          'Mandatory health insurance & visa renewals — emirate-compliant medical insurance required for UAE student residence-permit issuance, plus annual ICP/medical-fitness renewal charges',
          'Coursework consumables & 5% UAE VAT — studio/lab supplies, textbooks, and standard 5% value-added tax on taxable retail goods and services',
        ],
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.ae/en'],
      },
      {
        headingEn: 'Dormitory bundles versus off-campus Ejari/Tawtheeq leases and Nol/Hafilat commuting',
        bodyEn:
          'Rent and summer air-conditioning dominate variance in a UAE student ledger. University-operated residence halls (or approved purpose-built student housing in Dubai International Academic City, Sharjah University City, or Al Ain) normally bundle furniture, Wi-Fi, water, electricity, chiller cooling, and campus shuttle buses into a predictable semester invoice without multi-cheque landlord post-dating.\n\nStudents leasing privately off campus must factor in security deposits, municipal contract fees, separate chiller/utility deposits, and daily transit time on Dubai RTA Metro/Bus (student Nol concession) or Abu Dhabi Hafilat networks.',
        sourceUrls: ['https://u.ae/en'],
      },
      {
        headingEn: 'Accounting for arrival setup buffers, visa medical cover, and official AED sources',
        bodyEn:
          'Set aside a dedicated Month-1 arrival reserve covering refundable housing deposits, bedding/kitchen setup, UAE mobile SIM activation, onshore visa medical screening, Emirates ID fees, and compulsory student health insurance.\n\nThis guide provides general educational information, not financial or immigration advice — verify current dormitory rate cards on your admitting university’s official portal and check public-service, transit, and residency guidance directly on u.ae/en and moe.gov.ae/en.',
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.ae/en'],
      },
    ],
    faqs: [
      {
        questionEn: 'How do student rents in Sharjah, Ajman, Al Ain, or Ras Al Khaimah compare with central Dubai and Abu Dhabi?',
        answerEn:
          'Central Dubai and Abu Dhabi districts carry higher private rental rates, whereas Sharjah University City, Ajman, Al Ain, and Ras Al Khaimah generally publish lower dormitory and shared-apartment tariffs; compare current AED housing tables on each university website.',
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.ae/en'],
      },
      {
        questionEn: 'Why should off-campus UAE renters check chiller and utility terms before signing a lease?',
        answerEn:
          'In the UAE’s climate, district cooling (chiller) plus electricity and water bills add significant summer cost if not bundled into rent, whereas university dormitories usually include utilities and Wi-Fi in one semester fee.',
        sourceUrls: ['https://u.ae/en'],
      },
      {
        questionEn: 'Where should incoming students verify authoritative UAE housing, insurance, and transit costs?',
        answerEn:
          'Pull current AED dormitory, meal-plan, and visa health-insurance schedules directly from your admitting university’s student-services pages alongside federal service guidance on u.ae/en.',
        sourceUrls: ['https://u.ae/en', 'https://www.moe.gov.ae/en'],
      },
    ],
  },

  'studying-in-the-gulf-vs-other-destinations': {
    descriptionEn:
      'Structural comparison of GCC study destinations (u.ae, studyinsaudi.sa, hukoomi.gov.qa) against North America, the UK, Europe, and Australia — transnational branch charters, sponsorship-bound work rules, and post-study visas.',
    sections: [
      {
        headingEn: 'Benchmarking structural regulatory differences across global study regions',
        bodyEn:
          'Comparing Gulf Cooperation Council campuses across the UAE (u.ae/en), Saudi Arabia (studyinsaudi.sa/en), and Qatar (hukoomi.gov.qa/en) against universities in the United States, United Kingdom, Canada, Australia, or Schengen Europe requires separating concrete statutory rules from marketing slogans.\n\nKey structural divergences sit in transnational branch-campus charters, currency/funding mechanics, term-time student work permissions, and post-graduation residency pathways. Verify every variable per institution and government portal before committing.',
        sourceUrls: [
          'https://u.ae/en',
          'https://studyinsaudi.sa/en',
          'https://hukoomi.gov.qa/en',
        ],
      },
      {
        headingEn: 'Overseas branch-campus degree charters versus domestic home-campus relocation',
        bodyEn:
          'While English-medium instruction (gated by two-year-valid ETS TOEFL iBT or IELTS Academic) is shared across Anglophone countries, many European master’s tracks, and GCC STEM/business faculties, the Gulf hosts one of the world’s highest concentrations of transnational branch campuses — particularly in Dubai’s free zones and Doha’s Education City.\n\nEnrolling at an accredited Gulf branch can confer the parent British, American, French, or Australian senate’s degree closer to South Asia, MENA, and East Africa, provided you verify both host-zone licensure and home-country equivalence.',
        bullets: [
          'English-taught curricula operate across GCC research, private, and branch universities alongside Western peers',
          'Transnational branches in Dubai and Doha confer overseas parent-university charters locally — verify both host and parent registers',
          'Flight proximity and time-zone alignment reduce travel overhead for families across Asia, Africa, and Europe',
        ],
        sourceUrls: ['https://u.ae/en', 'https://hukoomi.gov.qa/en'],
      },
      {
        headingEn: 'Tuition dispersion, tax-free stipend structures, and state-funded Gulf fellowships',
        bodyEn:
          'Net financial outlay cannot be generalized by continent: private and branch-campus tuition in Dubai or Doha can rival UK or North American international fee bands, whereas fully funded public-university scholarships on Saudi Arabia’s Study in Saudi portal (studyinsaudi.sa/en) or specialized Abu Dhabi/Thuwal graduate AI and STEM fellowships compete directly with European tuition-low routes.\n\nBuild an itemized multi-year worksheet converting AED, SAR, or QAR offers alongside USD, GBP, CAD, AUD, or EUR offers using official treasury fee pages only.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        headingEn: 'Sponsorship-linked student work restrictions versus Western automatic post-study permits',
        bodyEn:
          'Immigration and labour statutes diverge sharply between the GCC and traditional Western destinations. Canada (PGWP), the UK (Graduate route), Australia (Subclass 485), and several EU states publish standardized term-time hourly work allowances and open post-study work visas, whereas GCC student residency is sponsor-bound: off-campus employment typically requires explicit labour-ministry permits or approved internship authorization, and staying after graduation generally requires transitioning to an employer-sponsored work visa or qualifying long-term talent/golden residency category.\n\nThis guide provides general educational information, not legal or immigration advice — check u.ae/en, studyinsaudi.sa/en, and hukoomi.gov.qa/en directly.',
        bullets: [
          'GCC student visas: off-campus work is tightly regulated under sponsor and labour-permit statutes (check u.ae/en, studyinsaudi.sa/en, hukoomi.gov.qa/en)',
          'Post-graduation stay in the Gulf ordinarily requires employer work-permit sponsorship or qualifying talent/golden-visa criteria',
          'Compare current immigration statutes on primary .gov portals in every shortlisted country',
        ],
        sourceUrls: [
          'https://u.ae/en',
          'https://studyinsaudi.sa/en',
          'https://hukoomi.gov.qa/en',
        ],
      },
      {
        headingEn: 'Arid climate, urban transit infrastructure, and expatriate campus demographics',
        bodyEn:
          'Day-to-day living conditions also contrast: Gulf university cities feature modern air-conditioned campuses, high expatriate demographic diversity, and intense May–September desert heat, compared with temperate four-season university towns in Europe or North America.\n\nWeigh flight duration home, medical-insurance mandates, and clinical or industrial lab ecosystems objectively for your specific discipline.',
        sourceUrls: ['https://u.ae/en', 'https://hukoomi.gov.qa/en'],
      },
      {
        headingEn: 'Auditing two GCC offers against two non-GCC offers on one factual rubric',
        bodyEn:
          'Place concrete offer letters side by side across five verifiable columns: (1) awarding charter and home-country regulator recognition, (2) four-year or two-year net cost after confirmed merit aid, (3) research/clinical lab access, (4) lawful internship and post-graduation visa transition rules, and (5) total travel/living fit.\n\nConfirm every statutory rule on u.ae/en, studyinsaudi.sa/en, hukoomi.gov.qa/en, and official university websites before paying deposits.',
        sourceUrls: [
          'https://u.ae/en',
          'https://studyinsaudi.sa/en',
          'https://hukoomi.gov.qa/en',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Are Gulf universities uniformly less expensive than UK, US, or European campuses?',
        answerEn:
          'No — private and overseas branch campuses in Dubai or Doha charge substantial international tuition, while Saudi state scholarships (studyinsaudi.sa/en) or funded graduate fellowships carry low net outlay; compare exact official fee tables currency by currency.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
      {
        questionEn: 'What due diligence applies when comparing a Gulf branch campus against its overseas home campus?',
        answerEn:
          'Confirm whether the branch awards the identical home-senate diploma, check local host-ministry or free-zone accreditation (for example on u.ae or hukoomi.gov.qa), and verify home-country foreign-campus equivalency rules.',
        sourceUrls: ['https://u.ae/en', 'https://hukoomi.gov.qa/en'],
      },
      {
        questionEn: 'How do student work and post-study stay rules in the GCC differ from Canada, the UK, or Australia?',
        answerEn:
          'Unlike open post-study work visas in several Anglophone states, GCC student residency ties work eligibility to explicit labour/internship permits and post-graduation stay generally requires employer sponsorship or qualifying long-term residency categories; verify on u.ae/en, studyinsaudi.sa/en, and hukoomi.gov.qa/en.',
        sourceUrls: [
          'https://u.ae/en',
          'https://studyinsaudi.sa/en',
          'https://hukoomi.gov.qa/en',
        ],
      },
      {
        questionEn: 'How should an international applicant decide between a GCC offer and an offer elsewhere?',
        answerEn:
          'Score your actual offers across curriculum accreditation, net multi-year cost after confirmed aid, internship/laboratory access, and post-study immigration rules verified on official government portals.',
        sourceUrls: ['https://u.ae/en', 'https://studyinsaudi.sa/en'],
      },
    ],
  },
};
