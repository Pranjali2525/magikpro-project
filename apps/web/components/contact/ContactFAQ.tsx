// components/contact/ContactFAQ.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Leaf, Package, Truck, RefreshCw, CreditCard, Shield, Flower2 } from 'lucide-react';

interface ContactFAQProps {
  theme: any;
  isMagikPro: boolean;
}

export default function ContactFAQ({ theme, isMagikPro }: ContactFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      icon: <Leaf className="text-green-600" size={20} />,
      question: "Are your products really preservative-free?",
      answer: "Absolutely! We take pride in our 100% natural products. No artificial preservatives, colors, or flavors. Just pure, wholesome ingredients sourced directly from nature. Our commitment to natural living means you get exactly what nature intended.",
    },
    {
      icon: <Flower2 className="text-green-600" size={20} />,
      question: "How do you ensure product freshness without preservatives?",
      answer: "We use advanced packaging technology that locks in freshness naturally. Our products are made in small batches, vacuum-sealed, and shipped directly to you. Each product has a 'best before' date of 6-12 months when stored properly in cool, dry conditions.",
    },
    {
      icon: <Package className="text-green-600" size={20} />,
      question: "Is your packaging eco-friendly?",
      answer: "Yes! We use biodegradable, recyclable, and compostable packaging materials. Our commitment to nature extends beyond just our ingredients to every aspect of our business, including our shipping materials and product containers.",
    },
    {
      icon: <Truck className="text-green-600" size={20} />,
      question: "What if my product arrives damaged?",
      answer: "While we take great care in packaging, if your product arrives damaged, contact us within 48 hours with photos. We'll arrange a replacement immediately. Your satisfaction with our natural products is our top priority.",
    },
    {
      icon: <CreditCard className="text-green-600" size={20} />,
      question: "Do you offer COD for natural products?",
      answer: "Yes, Cash on Delivery is available for most locations. We want everyone to experience natural living! For COD orders, there's a small convenience fee of ₹40 to cover the additional processing costs.",
    },
    {
      icon: <Shield className="text-green-600" size={20} />,
      question: "Are your products certified organic?",
      answer: "Many of our products are certified organic. Look for the organic certification badge on product pages. We're transparent about all our certifications and sourcing practices. If a product isn't certified, we still ensure it meets our strict quality standards.",
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-3">
          <Leaf size={14} className="text-green-600" />
          <span className="text-xs font-medium text-green-700">Natural Living Tips</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Frequently Asked Questions</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Quick answers to common questions about our natural, preservative-free products
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-green-200 transition-colors"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 rounded-lg">
                  {faq.icon}
                </div>
                <span className="font-medium text-gray-900">{faq.question}</span>
              </div>
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 pl-[4.5rem] text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Still have questions */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl text-center"
      >
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-full mb-4">
          <Leaf size={32} className="text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Still have questions about natural living?</h3>
        <p className="text-gray-600 mb-4 max-w-md mx-auto">
          Our wellness experts are here to help you make the switch to a natural, preservative-free lifestyle.
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-green-600">
          <span>💚</span>
          <span>We typically reply within 2-4 hours</span>
          <span>💚</span>
        </div>
      </motion.div>
    </motion.section>
  );
}