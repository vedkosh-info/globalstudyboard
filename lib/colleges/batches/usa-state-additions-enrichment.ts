import type { College, CollegeSource } from '@/lib/colleges';

type CollegeOrgUnit = NonNullable<College['organisation']>[number];

export interface StateAdditionEnrichment {
  organisation?: CollegeOrgUnit[];
  admissionExams?: string[];
  extraSources?: CollegeSource[];
  /** Optional replacement when an existing applyLine/source URL needed a live 200 path. */
  contentUpdated: '2026-12-02';
}

const READ_ON = '2026-12-02' as const;

function u(
  name: string,
  specialization: CollegeOrgUnit['specialization'],
  sourceUrl: string,
): CollegeOrgUnit {
  return { name, specialization, sourceUrl, readOn: READ_ON };
}

function s(url: string, label: string, section?: CollegeSource['section']): CollegeSource {
  return { url, label, readOn: READ_ON, ...(section ? { section } : {}) };
}

export const USA_STATE_ADDITIONS_ENRICHMENT: Readonly<Record<string, StateAdditionEnrichment>> = {
  'auburn-university': {
    organisation: [
      u('Samuel Ginn College of Engineering', 'engineering', 'https://bulletin.auburn.edu/undergraduate/'),
      u('Raymond J. Harbert College of Business', 'business', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Sciences and Mathematics', 'natural-sciences', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Agriculture', 'agriculture-environment', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Architecture, Design & Construction', 'architecture-design', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Liberal Arts', 'arts-humanities', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Education', 'education', 'https://bulletin.auburn.edu/undergraduate/'),
      u('Harrison College of Pharmacy', 'medicine-health', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Nursing', 'medicine-health', 'https://bulletin.auburn.edu/undergraduate/'),
      u('College of Veterinary Medicine', 'medicine-health', 'https://bulletin.auburn.edu/undergraduate/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'PTE Academic',
    ],
    extraSources: [
      s('https://bulletin.auburn.edu/undergraduate/', 'Undergraduate academic colleges and degree programmes'),
      s('https://bulletin.auburn.edu/thegraduateschool/graduatedegreesoffered/', 'Graduate School degree offerings'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-alabama-at-birmingham': {
    organisation: [
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.uab.edu/home/academics-at-uab'),
      u('School of Engineering', 'engineering', 'https://www.uab.edu/home/academics-at-uab'),
      u('Collat School of Business', 'business', 'https://www.uab.edu/home/academics-at-uab'),
      u('Heersink School of Medicine', 'medicine-health', 'https://www.uab.edu/home/academics-at-uab'),
      u('School of Nursing', 'medicine-health', 'https://www.uab.edu/home/academics-at-uab'),
      u('School of Public Health', 'medicine-health', 'https://www.uab.edu/home/academics-at-uab'),
      u('School of Dentistry', 'medicine-health', 'https://www.uab.edu/home/academics-at-uab'),
      u('School of Education and Human Sciences', 'education', 'https://www.uab.edu/home/academics-at-uab'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.uab.edu/home/academics-at-uab', 'Academic schools and colleges overview'),
      s('https://www.uab.edu/admissions/apply/international/freshman', 'International freshman English-proficiency and application requirements'),
      s('https://www.uab.edu/graduate/', 'Graduate School admissions and programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-alaska-anchorage': {
    organisation: [
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/'),
      u('College of Engineering', 'engineering', 'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/'),
      u('College of Health', 'medicine-health', 'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/'),
      u('School of Education', 'education', 'https://www.uaa.alaska.edu/academics/office-of-academic-affairs/'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.uaa.alaska.edu/academics/office-of-academic-affairs/', 'Academic colleges and schools'),
      s('https://www.uaa.alaska.edu/academics/graduate-school/', 'Graduate School overview and admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-alaska-southeast': {
    organisation: [
      u('School of Arts & Sciences', 'natural-sciences', 'https://uas.alaska.edu/contacts/departments.html'),
      u('School of Education', 'education', 'https://uas.alaska.edu/contacts/departments.html'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
    ],
    extraSources: [
      s('https://uas.alaska.edu/contacts/departments.html', 'Academic schools and departments directory'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-arizona': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Information Science', 'computing', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Science', 'natural-sciences', 'https://www.arizona.edu/academics/colleges-schools'),
      u('Wyant College of Optical Sciences', 'natural-sciences', 'https://www.arizona.edu/academics/colleges-schools'),
      u('Eller College of Management', 'business', 'https://www.arizona.edu/academics/colleges-schools'),
      u('James E. Rogers College of Law', 'law', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Architecture, Planning & Landscape Architecture', 'architecture-design', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Medicine Tucson', 'medicine-health', 'https://www.arizona.edu/academics/colleges-schools'),
      u('R. Ken Coit College of Pharmacy', 'medicine-health', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Humanities', 'arts-humanities', 'https://www.arizona.edu/academics/colleges-schools'),
      u('College of Education', 'education', 'https://www.arizona.edu/academics/colleges-schools'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.arizona.edu/academics/colleges-schools', 'Colleges and schools directory'),
      s('https://www.arizona.edu/admissions/graduate', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'northern-arizona-university': {
    organisation: [
      u('The Steve Sanghi College of Engineering', 'engineering', 'https://nau.edu/undergraduate-degrees/'),
      u('The W. A. Franke College of Business', 'business', 'https://nau.edu/undergraduate-degrees/'),
      u('College of the Environment, Forestry, and Natural Sciences', 'agriculture-environment', 'https://nau.edu/undergraduate-degrees/'),
      u('College of Social and Behavioral Sciences', 'social-sciences', 'https://nau.edu/undergraduate-degrees/'),
      u('College of Arts and Letters', 'arts-humanities', 'https://nau.edu/undergraduate-degrees/'),
      u('College of Education', 'education', 'https://nau.edu/undergraduate-degrees/'),
      u('College of Health and Human Services', 'medicine-health', 'https://nau.edu/undergraduate-degrees/'),
      u('Maria and Steve Sanghi College of Nursing', 'medicine-health', 'https://nau.edu/undergraduate-degrees/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://nau.edu/undergraduate-degrees/', 'Academic colleges and undergraduate degrees'),
      s('https://nau.edu/office-graduate-professional-studies/', 'Office of Graduate and Professional Studies'),
    ],
    contentUpdated: READ_ON,
  },

  'arkansas-state-university': {
    organisation: [
      u('Neil Griffin College of Business', 'business', 'https://www.astate.edu/academics/'),
      u('Beck College of Sciences & Mathematics', 'natural-sciences', 'https://www.astate.edu/academics/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.astate.edu/academics/', 'Academic colleges and degree areas'),
    ],
    contentUpdated: READ_ON,
  },

  'colorado-school-of-mines': {
    organisation: [
      u('Mechanical Engineering', 'engineering', 'https://www.mines.edu/academics/'),
      u('Chemical and Biological Engineering', 'engineering', 'https://www.mines.edu/academics/'),
      u('Electrical Engineering', 'engineering', 'https://www.mines.edu/academics/'),
      u('Mining Engineering', 'engineering', 'https://www.mines.edu/academics/'),
      u('Geology and Geological Engineering', 'natural-sciences', 'https://www.mines.edu/academics/'),
      u('Computer Science', 'computing', 'https://www.mines.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.mines.edu/academics/', 'Academic departments and degree programmes'),
      s('https://www.mines.edu/graduate-admissions/', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-connecticut': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('College of Liberal Arts and Sciences', 'natural-sciences', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('School of Business', 'business', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('College of Agriculture, Health and Natural Resources', 'agriculture-environment', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('Neag School of Education', 'education', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('School of Fine Arts', 'arts-humanities', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('School of Law', 'law', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('School of Medicine', 'medicine-health', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('School of Pharmacy and Pharmaceutical Sciences', 'medicine-health', 'https://uconn.edu/academics/schools-and-colleges/'),
      u('Elisabeth DeLuca School of Nursing', 'medicine-health', 'https://uconn.edu/academics/schools-and-colleges/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://uconn.edu/academics/schools-and-colleges/', 'Schools and colleges directory'),
      s('https://grad.uconn.edu/prospective-student/', 'Graduate School prospective student guide'),
      s('https://grad.uconn.edu/admissions/requirements/', 'Graduate admission and English-proficiency requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'wesleyan-university': {
    organisation: [
      u('College of Design and Engineering Studies', 'engineering', 'https://www.wesleyan.edu/academics/areas-of-study/'),
      u('College of Science and Technology Studies', 'natural-sciences', 'https://www.wesleyan.edu/academics/areas-of-study/'),
      u('College of Social Studies', 'social-sciences', 'https://www.wesleyan.edu/academics/areas-of-study/'),
      u('College of Letters', 'arts-humanities', 'https://www.wesleyan.edu/academics/areas-of-study/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.wesleyan.edu/academics/areas-of-study/', 'Academic areas of study and interdisciplinary colleges'),
      s('https://www.wesleyan.edu/academics/graduate-academics.html', 'Graduate academics overview'),
    ],
    contentUpdated: READ_ON,
  },

  'delaware-state-university': {
    organisation: [
      u('College of Agriculture, Science & Technology', 'agriculture-environment', 'https://www.desu.edu/academics'),
      u('College of Business', 'business', 'https://www.desu.edu/academics'),
      u('College of Humanities, Education & Social Sciences', 'arts-humanities', 'https://www.desu.edu/academics'),
      u('Wesley College of Health & Behavioral Sciences', 'medicine-health', 'https://www.desu.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
    ],
    extraSources: [
      s('https://www.desu.edu/academics', 'Academic colleges and graduate studies'),
      s('https://www.desu.edu/admissions/financial-aid', 'Financial aid and tuition overview', 'admission-planning'),
    ],
    contentUpdated: READ_ON,
  },

  'wilmington-university': {
    organisation: [
      u('College of Business and Technology', 'business', 'https://www.wilmu.edu/business/indexb.aspx'),
      u('College of Nursing and Health Sciences', 'medicine-health', 'https://www.wilmu.edu/health/indexh.aspx'),
      u('College of Education and Liberal Arts', 'education', 'https://www.wilmu.edu/education/indexe.aspx'),
      u('School of Law', 'law', 'https://www.wilmu.edu/academics/index.aspx'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'PTE Academic',
      'GRE (selected graduate programs)',
      'GMAT (selected graduate business programs)',
    ],
    extraSources: [
      s('https://www.wilmu.edu/academics/index.aspx', 'Academic colleges and degree areas'),
      s('https://www.wilmu.edu/business/indexb.aspx', 'College of Business and Technology'),
      s('https://www.wilmu.edu/health/indexh.aspx', 'College of Nursing and Health Sciences'),
      s('https://www.wilmu.edu/education/indexe.aspx', 'College of Education and Liberal Arts'),
      s('https://www.wilmu.edu/programs/graduate.aspx', 'Graduate degree programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-hawaii-at-hilo': {
    organisation: [
      u('College of Arts and Sciences (CAS)', 'arts-humanities', 'https://hilo.hawaii.edu/academics/'),
      u('College of Natural and Health Sciences (CNHS)', 'natural-sciences', 'https://hilo.hawaii.edu/academics/'),
      u('College of Business and Economics (CoBE)', 'business', 'https://hilo.hawaii.edu/academics/'),
      u('College of Agriculture, Forestry, and Natural Resource Management (CAFNRM)', 'agriculture-environment', 'https://hilo.hawaii.edu/academics/'),
      u('Daniel K. Inouye College of Pharmacy', 'medicine-health', 'https://hilo.hawaii.edu/academics/'),
      u('Ka Haka ʻUla O Keʻelikōlani, College of Hawaiian Language', 'arts-humanities', 'https://hilo.hawaii.edu/academics/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://hilo.hawaii.edu/academics/', 'Academic colleges and Graduate Division'),
      s('https://hilo.hawaii.edu/academics/graduate/', 'Graduate programmes overview'),
    ],
    contentUpdated: READ_ON,
  },

  'hawaii-pacific-university': {
    organisation: [
      u('College of Business', 'business', 'https://www.hpu.edu/academics/'),
      u('College of Natural and Computational Sciences', 'computing', 'https://www.hpu.edu/academics/'),
      u('College of Liberal Arts', 'arts-humanities', 'https://www.hpu.edu/academics/'),
      u('College of Professional Studies', 'social-sciences', 'https://www.hpu.edu/academics/'),
      u('School of Nursing', 'medicine-health', 'https://www.hpu.edu/academics/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.hpu.edu/academics/', 'Academic colleges and schools'),
      s('https://www.hpu.edu/undergraduate-admissions/international/proof-of-english.html', 'International English-proficiency entry options'),
      s('https://www.hpu.edu/graduate-admissions/index.html', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'boise-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.boisestate.edu/coen/'),
      u('College of Business and Economics', 'business', 'https://www.boisestate.edu/cobe/'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.boisestate.edu/coas/'),
      u('College of Education and Public Service', 'education', 'https://www.boisestate.edu/education/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.boisestate.edu/coen/', 'College of Engineering academic overview'),
      s('https://www.boisestate.edu/graduatecollege/', 'Graduate College admissions and programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'idaho-state-university': {
    organisation: [
      u('College of Science and Engineering', 'engineering', 'https://www.isu.edu/academics/'),
      u('College of Business', 'business', 'https://www.isu.edu/academics/'),
      u('L.S. Skaggs College of Pharmacy and Health Professions', 'medicine-health', 'https://www.isu.edu/academics/'),
      u('College of Nursing, Rehabilitation and Human Health', 'medicine-health', 'https://www.isu.edu/academics/'),
      u('College of Humanities, Education and Social Science', 'arts-humanities', 'https://www.isu.edu/academics/'),
      u('College of Technology', 'computing', 'https://www.isu.edu/academics/'),
      u('School of Education', 'education', 'https://www.isu.edu/academics/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.isu.edu/academics/', 'Academic colleges and schools'),
      s('https://www.isu.edu/ipo/admissions/undergraduate-students/', 'International undergraduate admission and English requirements'),
      s('https://www.isu.edu/graduate/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'iowa-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.engineering.iastate.edu/'),
      u('Ivy College of Business', 'business', 'https://www.ivybusiness.iastate.edu/'),
      u('College of Liberal Arts and Sciences', 'natural-sciences', 'https://las.iastate.edu/'),
      u('College of Design', 'architecture-design', 'https://www.design.iastate.edu/'),
      u('College of Veterinary Medicine', 'medicine-health', 'https://www.iastate.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
    ],
    extraSources: [
      s('https://www.iastate.edu/academics', 'Academic colleges and degree options'),
      s('https://www.iastate.edu/academics/graduate-college', 'Graduate College admissions and degrees'),
    ],
    contentUpdated: READ_ON,
  },

  'grinnell-college': {
    organisation: [
      u('Computer Science', 'computing', 'https://www.grinnell.edu/academics/majors-concentrations'),
      u('Mathematics', 'mathematics', 'https://www.grinnell.edu/academics/majors-concentrations'),
      u('Neuroscience', 'natural-sciences', 'https://www.grinnell.edu/academics/majors-concentrations'),
      u('Economics', 'social-sciences', 'https://www.grinnell.edu/academics/majors-concentrations'),
      u('Political Science', 'social-sciences', 'https://www.grinnell.edu/academics/majors-concentrations'),
      u('Education Studies', 'education', 'https://www.grinnell.edu/academics/majors-concentrations'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.grinnell.edu/academics/majors-concentrations', 'Majors, concentrations and liberal-arts divisions'),
    ],
    contentUpdated: READ_ON,
  },

  'kansas-state-university': {
    organisation: [
      u('Carl R. Ice College of Engineering', 'engineering', 'https://engg.k-state.edu/'),
      u('College of Business Administration', 'business', 'https://cba.k-state.edu/'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://artsci.k-state.edu/'),
      u('College of Architecture, Planning and Design', 'architecture-design', 'https://apdesign.k-state.edu/'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.k-state.edu/academics/', 'Academic programmes and interest areas'),
      s('https://www.k-state.edu/admissions/undergrad/manhattan/apply/international/english-proficiency.html', 'International undergraduate English-proficiency options'),
      s('https://www.k-state.edu/sfa/cost/', 'Tuition and cost of attendance', 'admission-planning'),
    ],
    contentUpdated: READ_ON,
  },

  'wichita-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.wichita.edu/academics/index.php'),
      u('W. Frank Barton School of Business', 'business', 'https://www.wichita.edu/academics/index.php'),
      u('College of Health Professions', 'medicine-health', 'https://www.wichita.edu/academics/index.php'),
      u('College of Education', 'education', 'https://www.wichita.edu/academics/index.php'),
      u('College of Fine Arts', 'arts-humanities', 'https://www.wichita.edu/academics/index.php'),
      u('College of Innovation and Design', 'architecture-design', 'https://www.wichita.edu/academics/index.php'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.wichita.edu/academics/index.php', 'Academic colleges and schools'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-louisville': {
    organisation: [
      u('School of Engineering', 'engineering', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('College of Arts & Sciences', 'natural-sciences', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('College of Business', 'business', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('School of Medicine', 'medicine-health', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('School of Dentistry', 'medicine-health', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('School of Nursing', 'medicine-health', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('School of Law', 'law', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('College of Education & Human Development', 'education', 'https://louisville.edu/academics/colleges-schools-departments'),
      u('School of Music', 'arts-humanities', 'https://louisville.edu/academics/colleges-schools-departments'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://louisville.edu/academics/colleges-schools-departments', 'Colleges, schools and academic departments'),
      s('https://graduate.louisville.edu/admission', 'Graduate School admission requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'berea-college': {
    organisation: [
      u('Computer Science', 'computing', 'https://www.berea.edu/academics'),
      u('Biology', 'natural-sciences', 'https://www.berea.edu/academics'),
      u('Chemistry', 'natural-sciences', 'https://www.berea.edu/academics'),
      u('Agriculture and Natural Resources', 'agriculture-environment', 'https://www.berea.edu/academics'),
      u('Economics and Business', 'business', 'https://www.berea.edu/academics'),
      u('Engineering Technologies and Applied Design', 'engineering', 'https://www.berea.edu/academics'),
      u('Education Studies', 'education', 'https://www.berea.edu/academics'),
      u('Art and Art History', 'arts-humanities', 'https://www.berea.edu/academics'),
      u('Communication', 'media-communication', 'https://www.berea.edu/academics'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.berea.edu/academics', 'Academic departments and Work College programme'),
    ],
    contentUpdated: READ_ON,
  },

  'xavier-university-of-louisiana': {
    organisation: [
      u('College of Arts & Sciences', 'natural-sciences', 'https://www.xula.edu/academics/collegeprogram.html'),
      u('College of Pharmacy', 'medicine-health', 'https://www.xula.edu/academics/collegeprogram.html'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.xula.edu/academics/collegeprogram.html', 'Colleges and academic programmes'),
      s('https://www.xula.edu/graduateschool/index.html', 'Graduate School admissions and programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'bowdoin-college': {
    organisation: [
      u('The Department of Computer Science', 'computing', 'https://www.bowdoin.edu/computer-science/index.html'),
      u('Mathematics', 'mathematics', 'https://www.bowdoin.edu/computer-science/index.html'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.bowdoin.edu/academics/index.html', 'Academic departments and liberal-arts curriculum'),
      s('https://www.bowdoin.edu/computer-science/index.html', 'Department of Computer Science and quantitative fields'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-southern-maine': {
    organisation: [
      u('College of Science and Technology', 'natural-sciences', 'https://catalog.usm.maine.edu/'),
      u('College of Management and Human Service', 'business', 'https://catalog.usm.maine.edu/'),
      u('College of Nursing and Health Professions', 'medicine-health', 'https://catalog.usm.maine.edu/'),
      u('College of Arts, Humanities, and Social Sciences', 'arts-humanities', 'https://catalog.usm.maine.edu/'),
      u('College of Education', 'education', 'https://catalog.usm.maine.edu/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'GRE (selected graduate programs)',
      'GMAT (selected graduate business programs)',
    ],
    extraSources: [
      s('https://usm.maine.edu/academics/', 'Academic programmes and colleges'),
    ],
    contentUpdated: READ_ON,
  },

  'michigan-state-university': {
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
    ],
    extraSources: [
      s('https://admissions.msu.edu/apply/first-year', 'First-year application and testing policy'),
      s('https://admissions.msu.edu/apply/international', 'International undergraduate admission requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'wayne-state-university': {
    organisation: [
      u('James and Patricia Anderson College of Engineering', 'engineering', 'https://engineering.wayne.edu/'),
      u('Mike Ilitch School of Business', 'business', 'https://ilitchbusiness.wayne.edu/'),
      u('College of Liberal Arts and Sciences', 'natural-sciences', 'https://clas.wayne.edu/'),
      u('Law School', 'law', 'https://law.wayne.edu/'),
      u('School of Medicine', 'medicine-health', 'https://www.med.wayne.edu/'),
      u('College of Nursing', 'medicine-health', 'https://nursing.wayne.edu/'),
      u('College of Education', 'education', 'https://education.wayne.edu/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://wayne.edu/programs', 'Undergraduate, graduate and professional degree inventory'),
      s('https://wayne.edu/admissions/international/english-proficiency', 'International undergraduate English-proficiency options'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-st-thomas-minnesota': {
    organisation: [
      u('School of Engineering', 'engineering', 'https://www.stthomas.edu/academics/index.html'),
      u('Opus College of Business', 'business', 'https://www.stthomas.edu/academics/index.html'),
      u('College of Arts & Sciences', 'natural-sciences', 'https://www.stthomas.edu/academics/index.html'),
      u('Morrison Family College of Health', 'medicine-health', 'https://www.stthomas.edu/academics/index.html'),
      u('School of Education', 'education', 'https://www.stthomas.edu/academics/index.html'),
      u('School of Law', 'law', 'https://www.stthomas.edu/academics/index.html'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.stthomas.edu/academics/index.html', 'Academic schools and colleges'),
      s('https://www.stthomas.edu/admissions/international/undergraduate/english-proficiency/index.html', 'International undergraduate English-proficiency options'),
      s('https://www.stthomas.edu/admissions/graduate/index.html', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'minnesota-state-university-mankato': {
    organisation: [
      u('College of Science, Engineering & Technology', 'engineering', 'https://cset.mnsu.edu/'),
      u('College of Business', 'business', 'https://cob.mnsu.edu/'),
      u('College of Allied Health and Nursing', 'medicine-health', 'https://ahn.mnsu.edu/'),
      u('College of Education', 'education', 'https://ed.mnsu.edu/'),
      u('College of Humanities and Social Sciences', 'arts-humanities', 'https://hss.mnsu.edu/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.mnsu.edu/programs/', 'Undergraduate and graduate degree programmes'),
      s('https://www.mnsu.edu/become-a-student/international-students/requirements/international-first-year-students/', 'International first-year admission and English proficiency'),
      s('https://www.mnsu.edu/find-a-program/graduate-programs/', 'Master’s and doctoral programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'mississippi-state-university': {
    organisation: [
      u('James Worth Bagley College of Engineering', 'engineering', 'https://www.msstate.edu/academics'),
      u('College of Agriculture and Life Sciences', 'agriculture-environment', 'https://www.msstate.edu/academics'),
      u('College of Forest Resources', 'agriculture-environment', 'https://www.msstate.edu/academics'),
      u('College of Architecture, Art and Design', 'architecture-design', 'https://www.msstate.edu/academics'),
      u('College of Arts & Sciences', 'natural-sciences', 'https://www.msstate.edu/academics'),
      u('College of Business', 'business', 'https://www.msstate.edu/academics'),
      u('College of Education', 'education', 'https://www.msstate.edu/academics'),
      u('College of Veterinary Medicine', 'medicine-health', 'https://www.msstate.edu/academics'),
      u('School of Nursing', 'medicine-health', 'https://www.msstate.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.msstate.edu/academics', 'Academic colleges and schools'),
    ],
    contentUpdated: READ_ON,
  },

  'jackson-state-university': {
    organisation: [
      u('College of Science, Engineering, and Technology', 'engineering', 'https://www.jsums.edu/academics/'),
      u('College of Business', 'business', 'https://www.jsums.edu/academics/'),
      u('College of Health Sciences', 'medicine-health', 'https://www.jsums.edu/academics/'),
      u('College of Education and Human Development', 'education', 'https://www.jsums.edu/academics/'),
      u('College of Liberal Arts', 'arts-humanities', 'https://www.jsums.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
    ],
    extraSources: [
      s('https://www.jsums.edu/academics/', 'Academic colleges overview'),
      s('https://www.jsums.edu/graduateschool/', 'Division of Graduate Studies'),
    ],
    contentUpdated: READ_ON,
  },

  'washington-university-in-st-louis': {
    organisation: [
      u('McKelvey School of Engineering', 'engineering', 'https://washu.edu/academics/'),
      u('Sam Fox School of Design & Visual Arts', 'architecture-design', 'https://washu.edu/academics/'),
      u('School of Law', 'law', 'https://washu.edu/academics/'),
      u('School of Medicine', 'medicine-health', 'https://washu.edu/academics/'),
      u('Bursky School of Public Health', 'medicine-health', 'https://washu.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://washu.edu/academics/', 'Schools and academic divisions'),
    ],
    contentUpdated: READ_ON,
  },

  'missouri-university-of-science-and-technology': {
    organisation: [
      u('College of Engineering and Computing', 'engineering', 'https://www.mst.edu/academics/'),
      u('College of Arts, Sciences, and Education', 'natural-sciences', 'https://www.mst.edu/academics/'),
      u('Kummer College of Innovation, Entrepreneurship, and Economic Development', 'business', 'https://www.mst.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
      'GRE (selected graduate programs)',
      'GMAT (selected graduate business programs)',
    ],
    extraSources: [
      s('https://www.mst.edu/academics/', 'Academic colleges and STEM departments'),
      s('https://futurestudents.mst.edu/admissions/graduate/', 'Graduate admissions requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'montana-state-university': {
    organisation: [
      u('Norm Asbjornson College of Engineering', 'engineering', 'https://www.montana.edu/academics/colleges/'),
      u('Jake Jabs College of Business and Entrepreneurship', 'business', 'https://www.montana.edu/academics/colleges/'),
      u('College of Letters & Science', 'natural-sciences', 'https://www.montana.edu/academics/colleges/'),
      u('College of Agriculture', 'agriculture-environment', 'https://www.montana.edu/academics/colleges/'),
      u('College of Arts & Architecture', 'architecture-design', 'https://www.montana.edu/academics/colleges/'),
      u('College of Education, Health & Human Development', 'education', 'https://www.montana.edu/academics/colleges/'),
      u('Division of Health Sciences', 'medicine-health', 'https://www.montana.edu/academics/colleges/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.montana.edu/academics/colleges/', 'Academic colleges and departments'),
      s('https://www.montana.edu/gradschool/', 'The Graduate School'),
      s('https://www.montana.edu/gradschool/policy/admissions_intl.html', 'International admission and English-proficiency standards'),
    ],
    contentUpdated: READ_ON,
  },

  'montana-tech': {
    organisation: [
      u('Lance College of Mines & Engineering', 'engineering', 'https://www.mtech.edu/academics/index.html'),
      u('College of Letters, Sciences & Professional Studies', 'natural-sciences', 'https://www.mtech.edu/academics/index.html'),
      u('Sherry Lesar School of Nursing', 'medicine-health', 'https://www.mtech.edu/academics/index.html'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
    ],
    extraSources: [
      s('https://www.mtech.edu/academics/index.html', 'Academic colleges and schools'),
      s('https://www.mtech.edu/gradschool/index.html', 'Graduate School admissions and degrees'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-nebraska-at-omaha': {
    organisation: [
      u('College of Information Science & Technology', 'computing', 'https://www.unomaha.edu/academics/colleges.php'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.unomaha.edu/academics/colleges.php'),
      u('College of Business Administration', 'business', 'https://www.unomaha.edu/academics/colleges.php'),
      u('College of Education, Health, and Human Sciences', 'education', 'https://www.unomaha.edu/academics/colleges.php'),
      u('College of Communication, Fine Arts and Media', 'media-communication', 'https://www.unomaha.edu/academics/colleges.php'),
      u('College of Public Affairs and Community Service', 'social-sciences', 'https://www.unomaha.edu/academics/colleges.php'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'GRE (selected graduate programs)',
      'GMAT (selected graduate business programs)',
    ],
    extraSources: [
      s('https://www.unomaha.edu/academics/colleges.php', 'Academic colleges overview'),
      s('https://www.unomaha.edu/office-of-graduate-studies/admissions/how-to-apply.php', 'Office of Graduate Studies application and test requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-nevada-las-vegas': {
    organisation: [
      u('Kirk Kerkorian School of Medicine at UNLV', 'medicine-health', 'https://www.unlv.edu/academics'),
      u('School of Dental Medicine', 'medicine-health', 'https://www.unlv.edu/academics'),
      u('William S. Boyd School of Law', 'law', 'https://www.unlv.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.unlv.edu/academics', 'Academic colleges and professional schools'),
      s('https://www.unlv.edu/graduatecollege', 'Graduate College admissions'),
      s('https://www.unlv.edu/admissions/international/graduate/english-proficiency', 'International English-proficiency options'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-new-hampshire': {
    organisation: [
      u('College of Engineering and Physical Sciences', 'engineering', 'https://www.unh.edu/academics/areas-study'),
      u('Peter T. Paul College of Business', 'business', 'https://www.unh.edu/academics/areas-study'),
      u('College of Life Sciences and Agriculture', 'agriculture-environment', 'https://www.unh.edu/academics/areas-study'),
      u('College of Health and Human Services', 'medicine-health', 'https://www.unh.edu/academics/areas-study'),
      u('College of Liberal Arts', 'arts-humanities', 'https://www.unh.edu/academics/areas-study'),
      u('College of Professional Studies', 'social-sciences', 'https://www.unh.edu/academics/areas-study'),
      u('Franklin Pierce School of Law', 'law', 'https://www.unh.edu/academics/areas-study'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.unh.edu/academics/areas-study', 'Academic colleges and areas of study'),
    ],
    contentUpdated: READ_ON,
  },

  'plymouth-state-university': {
    organisation: [
      u('School of Science and Technology', 'natural-sciences', 'https://www.plymouth.edu/academics'),
      u('School of Business', 'business', 'https://www.plymouth.edu/academics'),
      u('School of Education', 'education', 'https://www.plymouth.edu/academics'),
      u('School of Health', 'medicine-health', 'https://www.plymouth.edu/academics'),
      u('School of Human and Public Service', 'social-sciences', 'https://www.plymouth.edu/academics'),
      u('School of Integrated Liberal Arts', 'arts-humanities', 'https://www.plymouth.edu/academics'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.plymouth.edu/academics', 'Academic schools and degree programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'new-mexico-state-university': {
    organisation: [
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.nmsu.edu/academics/index.html'),
      u('College of Business', 'business', 'https://www.nmsu.edu/academics/index.html'),
      u('College of Agricultural, Consumer and Environmental Sciences', 'agriculture-environment', 'https://aces.nmsu.edu/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.nmsu.edu/academics/index.html', 'Academic colleges and Graduate School'),
    ],
    contentUpdated: READ_ON,
  },

  'new-mexico-tech': {
    organisation: [
      u('Department of Mechanical Engineering', 'engineering', 'https://www.nmt.edu/academics/index.php'),
      u('Department of Materials and Metallurgical Engineering', 'engineering', 'https://www.nmt.edu/academics/index.php'),
      u('Department of Petroleum and Natural Gas Engineering', 'engineering', 'https://www.nmt.edu/academics/index.php'),
      u('Department of Chemistry', 'natural-sciences', 'https://www.nmt.edu/academics/index.php'),
      u('Department of Biology', 'natural-sciences', 'https://www.nmt.edu/academics/index.php'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.nmt.edu/academics/index.php', 'Academic departments and STEM programmes'),
      s('https://www.nmt.edu/gradstudies/', 'Center for Graduate Studies'),
    ],
    contentUpdated: READ_ON,
  },

  'north-dakota-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.ndsu.edu/academics'),
      u('College of Agriculture, Food Systems, and Natural Resources', 'agriculture-environment', 'https://www.ndsu.edu/academics'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.ndsu.edu/academics'),
      u('College of Business', 'business', 'https://www.ndsu.edu/academics'),
      u('College of Health and Human Sciences', 'medicine-health', 'https://www.ndsu.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.ndsu.edu/academics', 'Academic colleges overview'),
      s('https://www.ndsu.edu/graduate-school', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'minot-state-university': {
    organisation: [
      u('School of Business, Math, and Technology', 'business', 'https://www.minotstateu.edu/academics.shtml'),
      u('School of Science and Health', 'natural-sciences', 'https://www.minotstateu.edu/academics.shtml'),
      u('Department of Nursing', 'medicine-health', 'https://www.minotstateu.edu/academics.shtml'),
      u('School of Education and Behavioral Sciences', 'education', 'https://www.minotstateu.edu/academics.shtml'),
      u('School of Arts, Humanities, and Social Sciences', 'arts-humanities', 'https://www.minotstateu.edu/academics.shtml'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.minotstateu.edu/academics.shtml', 'Academic schools and departments'),
      s('https://www.minotstateu.edu/graduate/index.shtml', 'Graduate School overview'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-cincinnati': {
    organisation: [
      u('College of Engineering and Applied Science', 'engineering', 'https://www.ceas.uc.edu/'),
      u('Carl H. Lindner College of Business', 'business', 'https://www.business.uc.edu/'),
      u('College of Design, Architecture, Art, and Planning', 'architecture-design', 'https://www.daap.uc.edu/'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.artsci.uc.edu/'),
      u('College-Conservatory of Music', 'arts-humanities', 'https://www.uc.edu/'),
      u('College of Medicine', 'medicine-health', 'https://med.uc.edu/'),
      u('College of Nursing', 'medicine-health', 'https://www.nursing.uc.edu/'),
      u('College of Law', 'law', 'https://www.law.uc.edu/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.uc.edu/majors-programs.html', 'Majors, colleges and cooperative education programmes'),
      s('https://www.uc.edu/co-op.html', 'Cooperative education programme overview'),
      s('https://www.admissions.uc.edu/apply/graduate/requirements.html', 'Graduate admission and English-proficiency requirements'),
    ],
    contentUpdated: READ_ON,
  },

  'case-western-reserve-university': {
    organisation: [
      u('Case School of Engineering', 'engineering', 'https://case.edu/academics/'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://case.edu/academics/'),
      u('Weatherhead School of Management', 'business', 'https://case.edu/academics/'),
      u('School of Medicine', 'medicine-health', 'https://case.edu/academics/'),
      u('Frances Payne Bolton School of Nursing', 'medicine-health', 'https://case.edu/academics/'),
      u('School of Dental Medicine', 'medicine-health', 'https://case.edu/academics/'),
      u('School of Law', 'law', 'https://case.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://case.edu/academics/', 'Schools and academic programmes'),
      s('https://case.edu/gradstudies/', 'School of Graduate Studies'),
    ],
    contentUpdated: READ_ON,
  },

  'oregon-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://engineering.oregonstate.edu/'),
      u('College of Business', 'business', 'https://business.oregonstate.edu/'),
      u('College of Liberal Arts', 'arts-humanities', 'https://liberalarts.oregonstate.edu/'),
      u('College of Pharmacy', 'medicine-health', 'https://pharmacy.oregonstate.edu/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://oregonstate.edu/academics', 'Academic colleges and degree programmes'),
      s('https://gradadmissions.oregonstate.edu/international-students', 'International graduate admission and English-proficiency options'),
    ],
    contentUpdated: READ_ON,
  },

  'portland-state-university': {
    organisation: [
      u('Maseeh College of Engineering & Computer Science', 'engineering', 'https://www.pdx.edu/academic-programs/a-z'),
      u('College of Liberal Arts & Sciences', 'natural-sciences', 'https://www.pdx.edu/academic-programs/a-z'),
      u('The School of Business', 'business', 'https://www.pdx.edu/academic-programs/a-z'),
      u('College of Urban & Public Affairs', 'social-sciences', 'https://www.pdx.edu/academic-programs/a-z'),
      u('College of Education', 'education', 'https://www.pdx.edu/academic-programs/a-z'),
      u('OHSU-PSU School of Public Health', 'medicine-health', 'https://www.pdx.edu/academic-programs/a-z'),
      u('School of Social Work', 'social-sciences', 'https://www.pdx.edu/academic-programs/a-z'),
    ],
    admissionExams: [
      'TOEFL iBT',
      'IELTS Academic',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.pdx.edu/academic-programs/a-z', 'Schools, colleges and A–Z degree programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-rhode-island': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of Business', 'business', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of the Environment and Life Sciences', 'agriculture-environment', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('Graduate School of Oceanography', 'natural-sciences', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of Pharmacy', 'medicine-health', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of Nursing', 'medicine-health', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('College of Health Sciences', 'medicine-health', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('Feinstein College of Education', 'education', 'https://www.uri.edu/academics/colleges-schools-departments/'),
      u('Harrington School of Communications and Media', 'media-communication', 'https://www.uri.edu/academics/colleges-schools-departments/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.uri.edu/academics/colleges-schools-departments/', 'Colleges, schools and departments'),
      s('https://web.uri.edu/graduate-school/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'rhode-island-school-of-design': {
    organisation: [
      u('Architecture', 'architecture-design', 'https://www.risd.edu/academics'),
      u('Industrial Design', 'architecture-design', 'https://www.risd.edu/academics'),
      u('Graphic Design', 'architecture-design', 'https://www.risd.edu/academics'),
      u('Interior Architecture', 'architecture-design', 'https://www.risd.edu/academics'),
      u('Landscape Architecture', 'architecture-design', 'https://www.risd.edu/academics'),
      u('Apparel Design', 'arts-humanities', 'https://www.risd.edu/academics'),
      u('Theory and History of Art and Design', 'arts-humanities', 'https://www.risd.edu/academics'),
      u('Teaching + Learning in Art + Design', 'education', 'https://www.risd.edu/academics'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.risd.edu/academics', 'Academic divisions and studio departments'),
      s('https://www.risd.edu/academics/graduate-study', 'Graduate study overview'),
    ],
    contentUpdated: READ_ON,
  },

  'clemson-university': {
    organisation: [
      u('College of Engineering, Computing and Applied Sciences', 'engineering', 'https://www.clemson.edu/academics/'),
      u('College of Science', 'natural-sciences', 'https://www.clemson.edu/academics/'),
      u('College of Agriculture, Forestry and Life Sciences', 'agriculture-environment', 'https://www.clemson.edu/academics/'),
      u('College of Architecture, Art and Construction', 'architecture-design', 'https://www.clemson.edu/academics/'),
      u('College of Behavioral, Social and Health Sciences', 'social-sciences', 'https://www.clemson.edu/academics/'),
      u('College of Arts and Humanities', 'arts-humanities', 'https://www.clemson.edu/academics/'),
      u('College of Education', 'education', 'https://www.clemson.edu/academics/'),
      u('Harvey S. Peeler Jr. College of Veterinary Medicine', 'medicine-health', 'https://www.clemson.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.clemson.edu/academics/', 'Academic colleges and programmes'),
      s('https://www.clemson.edu/graduate/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'college-of-charleston': {
    organisation: [
      u('School of Engineering, Computing, and Mathematics', 'computing', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Natural and Environmental Sciences', 'natural-sciences', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Business', 'business', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Humanities and Social Sciences', 'social-sciences', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Languages, Cultures, and World Affairs', 'arts-humanities', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Arts', 'arts-humanities', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Health Sciences', 'medicine-health', 'https://charleston.edu/academics/colleges-schools/index.php'),
      u('School of Education', 'education', 'https://charleston.edu/academics/colleges-schools/index.php'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://charleston.edu/academics/colleges-schools/index.php', 'Academic schools and departments'),
    ],
    contentUpdated: READ_ON,
  },

  'south-dakota-state-university': {
    organisation: [
      u('College of Agriculture, Food and Environmental Sciences', 'agriculture-environment', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('Jerome J. Lohr College of Engineering', 'engineering', 'https://www.sdstate.edu/admissions/graduate-admissions/international-graduate-school-applicants'),
      u('College of Natural Sciences', 'natural-sciences', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('Ness School of Management and Economics', 'business', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('College of Nursing', 'medicine-health', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('College of Education and Human Sciences', 'education', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('College of Arts, Humanities and Social Sciences', 'arts-humanities', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('School of Design', 'architecture-design', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
      u('School of Communication and Journalism', 'media-communication', 'https://www.sdstate.edu/academics/colleges-departmentsschools'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.sdstate.edu/academics/colleges-departmentsschools', 'Colleges, schools and departments'),
      s('https://www.sdstate.edu/graduate-school', 'Graduate School admissions'),
      s('https://www.sdstate.edu/admissions/graduate-admissions/international-graduate-school-applicants', 'International graduate admission and English proficiency'),
    ],
    contentUpdated: READ_ON,
  },

  'south-dakota-mines': {
    organisation: [
      u('Department of Electrical Engineering & Computer Science', 'computing', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Leslie A. Rose Department of Mechanical Engineering', 'engineering', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Department of Mining Engineering & Management', 'engineering', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Department of Civil & Environmental Engineering', 'engineering', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Department of Geology & Geological Engineering', 'natural-sciences', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Department of Mathematics', 'mathematics', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
      u('Department of Humanities, Arts, & Social Sciences', 'arts-humanities', 'https://www.sdsmt.edu/academics/academic-departments/index.html'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.sdsmt.edu/academics/academic-departments/index.html', 'Engineering and science academic departments'),
      s('https://www.sdsmt.edu/admissions-aid/international-students/undergraduate-admissions.html', 'International undergraduate admission and English proficiency'),
      s('https://www.sdsmt.edu/admissions-aid/graduateadmissions/index.html', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'vanderbilt-university': {
    organisation: [
      u('School of Engineering', 'engineering', 'https://www.vanderbilt.edu/academics/'),
      u('College of Connected Computing', 'computing', 'https://www.vanderbilt.edu/academics/'),
      u('College of Arts and Science', 'natural-sciences', 'https://www.vanderbilt.edu/academics/'),
      u('Blair School of Music', 'arts-humanities', 'https://www.vanderbilt.edu/academics/'),
      u('School of Medicine', 'medicine-health', 'https://www.vanderbilt.edu/academics/'),
      u('School of Nursing', 'medicine-health', 'https://www.vanderbilt.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.vanderbilt.edu/academics/', 'Colleges and professional schools'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-memphis': {
    organisation: [
      u('Department of Civil, Construction and Environmental Engineering', 'engineering', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('Crews School of Accountancy', 'business', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('Kemmons Wilson School of Hospitality and Resort Management', 'business', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('Cecil C. Humphreys School of Law', 'law', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('Loewenberg College of Nursing', 'medicine-health', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('School of Public Health', 'medicine-health', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('College of Education', 'education', 'https://www.memphis.edu/academics/colleges-schools.php'),
      u('Rudi E. Scheidt School of Music', 'arts-humanities', 'https://www.memphis.edu/academics/colleges-schools.php'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
    ],
    extraSources: [
      s('https://www.memphis.edu/academics/colleges-schools.php', 'Colleges and schools directory'),
      s('https://www.memphis.edu/graduateschool/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'utah-state-university': {
    organisation: [
      u('College of Engineering', 'engineering', 'https://engineering.usu.edu/'),
      u('Jon M. Huntsman School of Business', 'business', 'https://huntsman.usu.edu/'),
      u('College of Arts & Sciences', 'natural-sciences', 'https://artsci.usu.edu/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.usu.edu/academics/', 'Academic programmes and School of Graduate Studies'),
    ],
    contentUpdated: READ_ON,
  },

  'middlebury-college': {
    organisation: [
      u('Department of Computer Science', 'computing', 'https://www.middlebury.edu/college/academics/computer-science'),
      u('Department of Economics', 'social-sciences', 'https://www.middlebury.edu/college/academics/economics'),
      u('Department of Biology', 'natural-sciences', 'https://www.middlebury.edu/college/academics/biology'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.middlebury.edu/college/academics', 'Liberal-arts departments and academic programmes'),
      s('https://www.middlebury.edu/college/academics/computer-science', 'Department of Computer Science'),
      s('https://www.middlebury.edu/college/academics/economics', 'Department of Economics'),
      s('https://www.middlebury.edu/college/academics/biology', 'Department of Biology'),
    ],
    contentUpdated: READ_ON,
  },

  'norwich-university': {
    organisation: [
      u('College of Arts and Sciences', 'natural-sciences', 'https://www.norwich.edu/academics/colleges-and-schools'),
      u('College of Professional Schools', 'engineering', 'https://www.norwich.edu/academics/colleges-and-schools'),
      u('College of National Services', 'social-sciences', 'https://www.norwich.edu/academics/colleges-and-schools'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
    ],
    extraSources: [
      s('https://www.norwich.edu/academics/colleges-and-schools', 'Colleges and schools overview'),
    ],
    contentUpdated: READ_ON,
  },

  'washington-state-university': {
    organisation: [
      u('Voiland College of Engineering and Architecture', 'engineering', 'https://wsu.edu/academics/'),
      u('Carson College of Business', 'business', 'https://wsu.edu/academics/'),
      u('Edward R. Murrow College of Communication', 'media-communication', 'https://wsu.edu/academics/'),
      u('College of Education, Sport and Human Sciences', 'education', 'https://wsu.edu/academics/'),
      u('Elson S. Floyd College of Medicine', 'medicine-health', 'https://wsu.edu/academics/'),
    ],
    extraSources: [
      s('https://wsu.edu/academics/', 'Academic colleges and degree programmes'),
    ],
    contentUpdated: READ_ON,
  },

  'seattle-university': {
    organisation: [
      u('College of Science and Engineering', 'engineering', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
      u('Albers School of Business and Economics', 'business', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
      u('College of Humanities, Education and Social Sciences', 'arts-humanities', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
      u('College of Nursing and Health Sciences', 'medicine-health', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
      u('School of Education', 'education', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
      u('School of Law', 'law', 'https://www.seattleu.edu/academics/schools-and-colleges/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
      'C1 Advanced (Cambridge English)',
    ],
    extraSources: [
      s('https://www.seattleu.edu/academics/schools-and-colleges/', 'Schools and colleges overview'),
      s('https://www.seattleu.edu/admissions-aid/graduate-admissions/', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'marshall-university': {
    organisation: [
      u('Lewis College of Business', 'business', 'https://catalog.marshall.edu/'),
      u('College of Arts and Media', 'media-communication', 'https://catalog.marshall.edu/'),
      u('School of Medicine', 'medicine-health', 'https://www.marshall.edu/academics/'),
      u('School of Pharmacy', 'medicine-health', 'https://www.marshall.edu/academics/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
      'TOEFL iBT',
      'IELTS Academic',
      'Duolingo English Test',
      'PTE Academic',
    ],
    extraSources: [
      s('https://www.marshall.edu/academics/', 'Academic programmes and professional schools'),
      s('https://www.marshall.edu/international-admissions/proof-of-english-proficiency/', 'International English-proficiency test options'),
      s('https://www.marshall.edu/graduate-admissions/', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'west-virginia-state-university': {
    organisation: [
      u('College of Business, Sciences, and Technology', 'business', 'https://wvstateu.edu/academics/'),
      u('College of Arts, Humanities, and Public Affairs', 'arts-humanities', 'https://wvstateu.edu/academics/'),
      u('College of Education, Health, and Social Sciences', 'education', 'https://wvstateu.edu/academics/'),
    ],
    extraSources: [
      s('https://wvstateu.edu/academics/', 'Academic colleges and degree programmes'),
      s('https://wvstateu.edu/admissions/graduate-admissions/', 'Graduate admissions overview'),
    ],
    contentUpdated: READ_ON,
  },

  'marquette-university': {
    organisation: [
      u('Opus College of Engineering', 'engineering', 'https://www.marquette.edu/academics/'),
      u('Klingler College of Arts and Sciences', 'natural-sciences', 'https://www.marquette.edu/academics/'),
      u('College of Business Administration', 'business', 'https://www.marquette.edu/academics/'),
      u('Diederich College of Communication', 'media-communication', 'https://www.marquette.edu/academics/'),
      u('College of Health Sciences', 'medicine-health', 'https://www.marquette.edu/academics/'),
      u('College of Nursing', 'medicine-health', 'https://www.marquette.edu/academics/'),
      u('School of Dentistry', 'medicine-health', 'https://www.marquette.edu/academics/'),
      u('School of Education', 'education', 'https://www.marquette.edu/academics/'),
    ],
    admissionExams: [
      'SAT (test-optional undergraduate review — check current entry-year policy)',
      'ACT (test-optional undergraduate review — check current entry-year policy)',
    ],
    extraSources: [
      s('https://www.marquette.edu/academics/', 'Colleges and schools overview'),
      s('https://www.marquette.edu/grad/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },

  'university-of-wisconsinmilwaukee': {
    organisation: [
      u('College of Engineering & Applied Science', 'engineering', 'https://uwm.edu/schools-colleges/'),
      u('School of Information Studies', 'computing', 'https://uwm.edu/schools-colleges/'),
      u('College of Letters & Science', 'natural-sciences', 'https://uwm.edu/schools-colleges/'),
      u('School of Freshwater Sciences', 'agriculture-environment', 'https://uwm.edu/schools-colleges/'),
      u('Lubar College of Business', 'business', 'https://uwm.edu/schools-colleges/'),
      u('School of Architecture & Urban Planning', 'architecture-design', 'https://uwm.edu/schools-colleges/'),
      u('School of Education', 'education', 'https://uwm.edu/schools-colleges/'),
      u('School of Nursing', 'medicine-health', 'https://uwm.edu/schools-colleges/'),
      u('Joseph J. Zilber College of Public Health', 'medicine-health', 'https://uwm.edu/schools-colleges/'),
    ],
    admissionExams: [
      'SAT (check first-year testing policy for your entry year)',
      'ACT (check first-year testing policy for your entry year)',
    ],
    extraSources: [
      s('https://uwm.edu/schools-colleges/', 'Schools and colleges directory'),
      s('https://uwm.edu/graduateschool/', 'Graduate School admissions'),
    ],
    contentUpdated: READ_ON,
  },
};
