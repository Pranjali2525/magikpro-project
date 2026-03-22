"use client";

import { Brand } from "@/types/brand.types";
import { useState } from "react";
import { Edit, Mail, Search, Globe, Calendar, ExternalLink, ArrowRight, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ConfirmDialog from "../common/ConfirmDialog";
import { createPortal } from "react-dom";

interface BrandsTableProps {
  brands: Brand[];
  onEdit: (brand: Brand) => void;
  onDelete: (id: string) => void;
  onView: (brand: Brand) => void;
  onEmailSettings: (brand: Brand) => void;
}

export default function BrandsTable({ brands, onEdit, onDelete, onView, onEmailSettings }: BrandsTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [brandToDelete, setBrandToDelete] = useState<Brand | null>(null);

  const filteredBrands = brands.filter(brand =>
    brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Bar - Floating Glass Effect */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20"
      >
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-indigo-400" />
        </div>
        <input
          type="text"
          placeholder="Search brands by name, domain or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-12 pr-6 py-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl text-slate-600 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-lg shadow-indigo-500/5"
        />
      </motion.div>

      {/* Content - Card/Table Hybrid */}
      <div className="relative">
        <div className="overflow-x-auto pb-4">
          <table className="w-full border-separate border-spacing-y-4 px-1">
            <thead>
              <tr className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-2 text-left">Brand Identity</th>
                <th className="px-6 py-2 text-left">Colors & Domain</th>
                <th className="px-6 py-2 text-left">Contact Info</th>
                <th className="px-6 py-2 text-left">Status</th>
                <th className="px-6 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="align-middle">
              <AnimatePresence mode="popLayout">
                {filteredBrands.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={5} className="text-center py-20">
                      <div className="inline-flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100/60">
                         <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                            <Search className="w-8 h-8 text-slate-300" />
                         </div>
                        <p className="text-lg font-bold text-slate-600">No brands found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search criteria</p>
                      </div>
                    </td>
                  </motion.tr>
                ) : (
                  filteredBrands.map((brand, index) => (
                    <motion.tr
                      key={brand._id}
                      initial={{ opacity: 0, y: 20, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
                      onClick={() => onView(brand)}
                      className="group cursor-pointer relative"
                    >
                      {/* Brand Info */}
                      <td className="bg-white rounded-l-3xl shadow-sm border-y border-l border-slate-100 group-hover:border-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/5 transition-all duration-300 py-4 px-6">
                        <div className="flex items-center gap-5">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-slate-50 to-slate-100 border border-slate-100 p-2 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                                    {brand.logo ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain drop-shadow-sm" />
                                    ) : (
                                        <span className="text-2xl font-black bg-linear-to-br from-slate-300 to-slate-500 bg-clip-text text-transparent">
                                            {brand.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-indigo-600 transition-colors">
                                    {brand.name}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-mono font-medium uppercase tracking-wide border border-slate-200">
                                        {brand.slug}
                                    </span>
                                </div>
                            </div>
                        </div>
                      </td>

                      {/* Colors & Domain */}
                      <td className="bg-white shadow-sm border-y border-slate-100 group-hover:border-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/5 transition-all duration-300 py-4 px-6">
                        <div className="space-y-3">
                            <a 
                              href={`https://${brand.domain}`} 
                              target="_blank" 
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors group/link"
                            >
                                <div className="p-1.5 bg-indigo-50 text-indigo-500 rounded-lg group-hover/link:bg-indigo-600 group-hover/link:text-white transition-colors">
                                    <Globe size={14} />
                                </div>
                                <span className="underline decoration-slate-200 hover:decoration-indigo-300 underline-offset-4">{brand.domain}</span>
                                <ExternalLink size={10} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                            </a>
                            
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    {brand.primaryColor && (
                                        <div className="w-6 h-6 rounded-full ring-2 ring-white shadow-sm z-10" style={{ backgroundColor: brand.primaryColor }} title="Primary" />
                                    )}
                                    {brand.secondaryColor && (
                                        <div className="w-6 h-6 rounded-full ring-2 ring-white shadow-sm" style={{ backgroundColor: brand.secondaryColor }} title="Secondary" />
                                    )}
                                </div>
                                <span className="text-xs text-slate-400 pl-1">Theme</span>
                            </div>
                        </div>
                      </td>

                      {/* Contact Info */}
                      <td className="bg-white shadow-sm border-y border-slate-100 group-hover:border-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/5 transition-all duration-300 py-4 px-6">
                         <div className="flex flex-col gap-2">
                            {brand.email ? (
                                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                                    <Mail size={14} className="text-slate-400 shrink-0" />
                                    <span className="truncate max-w-35 font-medium" title={brand.email}>{brand.email}</span>
                                </div>
                            ) : (
                                <span className="text-xs text-slate-400 italic flex items-center gap-2">
                                    <Mail size={12} /> No email
                                </span>
                            )}
                            
                            <div className="flex items-center gap-2.5 text-xs text-slate-500">
                                <Calendar size={14} className="text-slate-400 shrink-0" />
                                <span>Since {new Date(brand.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                            </div>
                         </div>
                      </td>

                      {/* Status / Meta - Just a placeholder or dynamic */}
                      <td className="bg-white shadow-sm border-y border-slate-100 group-hover:border-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/5 transition-all duration-300 py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Active
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="bg-white rounded-r-3xl shadow-sm border-y border-r border-slate-100 group-hover:border-indigo-100 group-hover:shadow-md group-hover:shadow-indigo-500/5 transition-all duration-300 py-4 px-6 text-right">
                         <div className="flex items-center justify-end gap-2">
                            <ActionButton 
                                icon={<Mail size={16} />} 
                                onClick={(e) => { e.stopPropagation(); onEmailSettings(brand); }} 
                                label="Email"
                                color="indigo"
                            />
                            <ActionButton 
                                icon={<Edit size={16} />} 
                                onClick={(e) => { e.stopPropagation(); onEdit(brand); }} 
                                label="Edit"
                                color="amber"
                            />
                            <ActionButton 
                                icon={<Trash2 size={16} />} 
                                onClick={(e) => { e.stopPropagation(); setBrandToDelete(brand); }} 
                                label="Delete"
                                color="rose"
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={(e) => { e.stopPropagation(); onView(brand); }}
                                className="p-2 bg-slate-50 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-all shadow-sm"
                            >
                                <ArrowRight size={16} />
                            </motion.button>
                         </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {brandToDelete && createPortal(
        <ConfirmDialog
          isOpen={!!brandToDelete}
          title="Delete Brand"
          message={`Are you sure you want to delete "${brandToDelete.name}"?`}
          onConfirm={() => { onDelete(brandToDelete._id); setBrandToDelete(null); }}
          onCancel={() => setBrandToDelete(null)}
        />,
        document.body
      )}
    </div>
  );
}

function ActionButton({ icon, onClick, label, color }: { icon: any, onClick: (e: any) => void, label: string, color: 'indigo' | 'amber' | 'rose' }) {
    const colorClasses = {
        indigo: "text-indigo-500 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700",
        amber: "text-amber-500 bg-amber-50 hover:bg-amber-100 hover:text-amber-700",
        rose: "text-rose-500 bg-rose-50 hover:bg-rose-100 hover:text-rose-700",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`p-2.5 rounded-xl transition-colors shadow-sm ${colorClasses[color]} group relative`}
        >
            {icon}
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-bold text-white bg-slate-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {label}
                <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-800" />
            </span>
        </motion.button>
    )
}