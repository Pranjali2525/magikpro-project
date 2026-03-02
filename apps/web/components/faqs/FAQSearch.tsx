'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface FAQSearchProps {
  onSearch: (query: string) => void;
  theme: any;
}

export default function FAQSearch({ onSearch, theme }: FAQSearchProps) {
  const [query, setQuery] = useState('');

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search FAQs..."
        className="w-full px-6 py-4 pl-14 pr-12 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 shadow-lg text-lg"
        style={{
          boxShadow: `0 4px 20px ${theme.primary}10`,
        }}
      />
      <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
      
      {query && (
        <button
          onClick={handleClear}
          className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}