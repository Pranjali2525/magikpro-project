'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ } from '../../types/faqs';

interface FAQItemProps {
  faq: FAQ;
  index: number;
  theme: any;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQItem({ faq, index, theme, isOpen, onToggle }: FAQItemProps) {
  const isMagikPro = theme.name === 'magikpro';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow"
    >
      {/* Question */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <HelpCircle 
            size={20} 
            className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'} 
          />
          <span className="font-medium text-gray-900">{faq.question}</span>
        </div>
        <ChevronDown 
          size={20} 
          className={`text-gray-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Answer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-4 pt-2 border-t border-gray-100">
              <div 
                className="prose prose-sm max-w-none text-gray-600"
                dangerouslySetInnerHTML={{ __html: faq.answer }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}