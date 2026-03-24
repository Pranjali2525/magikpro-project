'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle } from 'lucide-react';

interface NewsletterSectionProps {
  theme: {
    primary: string;
  };
}

export default function NewsletterSection({ theme }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      setLoading(false);
      setEmail('');
      
      setTimeout(() => setSubscribed(false), 3000);
    }, 1000);
  };

  return (
    <section className="py-16 md:py-20 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <Mail size={48} className="mx-auto mb-6" style={{ color: theme.primary }} />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          
          <p className="text-lg text-gray-600 mb-8">
            Get the latest updates on new products and exclusive offers
          </p>

          <form onSubmit={handleSubmit} className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-6 py-4 pr-36 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 shadow-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
              style={{ backgroundColor: theme.primary }}
            >
              {loading ? (
                <span className="animate-spin">⌛</span>
              ) : (
                <>
                  <Send size={16} />
                  <span>Subscribe</span>
                </>
              )}
            </button>
          </form>

          {/* Success Message */}
          {subscribed && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-green-50 rounded-lg flex items-center justify-center space-x-2"
            >
              <CheckCircle size={18} className="text-green-500" />
              <span className="text-sm text-green-600">Successfully subscribed!</span>
            </motion.div>
          )}

          <p className="text-xs text-gray-400 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}