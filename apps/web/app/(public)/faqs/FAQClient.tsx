'use client';

import { useState, useMemo } from 'react';
import { FAQ, FAQCategorys } from '../../../types/faqs';
import FAQSearch from '../../../components/faqs/FAQSearch';
import FAQCategory from '../../../components/faqs/FAQCategory';
import FAQItem from '../../../components/faqs/FAQItem';
import FAQContact from '../../../components/faqs/FAQContact';

interface FAQClientProps {
  initialFAQs: FAQ[];
  initialCategories: FAQCategorys[];
  theme: any;
  brand: string;
}

export default function FAQClient({ 
  initialFAQs, 
  initialCategories, 
  theme, 
  brand 
}: FAQClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  // Filter FAQs based on search and category
  const filteredFAQs = useMemo(() => {
    return initialFAQs.filter(faq => {
      const matchesSearch = searchQuery === '' || 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [initialFAQs, searchQuery, selectedCategory]);

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* Search */}
      <div className="mb-8">
        <FAQSearch onSearch={setSearchQuery} theme={theme} />
      </div>

      {/* Categories */}
      <div className="mb-8">
        <FAQCategory 
          categories={initialCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          theme={theme}
        />
      </div>

      {/* FAQs List */}
      <div className="space-y-3 mb-12">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              index={index}
              theme={theme}
              isOpen={openItems.has(faq.id)}
              onToggle={() => toggleItem(faq.id)}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">No FAQs found matching your search.</p>
          </div>
        )}
      </div>

      {/* Contact Section */}
      <FAQContact theme={theme} brand={brand} />
    </div>
  );
}