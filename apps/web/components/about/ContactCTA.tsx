'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, Leaf, Heart } from 'lucide-react';

interface ContactCTAProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function ContactCTA({ brand, theme, isMagikPro }: ContactCTAProps) {
  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  const brandName = brand?.name || (isMagikPro ? 'MagikPro' : 'NutriNative');

  const workingHours = {
    weekdays: 'Monday - Saturday: 10:00 AM - 7:00 PM',
    sunday: 'Sunday: Closed (Family Day 🌿)',
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-full"
        >
          {/* Header - Centered */}
          <motion.div variants={item} className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart size={20} className="text-green-600 fill-green-600" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Get in Touch</h2>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full mx-auto" />
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Have questions about our natural products or want to learn more about our story?
              We'd love to hear from you.
            </p>
          </motion.div>

          {/* Contact Cards in Horizontal Grid (2 columns) - Centered */}
          <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {/* Phone Card */}
            {brand.phone && (
              <InfoCard
                icon={<Phone size={22} className="text-green-600 shrink-0" />}
                title="Call Us"
                content={brand.phone}
                subtext="Mon-Sat, 10am-7pm"
                bgColor="bg-green-50"
              />
            )}

            {/* Email Card */}
            {brand.email && (
              <InfoCard
                icon={<Mail size={22} className="text-blue-600 shrink-0" />}
                title="Email Us"
                content={brand.email}
                subtext="We reply within 24 hours"
                bgColor="bg-blue-50"
              />
            )}

            {/* Address Card */}
            {brand.address && (
              <InfoCard
                icon={<MapPin size={22} className="text-purple-600 shrink-0" />}
                title="Visit Our Nature Center"
                content={brand.address}
                subtext="Come say hi! 🌱"
                bgColor="bg-purple-50"
              />
            )}

            {/* Hours Card */}
            <InfoCard
              icon={<MapPin size={22} className="text-amber-600 shrink-0" />}
              title="Working Hours"
              content={workingHours.weekdays}
              subtext={workingHours.sunday}
              bgColor="bg-amber-50"
            />
          </motion.div>

          {/* CTA Button - Centered */}
          <motion.div variants={item} className="text-center mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold transition-all transform hover:scale-105 shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${brandColor} 0%, ${brandColor}90 100%)`,
              }}
            >
              <span>Contact Us</span>
              <ArrowRight size={18} />
            </Link>
            <p className="text-sm text-gray-500 mt-3 flex items-center justify-center gap-1">
              <Leaf size={12} className="text-green-600" />
              We typically reply within 2-4 hours
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Reusable InfoCard component
function InfoCard({ icon, title, content, subtext, bgColor }: any) {
  return (
    <div className={`${bgColor} rounded-xl p-4 transition-all hover:shadow-md group h-full`}>
      <div className="flex items-start gap-3">
        <div className="p-2 bg-white rounded-lg group-hover:scale-110 transition-transform shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
          <p className="text-gray-900 font-medium text-sm wrap-break-word">{content}</p>
          <p className="text-xs text-gray-500 mt-1 wrap-break-word">{subtext}</p>
        </div>
      </div>
    </div>
  );
}