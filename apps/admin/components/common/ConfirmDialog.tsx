"use client";

import { X, AlertTriangle, Trash2, Power, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmButtonColor?: string;
  icon?: 'danger' | 'warning' | 'success' | 'info';
  type?: 'delete' | 'deactivate' | 'activate' | 'convert';
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Delete",
  cancelText = "Cancel",
  confirmButtonColor = "bg-red-600",
  icon = 'danger',
  type = 'delete'
}: ConfirmDialogProps) {
  
  if (!isOpen) return null;

  const getIcon = () => {
    switch (icon) {
      case 'danger':
        return <Trash2 className="w-6 h-6 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
      default:
        return <AlertTriangle className="w-6 h-6 text-red-600" />;
    }
  };

  const getButtonIcon = () => {
    switch (type) {
      case 'delete':
        return <Trash2 className="w-4 h-4 mr-2" />;
      case 'deactivate':
        return <Power className="w-4 h-4 mr-2" />;
      case 'activate':
        return <Power className="w-4 h-4 mr-2" />;
      case 'convert':
        return <RefreshCw className="w-4 h-4 mr-2" />;
      default:
        return null;
    }
  };

  const getIconBgColor = () => {
    switch (icon) {
      case 'danger':
        return 'bg-red-100';
      case 'warning':
        return 'bg-yellow-100';
      default:
        return 'bg-red-100';
    }
  };

  const getConfirmButtonClasses = () => {
    const baseClasses = "px-5 py-2.5 rounded-xl text-white font-medium transition-all duration-200 flex items-center justify-center shadow-sm";
    
    if (confirmButtonColor === 'bg-red-600') {
      return `${baseClasses} bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2`;
    }
    if (confirmButtonColor === 'bg-orange-600') {
      return `${baseClasses} bg-orange-600 hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2`;
    }
    if (confirmButtonColor === 'bg-green-600') {
      return `${baseClasses} bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2`;
    }
    return `${baseClasses} bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop - No Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40"
            onClick={onCancel}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getIconBgColor()}`}>
                  {getIcon()}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              </div>
              <button
                onClick={onCancel}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              <p className="text-gray-600 leading-relaxed">{message}</p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-sm text-gray-500 flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4 text-gray-400" />
                  <span>This action cannot be undone.</span>
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-5 border-t border-gray-100 bg-gray-50/50">
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                className={getConfirmButtonClasses()}
              >
                {getButtonIcon()}
                <span>{confirmText}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}