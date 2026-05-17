'use client';

import { useState, useEffect, useCallback } from 'react';
import { Note, NoteFormData } from '@/types';
import { useNotes } from '@/hooks/useNotes';
import { searchNotes } from '@/lib/utils';
import { Header } from '@/components/Header';
import { NoteGrid } from '@/components/NoteGrid';
import { NoteModal } from '@/components/NoteModal';

export default function Home() {
  const { notes, isLoading, addNote, updateNote, deleteNote, togglePin, changeColor, clearAll } =
    useNotes();

  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  // Update filtered notes when notes or search query changes
  useEffect(() => {
    const filtered = searchNotes(notes, searchQuery);
    setFilteredNotes(filtered);
  }, [notes, searchQuery]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleOpenModal = useCallback((note?: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingNote(undefined);
  }, []);

  const handleSubmitNote = useCallback(
    (data: NoteFormData) => {
      if (editingNote) {
        updateNote(editingNote.id, data);
      } else {
        addNote(data);
      }
    },
    [editingNote, addNote, updateNote]
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">📝</div>
          <p className="text-gray-600 font-medium">Loading your notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        totalNotes={filteredNotes.length}
        onSearch={handleSearch}
        onClearAll={clearAll}
      />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Create Note Button */}
        <button
          onClick={() => handleOpenModal()}
          className="w-full mb-8 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 active:from-blue-700 active:to-blue-800 transition-all shadow-md hover:shadow-lg"
        >
          + Create New Note
        </button>

        {/* Notes Grid */}
        <NoteGrid
          notes={filteredNotes}
          onEdit={handleOpenModal}
          onDelete={deleteNote}
          onTogglePin={togglePin}
          onChangeColor={changeColor}
        />
      </main>

      {/* Note Modal */}
      <NoteModal
        isOpen={isModalOpen}
        note={editingNote}
        onClose={handleCloseModal}
        onSubmit={handleSubmitNote}
      />
    </div>
  );
}
