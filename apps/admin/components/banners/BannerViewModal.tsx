// components/banners/BannerViewModal.tsx
"use client";

import { Banner } from "@/types/banner.types";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Monitor, Smartphone, Tag, Type, Link as LinkIcon, Check, Layers, ExternalLink } from "lucide-react";

interface BannerViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  banner: Banner | null;
}

export default function BannerViewModal({ isOpen, onClose, banner }: BannerViewModalProps) {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <AnimatePresence>
      {isOpen && banner && (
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
            className={`relative bg-white shadow-2xl flex flex-col z-10 overflow-hidden transition-all duration-300 ease-in-out ${
              view === 'mobile'
                ? 'w-93.75 h-203 max-h-[90vh] rounded-[44px] border-10 border-slate-800 box-content'
                : 'w-full max-w-3xl max-h-[90vh] rounded-3xl'
            }`}
          >
            {/* Notch for Mobile */}
            {view === 'mobile' && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-slate-800 rounded-b-2xl z-50 pointer-events-none" />
            )}

            {/* Hero Image Section */}
            <div className={`relative bg-slate-900 flex items-center justify-center overflow-hidden shrink-0 group ${view === 'mobile' ? 'h-72' : 'min-h-60'}`}>
               {/* Device Toggles */}
               <div className={`absolute left-1/2 -translate-x-1/2 z-30 flex bg-black/30 backdrop-blur-md p-1 rounded-xl border border-white/10 ${
                  view === 'mobile' ? 'top-12' : 'top-4'
               }`}>
                  <button
                    onClick={() => setView('desktop')}
                    className={`p-2 rounded-lg transition-all ${
                      view === 'desktop' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/60 hover:text-white'
                    }`}
                    title="Desktop View"
                  >
                    <Monitor size={16} />
                  </button>
                  <button
                    onClick={() => setView('mobile')}
                    className={`p-2 rounded-lg transition-all ${
                      view === 'mobile' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/60 hover:text-white'
                    }`}
                    title={banner.mobileImage ? "Mobile View" : "No Mobile Image"}
                  >
                    <Smartphone size={16} />
                  </button>
               </div>

               {/* Close Button */}
               <button
                  onClick={onClose}
                  className={`absolute p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-all backdrop-blur-md z-30 ${
                     view === 'mobile' ? 'top-12 right-6' : 'top-4 right-4'
                  }`}
               >
                  <X size={20} />
               </button>

               {/* Image Background */}
               <motion.div 
                  key={view}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 z-0"
               >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={view === 'desktop' ? banner.image : (banner.mobileImage || banner.image)} 
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/40 to-transparent" />
               </motion.div>

               {/* Content Overlay */}
               <div className={`relative z-10 w-full mt-auto ${view === 'mobile' ? 'p-6' : 'p-8'}`}>
                  <div className="flex items-end justify-between gap-4">
                     <div>
                        {banner.brandId && (
                           <div className="flex items-center gap-2 mb-3">
                              {banner.brandId.logo ? (
                                 // eslint-disable-next-line @next/next/no-img-element
                                 <img src={banner.brandId.logo} alt="" className="w-5 h-5 rounded-full bg-white/10" />
                              ) : null}
                              <span className="text-xs font-bold text-white/80 uppercase tracking-wider">{banner.brandId.name}</span>
                           </div>
                        )}
                        <h2 className="text-3xl font-bold text-white mb-2 leading-tight">{banner.title}</h2>
                        {banner.subtitle && (
                           <p className="text-lg text-slate-200 font-medium">{banner.subtitle}</p>
                        )}
                     </div>

                     <div className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${banner.active ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-slate-500/20 border-slate-500/50 text-slate-300'}`}>
                        {banner.active ? 'Active' : 'Inactive'}
                     </div>
                  </div>
               </div>
            </div>

                {/* Content Details */}
                <div className={`flex-1 overflow-y-auto ${view === 'mobile' ? 'p-6' : 'p-8'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                      {/* Description */}
                      {banner.description && (
                        <div className="md:col-span-2 space-y-2">
                            <Label icon={<Type size={14} />} text="Description" />
                            <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm">
                              {banner.description}
                            </p>
                        </div>
                      )}

                      {/* Button Config */}
                      <div className="space-y-3">
                        <Label icon={<Tag size={14} />} text="Call to Action" />
                        <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-white shadow-sm">
                            <div 
                              className="px-4 py-2 rounded-lg text-sm font-bold text-white shadow-sm"
                              style={{ backgroundColor: banner.buttonColor || '#3B82F6' }}
                            >
                              {banner.buttonText}
                            </div>
                            <div className="h-4 w-px bg-slate-200" />
                            <span className="text-xs font-mono text-slate-400">{banner.buttonColor}</span>
                        </div>
                      </div>

                      {/* Link */}
                      <div className="space-y-3">
                        <Label icon={<LinkIcon size={14} />} text="Target URL" />
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50 text-sm text-slate-600 break-all hover:bg-slate-100 transition-colors cursor-pointer group">
                            <ExternalLink size={14} className="shrink-0 text-slate-400 group-hover:text-blue-500" />
                            {banner.link || <span className="italic text-slate-400">No link set</span>}
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="space-y-3">
                        <Label icon={<Layers size={14} />} text="Organization" />
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                              <Layers size={14} className="text-slate-400" />
                              <span>Order: <span className="font-bold">{banner.order + 1}</span></span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                              <Calendar size={14} className="text-slate-400" />
                              <span>Updated: {formatDate(banner.updatedAt)}</span>
                            </div>
                        </div>
                      </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
                  <span className="font-mono">ID: {banner._id}</span>
                  <button onClick={onClose} className="px-5 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm transition-all font-bold text-xs uppercase tracking-wide">
                      Close
                  </button>
                </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Label({ icon, text }: { icon: any, text: string }) {
   return (
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
         {icon} {text}
      </h4>
   )
}