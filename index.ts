export interface MangaPage {
  id: number;
  chapter: number;
  chapterTitle: string;
  type: 'narration' | 'dialogue' | 'cinematic' | 'transformation' | 'full' | 'title' | 'focus';
  narration?: string[];
  dialogue?: { speaker: string; text: string; side?: 'left' | 'right' }[];
  title?: string;
  subtitle?: string;
  background?: string;
  effects?: string[];
  interactive?: boolean;
}

export interface LoreEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
}

export interface Law {
  id: number;
  roman: string;
  title: string;
  short: string;
  explanation: string;
}

export type ViewMode = 'landing' | 'reader' | 'chapters' | 'codex' | 'laws' | 'settings';
