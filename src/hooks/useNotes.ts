'use client';

/**
 * Custom hook for managing notes state and operations
 */

import { useState, useCallback, useEffect } from 'react';
import { Note, NoteFormData } from '@/types';
import { storageManager } from '@/lib/storage';
import { generateId, sortNotes, debounce } from '@/lib/utils';
import { DEBOUNCE_DELAY } from '@/constants';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize notes from localStorage
  useEffect(() => {
    try {
      const savedNotes = storageManager.getNotes();
      setNotes(sortNotes(savedNotes));
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounced save to localStorage
  const debouncedSave = useCallback(
    debounce((notesToSave: Note[]) => {
      storageManager.saveNotes(notesToSave);
    }, DEBOUNCE_DELAY),
    []
  );

  /**
   * Add a new note
   */
  const addNote = useCallback(
    (data: NoteFormData) => {
      const newNote: Note = {
        id: generateId(),
        title: data.title,
        content: data.content,
        color: data.color || 'yellow',
        isPinned: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      const updatedNotes = [newNote, ...notes];
      setNotes(updatedNotes);
      debouncedSave(updatedNotes);

      return newNote;
    },
    [notes, debouncedSave]
  );

  /**
   * Update an existing note
   */
  const updateNote = useCallback(
    (id: string, data: Partial<NoteFormData>) => {
      const updatedNotes = notes.map((note) =>
        note.id === id
          ? {
              ...note,
              ...data,
              updatedAt: Date.now(),
            }
          : note
      );

      setNotes(updatedNotes);
      debouncedSave(updatedNotes);
    },
    [notes, debouncedSave]
  );

  /**
   * Delete a note
   */
  const deleteNote = useCallback(
    (id: string) => {
      const updatedNotes = notes.filter((note) => note.id !== id);
      setNotes(updatedNotes);
      debouncedSave(updatedNotes);
    },
    [notes, debouncedSave]
  );

  /**
   * Toggle pin status of a note
   */
  const togglePin = useCallback(
    (id: string) => {
      const updatedNotes = notes.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      );

      setNotes(sortNotes(updatedNotes));
      debouncedSave(updatedNotes);
    },
    [notes, debouncedSave]
  );

  /**
   * Change note color
   */
  const changeColor = useCallback(
    (id: string, color: Note['color']) => {
      const updatedNotes = notes.map((note) =>
        note.id === id ? { ...note, color } : note
      );

      setNotes(updatedNotes);
      debouncedSave(updatedNotes);
    },
    [notes, debouncedSave]
  );

  /**
   * Clear all notes
   */
  const clearAll = useCallback(() => {
    setNotes([]);
    storageManager.clearAll();
  }, []);

  return {
    notes: sortNotes(notes),
    isLoading,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
    changeColor,
    clearAll,
  };
};
