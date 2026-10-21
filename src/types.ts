export interface TerminalLine {
  id: string;
  text: string;
  type: 'input' | 'output' | 'system' | 'error';
  delay?: number;
}

export type Theme = 'light' | 'dark';

export type LevelId = 'entrance' | 'archive' | 'vein' | 'shaft' | 'signal';
