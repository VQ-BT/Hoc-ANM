export type ThemeMode = 'light' | 'dark';

export type AppView =
  | 'dashboard'
  | 'curriculum'
  | 'labs'
  | 'quizzes'
  | 'reference'
  | 'progress';

export type LabId =
  | 'linux-terminal'
  | 'data-crypto'
  | 'subnet-osi'
  | 'sqli-cookie'
  | 'nmap-burp'
  | 'soc-dfir';

export interface CodeBlock {
  label: string;
  code: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface LessonQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExpertInsight {
  title: string;
  body: string;
}

export interface LessonLabStep {
  title: string;
  description: string;
  code?: CodeBlock;
}

export interface LessonLabGuide {
  title: string;
  steps: LessonLabStep[];
  expectedOutput: string[];
  commonMistakes: { mistake: string; fix: string }[];
}

export interface LessonSection {
  heading: string;
  body: string;
  bullets?: string[];
  table?: ComparisonTable;
  code?: CodeBlock;
  diagram?: string;
}

export interface LessonItem {
  id: string;
  moduleId: string;
  lessonCode: string; // e.g., "Bài 1.1", "Tiết 1–4"
  title: string;
  periods: number;
  schedule: string;
  pdfPages: string;
  sources?: string;
  summary: string;
  objectives: string[];
  analogies?: { title: string; body: string }[];
  sections: LessonSection[];
  itAnalogy?: string;
  redVsBlue?: string;
  expertInsights?: ExpertInsight[];
  summaryTableTitle?: string;
  summaryTable?: ComparisonTable;
  summaryDiagram?: { title: string; content: string };
  inlineQuiz?: LessonQuizItem[];
  labGuide?: LessonLabGuide;
  exercise: string;
  solution: string;
  recommendedLabId?: LabId;
}

export interface ModuleItem {
  id: string; // "m1" .. "m8"
  number: number;
  part: 1 | 2;
  shortTitle: string;
  title: string;
  periods: number;
  theoryLabPeriods: number;
  reviewExamPeriods: number;
  schedule: string;
  pdfPages: string;
  sources: string;
  description: string;
  lessons: LessonItem[];
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  difficulty: 'Cơ bản' | 'Thực chiến' | 'Nâng cao';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SecurityPuzzle {
  id: string;
  moduleId: string;
  title: string;
  prompt: string;
  artifact: string;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  explanation: string;
  xpReward: number;
}

export interface GlossaryEntry {
  term: string;
  group: 'A-D' | 'E-N' | 'O-Z';
  definition: string;
}

export interface CaseStudyItem {
  id: string;
  moduleId: string;
  title: string;
  context: string;
  rootCause: string;
  lessonLearned: string;
  discussionQuestion: string;
}

export interface CheatSheetEntry {
  group: string;
  command: string;
  purpose: string;
}

export interface HomeLabVM {
  name: string;
  os: string;
  resources: string;
  network: string;
  ip: string;
  modules: string;
}

export interface QuizAttemptRecord {
  id: string;
  moduleId: string;
  quizTitle: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  createdAtMs: number;
}

export type StudyStatus = 'not_started' | 'in_progress' | 'completed';

export interface StudyPlanEntry {
  stt: number;
  part: 1 | 2;
  moduleId: string;
  moduleLabel: string;
  lessonId: string;
  title: string;
  periods: number;
  startDate: string;
  endDate: string;
  isReviewExam: boolean;
  resources: string;
}

export interface HomeLabGuideStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  commandLabel?: string;
  command?: string;
}

export interface HomeLabGuide {
  id: string;
  code: string;
  title: string;
  appliesTo: string;
  requirements?: string;
  steps: HomeLabGuideStep[];
  commandsBlock?: {
    label: string;
    code: string;
  };
}

export interface ExamRubricItem {
  id: string;
  label: string;
  points: number;
}

export interface ExamMcqQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleExamSpec {
  id: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  schedule: string;
  passThresholdPoints: number;
  mcqMaxPoints: number;
  practicalMaxPoints: number;
  questions: ExamMcqQuestion[];
  practicalPrompt: string;
  rubric: ExamRubricItem[];
}

export interface ResearchCitation {
  url: string;
  title?: string;
}

export interface ResearchMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAtMs: number;
  selectedQuote?: string;
  usedWebSearch?: boolean;
  citations?: ResearchCitation[];
}

export interface UserProgressState {
  completedLessons: string[];
  inProgressLessons: string[];
  completedLabs: string[];
  completedExercises: string[];
  bookmarkedLessons: string[];
  solvedPuzzles: string[];
  homeLabSteps: string[];
  examRubricChecks: string[];
  lessonNotes: Record<string, string>;
  quizAttempts: QuizAttemptRecord[];
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  theme: ThemeMode;
  notebookLmUrl?: string;
  aiResearchChats?: Record<string, ResearchMessage[]>;
}

export interface LabDefinition {
  id: LabId;
  title: string;
  shortTitle: string;
  moduleTag: string;
  durationMinutes: number;
  objective: string;
  xpReward: number;
  tasks: { id: string; label: string; hint: string }[];
}
