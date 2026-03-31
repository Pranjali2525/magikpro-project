'use client';

import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Leaf,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Twitter
} from 'lucide-react';

interface ContactInfoProps {
  brand: {
    phone?: string;
    email?: string;
    address?: string;
    name?: string;
    slug?: string;
    primaryColor?: string;
    secondaryColor?: string;
    logo?: string;
  };
  theme: any;
  isMagikPro: boolean;
}

type ColorKey = 'pink' | 'blue' | 'red' | 'green';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  subtext: string;
  bgColor: string;
}

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  color: ColorKey;
}

export default function ContactInfo({ brand, theme, isMagikPro }: ContactInfoProps) {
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
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full"
    >
      {/* Header - Centered */}
      <motion.div variants={item} className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Leaf size={20} className="text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>
        </div>
        <div className="w-20 h-1 bg-linear-to-r from-green-400 to-green-600 rounded-full mx-auto" />
      </motion.div>

      {/* Contact Cards in Horizontal Grid (2 columns) - Centered with responsive text */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          icon={<Clock size={22} className="text-amber-600 shrink-0" />}
          title="Working Hours"
          content={workingHours.weekdays}
          subtext={workingHours.sunday}
          bgColor="bg-amber-50"
        />
      </motion.div>

      {/* Social Links - Centered */}
      <motion.div variants={item} className="text-center mt-8">
        <h3 className="text-sm font-medium text-gray-500 mb-3">Follow Our Journey</h3>
        <div className="flex flex-wrap justify-center gap-3">
          <SocialLink href="#" icon={<Instagram size={18} />} label="Instagram" color="pink" />
          <SocialLink href="#" icon={<Facebook size={18} />} label="Facebook" color="blue" />
          <SocialLink href="#" icon={<Twitter size={18} />} label="Twitter" color="blue" />
          <SocialLink href="#" icon={<Youtube size={18} />} label="YouTube" color="red" />
          <SocialLink href="#" icon={<MessageCircle size={18} />} label="WhatsApp" color="green" />
        </div>
      </motion.div>

      {/* Quick Response Guarantee - Centered */}
      <motion.div 
        variants={item}
        className="mt-6"
      >
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500">
            🌟 <span className="font-medium text-gray-700">Quick Response Guarantee</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            We reply within 2-4 hours during business hours
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoCard({ icon, title, content, subtext, bgColor }: InfoCardProps) {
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

function SocialLink({ href, icon, label, color }: SocialLinkProps) {
  const colorClasses: Record<ColorKey, string> = {
    pink: 'hover:bg-pink-50 hover:text-pink-600',
    blue: 'hover:bg-blue-50 hover:text-blue-600',
    red: 'hover:bg-red-50 hover:text-red-600',
    green: 'hover:bg-green-50 hover:text-green-600',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-2.5 bg-gray-50 rounded-xl text-gray-600 transition-all hover:scale-110 ${colorClasses[color]}`}
      aria-label={label}
    >
      {icon}
    </a>
  );
}