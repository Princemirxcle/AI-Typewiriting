export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  COMPLETED = 'COMPLETED',
  LOADING = 'LOADING'
}

export enum Difficulty {
  BEGINNER = 'Beginner (Home Row)',
  INTERMEDIATE = 'Intermediate (Sentences)',
  ADVANCED = 'Advanced (Literature)',
  CODING = 'Coding (Symbols)'
}

export interface KeyConfig {
  key: string;
  label?: string; // For display if different from key
  width?: number; // Relative width (1 is standard key)
  finger?: 'pinky' | 'ring' | 'middle' | 'index' | 'thumb';
  hand?: 'left' | 'right';
  row: number;
}

export interface Lesson {
  id: string;
  text: string;
  title: string;
  focusKeys: string[];
}

export interface Stats {
  wpm: number;
  accuracy: number;
  charsTyped: number;
  mistakes: number;
  startTime: number | null;
  endTime: number | null;
}