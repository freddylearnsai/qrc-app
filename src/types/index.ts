/* ─── User ─── */

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  createdAt: number; // Unix ms
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
}

/* ─── Subjects & Learning ─── */

export interface Subject {
  id: string;
  name: string;
  slug: string;
  moduleCount: number;
  iconName: string; // Heroicon component name reference
  color: string; // Accent color for subject cards
}

export interface Module {
  id: string;
  subjectId: string;
  title: string;
  order: number;
  content: string; // Markdown or structured content
}

export interface UserProgress {
  uid: string;
  subjectId: string;
  completedModules: string[];
  lastModuleId: string | null;
}

/* ─── Quizzes ─── */

export interface QuizConfig {
  totalItems: number;
  subjectIds: string[];
}

export interface QuizQuestion {
  id: string;
  subjectId: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedOption: number;
  correct: boolean;
}

export interface QuizSession {
  id: string;
  uid: string;
  createdAt: number; // Unix ms
  subjects: string[];
  totalItems: number;
  score: number;
  answers: QuizAnswer[];
}

/* ─── Schedule ─── */

export type ScheduleEntryType = "quiz" | "learning" | "login";

export interface ScheduleEntry {
  uid: string;
  date: string; // YYYY-MM-DD
  type: ScheduleEntryType;
  referenceId?: string;
}

/* ─── Dashboard ─── */

export interface DashboardStats {
  learnFastScore: number; // 0-100
  quizzesTaken: number;
  averageScore: number; // 0-100
  subjectProgress: SubjectProgress[];
}

export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  completedModules: number;
  totalModules: number;
  percentage: number; // 0-100
}

/* ─── Navigation ─── */

export interface NavItem {
  label: string;
  href: string;
  iconName: string;
  isCta?: boolean;
}
