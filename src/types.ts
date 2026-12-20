export type ClassLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type SubjectType = 'major' | 'minor';

export type QuestionSection = 'A' | 'B' | 'C' | 'D';

export type ScienceTrackChoice = 'math' | 'biology';

export type AppTab = 'portal' | 'certification' | 'bank' | 'forms' | 'ledger';

export interface SubjectDefinition {
  id: string;
  code: string;
  name: string;
  nepaliName?: string;
  type: SubjectType;
  fullMarks: 100 | 50;
  passMarks: 40 | 20;
  durationMinutes: number;
  category:
    | 'nepali'
    | 'english'
    | 'math'
    | 'science'
    | 'social'
    | 'computer'
    | 'health'
    | 'economics'
    | 'accountancy'
    | 'physics'
    | 'chemistry'
    | 'biology'
    | 'gk_nepal';
  description: string;
  compulsoryForUnlock: boolean;
}

export interface MCQQuestion {
  id: string;
  section: QuestionSection;
  sectionTitle: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  subjectCategory: SubjectDefinition['category'];
  minClass: ClassLevel;
  maxClass: ClassLevel;
  marks: number;
  isProcedural?: boolean;
}

export interface StudentRecord {
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  school: string;
  province: string;
  district: string;
  currentClass: ClassLevel;
  unlockedUpTo: ClassLevel;
  stream: 'General' | 'Science' | 'Management' | 'Humanities';
  registeredAt: string;
  rowIndex?: number;
}

export interface ExamResultRecord {
  attemptId: string;
  timestamp: string;
  studentId: string;
  studentName: string;
  email: string;
  classLevel: ClassLevel;
  subjectName: string;
  subjectType: SubjectType;
  totalMarks: number;
  marksObtained: number;
  percentage: number;
  grade: string;
  gpa: number;
  status: 'PASSED' | 'FAILED';
  questionSetSeed: string;
  emailSent: 'YES' | 'NO';
  rowIndex?: number;
}

export interface ScienceCertRecord {
  certificateId: string;
  issuedAt: string;
  studentId: string;
  studentName: string;
  email: string;
  trackChoice: ScienceTrackChoice;
  physics: number;
  chemistry: number;
  mathOrBiology: number;
  computer: number;
  english: number;
  nepali: number;
  gkNepal: number;
  totalMarks: number;
  percentage: number;
  gpa: number;
  grade: string;
  status: 'CERTIFIED' | 'NOT CERTIFIED';
  emailSent: 'YES' | 'NO';
  rowIndex?: number;
}

export interface GeneratedFormRecord {
  formId: string;
  title: string;
  classLabel: string;
  subjectName: string;
  totalMarks: number;
  formUrl: string;
  responderUrl: string;
  createdAt: string;
}

export interface QuestionHistoryEntry {
  studentId: string;
  subjectKey: string;
  seenIds: string[];
  lastUpdated: string;
  rowIndex?: number;
}

export interface ActiveExamSession {
  mode: 'standard' | 'science_paper';
  student: StudentRecord;
  classLevel: ClassLevel;
  subject: SubjectDefinition;
  questions: MCQQuestion[];
  questionSetSeed: string;
  totalMarks: number;
  durationMinutes: number;
  startedAt: string;
  sciencePaperKey?: SciencePaperKey;
}

export type SciencePaperKey =
  | 'physics'
  | 'chemistry'
  | 'mathOrBiology'
  | 'computer'
  | 'english'
  | 'nepali'
  | 'gkNepal';

export interface ScienceSittingPaperResult {
  paperKey: SciencePaperKey;
  subjectName: string;
  marksObtained: number;
  totalMarks: 100;
  percentage: number;
  grade: string;
  gpa: number;
  questionSetSeed: string;
  completedAt: string;
  questionIds: string[];
}

export interface ConfirmDialogState {
  open: boolean;
  title: string;
  description: string;
  details?: string[];
  confirmLabel: string;
  tone?: 'primary' | 'danger';
  onConfirm: () => Promise<void> | void;
}
