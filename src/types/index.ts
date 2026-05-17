/**
 * Core types for the Note application
 */

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  color?: 'yellow' | 'blue' | 'pink' | 'green' | 'purple';
  isPinned?: boolean;
}

export type NoteWithoutId = Omit<Note, 'id'>;

export interface NoteFormData {
  title: string;
  content: string;
  color?: Note['color'];
}
