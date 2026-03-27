'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Gift, Copy, Sparkles } from 'lucide-react';

interface NewsletterSectionProps {
  theme: {
    primary: string;
  };
}

export default function NewsletterSection({ theme }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      setLoading(false);
      setEmail('');
    }, 1000);
  };

  const copyCode = () => {
    navigator.clipboard.writeText('WELCOME15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <div className="relative inline-block">
            <Gift size={56} className="mx-auto mb-6 animate-bounce" style={{ color: theme.primary }} />
            <Sparkles size={24} className="absolute -top-2 -right-4 text-yellow-500 animate-pulse" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900">
            Unlock a Mystery Reward! 🎁
          </h2>
          
          <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto">
            Subscribe to our newsletter today and instantly reveal a special discount code for your next purchase.
          </p>

          {!subscribed ? (
            <>
              <form onSubmit={handleSubmit} className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-6 py-4 pr-40 rounded-full border-2 border-gray-200 focus:outline-none focus:border-gray-400 shadow-sm text-gray-900 transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-8 py-2.5 text-white rounded-full transition-all disabled:opacity-50 flex items-center space-x-2 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
              style={{ backgroundColor: theme.primary }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={16} />
                  <span className="font-bold tracking-wide">Reveal It</span>
                </>
              )}
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="mt-6 p-6 md:p-8 rounded-3xl shadow-2xl relative overflow-hidden bg-white"
              style={{ border: `2px dashed ${theme.primary}` }}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 pointer-events-none" style={{ backgroundColor: theme.primary }} />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10 pointer-events-none" style={{ backgroundColor: theme.primary }} />
              
              <div className="flex flex-col items-center relative z-10">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle size={28} style={{ color: theme.primary }} />
                  <h3 className="text-3xl font-extrabold text-gray-900">You're In! 🎉</h3>
                </div>
                <p className="text-gray-600 mb-6 text-lg">Here is your exclusive <strong style={{ color: theme.primary }}>15% OFF</strong> discount code.</p>
                
                <div className="flex items-center justify-center gap-3 bg-gray-50 px-6 py-4 rounded-xl shadow-inner border border-gray-200">
                  <span className="text-3xl font-mono font-black tracking-widest" style={{ color: theme.primary }}>WELCOME15</span>
                  <button 
                    onClick={copyCode}
                    className="p-2 rounded-lg bg-white shadow-sm border border-gray-200 hover:bg-gray-50 transition-all hover:scale-105 active:scale-95"
                    title="Copy to clipboard"
                  >
                    {copied ? <CheckCircle size={22} className="text-green-500" /> : <Copy size={22} className="text-gray-600" />}
                  </button>
                </div>
                {copied && <p className="text-sm text-green-600 font-bold mt-3 animate-pulse">Copied to clipboard!</p>}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}