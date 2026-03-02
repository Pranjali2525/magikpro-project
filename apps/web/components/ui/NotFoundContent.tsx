'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Home, 
  ShoppingBag, 
  ArrowLeft, 
  Search,
  HelpCircle,
  Package
} from 'lucide-react';

interface NotFoundContentProps {
  theme: any;
  brand: string;
}

export default function NotFoundContent({ theme, brand }: NotFoundContentProps) {
  const isMagikPro = brand === 'magikpro';

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated 404 Number */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <h1 className="text-9xl md:text-[12rem] font-bold text-gray-100 select-none">
            404
          </h1>
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: theme.primary }}
          >
            <span className="text-2xl md:text-3xl font-semibold bg-white px-6 py-3 rounded-full shadow-lg">
              Page Not Found
            </span>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Oops! The page you're looking for seems to have wandered off.
            Don't worry, even the best explorers get lost sometimes.
          </p>
        </motion.div>

        {/* Quick Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8"
        >
          <Link
            href="/"
            className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <Home 
              size={32} 
              className="mx-auto mb-3" 
              style={{ color: theme.primary }}
            />
            <h3 className="font-semibold text-gray-900 mb-1">Home</h3>
            <p className="text-sm text-gray-500">Return to homepage</p>
          </Link>

          <Link
            href="/products"
            className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <Package 
              size={32} 
              className="mx-auto mb-3" 
              style={{ color: theme.secondary }}
            />
            <h3 className="font-semibold text-gray-900 mb-1">Products</h3>
            <p className="text-sm text-gray-500">Browse our collection</p>
          </Link>

          <Link
            href="/contact"
            className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200"
          >
            <HelpCircle 
              size={32} 
              className="mx-auto mb-3" 
              style={{ color: theme.primary }}
            />
            <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
            <p className="text-sm text-gray-500">Get help from team</p>
          </Link>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-xl mx-auto mt-12"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full px-6 py-4 pl-14 pr-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 shadow-lg"
            />
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8"
        >
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span>Go Back</span>
          </button>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 p-6 bg-gray-50 rounded-xl border border-gray-200"
        >
          <p className="text-gray-600">
            If you believe this is a mistake, please{' '}
            <Link 
              href="/contact" 
              className="font-medium hover:underline"
              style={{ color: theme.primary }}
            >
              contact our support team
            </Link>
          </p>
        </motion.div>

        {/* Brand-specific decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div 
            className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl opacity-10"
            style={{ backgroundColor: theme.primary }}
          />
          <div 
            className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-10"
            style={{ backgroundColor: theme.secondary }}
          />
        </div>
      </div>
    </div>
  );
}