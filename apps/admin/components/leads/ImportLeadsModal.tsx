// components/leads/ImportLeadsModal.tsx
"use client";

import { useState, useRef } from "react";
import { leadService } from "@/services/lead.service";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, UploadCloud, FileSpreadsheet, Download, 
  FileText, CheckCircle2, AlertCircle, Loader2, File as FileIcon
} from "lucide-react";

interface ImportLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ImportLeadsModal({ isOpen, onClose, onSuccess }: ImportLeadsModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ imported: number; failed: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (selectedFile: File): boolean => {
    const validTypes = [
        'text/csv', 
        'application/vnd.ms-excel', 
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      if (!validTypes.includes(selectedFile.type) && !selectedFile.name.endsWith('.csv') && !selectedFile.name.endsWith('.xlsx')) {
        setError('Please upload a CSV or Excel file');
        setFile(null);
        return false;
      }
      return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
        setError(null);
        setSuccess(null);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
        if (validateFile(droppedFile)) {
            setFile(droppedFile);
            setError(null);
            setSuccess(null);
        }
    }
  };

  const handleDownloadSample = async () => {
    try {
      const blob = await leadService.downloadSampleCSV();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sample-leads-import.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading sample:", error);
      setError("Failed to download sample file");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await leadService.importLeads(file);
      
      if (response.success) {
        setSuccess({
          imported: response.imported || 0,
          failed: response.failed || 0
        });
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        
        // Call onSuccess after 2 seconds to refresh the list
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 2000);
      } else {
        setError(response.message || "Failed to import leads");
      }
    } catch (error: any) {
      setError(error.message || "Error importing leads");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setFile(null);
    setError(null);
    setSuccess(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={handleClose}
          />
          
          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 shrink-0">
                <div className="flex items-center justify-between text-white relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                      <UploadCloud className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Import Leads</h2>
                  </div>
                  <button 
                    onClick={handleClose} 
                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {/* Decorative background circle */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Instructions */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <FileSpreadsheet className="w-4 h-4" />
                      CSV Structure
                    </h3>
                    <button
                      onClick={handleDownloadSample}
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      Download Template
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                        <span className="font-mono font-medium text-slate-800 dark:text-slate-200">name</span> <span className="opacity-70">*</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                        <span className="font-mono font-medium text-slate-800 dark:text-slate-200">email</span> <span className="opacity-70">*</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                        <span className="font-mono font-medium text-slate-800 dark:text-slate-200">phone</span> <span className="opacity-70">*</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                        <span className="font-mono">type</span>
                    </div>
                    {/* Add more fields or keep it concise */}
                    <div className="flex items-center gap-2 col-span-2 mt-1 opacity-70 italic">
                        * Required fields. Others are optional.
                    </div>
                  </div>
                </div>

                {/* File Upload Area */}
                <div 
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer ${
                        isDragging 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : file 
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10'
                            : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {file ? (
                      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-3">
                              <FileIcon className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-white mb-1">
                              {file.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                              {(file.size / 1024).toFixed(1)} KB
                          </p>
                          <button 
                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                            className="mt-3 text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-wide px-3 py-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          >
                              Remove File
                          </button>
                      </div>
                  ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center mb-3">
                            <UploadCloud className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            CSV or Excel files (max 5MB)
                        </p>
                      </div>
                  )}
                </div>

                {/* Status Messages */}
                <AnimatePresence mode="wait">
                    {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/50 rounded-xl flex items-start gap-3"
                    >
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div className="text-sm text-red-600 dark:text-red-400">
                            <p className="font-semibold">Import Failed</p>
                            <p>{error}</p>
                        </div>
                    </motion.div>
                    )}

                    {success && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50 rounded-xl flex items-start gap-3"
                    >
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <div className="text-sm text-emerald-600 dark:text-emerald-400">
                            <p className="font-semibold">Import Successful</p>
                            <p>{success.imported} leads imported successfully.</p>
                            {success.failed > 0 && <p className="text-xs mt-1 opacity-80">{success.failed} leads failed to import.</p>}
                        </div>
                    </motion.div>
                    )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex justify-end gap-3">
                <button
                    onClick={handleClose}
                    className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    disabled={loading}
                >
                    Cancel
                </button>
                <button
                    onClick={handleUpload}
                    disabled={!file || loading || !!success}
                    className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-70 transition-all shadow-lg shadow-blue-200 dark:shadow-blue-900/30 hover:shadow-blue-300 flex items-center gap-2"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
                    {loading ? 'Uploading...' : 'Import Leads'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}