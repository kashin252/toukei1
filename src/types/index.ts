// src/types/index.ts

export type Category =
  | '確率の基礎'
  | '確率分布'
  | '標本分布・極限定理'
  | '推定'
  | '検定'
  | '回帰分析'
  | '多変量解析'
  | '時系列分析・その他';

export interface Flashcard {
  id: number;
  category: Category;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: '基本' | '標準' | '応用';
  isFree: boolean;
  tags?: string[];
}

export interface CategoryInfo {
  name: Category;
  icon: string;
  freeCount: number;
  totalCount: number;
  color: string;
}

export interface StudySession {
  cardId: number;
  isCorrect: boolean;
  timeSpent: number;
  timestamp: Date;
}

export interface TimerSettings {
  mode: 'normal' | 'challenge' | 'exam';
  timeLimit?: number;
}