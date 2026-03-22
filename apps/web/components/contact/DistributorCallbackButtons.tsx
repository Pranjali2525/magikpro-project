'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Users, PhoneCall, ArrowRight } from 'lucide-react';

interface DistributorCallbackButtonsProps {
  theme: any;
  isMagikPro: boolean;
}

export default function DistributorCallbackButtons({ theme, isMagikPro }: DistributorCallbackButtonsProps) {
  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  const buttonBg = isMagikPro 
    ? 'bg-blue-50 hover:bg-blue-100 border-blue-200' 
    : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
    >
      <Link
        href="/contact/distributor"
        className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 transition-all transform hover:scale-105 ${buttonBg}`}
        style={{ borderColor: `${brandColor}40` }}
      >
        <Users size={24} style={{ color: brandColor }} />
        <div className="text-left">
          <p className="font-semibold text-gray-900">Become a Distributor</p>
          <p className="text-xs text-gray-500">Join our network</p>
        </div>
        <ArrowRight size={18} style={{ color: brandColor }} />
      </Link>

      <Link
        href="/contact/callback"
        className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 transition-all transform hover:scale-105 ${buttonBg}`}
        style={{ borderColor: `${brandColor}40` }}
      >
        <PhoneCall size={24} style={{ color: brandColor }} />
        <div className="text-left">
          <p className="font-semibold text-gray-900">Request Callback</p>
          <p className="text-xs text-gray-500">We'll call you back</p>
        </div>
        <ArrowRight size={18} style={{ color: brandColor }} />
      </Link>
    </motion.div>
  );
}