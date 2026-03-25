"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, PackagePlus, PackageMinus, Save, Package } from "lucide-react";

export default function StockModal({ isOpen, onClose, onSubmit }: any) {
  const [type, setType] = useState<"add" | "remove">("add");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setType("add");
      setQty(1);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (qty <= 0) return;
    onSubmit(type, qty);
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
            onClick={onClose}
          />

          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col"
            >
              {/* HEADER */}
              <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 shrink-0">
                <div className="flex items-center justify-between text-white relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                      <Package className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Adjust Stock</h2>
                  </div>
                  <button 
                    onClick={onClose} 
                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              </div>

              {/* BODY */}
              <div className="p-6 sm:p-8 space-y-8">
                
                {/* Action Type Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setType("add")}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                      type === "add"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 hover:border-slate-300 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <div className={`p-3 rounded-full ${type === "add" ? "bg-emerald-100" : "bg-slate-100"}`}>
                      <PackagePlus className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-sm">Add Stock</span>
                  </button>

                  <button
                    onClick={() => setType("remove")}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                      type === "remove"
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-slate-200 hover:border-slate-300 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <div className={`p-3 rounded-full ${type === "remove" ? "bg-red-100" : "bg-slate-100"}`}>
                      <PackageMinus className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-sm">Remove Stock</span>
                  </button>
                </div>

                {/* Quantity Input */}
                <div className="flex flex-col items-center gap-4">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Quantity to {type}
                  </label>
                  
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:scale-110 transition-all active:scale-95 shadow-sm"
                    >
                      <Minus className="w-5 h-5" />
                    </button>

                    <div className="w-32">
                      <input
                        type="number"
                        min="1"
                        value={qty}
                        onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 0))}
                        className="w-full text-center text-4xl font-bold text-slate-800 bg-transparent focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={() => setQty((prev) => prev + 1)}
                      className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-110 transition-all active:scale-95 shadow-lg shadow-slate-200"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </div>

              {/* FOOTER */}
              <div className="p-6 border-t border-slate-100 bg-white/50 backdrop-blur-md flex justify-end gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSubmit}
                  className={`px-8 py-2.5 rounded-xl font-medium text-white transition-all shadow-lg flex items-center gap-2 ${
                    type === "add"
                      ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200 hover:shadow-emerald-300"
                      : "bg-red-600 hover:bg-red-700 shadow-red-200 hover:shadow-red-300"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  Confirm {type === "add" ? "Addition" : "Removal"}
                </button>
              </div>

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}