"use client";

import { useState } from "react";
import { X, Plus, Minus } from "lucide-react";

export default function StockModal({ isOpen, onClose, onSubmit }: any) {
  const [type, setType] = useState<"add" | "remove">("add");
  const [qty, setQty] = useState(1);

  const handleSubmit = () => {
    if (qty <= 0) return;
    onSubmit(type, qty);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-105 rounded-xl shadow-lg">

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Adjust Stock</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5">

          {/* TYPE TOGGLE */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Action
            </label>

            <div className="flex gap-3">
              <button
                onClick={() => setType("add")}
                className={`flex-1 py-2 rounded-lg border ${
                  type === "add"
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-600"
                }`}
              >
                Add Stock
              </button>

              <button
                onClick={() => setType("remove")}
                className={`flex-1 py-2 rounded-lg border ${
                  type === "remove"
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-white text-gray-600"
                }`}
              >
                Remove Stock
              </button>
            </div>
          </div>

          {/* QUANTITY */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Quantity
            </label>

            <div className="flex items-center gap-3">

              {/* MINUS */}
              <button
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                className="p-2 border rounded-lg hover:bg-gray-100"
              >
                <Minus size={16} />
              </button>

              {/* INPUT */}
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full border px-3 py-2 rounded-lg text-center focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* PLUS */}
              <button
                onClick={() => setQty((prev) => prev + 1)}
                className="p-2 border rounded-lg hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>

            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className={`px-4 py-2 rounded-lg text-white ${
              type === "add"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {type === "add" ? "Add Stock" : "Remove Stock"}
          </button>
        </div>

      </div>
    </div>
  );
}