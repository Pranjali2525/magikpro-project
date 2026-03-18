'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle } from 'lucide-react';
import Button from '../../../../components/ui/Button';
 
interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  addressName: string;
  theme: any;
}
 
export default function DeleteConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  addressName,
  theme 
}: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isMagikPro = theme.name === 'magikpro';

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      setError(null);
      await onConfirm();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to delete address');
    } finally {
      setIsDeleting(false);
    }
  };

  // Theme-based styles
  const brandColor = isMagikPro ? 'blue' : 'emerald';
  const bg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const text = isMagikPro ? 'text-blue-600' : 'text-emerald-600';

  if (!isOpen) {
    return null;
  }
 
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
        <div className="flex items-center justify-center min-h-screen px-4 py-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="presentation"
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
 
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: 'spring', damping: 20, stiffness: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-md focus:outline-none"
          >
            <div className="relative p-6">
              {/* Header Close Button */}
              <button 
                onClick={onClose} 
                className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
              >
                <X size={20} />
              </button>
              {/* Icon */}
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-4">
                Confirm Delete
              </h3>
              <p className="text-sm text-gray-500 text-center mb-8">
                Are you sure you want to delete this address? This action cannot be undone.
              </p>
              {/* Address Preview */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-100">
                <p className="text-sm font-medium text-gray-700">{addressName}</p>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  fullWidth
                  className="hover:bg-gray-100"
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  isLoading={isDeleting}
                  fullWidth
                >
                  Delete Address
                </Button>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}