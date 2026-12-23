export type LangMode = 'both' | 'en' | 'ur';

export type AppThemeKey = 'general' | 'word' | 'excel' | 'ppt' | 'access';

export interface BiText {
  en: string;
  ur: string;
}

export interface LearningPoint {
  heading: BiText;
  body: BiText;
  code?: string;
}

export interface LearningSection {
  outlineCode?: string;
  title: BiText;
  intro?: BiText;
  points: LearningPoint[];
  example?: {
    title: BiText;
    body: BiText;
    formula?: string;
  };
  note?: BiText;
}

export interface ComparisonTable {
  title: BiText;
  headers: string[];
  rows: string[][];
}

export interface ShortQA {
  id: string;
  outlineRef: string;
  marks: number;
  question: BiText;
  answer: BiText;
  example?: string;
  shortcut?: string;
}

export interface LongQASection {
  heading: BiText;
  points: BiText[];
}

export interface MarkingItem {
  part: string;
  marks: number;
}

export interface LongQA {
  id: string;
  marks: number;
  question: BiText;
  intro: BiText;
  diagramId?: string;
  sections: LongQASection[];
  table?: ComparisonTable;
  conclusion: BiText;
  markingGuide: MarkingItem[];
}

export interface MCQ {
  id: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: BiText;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BiText;
}

export interface Topic {
  id: string;
  chapterId: string;
  number: string;
  title: BiText;
  summary: BiText;
  officialPoints: string[];
  diagramIds: string[];
  sections: LearningSection[];
  tables?: ComparisonTable[];
  memoryTrick?: BiText;
  keyPoints: BiText[];
  shortQAs: ShortQA[];
  longQAs: LongQA[];
  mcqs: MCQ[];
}

export interface Chapter {
  id: string;
  number: number;
  theme: AppThemeKey;
  title: BiText;
  subtitle: BiText;
  practicalRange: string;
  examFocus: BiText;
  topics: Topic[];
}

export interface DiagramHotspot {
  id: string;
  label: string;
  title: BiText;
  description: BiText;
  shortcut?: string;
  examTip?: BiText;
}

export interface DiagramSpec {
  id: string;
  theme: AppThemeKey;
  title: BiText;
  caption: BiText;
  svg: string; // clean inline SVG with hotspot data-hs attributes & circles
  hotspots: DiagramHotspot[];
}

export interface VivaQA {
  q: BiText;
  a: BiText;
}

export interface Practical {
  number: number;
  chapterId: string;
  app: 'intro' | 'word' | 'excel' | 'ppt' | 'access';
  title: BiText;
  objective: BiText;
  steps: BiText[];
  expectedOutput: BiText;
  keyRef?: string;
  viva: VivaQA[];
}

export interface Flashcard {
  id: string;
  chapterId: string;
  app: AppThemeKey;
  front: BiText;
  back: BiText;
  code?: string;
}

export interface ShortcutItem {
  id: string;
  app: 'Word' | 'Excel' | 'PowerPoint' | 'Access' | 'Windows & Urdu';
  keys: string;
  action: BiText;
  frequency: 'High' | 'Common' | 'Useful';
}

export interface MockExamAttempt {
  id: string;
  date: string;
  mcqScore: number;
  mcqTotal: number;
  shortScore: number;
  shortTotal: number;
  longScore: number;
  longTotal: number;
  total: number;
  timeUsedSec: number;
}

export interface StudyProgress {
  completedTopics: string[];
  completedPracticals: number[];
  mcqAnswers: Record<string, number>;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  mockExamHistory: MockExamAttempt[];
}
