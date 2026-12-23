import type { College } from '../../colleges';

/**
 * Wave 6A (2026-12-04) — Lossless compound `admissionExams` token normalization
 * + Wave 6A standalone exam token additions on profiles whose live 2026-12-04
 * HTTP 200 sources already verify them.
 *
 * Every compound split preserves the exact parenthetical scope/context on each
 * split entry so `recordAddsDetail()` in `app/colleges/[slug]/page.tsx` renders
 * `"Listed for this university: <exact context>"` while `findExam()` unlocks
 * direct `/colleges ↔ /exams` links for every covered exam in the compound token.
 *
 * Never modifies the 15 legacy uncategorized profiles (`!college.category`) or
 * the 2 religious-observance US profiles, and preserves `lastVerified` unchanged
 * while stamping `contentUpdated: '2026-12-04'`.
 */
export const WAVE6A_COMPOUND_TOKEN_SPLITS: Readonly<Record<string, readonly string[]>> = {
  // ── Multi-test English proficiency strings ────────────────────────────────
  'IELTS / TOEFL / PTE': ['IELTS', 'TOEFL iBT', 'PTE Academic'],
  'IELTS / TOEFL': ['IELTS', 'TOEFL iBT'],
  'TOEFL / IELTS': ['TOEFL iBT', 'IELTS'],
  'IELTS / TOEFL / PTE / Duolingo': ['IELTS', 'TOEFL iBT', 'PTE Academic', 'Duolingo English Test'],
  'IELTS / TOEFL / Duolingo English Test': ['IELTS', 'TOEFL iBT', 'Duolingo English Test'],
  'IELTS / TOEFL (English-taught Master’s)': [
    'IELTS (English-taught Master’s)',
    'TOEFL iBT (English-taught Master’s)',
  ],
  'IELTS / TOEFL (English-taught international)': [
    'IELTS (English-taught international)',
    'TOEFL iBT (English-taught international)',
  ],
  'TOEFL / IELTS (English-taught international)': [
    'TOEFL iBT (English-taught international)',
    'IELTS (English-taught international)',
  ],
  'IELTS / TOEFL (English-taught programmes)': [
    'IELTS (English-taught programmes)',
    'TOEFL iBT (English-taught programmes)',
  ],
  'IELTS / TOEFL (English 6)': ['IELTS (English 6)', 'TOEFL iBT (English 6)'],
  'IELTS / TOEFL (Master’s)': ['IELTS (Master’s)', 'TOEFL iBT (Master’s)'],
  'IELTS / TOEFL (English-taught MSc)': [
    'IELTS (English-taught MSc)',
    'TOEFL iBT (English-taught MSc)',
  ],
  'IELTS / TOEFL (English-taught MSc/MA)': [
    'IELTS (English-taught MSc/MA)',
    'TOEFL iBT (English-taught MSc/MA)',
  ],
  'IELTS / TOEFL (International Master’s)': [
    'IELTS (International Master’s)',
    'TOEFL iBT (International Master’s)',
  ],
  'IELTS / TOEFL (Laurea Magistrale)': [
    'IELTS (Laurea Magistrale)',
    'TOEFL iBT (Laurea Magistrale)',
  ],
  'TOEFL / IELTS (English proficiency)': [
    'TOEFL iBT (English proficiency)',
    'IELTS (English proficiency)',
  ],
  'TOEFL / IELTS (Foreign applicants from non-English countries)': [
    'TOEFL iBT (Foreign applicants from non-English countries)',
    'IELTS (Foreign applicants from non-English countries)',
  ],
  'TOEFL / IELTS / TEPS (English proficiency)': [
    'TOEFL iBT (English proficiency)',
    'IELTS (English proficiency)',
    'TEPS (English proficiency)',
  ],
  'TOEFL / IELTS / TEPS / TOEIC': ['TOEFL iBT', 'IELTS', 'TOEIC', 'TEPS'],
  'TOEFL / IELTS / JLPT': ['TOEFL iBT', 'IELTS', 'JLPT'],
  'Cambridge C1 Advanced / C2 Proficiency': ['C1 Advanced', 'C2 Proficiency'],
  'Cambridge C1 Advanced / C2 Proficiency (undergraduate)': [
    'C1 Advanced (undergraduate)',
    'C2 Proficiency (undergraduate)',
  ],
  'Cambridge C1 Advanced (undergraduate)': ['C1 Advanced (Cambridge, undergraduate)'],
  'TOEFL (international first-year English-proficiency option)': [
    'TOEFL iBT (international first-year English-proficiency option)',
  ],
  'TOEFL (Non-native English international applicants)': [
    'TOEFL iBT (Non-native English international applicants)',
  ],
  'TOEFL (applications in English)': ['TOEFL iBT (applications in English)'],
  'TOEFL (including Home Edition)': ['TOEFL iBT (including Home Edition)'],
  'TOEFL (English entrance test exemption)': ['TOEFL iBT (English entrance test exemption)'],
  'IELTS / TOEFL (international applicants)': [
    'IELTS (international applicants)',
    'TOEFL iBT (international applicants)',
  ],
  'IELTS / TOEFL and programme entrance exam (English-taught degrees)': [
    'IELTS (English-taught degrees)',
    'TOEFL iBT (English-taught degrees)',
    'Programme entrance exam (English-taught degrees)',
  ],
  'TOEFL / IELTS (graduate, or six credit hours of English proficiency courses)': [
    'TOEFL iBT (graduate, or six credit hours of English proficiency courses)',
    'IELTS (graduate, or six credit hours of English proficiency courses)',
  ],
  'TOEFL / IELTS (GSEP and International Graduate Programs)': [
    'TOEFL iBT (GSEP and International Graduate Programs)',
    'IELTS (GSEP and International Graduate Programs)',
  ],
  'International STEM dossier + TOEFL / IELTS (International Undergraduate & Graduate Admissions)': [
    'TOEFL iBT (International Undergraduate & Graduate Admissions)',
    'IELTS (International Undergraduate & Graduate Admissions)',
    'International STEM dossier (International Undergraduate & Graduate Admissions)',
  ],

  // ── UK & Ireland UCAS / CAO / admissions test strings ─────────────────────
  'A-Levels / IB (UCAS)': ['A-Levels (UCAS)', 'IB (UCAS)'],
  'A-Levels / IB': ['A-Levels', 'IB'],
  'A-Levels / BTEC / IB (UCAS)': ['A-Levels (UCAS)', 'IB (UCAS)', 'BTEC (UCAS)'],
  'Scottish Highers / A-Levels / IB (UCAS)': [
    'Scottish Highers (UCAS)',
    'A-Levels (UCAS)',
    'IB (UCAS)',
  ],
  'A-Levels / Welsh Baccalaureate / IB (UCAS)': [
    'A-Levels (UCAS)',
    'IB (UCAS)',
    'Welsh Baccalaureate (UCAS)',
  ],
  'Irish Leaving Certificate / A-Levels / IB (CAO)': [
    'Irish Leaving Certificate (CAO)',
    'A-Levels (CAO)',
    'IB (CAO)',
  ],
  'Irish Leaving Certificate / A-Levels / IB': [
    'Irish Leaving Certificate',
    'A-Levels',
    'IB',
  ],
  'Irish Leaving Certificate / QQI FET / A-Levels / IB (CAO)': [
    'Irish Leaving Certificate (CAO)',
    'A-Levels (CAO)',
    'IB (CAO)',
    'QQI FET (CAO)',
  ],
  'ESAT / TMUA (by course)': ['ESAT (by course)', 'TMUA (by course)'],
  'ESAT / TMUA / TARA (UAT-UK tests, by course)': [
    'ESAT (UAT-UK tests, by course)',
    'TMUA (UAT-UK tests, by course)',
    'TARA (UAT-UK tests, by course)',
  ],
  'GAMSAT / UCAT (Graduate Entry Medicine)': [
    'GAMSAT (Graduate Entry Medicine)',
    'UCAT (Graduate Entry Medicine)',
  ],
  'GAMSAT / MCAT (Graduate Entry Medicine)': [
    'GAMSAT (Graduate Entry Medicine)',
    'MCAT (Graduate Entry Medicine)',
  ],
  'GAMSAT / HPAT (Medicine & Allied Health)': [
    'GAMSAT (Medicine & Allied Health)',
    'HPAT (Medicine & Allied Health)',
  ],

  // ── Continental Europe strings ────────────────────────────────────────────
  'DSH / TestDaF (German)': ['DSH (German)', 'TestDaF (German)'],
  'VWO / IB / international secondary diploma': ['IB', 'VWO / international secondary diploma'],
  'TOL / CEnT-S (Engineering)': ['CEnT-S (Engineering)', 'TOL (Engineering)'],
  'TOLC / CEnT-S / SAT': ['TOLC', 'CEnT-S', 'SAT'],
  'DELF / DALF / TCF (French)': ['DELF / DALF (French)', 'TCF (French)'],
  'DELF / DALF B2 (French-taught undergraduate programmes)': [
    'DELF / DALF (B2, French-taught undergraduate programmes)',
  ],
  'Swedish 3 / TISUS (Swedish-taught programmes)': [
    'Tisus (Swedish-taught programmes)',
    'Swedish 3 (Swedish-taught programmes)',
  ],
  'TISUS / Swedish 3 (Swedish-taught programmes)': [
    'Tisus (Swedish-taught programmes)',
    'Swedish 3 (Swedish-taught programmes)',
  ],
  'UNIGE French exam / DELF-DALF': ['DELF / DALF (or UNIGE French exam)'],
  'SAT / GMAT / GRE (selected English-taught programmes)': [
    'SAT (selected English-taught programmes)',
    'GMAT Focus (selected English-taught programmes)',
    'GRE (selected English-taught programmes)',
  ],
  'OMPT / GMAT / GRE (selected programmes)': [
    'GMAT Focus (selected programmes)',
    'GRE (selected programmes)',
    'OMPT (selected programmes)',
  ],
  'Finnish Matriculation / IB / EB or SAT / ACT (English-taught Bachelor’s)': [
    'IB (English-taught Bachelor’s)',
    'SAT (English-taught Bachelor’s)',
    'ACT (English-taught Bachelor’s)',
    'Finnish Matriculation / EB (English-taught Bachelor’s)',
  ],
  'Bocconi Online Test / SAT / ACT (Bachelor’s)': [
    'SAT (Bachelor’s)',
    'ACT (Bachelor’s)',
    'Bocconi Online Test (Bachelor’s)',
  ],
  'Bocconi Test / GMAT / GRE (MSc)': [
    'GMAT Focus (MSc)',
    'GRE (MSc)',
    'Bocconi Test (MSc)',
  ],

  // ── Australia & New Zealand ATAR / NCEA / GAMSAT / UCAT ANZ strings ───────
  'ATAR / HSC / IB (UAC)': ['ATAR (UAC)', 'IB (UAC)', 'HSC (UAC)'],
  'ATAR / HSC / IB (UAC / QTAC)': ['ATAR (UAC / QTAC)', 'IB (UAC / QTAC)', 'HSC (UAC / QTAC)'],
  'ATAR / IB (TISC)': ['ATAR (TISC)', 'IB (TISC)'],
  'ATAR / IB (SATAC)': ['ATAR (SATAC)', 'IB (SATAC)'],
  'ATAR / IB (UAC)': ['ATAR (UAC)', 'IB (UAC)'],
  'ATAR / IB (VTAC)': ['ATAR (VTAC)', 'IB (VTAC)'],
  'ATAR / IB (QTAC)': ['ATAR (QTAC)', 'IB (QTAC)'],
  'ATAR / VCE / IB (VTAC)': ['ATAR (VTAC)', 'IB (VTAC)', 'VCE (VTAC)'],
  'ATAR / IB (ANU Direct / UAC)': ['ATAR (ANU Direct / UAC)', 'IB (ANU Direct / UAC)'],
  'ATAR / IB / Queensland Year 12 (QTAC)': [
    'ATAR (QTAC)',
    'IB (QTAC)',
    'Queensland Year 12 (QTAC)',
  ],
  'NCEA Level 3 University Entrance / equivalent': [
    'NCEA University Entrance (Level 3 / equivalent)',
  ],
  'NCEA Level 3 University Entrance / CIE / IB': [
    'NCEA University Entrance (Level 3)',
    'A-Levels (CIE)',
    'IB',
  ],
  'GAMSAT / UCAT ANZ (medicine and dental pathways)': [
    'GAMSAT (medicine and dental pathways)',
    'UCAT ANZ (medicine and dental pathways)',
  ],
  'GAMSAT / UCAT ANZ (Doctor of Medicine)': [
    'GAMSAT (Doctor of Medicine)',
    'UCAT ANZ (Doctor of Medicine)',
  ],
  'GAMSAT / UCAT ANZ (Doctor of Medicine pathways)': [
    'GAMSAT (Doctor of Medicine pathways)',
    'UCAT ANZ (Doctor of Medicine pathways)',
  ],

  // ── East & Southeast Asia strings ─────────────────────────────────────────
  'EJU / JLPT (Japanese-based international admissions)': [
    'EJU (Japanese-based international admissions)',
    'JLPT (Japanese-based international admissions)',
  ],
  'EJU / SAT / ACT / IB / A-Levels (ISP / MJSP English & bilingual tracks)': [
    'EJU (ISP / MJSP English & bilingual tracks)',
    'SAT (ISP / MJSP English & bilingual tracks)',
    'ACT (ISP / MJSP English & bilingual tracks)',
    'IB (ISP / MJSP English & bilingual tracks)',
    'A-Levels (ISP / MJSP English & bilingual tracks)',
  ],
  'SAT / ACT / IB / A-Levels / EJU (G30 International Programs)': [
    'EJU (G30 International Programs)',
    'SAT (G30 International Programs)',
    'ACT (G30 International Programs)',
    'IB (G30 International Programs)',
    'A-Levels (G30 International Programs)',
  ],
  'SAT / ACT / IB / A-Levels + TOEFL / IELTS (PEAK and GSC English-medium undergraduate)': [
    'SAT (PEAK and GSC English-medium undergraduate)',
    'ACT (PEAK and GSC English-medium undergraduate)',
    'IB (PEAK and GSC English-medium undergraduate)',
    'A-Levels (PEAK and GSC English-medium undergraduate)',
    'TOEFL iBT (PEAK and GSC English-medium undergraduate)',
    'IELTS (PEAK and GSC English-medium undergraduate)',
  ],
  'SAT / ACT / IB / A-Levels + TOEFL / IELTS (Kyoto iUP and English-taught Civil Engineering)': [
    'SAT (Kyoto iUP and English-taught Civil Engineering)',
    'ACT (Kyoto iUP and English-taught Civil Engineering)',
    'IB (Kyoto iUP and English-taught Civil Engineering)',
    'A-Levels (Kyoto iUP and English-taught Civil Engineering)',
    'TOEFL iBT (Kyoto iUP and English-taught Civil Engineering)',
    'IELTS (Kyoto iUP and English-taught Civil Engineering)',
  ],
  'SAT / ACT / IB / A-Levels + TOEFL / IELTS (English-taught degree programmes)': [
    'SAT (English-taught degree programmes)',
    'ACT (English-taught degree programmes)',
    'IB (English-taught degree programmes)',
    'A-Levels (English-taught degree programmes)',
    'TOEFL iBT (English-taught degree programmes)',
    'IELTS (English-taught degree programmes)',
  ],
  'SAT / ACT / IB / A-Levels + TOEFL / IELTS (English-based undergraduate programmes)': [
    'SAT (English-based undergraduate programmes)',
    'ACT (English-based undergraduate programmes)',
    'IB (English-based undergraduate programmes)',
    'A-Levels (English-based undergraduate programmes)',
    'TOEFL iBT (English-based undergraduate programmes)',
    'IELTS (English-based undergraduate programmes)',
  ],
  'SAT / ACT / IB / A-Levels + TOEFL / IELTS (PEARL and GIGA English-taught undergraduate programmes)': [
    'SAT (PEARL and GIGA English-taught undergraduate programmes)',
    'ACT (PEARL and GIGA English-taught undergraduate programmes)',
    'IB (PEARL and GIGA English-taught undergraduate programmes)',
    'A-Levels (PEARL and GIGA English-taught undergraduate programmes)',
    'TOEFL iBT (PEARL and GIGA English-taught undergraduate programmes)',
    'IELTS (PEARL and GIGA English-taught undergraduate programmes)',
  ],
  'SAT / ACT / IB / A-Levels + IELTS / TOEFL (English-taught international)': [
    'SAT (English-taught international)',
    'ACT (English-taught international)',
    'IB (English-taught international)',
    'A-Levels (English-taught international)',
    'IELTS (English-taught international)',
    'TOEFL iBT (English-taught international)',
  ],
  'CSCA / HSK (Chinese-taught international)': [
    'HSK (Chinese-taught international)',
    'CSCA (Chinese-taught international)',
  ],
  'CSCA + HSK Level 5 (International undergraduate)': [
    'HSK (Level 5, International undergraduate)',
    'CSCA (International undergraduate)',
  ],
  'CSCA / PKU entrance exam + HSK (International undergraduate)': [
    'HSK (International undergraduate)',
    'CSCA / PKU entrance exam (International undergraduate)',
  ],
  'TOEFL / IELTS or HSK (International graduate)': [
    'TOEFL iBT (International graduate)',
    'IELTS (International graduate)',
    'HSK (International graduate)',
  ],
  'IELTS / TOEFL or HSK (International graduate)': [
    'IELTS (International graduate)',
    'TOEFL iBT (International graduate)',
    'HSK (International graduate)',
  ],
  'A-Levels / IB / SAT / ACT / Gaokao (Non-JUPAS)': [
    'A-Levels (Non-JUPAS)',
    'IB (Non-JUPAS)',
    'SAT (Non-JUPAS)',
    'ACT (Non-JUPAS)',
    'Gaokao (Non-JUPAS)',
  ],
  'A-Levels / IB / SAT / ACT / Gaokao (Non-JUPAS / International)': [
    'A-Levels (Non-JUPAS / International)',
    'IB (Non-JUPAS / International)',
    'SAT (Non-JUPAS / International)',
    'ACT (Non-JUPAS / International)',
    'Gaokao (Non-JUPAS / International)',
  ],
  'A-Levels / IB / SAT / ACT / AP / Gaokao (International / Non-JUPAS)': [
    'A-Levels (International / Non-JUPAS)',
    'IB (International / Non-JUPAS)',
    'SAT (International / Non-JUPAS)',
    'ACT (International / Non-JUPAS)',
    'AP Exams (International / Non-JUPAS)',
    'Gaokao (International / Non-JUPAS)',
  ],
  'Korean High School / CSAT tracks (Domestic)': [
    'CSAT (Suneung) (Domestic)',
    'Korean High School tracks (Domestic)',
  ],
  'SAT / ACT / IB / A-Levels / AP (International Undergraduate)': [
    'SAT (International Undergraduate)',
    'ACT (International Undergraduate)',
    'IB (International Undergraduate)',
    'A-Levels (International Undergraduate)',
    'AP Exams (International Undergraduate)',
  ],
  'Singapore-Cambridge GCE A-Level / Polytechnic Diploma / IB / SAT / ACT': [
    'Singapore GCE A-Level',
    'IB',
    'SAT',
    'ACT',
    'Polytechnic Diploma',
  ],
  'SAT / ACT': ['SAT', 'ACT'],
  'A-Levels / IB Diploma (or equivalent national qualification)': [
    'A-Levels (or equivalent national qualification)',
    'IB (or equivalent national qualification)',
  ],
  'High-school qualification (Singapore-Cambridge A-Levels / IB Diploma / SAT / recognised national qualifications)': [
    'Singapore GCE A-Level',
    'IB',
    'SAT (or recognised national qualifications)',
  ],
  'English proficiency (TOEFL / IELTS) where required': [
    'TOEFL iBT (where required)',
    'IELTS (where required)',
  ],
  'GRE / GMAT (selected graduate programmes)': [
    'GRE (selected graduate programmes)',
    'GMAT Focus (selected graduate programmes)',
  ],
  'GRE / GMAT (selected postgraduate programmes)': [
    'GRE (selected postgraduate programmes)',
    'GMAT Focus (selected postgraduate programmes)',
  ],
  'GMAT (selected graduate business programs)': ['GMAT Focus (selected graduate business programs)'],
  'GMAT (graduate, programme-dependent)': ['GMAT Focus (graduate, programme-dependent)'],
  'GMAT (MBA / doctoral, programme-dependent)': ['GMAT Focus (MBA / doctoral, programme-dependent)'],
  'GMAT (optional, graduate)': ['GMAT Focus (optional, graduate)'],
  'GMAT (MBA option)': ['GMAT Focus (MBA option)'],
  'GMAT (postgraduate)': ['GMAT Focus (postgraduate)'],
  'Scottish Highers / A-Levels / IB + Digital Portfolio (UCAS)': [
    'Scottish Highers (with Digital Portfolio, UCAS)',
    'A-Levels (with Digital Portfolio, UCAS)',
    'IB (with Digital Portfolio, UCAS)',
  ],
  'A-Levels / Foundation Diploma in Art & Design / IB + Portfolio (UCAS)': [
    'A-Levels (with Portfolio, UCAS)',
    'IB (with Portfolio, UCAS)',
    'Foundation Diploma in Art & Design + Portfolio (UCAS)',
  ],
  'A-Levels / BTEC / IB + Portfolio where required (UCAS)': [
    'A-Levels (with Portfolio where required, UCAS)',
    'IB (with Portfolio where required, UCAS)',
    'BTEC + Portfolio where required (UCAS)',
  ],
  'Year 12 certificate / ATAR / portfolio': ['ATAR (or Year 12 certificate / portfolio)'],
  'Grade 12 / A-Level / IB academic merit': [
    'A-Levels (academic merit)',
    'IB (academic merit)',
    'Grade 12 academic merit',
  ],
  'IELTS Academic / TOEFL iBT / ACCUPLACER ESL (English-track colleges)': [
    'IELTS Academic (English-track colleges)',
    'TOEFL iBT (English-track colleges)',
    'ACCUPLACER (ESL, English-track colleges)',
  ],
  'SAT / ACT / QU-Placer Math Test (STEM & Health Cluster colleges)': [
    'SAT (STEM & Health Cluster colleges)',
    'ACT (STEM & Health Cluster colleges)',
    'QU-Placer Math Test (STEM & Health Cluster colleges)',
  ],
  'DASA (SAT)': ['SAT (DASA)'],
  'STPM / Matriculation / PASUM + MUET (Domestic)': [
    'MUET (Domestic)',
    'STPM / Matriculation / PASUM (Domestic)',
  ],
  'STPM / Matriculation / Asasi + MUET (Domestic UPUOnline)': [
    'MUET (Domestic UPUOnline)',
    'STPM / Matriculation / Asasi (Domestic UPUOnline)',
  ],
  'STPM / Matriculation / ASASIpintar + MUET (Domestic)': [
    'MUET (Domestic)',
    'STPM / Matriculation / ASASIpintar (Domestic)',
  ],
  'STPM / Matriculation / Foundation + MUET (Domestic)': [
    'MUET (Domestic)',
    'STPM / Matriculation / Foundation (Domestic)',
  ],
  'A-Levels / IB / Recognised Pre-University Qualification + IELTS / TOEFL / PTE (International)': [
    'A-Levels (International)',
    'IB (International)',
    'IELTS (International)',
    'TOEFL iBT (International)',
    'PTE Academic (International)',
  ],
  'A-Levels / IB / National High School Diploma + IELTS / TOEFL / PTE (International)': [
    'A-Levels (International)',
    'IB (International)',
    'IELTS (International)',
    'TOEFL iBT (International)',
    'PTE Academic (International)',
  ],
  'A-Levels / IB / High School Certificate + IELTS / TOEFL / PTE (International)': [
    'A-Levels (International)',
    'IB (International)',
    'IELTS (International)',
    'TOEFL iBT (International)',
    'PTE Academic (International)',
  ],
  'A-Levels / IB / Recognised Secondary Diploma + IELTS / TOEFL / PTE (International)': [
    'A-Levels (International)',
    'IB (International)',
    'IELTS (International)',
    'TOEFL iBT (International)',
    'PTE Academic (International)',
  ],
  'SAT / GCE A-Levels / IB Diploma (Automatic/International Freshman Route)': [
    'SAT (Automatic/International Freshman Route)',
    'A-Levels (Automatic/International Freshman Route)',
    'IB (Automatic/International Freshman Route)',
  ],
  'LAE (UP College of Law) / NMAT (UP College of Medicine)': [
    'NMAT (Philippines) (UP College of Medicine)',
    'LAE (UP College of Law)',
  ],
  'NMAT (Medical School)': ['NMAT (Philippines) (Medical School)'],

  // ── USA, Canada, Middle East & Russia/CIS short compound strings ──────────
  'SAT / ACT (required for first-year applicants)': [
    'SAT (required for first-year applicants)',
    'ACT (required for first-year applicants)',
  ],
  'SAT / ACT (test-optional for first-year applicants)': [
    'SAT (test-optional for first-year applicants)',
    'ACT (test-optional for first-year applicants)',
  ],
  'SAT / ACT (test-optional)': ['SAT (test-optional)', 'ACT (test-optional)'],
  'SAT / ACT (optional for first-year applicants)': [
    'SAT (optional for first-year applicants)',
    'ACT (optional for first-year applicants)',
  ],
  'SAT / ACT (test-optional, undergraduate)': [
    'SAT (test-optional, undergraduate)',
    'ACT (test-optional, undergraduate)',
  ],
  'SAT / ACT (optional for first-year admission)': [
    'SAT (optional for first-year admission)',
    'ACT (optional for first-year admission)',
  ],
  'SAT / ACT (test-optional undergraduate review)': [
    'SAT (test-optional undergraduate review)',
    'ACT (test-optional undergraduate review)',
  ],
  'SAT / ACT (check first-year testing policy by school)': [
    'SAT (check first-year testing policy by school)',
    'ACT (check first-year testing policy by school)',
  ],
  'SAT / ACT (assured admission & test-optional tracks)': [
    'SAT (assured admission & test-optional tracks)',
    'ACT (assured admission & test-optional tracks)',
  ],
  'SAT / ACT (optional for fall 2027 entry)': [
    'SAT (optional for fall 2027 entry)',
    'ACT (optional for fall 2027 entry)',
  ],
  'SAT / ACT (optional for first-year and transfer applicants)': [
    'SAT (optional for first-year and transfer applicants)',
    'ACT (optional for first-year and transfer applicants)',
  ],
  'SAT / ACT (optional through the 2027-28 application cycle)': [
    'SAT (optional through the 2027-28 application cycle)',
    'ACT (optional through the 2027-28 application cycle)',
  ],
  'SAT / ACT (optional for first-year entry through fall 2028)': [
    'SAT (optional for first-year entry through fall 2028)',
    'ACT (optional for first-year entry through fall 2028)',
  ],
  'SAT / ACT (placement exemption)': [
    'SAT (placement exemption)',
    'ACT (placement exemption)',
  ],
  'TEF (French proficiency)': ['TEF Canada (French proficiency)'],
  'TEF (French programmes)': ['TEF Canada (French programmes)'],
  'TCF / TEF / DALF (French programmes; DELF undergraduate)': [
    'TEF Canada (French programmes)',
    'DELF / DALF (French programmes; DELF undergraduate)',
    'TCF (French programmes)',
  ],
  'TCF / TEF / DALF (French programmes)': [
    'TEF Canada (French programmes)',
    'DELF / DALF (French programmes)',
    'TCF (French programmes)',
  ],
  'AUK ACCUPLACER ESL / Math Placement Tests': ['ACCUPLACER (AUK ESL / Math Placement Tests)'],
  'Israeli Psychometric Entrance Test (undergraduate)': ['PET (Israel) (undergraduate)'],
  'Unified National Testing (UNT) (domestic undergraduate)': [
    'UNT (ЕНТ) (domestic undergraduate)',
  ],
  'Russian language test (TORFL) / IELTS / TOEFL for English-taught': [
    'TORFL (Russian language test)',
    'IELTS (for English-taught)',
    'TOEFL iBT (for English-taught)',
  ],
};

