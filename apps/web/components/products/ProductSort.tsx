'use client';

import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ProductSortProps {
  onSortChange: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
  theme: any;
}

export default function ProductSort({ onSortChange, theme }: ProductSortProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('newest');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sortOptions = [
    { value: 'newest', label: 'Newest First', sortBy: 'createdAt', order: 'desc' },
    { value: 'price-low', label: 'Price: Low to High', sortBy: 'price', order: 'asc' },
    { value: 'price-high', label: 'Price: High to Low', sortBy: 'price', order: 'desc' },
    { value: 'name-asc', label: 'Name: A to Z', sortBy: 'name', order: 'asc' },
    { value: 'name-desc', label: 'Name: Z to A', sortBy: 'name', order: 'desc' },
  ];

  const handleSelect = (option: typeof sortOptions[0]) => {
    setSelected(option.value);
    onSortChange(option.sortBy, option.order as 'asc' | 'desc');
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef} style={{ zIndex: 30 }}> 
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm">Sort by: {sortOptions.find(o => o.value === selected)?.label}</span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
            style={{ display: 'none' }} 
          />
          
          <div 
            className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden"
            style={{ zIndex: 9999 }} 
          >
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                  selected === option.value ? 'text-blue-600 font-medium' : 'text-gray-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}