"use client";

import { Brand } from "@/types/brand.types";

interface BrandDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: Brand | null;
}

export default function BrandDetailsModal({ isOpen, onClose, brand }: BrandDetailsModalProps) {
  if (!isOpen || !brand) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Brand Details</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center mb-6">
              {brand.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-20 h-20 rounded-lg object-cover mr-4"
                />
              ) : (
                <div className="w-20 h-20 rounded-lg bg-gray-200 flex items-center justify-center mr-4">
                  <span className="text-gray-500 text-2xl font-bold">
                    {brand.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{brand.name}</h3>
                <p className="text-gray-600">{brand.domain}</p>
                <p className="text-sm text-gray-500">Slug: {brand.slug}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Contact Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Information
                </h4>
                <div className="space-y-2">
                  <p><span className="text-gray-600">Email:</span> {brand.email || "—"}</p>
                  <p><span className="text-gray-600">Phone:</span> {brand.phone || "—"}</p>
                  <p><span className="text-gray-600">Address:</span> {brand.address || "—"}</p>
                </div>
              </div>

              {/* Brand Colors */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Brand Colors
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="text-gray-600 w-24">Primary:</span>
                    <div
                      className="w-6 h-6 rounded-full border mr-2"
                      style={{ backgroundColor: brand.primaryColor }}
                    />
                    <span className="text-sm">{brand.primaryColor}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 w-24">Secondary:</span>
                    <div
                      className="w-6 h-6 rounded-full border mr-2"
                      style={{ backgroundColor: brand.secondaryColor }}
                    />
                    <span className="text-sm">{brand.secondaryColor}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Meta Information */}
            <div className="mt-4 pt-4 border-t text-sm text-gray-500">
              <div className="flex justify-between">
                <span>Created: {new Date(brand.createdAt).toLocaleString()}</span>
                <span>Last Updated: {new Date(brand.updatedAt).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end p-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}