/**
 * Extra Wave 6A exam tokens already verified verbatim on each college's existing
 * 2026-12-04 HTTP 200 admission-tests source(s).
 */
export const WAVE6A_EXTRA_VERIFIED_EXAMS: Readonly<Record<string, readonly string[]>> = {
  'sciences-po': ['DELF / DALF', 'DSH', 'C2 Proficiency'],
  'university-of-coimbra': ['ENEM'],
  'masaryk-university': ['GED', 'B2 First', 'C2 Proficiency'],
  'university-of-arkansas-at-little-rock': ['ACCUPLACER'],
  'ghent-university': ['B2 First'],
  'vrije-universiteit-brussel': ['B2 First'],
  'medical-university-of-warsaw': ['B2 First', 'C2 Proficiency'],
  'sgh-warsaw-school-of-economics': ['B2 First', 'C2 Proficiency'],
  'agh-university-of-krakow': ['B2 First', 'C2 Proficiency'],
  'western-norway-university-of-applied-sciences': ['B2 First'],
  'yoobee-colleges': ['B2 First', 'C2 Proficiency'],
  'vrije-universiteit-amsterdam': ['C2 Proficiency'],
  'oslo-metropolitan-university': ['C2 Proficiency'],
  'cquniversity-australia': ['C2 Proficiency'],
  'washington-state-university': ['B2 First', 'C2 Proficiency'],
};

