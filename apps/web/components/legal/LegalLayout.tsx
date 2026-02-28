'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Shield, FileText, RotateCcw } from 'lucide-react';

interface LegalLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  icon?: 'privacy' | 'terms' | 'refund';
  theme: any;
  lastUpdated?: string;
}

export default function LegalLayout({ 
  children, 
  title, 
  description, 
  icon = 'terms',
  theme,
  lastUpdated = 'February 28, 2026'
}: LegalLayoutProps) {
  const isMagikPro = theme.name === 'magikpro';
  
  const getIcon = () => {
    switch(icon) {
      case 'privacy':
        return <Shield size={32} className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'} />;
      case 'refund':
        return <RotateCcw size={32} className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'} />;
      default:
        return <FileText size={32} className={isMagikPro ? 'text-blue-600' : 'text-emerald-600'} />;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white pt-10 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/signup"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Sign Up</span>
          </Link>
        </motion.div>

        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8"
        >
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-xl ${
              isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
            }`}>
              {getIcon()}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
              {description && (
                <p className="text-gray-600">{description}</p>
              )}
              <div className="flex items-center space-x-4 mt-4 text-sm">
                <span className="text-gray-500">
                  Last Updated: <span className="font-medium text-gray-700">{lastUpdated}</span>
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-500">
                  Brand: <span className="font-medium" style={{ color: theme.primary }}>{theme.displayName}</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10"
        >
          <div className="prose prose-lg max-w-none">
            {children}
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-center text-sm text-gray-500"
        >
          <p>
            For any questions regarding our policies, please{' '}
            <Link 
              href="/contact" 
              className="font-medium hover:underline"
              style={{ color: theme.primary }}
            >
              contact our support team
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </div>
  );
}