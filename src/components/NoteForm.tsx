'use client';

import React, { useState } from 'react';
import { Note, NoteFormData } from '@/types';
import { NOTE_COLORS } from '@/constants';

interface NoteFormProps {
  onSubmit: (data: NoteFormData) => void;
  initialNote?: Note;
  onCancel?: () => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, initialNote, onCancel }) => {
  const [formData, setFormData] = useState<NoteFormData>({
    title: initialNote?.title || '',
    content: initialNote?.content || '',
    color: initialNote?.color || 'yellow',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() && !formData.content.trim()) {
      alert('Please enter a title or content for your note');
      return;
    }

    onSubmit(formData);

    // Reset form if creating new note
    if (!initialNote) {
      setFormData({ title: '', content: '', color: 'yellow' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="space-y-4">
        {/* Title Input */}
        <input
          type="text"
          placeholder="Note title..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-3 text-lg font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />

        {/* Content Input */}
        <textarea
          placeholder="Write your note here..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
        />

        {/* Color Picker */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Color:</span>
          <div className="flex gap-2">
            {NOTE_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setFormData({ ...formData, color })}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  formData.color === color ? 'scale-110 border-gray-900' : 'border-gray-300'
                } ${
                  color === 'yellow'
                    ? 'bg-yellow-300'
                    : color === 'blue'
                      ? 'bg-blue-300'
                      : color === 'pink'
                        ? 'bg-pink-300'
                        : color === 'green'
                          ? 'bg-green-300'
                          : 'bg-purple-300'
                }`}
                aria-label={`Select ${color} color`}
              />
            ))}
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            {initialNote ? 'Update Note' : 'Add Note'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};