export function applyWave6AExamNormalization(college: College): College {
  if (!college.category) return college;

  const orig = college.admissionExams ?? [];
  const extra = WAVE6A_EXTRA_VERIFIED_EXAMS[college.id] ?? [];
  if (orig.length === 0 && extra.length === 0) return college;

  let changed = false;
  const nextExams: string[] = [];
  const seen = new Set<string>();

  for (const tok of orig) {
    const split = Object.hasOwn(WAVE6A_COMPOUND_TOKEN_SPLITS, tok)
      ? WAVE6A_COMPOUND_TOKEN_SPLITS[tok]
      : null;
    if (split) {
      changed = true;
      for (const item of split) {
        if (!seen.has(item)) {
          nextExams.push(item);
          seen.add(item);
        }
      }
    } else if (!seen.has(tok)) {
      nextExams.push(tok);
      seen.add(tok);
    }
  }

  for (const item of extra) {
    if (!seen.has(item)) {
      nextExams.push(item);
      seen.add(item);
      changed = true;
    }
  }

  // Eliminate duplicate-card tokens when both a scoped token and a bare token
  // (or two HSK level tokens) resolve to the same exam slug on one profile.
  if (seen.has('NCEA University Entrance (Level 3)') && seen.has('NCEA University Entrance')) {
    const idx = nextExams.indexOf('NCEA University Entrance');
    if (idx !== -1) {
      nextExams.splice(idx, 1);
      seen.delete('NCEA University Entrance');
      changed = true;
    }
  }
  if (seen.has('Tisus (Swedish-taught programmes)') && seen.has('Tisus')) {
    const idx = nextExams.indexOf('Tisus');
    if (idx !== -1) {
      nextExams.splice(idx, 1);
      seen.delete('Tisus');
      changed = true;
    }
  }
  if (seen.has('HSK (International undergraduate)') && seen.has('HSK (International graduate)')) {
    const firstIdx = nextExams.indexOf('HSK (International undergraduate)');
    nextExams[firstIdx] = 'HSK (International undergraduate & graduate)';
    const secondIdx = nextExams.indexOf('HSK (International graduate)');
    if (secondIdx !== -1) nextExams.splice(secondIdx, 1);
    changed = true;
  }
  if (seen.has('HSK (Level 5, International undergraduate)') && seen.has('HSK (International graduate)')) {
    const firstIdx = nextExams.indexOf('HSK (Level 5, International undergraduate)');
    nextExams[firstIdx] = 'HSK (Level 5 undergraduate; International graduate)';
    const secondIdx = nextExams.indexOf('HSK (International graduate)');
    if (secondIdx !== -1) nextExams.splice(secondIdx, 1);
    changed = true;
  }

  if (!changed) return college;

  const updatedDate = college.id === 'southern-cross-university' ? '2026-12-06' : '2026-12-04';
  // Never move a later partial-edit date backwards.
  const needsContentUpdated = Boolean(
    college.lastVerified && college.lastVerified < '2026-12-04' && !(college.contentUpdated && college.contentUpdated > updatedDate),
  );
  return {
    ...college,
    admissionExams: nextExams,
    ...(needsContentUpdated ? { contentUpdated: updatedDate } : {}),
  };
}
