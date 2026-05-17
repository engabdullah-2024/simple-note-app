'use client';

import React, { useState } from 'react';
import { Note } from '@/types';
import { COLOR_CLASSES, COLOR_ACCENT, NOTE_COLORS } from '@/constants';
import { formatDate, truncateText } from '@/lib/utils';

interface NoteItemProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onChangeColor: (id: string, color: Note['color']) => void;
}

export const NoteItem: React.FC<NoteItemProps> = ({
  note,
  onEdit,
  onDelete,
  onTogglePin,
  onChangeColor,
}) => {
  const [showActions, setShowActions] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const colorClass = COLOR_CLASSES[note.color || 'yellow'];
  const accentClass = COLOR_ACCENT[note.color || 'yellow'];

  return (
    <div
      className={`group relative p-4 rounded-lg border border-gray-200 transition-all hover:shadow-md ${colorClass}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        setShowActions(false);
        setShowColorPicker(false);
      }}
    >
      {/* Pin Badge */}
      {note.isPinned && (
        <div className="absolute top-3 right-3 text-xl" title="Pinned">
          📌
        </div>
      )}

      {/* Content */}
      <div className="pr-8 cursor-pointer" onClick={() => onEdit(note)}>
        {note.title && (
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {note.title}
          </h3>
        )}
        <p className="text-gray-700 text-sm line-clamp-3 whitespace-pre-wrap">
          {truncateText(note.content, 150)}
        </p>
      </div>

      {/* Date */}
      <p className="text-xs text-gray-500 mt-3">
        {formatDate(note.updatedAt)}
      </p>

      {/* Action Buttons */}
      {showActions && (
        <div className="absolute top-2 right-12 flex gap-1 bg-white rounded-lg shadow-lg p-1 z-10">
          {/* Color Picker */}
          <div className="relative">
            <button
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
              title="Change color"
              aria-label="Change note color"
            >
              🎨
            </button>
            {showColorPicker && (
              <div className="absolute top-10 left-0 bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex gap-1 z-20">
                {NOTE_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      onChangeColor(note.id, color);
                      setShowColorPicker(false);
                    }}
                    className={`w-5 h-5 rounded-full border border-gray-300 transition-transform ${
                      note.color === color ? 'scale-125 border-gray-900' : ''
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
                    aria-label={`Change to ${color}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Pin Button */}
          <button
            onClick={() => onTogglePin(note.id)}
            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
            title={note.isPinned ? 'Unpin' : 'Pin'}
            aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
          >
            {note.isPinned ? '📍' : '📌'}
          </button>

          {/* Edit Button */}
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
            title="Edit"
            aria-label="Edit note"
          >
            ✏️
          </button>

          {/* Delete Button */}
          <button
            onClick={() => {
              if (confirm('Are you sure you want to delete this note?')) {
                onDelete(note.id);
              }
            }}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
            title="Delete"
            aria-label="Delete note"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};
