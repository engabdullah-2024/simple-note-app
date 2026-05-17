/**
 * LocalStorage utilities for persistent data management
 */

import { Note } from '@/types';
import { STORAGE_KEYS } from '@/constants';

class StorageManager {
  /**
   * Get all notes from localStorage
   */
  getNotes(): Note[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.NOTES);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to retrieve notes from localStorage:', error);
      return [];
    }
  }

  /**
   * Save notes to localStorage
   */
  saveNotes(notes: Note[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes to localStorage:', error);
    }
  }

  /**
   * Add a new note
   */
  addNote(note: Note): Note[] {
    const notes = this.getNotes();
    notes.unshift(note);
    this.saveNotes(notes);
    return notes;
  }

  /**
   * Update an existing note
   */
  updateNote(id: string, updates: Partial<Note>): Note[] {
    const notes = this.getNotes();
    const index = notes.findIndex((n) => n.id === id);
    
    if (index === -1) {
      console.warn(`Note with id ${id} not found`);
      return notes;
    }

    notes[index] = {
      ...notes[index],
      ...updates,
      updatedAt: Date.now(),
    };
    
    this.saveNotes(notes);
    return notes;
  }

  /**
   * Delete a note
   */
  deleteNote(id: string): Note[] {
    const notes = this.getNotes();
    const filtered = notes.filter((n) => n.id !== id);
    this.saveNotes(filtered);
    return filtered;
  }

  /**
   * Clear all notes
   */
  clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.NOTES);
  }
}

export const storageManager = new StorageManager();
