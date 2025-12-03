export interface WordItem {
  character: string;
  pinyin: string;
  english: string;
  sentence: string;
  category: string;
  imageUrl?: string; // Base64 or URL
}

export enum GameView {
  MENU = 'MENU',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}