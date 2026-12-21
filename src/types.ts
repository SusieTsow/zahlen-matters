export interface Category {
  id: string;
  en: string;
  de: string;
  format: string;
  generate: () => GeneratedQuestion;
}

export interface GeneratedQuestion {
  words: string;
  templates: string[];
  solution: string;
  check: (answer: string) => boolean;
  tip: string;
}

export interface Question extends GeneratedQuestion {
  categoryId: string;
  before: string;
  spokenValue: string;
  after: string;
  id: string;
}

export interface Result {
  ok: boolean;
  reactionTime: number | null;
  answer: string;
  giveUp: boolean;
}

export interface CategoryStats {
  n: number;
  correct: number;
  reactionTotal: number;
  reactionCount: number;
}

export type Stats = Record<string, CategoryStats>;

export interface Mistake {
  id: string;
  categoryId: string;
  words: string;
  solution: string;
  answer: string;
}

export interface SavedState {
  selectedCategories?: string[];
  categoryMigration?: number;
  rate?: number;
  showContext?: boolean;
  selectedVoice?: string;
  stats?: Stats;
  mistakes?: Mistake[];
}
