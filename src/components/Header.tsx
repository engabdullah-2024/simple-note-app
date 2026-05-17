'use client';

import React from 'react';

interface HeaderProps {
  totalNotes: number;
  onSearch: (query: string) => void;
  onClearAll?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ totalNotes, onSearch, onClearAll }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-gray-900">
            📝 My Notes
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            {totalNotes} {totalNotes === 1 ? 'note' : 'notes'}
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          {onClearAll && (
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete all notes? This cannot be undone.')) {
                  onClearAll();
                  setSearchQuery('');
                }
              }}
              className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
              title="Clear all notes"
            >
              Clear All
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
