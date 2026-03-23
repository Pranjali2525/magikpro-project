// components/users/UserViewModal.tsx
"use client";

import { User } from "@/types/user.types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Mail, 
  Calendar, 
  Shield, 
  ShoppingBag, 
  CreditCard, 
  Clock, 
  Hash,
  Briefcase
} from "lucide-react";

interface UserViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

export default function UserViewModal({ isOpen, onClose, user }: UserViewModalProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <AnimatePresence>
      {isOpen && user && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Banner */}
            <div className="relative h-32 bg-linear-to-r from-blue-600 to-indigo-600 shrink-0">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-all backdrop-blur-md z-20"
              >
                <X size={20} />
              </button>
              
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                 <svg className="w-full h-full" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                 </svg>
              </div>
            </div>

            {/* Avatar & Main Info */}
            <div className="px-8 pb-6 -mt-12 flex flex-col sm:flex-row items-center sm:items-end gap-6 relative z-10 shrink-0 border-b border-slate-100">
               <div className="w-24 h-24 rounded-2xl bg-white p-1.5 shadow-lg rotate-3 group hover:rotate-0 transition-transform duration-300">
                  <div className="w-full h-full rounded-xl bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center text-3xl font-bold text-slate-400 overflow-hidden shadow-inner">
                     {user.name.charAt(0).toUpperCase()}
                  </div>
               </div>
               
               <div className="flex-1 text-center sm:text-left mb-2">
                  <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-500 mt-1">
                     <Mail size={14} />
                     <span className="text-sm font-medium">{user.email}</span>
                  </div>
               </div>

               <div className={`px-4 py-1.5 rounded-full text-sm font-bold border mb-3 flex items-center gap-1.5 ${
                  user.isActive 
                     ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                     : 'bg-slate-50 text-slate-600 border-slate-200'
               }`}>
                  <span className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                  {user.isActive ? 'Active' : 'Inactive'}
               </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-8 overflow-y-auto">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Brand & Role */}
                  <div className="space-y-6">
                     <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Briefcase size={14} /> Organization
                     </h3>
                     
                     <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-4">
                        <div>
                           <label className="text-xs text-slate-500 font-medium block mb-1">Brand Association</label>
                           <div className="flex items-center gap-2">
                              {user.brand === "magikpro" ? (
                                 <>
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
                                       <span className="font-bold text-xs">M</span>
                                    </div>
                                    <span className="font-semibold text-slate-700">MagikPro</span>
                                 </>
                              ) : (
                                 <>
                                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-200">
                                       <span className="font-bold text-xs">N</span>
                                    </div>
                                    <span className="font-semibold text-slate-700">Nutrinative</span>
                                 </>
                              )}
                           </div>
                        </div>

                        <div className="h-px bg-slate-200/50" />

                        <div>
                           <label className="text-xs text-slate-500 font-medium block mb-1">System Role</label>
                           <div className="flex items-center gap-2 text-slate-700">
                              <Shield size={16} className="text-indigo-500" />
                              <span className="capitalize font-medium">{user.role}</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Metadata */}
                  <div className="space-y-6">
                     <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Clock size={14} /> Timeline
                     </h3>
                     
                     <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-4">
                        <div>
                           <label className="text-xs text-slate-500 font-medium block mb-1">Joined Date</label>
                           <div className="flex items-center gap-2 text-slate-700">
                              <Calendar size={16} className="text-slate-400" />
                              <span className="font-medium">{formatDate(user.createdAt)}</span>
                           </div>
                        </div>

                        <div className="h-px bg-slate-200/50" />

                        <div>
                           <label className="text-xs text-slate-500 font-medium block mb-1">Last Updated</label>
                           <div className="flex items-center gap-2 text-slate-700">
                              <Clock size={16} className="text-slate-400" />
                              <span className="font-medium">{formatDate(user.updatedAt)}</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Stats (Full Width) */}
                  <div className="md:col-span-2 mt-2">
                     <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ShoppingBag size={14} /> Activity
                     </h3>
                     
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-linear-to-br from-blue-50 to-blue-100/50 p-5 rounded-2xl border border-blue-100 flex flex-col items-center justify-center text-center group hover:scale-[1.02] transition-transform shadow-xs">
                           <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center mb-3 shadow-md shadow-blue-200 group-hover:scale-110 transition-transform">
                              <ShoppingBag size={18} />
                           </div>
                           <span className="text-3xl font-bold text-slate-800">{user.orderStats?.totalOrders || 0}</span>
                           <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide mt-1">Total Orders</span>
                        </div>

                        <div className="bg-linear-to-br from-emerald-50 to-emerald-100/50 p-5 rounded-2xl border border-emerald-100 flex flex-col items-center justify-center text-center group hover:scale-[1.02] transition-transform shadow-xs">
                           <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-3 shadow-md shadow-emerald-200 group-hover:scale-110 transition-transform">
                              <CreditCard size={18} />
                           </div>
                           <span className="text-3xl font-bold text-slate-800">{formatCurrency(user.orderStats?.totalSpent || 0)}</span>
                           <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mt-1">Lifetime Value</span>
                        </div>
                     </div>
                  </div>

                  {/* ID */}
                  <div className="md:col-span-2 pt-2">
                     <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-400 font-mono select-all">
                        <Hash size={12} />
                        ID: {user._id}
                     </div>
                  </div>

               </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}