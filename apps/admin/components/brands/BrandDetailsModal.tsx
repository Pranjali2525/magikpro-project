"use client";

import { Brand } from "@/types/brand.types";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Calendar, 
  Clock, 
  LayoutTemplate,
  Building2,
  Copy,
  Check
} from "lucide-react";

interface BrandDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: Brand | null;
}

export default function BrandDetailsModal({ isOpen, onClose, brand }: BrandDetailsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && brand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] z-10 overflow-hidden"
          >
             {/* Header with dynamic color */}
             <div 
               className="h-10 w-full shrink-0 relative"
             >
                
                
                {/* Texture & Effects */}
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiIG9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
                <div className="absolute -bottom-24 -right-10 w-64 h-64 bg-white/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000 ease-in-out"></div>
                
                <button
                   onClick={onClose}
                   className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 text-white/90 hover:text-white rounded-full transition-all backdrop-blur-md shadow-sm border border-white/10"
                >
                   <X size={20} />
                </button>
             </div>

             {/* Content */}
             <div className="px-8 pb-8 flex-1 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-300">
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-end mb-10 relative z-20">
                   {/* Logo */}
                   <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="w-28 h-28 rounded-2xl bg-white p-1.5 shadow-xl shrink-0 border border-slate-100"
                   >
                       {brand.logo ? (
                           // eslint-disable-next-line @next/next/no-img-element
                           <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain rounded-xl bg-slate-50" />
                       ) : (
                           <div className="w-full h-full bg-slate-50 rounded-xl flex items-center justify-center text-4xl font-bold text-slate-400">
                               {brand.name.charAt(0).toUpperCase()}
                           </div>
                       )}
                   </motion.div>
                   {/* Title & Domain */}
                   <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex-1 pt-2 md:pb-3"
                   >
                       <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{brand.name}</h2>
                       <div className="flex items-center gap-2 text-slate-500 mt-1">
                           <Globe size={16} className="text-blue-500" />
                           <a href={`https://${brand.domain}`} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors font-medium border-b border-transparent hover:border-blue-600">
                               {brand.domain}
                           </a>
                       </div>
                   </motion.div>
                </div>

                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
                >
                   {/* Left Column: Contact */}
                   <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="space-y-6">
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-100">
                          <Building2 size={14} /> Contact Details
                       </h3>
                       
                       <div className="space-y-4">
                           <ContactItem 
                             icon={<Mail size={18} />} 
                             label="Email Address" 
                             value={brand.email} 
                             color="blue"
                           />
                           <ContactItem 
                             icon={<Phone size={18} />} 
                             label="Phone Number" 
                             value={brand.phone} 
                             color="emerald"
                           />
                           <ContactItem 
                             icon={<MapPin size={18} />} 
                             label="Address" 
                             value={brand.address} 
                             color="violet"
                             multiline
                           />
                       </div>
                   </motion.div>

                   {/* Right Column: Identity & Meta */}
                   <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="space-y-6">
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-100">
                          <LayoutTemplate size={14} /> Brand Identity
                       </h3>
                       
                       <div className="grid grid-cols-2 gap-4">
                           <ColorCard label="Primary" color={brand.primaryColor} />
                           <ColorCard label="Secondary" color={brand.secondaryColor} />
                       </div>

                       <div className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-4 hover:border-slate-200 transition-colors">
                           <MetaItem icon={<LayoutTemplate size={16} />} label="Slug" value={brand.slug} />
                       </div>
                   </motion.div>
                </motion.div>
             </div>

             {/* Footer */}
             <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs font-medium text-slate-400">
                <div className="flex gap-6">
                   <span className="flex items-center gap-1.5" title={`Created: ${new Date(brand.createdAt).toLocaleString()}`}>
                       <Calendar size={14} /> {new Date(brand.createdAt).toLocaleDateString()}
                   </span>
                   <span className="flex items-center gap-1.5" title={`Updated: ${new Date(brand.updatedAt).toLocaleString()}`}>
                       <Clock size={14} /> {new Date(brand.updatedAt).toLocaleDateString()}
                   </span>
                </div>
                <button onClick={onClose} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm transition-all text-xs font-bold uppercase tracking-wider">Close</button>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ContactItem({ icon, label, value, color, multiline }: { icon: React.ReactNode, label: string, value?: string, color: string, multiline?: boolean }) {
  const [copied, setCopied] = useState(false);

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
  }[color] || "bg-slate-100 text-slate-600";

  const handleCopy = () => {
    if (value) {
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div 
      onClick={handleCopy}
      className={`flex items-start gap-4 p-4 rounded-2xl transition-all border border-transparent hover:border-slate-200 cursor-pointer group ${copied ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50/50 hover:bg-white hover:shadow-md'}`}
    >
        <div className={`p-2.5 rounded-xl ${colorClasses} group-hover:scale-110 transition-transform shrink-0`}>
            {copied ? <Check size={18} className="text-emerald-600" /> : icon}
        </div>
        <div className="min-w-0 flex-1">
            <div className="flex justify-between items-center">
              <p className="text-xs font-medium text-slate-400 mb-0.5">{label}</p>
              <Copy size={12} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className={`text-sm font-semibold text-slate-700 ${multiline ? 'leading-relaxed' : 'truncate'}`}>
                {value || <span className="text-slate-300 italic">Not provided</span>}
            </p>
            {copied && <span className="text-[10px] text-emerald-600 font-medium absolute top-2 right-2 animate-in fade-in zoom-in">Copied!</span>}
        </div>
    </div>
  )
}

function ColorCard({ label, color }: { label: string, color?: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (color) {
            navigator.clipboard.writeText(color);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div 
            onClick={handleCopy}
            className="p-4 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col gap-3 relative"
        >
            <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-slate-400">{label}</span>
                {copied ? (
                    <Check size={14} className="text-emerald-500" />
                ) : (
                    <Copy size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
            </div>
            <div className="flex items-center gap-3">
                <div 
                    className="w-10 h-10 rounded-xl shadow-sm border border-black/5 ring-1 ring-black/5 transition-transform group-hover:scale-110" 
                    style={{ backgroundColor: color || '#e2e8f0' }} 
                />
                <span className="font-mono text-sm font-semibold text-slate-700">
                    {color || '—'}
                </span>
            </div>
        </div>
    )
}

function MetaItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex items-center gap-3 text-sm">
            <div className="p-1.5 bg-white rounded-md shadow-sm text-slate-400 border border-slate-100">
                {icon}
            </div>
            <div className="flex items-center gap-2 overflow-hidden">
                <p className="text-xs text-slate-400 shrink-0">{label}:</p>
                <p className="font-medium text-slate-700 truncate">{value}</p>
            </div>
        </div>
    )
}