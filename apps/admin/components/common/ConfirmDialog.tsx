"use client";

import { X } from "lucide-react";

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel
}: any) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white w-100 rounded-xl shadow-lg">

        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">{title}</h2>
          <X className="cursor-pointer" onClick={onCancel} />
        </div>

        {/* BODY */}
        <div className="p-4">
          <p className="text-gray-600">{message}</p>
          <p className="text-red-500 text-sm mt-2">
            This action cannot be undone.
          </p>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 p-4 border-t">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}