'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Users, PhoneCall, Leaf } from 'lucide-react';
import ContactForm from './ContactForm';
import DistributorForm from './DistributorForm';
import CallbackForm from './CallbackForm';

interface ContactTabsProps {
  brandId: string;
  theme: any;
  isMagikPro: boolean;
}

export default function ContactTabs({ brandId, theme, isMagikPro }: ContactTabsProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'distributor' | 'callback'>('general');

  const tabs = [
    {
      id: 'general' as const,
      label: 'General Enquiry',
      icon: MessageCircle,
      description: 'Have a question? We\'d love to hear from you.'
    },
    {
      id: 'distributor' as const,
      label: 'Become a Distributor',
      icon: Users,
      description: 'Join our network of distributors.'
    },
    {
      id: 'callback' as const,
      label: 'Request Callback',
      icon: PhoneCall,
      description: 'Get a call from our wellness experts.'
    }
  ];

  const brandColor = isMagikPro ? '#2563EB' : '#059669';

  return (
    <div className="mb-12">
      {/* Centered Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex bg-gray-100 p-1 rounded-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'text-white shadow-lg' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
                  }
                `}
                style={isActive ? { backgroundColor: brandColor } : {}}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Description */}
      <motion.div
        key={`desc-${activeTab}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mt-4 mb-8"
      >
        <p className="text-gray-500 text-sm">
          {tabs.find(t => t.id === activeTab)?.description}
        </p>
        {activeTab === 'distributor' && (
          <div className="inline-flex items-center gap-1 mt-2 text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full">
            <Leaf size={12} />
            <span>Join our growing community of 1000+ distributors</span>
          </div>
        )}
        {activeTab === 'callback' && (
          <div className="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            <PhoneCall size={12} />
            <span>We will call within 24 hours during business hours</span>
          </div>
        )}
      </motion.div>

      {/* Form Content with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'general' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <ContactForm brandId={brandId} theme={theme} isMagikPro={isMagikPro} />
            </div>
          )}
          {activeTab === 'distributor' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <DistributorForm brandId={brandId} theme={theme} />
            </div>
          )}
          {activeTab === 'callback' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <CallbackForm brandId={brandId} theme={theme} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}