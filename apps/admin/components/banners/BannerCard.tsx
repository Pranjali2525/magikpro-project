// components/banners/BannerCard.tsx
"use client";

import { Banner } from "@/types/banner.types";
import ConfirmDialog from "../common/ConfirmDialog";
import { createPortal } from "react-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, Eye, Edit2, Trash2, Power, ImageOff, Calendar, Layers, ExternalLink } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface BannerCardProps {
  banner: Banner;
  onEdit: (banner: Banner) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: boolean) => void;
  onView: (banner: Banner) => void;
  dragHandleProps?: any;
}

export default function BannerCard({ 
  banner, 
  onEdit, 
  onDelete, 
  onToggleStatus,
  onView,
  dragHandleProps 
}: BannerCardProps) {
  const [imageError, setImageError] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // const handleDelete = () => {
  //   if (confirm(`Are you sure you want to delete "${banner.title}"?`)) {
  //     onDelete(banner._id);
  //   }
  // };


   const handleDeleteClick = () => {
    setShowDeleteConfirm(true); 
  };

  const handleConfirmDelete = () => {
    onDelete(banner._id);
    setShowDeleteConfirm(false);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full overflow-hidden border border-slate-100"
    >
      {/* Drag Handle */}
      <div 
        {...dragHandleProps}
        className="absolute top-4 left-4 z-30 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white opacity-0 group-hover:opacity-100 cursor-move hover:bg-white/30 transition-all duration-300 border border-white/20 shadow-lg"
      >
        <GripVertical className="w-4 h-4" />
      </div>

      {/* Main Image Container */}
      <div 
        className="relative h-64 w-full overflow-hidden cursor-pointer bg-slate-100"
        onClick={() => onView(banner)}
      >
        {!imageError ? (
          <>
            <motion.div 
              className="w-full h-full"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
               {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            </motion.div>
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-80 transition-opacity duration-300" />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-300 gap-3">
            <ImageOff className="w-10 h-10" />
            <span className="text-xs font-semibold tracking-wider uppercase">No Image Available</span>
          </div>
        )}

        {/* Floating Status & Order Badges */}
        <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg backdrop-blur-md shadow-lg border border-white/10 flex items-center gap-1.5 ${
                    banner.active 
                    ? 'bg-emerald-500/90 text-white' 
                    : 'bg-slate-500/90 text-white'
                }`}
            >
                <div className={`w-1.5 h-1.5 rounded-full ${banner.active ? 'bg-white animate-pulse' : 'bg-slate-300'}`} />
                {banner.active ? 'Active' : 'Inactive'}
            </motion.div>
            
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-black/40 backdrop-blur-md text-white border border-white/10 flex items-center gap-1.5">
                <Layers className="w-3 h-3" />
                <span>#{banner.order + 1}</span>
            </div>
        </div>

        {/* Content Overlay (Title & Subtitle on Image) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-xl font-bold text-white mb-1 leading-tight drop-shadow-md line-clamp-1">
                {banner.title}
            </h3>
            {banner.subtitle && (
                <p className="text-sm text-slate-200 line-clamp-1 font-medium drop-shadow-sm">
                    {banner.subtitle}
                </p>
            )}
        </div>
      </div>

      {/* Bottom Section: Details & Actions */}
      <div className="flex-1 bg-white flex flex-col relative z-10">
        <div className="p-5 pb-20"> {/* Extra padding for absolute actions */}
            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Button</p>
                    {banner.buttonText ? (
                        <div className="flex items-center gap-2">
                            <div 
                                className="w-3 h-3 rounded-full shadow-sm" 
                                style={{ backgroundColor: banner.buttonColor || '#3B82F6' }} 
                            />
                            <span className="text-xs font-semibold text-slate-700">{banner.buttonText}</span>
                        </div>
                    ) : (
                        <span className="text-xs text-slate-400 italic">None</span>
                    )}
                </div>
                <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Updated</p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {formatDate(banner.updatedAt)}
                    </div>
                </div>
            </div>
            
            {banner.link && (
                <div className="pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-2 text-xs text-slate-500 group/link">
                        <ExternalLink className="w-3 h-3" />
                        <span className="truncate hover:text-blue-600 transition-colors cursor-pointer">{banner.link}</span>
                    </div>
                </div>
            )}
          </button>
          <button
            onClick={() => onView(banner)}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
            title="View"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => onEdit(banner)}
            className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDeleteClick}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Hover Action Bar */}
        <motion.div 
            initial={false}
            animate={{ y: isHovered ? 0 : 100, opacity: isHovered ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-xl rounded-2xl p-2 flex items-center justify-between z-30"
        >
            <div className="flex items-center gap-1">
                <ActionButton 
                    icon={<Power className="w-4 h-4" />} 
                    label={banner.active ? "Disable" : "Enable"}
                    onClick={(e) => { e.stopPropagation(); onToggleStatus(banner._id, banner.active); }}
                    active={banner.active}
                    color="green"
                />
                <div className="w-px h-4 bg-slate-200 mx-1" />
                <ActionButton 
                    icon={<Eye className="w-4 h-4" />} 
                    label="View"
                    onClick={(e) => { e.stopPropagation(); onView(banner); }}
                />
                <ActionButton 
                    icon={<Edit2 className="w-4 h-4" />} 
                    label="Edit"
                    onClick={(e) => { e.stopPropagation(); onEdit(banner); }}
                />
            </div>
            <ActionButton 
                icon={<Trash2 className="w-4 h-4" />} 
                label="Delete"
                onClick={handleDelete}
                color="red"
            />
        </motion.div>
      </div>
    </div>

     <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Banner"
        message={`Are you sure you want to delete "${banner.title}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}

function ActionButton({ icon, label, onClick, active, color = "slate" }: { icon: any, label: string, onClick: (e: any) => void, active?: boolean, color?: "green" | "red" | "slate" }) {
    const colors = {
        green: active ? "text-green-600 bg-green-50 hover:bg-green-100" : "text-slate-400 hover:text-green-600 hover:bg-green-50",
        red: "text-red-500 hover:bg-red-50 hover:text-red-600",
        slate: "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    };

    return (
        <div className="relative group/btn">
            <button
                onClick={onClick}
                className={`p-2.5 rounded-xl transition-all duration-200 ${colors[color]}`}
            >
                {icon}
            </button>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-bold text-white bg-slate-900 rounded-lg opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl transform translate-y-1 group-hover/btn:translate-y-0">
                {label}
                <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
            </span>
        </div>
    )
}