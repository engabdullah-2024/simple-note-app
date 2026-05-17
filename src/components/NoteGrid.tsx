'use client';

import React from 'react';
import { Note, NoteFormData } from '@/types';
import { NoteItem } from './NoteItem';

interface NoteGridProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onChangeColor: (id: string, color: Note['color']) => void;
}

export const NoteGrid: React.FC<NoteGridProps> = ({
  notes,
  onEdit,
  onDelete,
  onTogglePin,
  onChangeColor,
}) => {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No notes yet</h2>
        <p className="text-gray-600">Create your first note to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          onChangeColor={onChangeColor}
        />
      ))}
    </div>
  );
};
