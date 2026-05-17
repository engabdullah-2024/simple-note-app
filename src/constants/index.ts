/**
 * Application constants
 */

export const STORAGE_KEYS = {
  NOTES: 'notes_app_notes',
} as const;

export const NOTE_COLORS = ['yellow', 'blue', 'pink', 'green', 'purple'] as const;

export const COLOR_CLASSES = {
  yellow: 'bg-yellow-50 border-yellow-200',
  blue: 'bg-blue-50 border-blue-200',
  pink: 'bg-pink-50 border-pink-200',
  green: 'bg-green-50 border-green-200',
  purple: 'bg-purple-50 border-purple-200',
} as const;

export const COLOR_ACCENT = {
  yellow: 'text-yellow-600',
  blue: 'text-blue-600',
  pink: 'text-pink-600',
  green: 'text-green-600',
  purple: 'text-purple-600',
} as const;

export const DEBOUNCE_DELAY = 300; // milliseconds
