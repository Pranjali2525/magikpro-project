'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Phone, ArrowRight } from 'lucide-react';

interface FAQContactProps {
  theme: any;
  brand: string;
}

export default function FAQContact({ theme, brand }: FAQContactProps) {
  const isMagikPro = theme.name === 'magikpro';
  const supportEmail = isMagikPro ? 'support@magikpro.com' : 'support@nutrinative.com';
  const supportPhone = isMagikPro ? '+91 98765 43210' : '+91 98765 43211';

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8"
    >
      <h2 className="text-2xl font-bold text-center mb-8">
        Still Have <span style={{ color: theme.primary }}>Questions?</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Live Chat */}
        <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-full ${
              isMagikPro ? 'bg-blue-100' : 'bg-emerald-100'
            }`}>
              <MessageCircle size={24} style={{ color: theme.primary }} />
            </div>
          </div>
          <h3 className="font-semibold mb-2">Live Chat</h3>
          <p className="text-sm text-gray-500 mb-4">
            Chat with our support team
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center space-x-1 text-sm font-medium"
            style={{ color: theme.primary }}
          >
            <span>Start Chat</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Email Support */}
        <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-full ${
              isMagikPro ? 'bg-blue-100' : 'bg-emerald-100'
            }`}>
              <Mail size={24} style={{ color: theme.primary }} />
            </div>
          </div>
          <h3 className="font-semibold mb-2">Email Us</h3>
          <p className="text-sm text-gray-500 mb-4">
            {supportEmail}
          </p>
          <a
            href={`mailto:${supportEmail}`}
            className="inline-flex items-center space-x-1 text-sm font-medium"
            style={{ color: theme.primary }}
          >
            <span>Send Email</span>
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Phone Support */}
        <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-full ${
              isMagikPro ? 'bg-blue-100' : 'bg-emerald-100'
            }`}>
              <Phone size={24} style={{ color: theme.primary }} />
            </div>
          </div>
          <h3 className="font-semibold mb-2">Call Us</h3>
          <p className="text-sm text-gray-500 mb-4">
            {supportPhone}
          </p>
          <a
            href={`tel:${supportPhone}`}
            className="inline-flex items-center space-x-1 text-sm font-medium"
            style={{ color: theme.primary }}
          >
            <span>Call Now</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <p className="text-center text-sm text-gray-400 mt-6">
        Available Monday - Saturday, 10:00 AM - 7:00 PM
      </p>
    </motion.section>
  );
}