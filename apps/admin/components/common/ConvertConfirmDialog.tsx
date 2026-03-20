"use client";

import { X } from "lucide-react";

interface ConvertConfirmDialogProps {
  isOpen: boolean;
  leadName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConvertConfirmDialog({
  isOpen,
  leadName,
  onConfirm,
  onCancel,
}: ConvertConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-100 rounded-xl shadow-lg">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">Convert to Customer</h2>
          <X className="cursor-pointer" onClick={onCancel} />
        </div>

        <div className="p-4">
          <p className="text-gray-600">
            Are you sure you want to convert <span className="font-semibold">{leadName}</span> to a customer?
          </p>
          <p className="text-green-600 text-sm mt-2">
            This will create a customer account for this lead.
          </p>
        </div>

        <div className="flex justify-end gap-3 p-4 border-t">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Convert
          </button>
        </div>
      </div>
    </div>
  );
}