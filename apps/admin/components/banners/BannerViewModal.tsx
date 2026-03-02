// components/banners/BannerViewModal.tsx
"use client";

import { Banner } from "@/types/banner.types";
import { useState } from "react";

interface BannerViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  banner: Banner | null;
}

export default function BannerViewModal({ isOpen, onClose, banner }: BannerViewModalProps) {
  const [selectedImage, setSelectedImage] = useState<'desktop' | 'mobile'>('desktop');

  if (!isOpen || !banner) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl">
          {/* Header */}
          <div className="sticky top-0 bg-white flex items-center justify-between p-4 border-b">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Banner Details</h2>
              <p className="text-sm text-gray-500">Created: {formatDate(banner.createdAt)}</p>
            </div>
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
          <div className="p-6 space-y-6">
            {/* Image Preview */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">Preview</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedImage('desktop')}
                    className={`px-3 py-1 text-sm rounded-lg ${
                      selectedImage === 'desktop' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    Desktop
                  </button>
                  <button
                    onClick={() => setSelectedImage('mobile')}
                    className={`px-3 py-1 text-sm rounded-lg ${
                      selectedImage === 'mobile' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700'
                    }`}
                    disabled={!banner.mobileImage}
                  >
                    Mobile
                  </button>
                </div>
              </div>
              <div className="bg-gray-100 rounded-lg overflow-hidden border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage === 'desktop' ? banner.image : (banner.mobileImage || banner.image)}
                  alt={banner.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Title</p>
                <p className="font-medium">{banner.title}</p>
              </div>

              {banner.subtitle && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Subtitle</p>
                  <p className="font-medium">{banner.subtitle}</p>
                </div>
              )}

              {banner.description && (
                <div className="bg-gray-50 p-4 rounded-lg md:col-span-2">
                  <p className="text-sm text-gray-600 mb-1">Description</p>
                  <p className="font-medium">{banner.description}</p>
                </div>
              )}

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Brand</p>
                <p className="font-medium flex items-center">
                  {banner.brandId?.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={banner.brandId.logo} 
                      alt={banner.brandId.name}
                      className="w-5 h-5 rounded-full mr-2"
                    />
                  )}
                  {banner.brandId?.name}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className={`font-medium ${banner.active ? 'text-green-600' : 'text-gray-600'}`}>
                  {banner.active ? 'Active' : 'Inactive'}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Display Order</p>
                <p className="font-medium">#{banner.order + 1}</p>
              </div>

              {banner.link && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Link URL</p>
                  <p className="font-medium text-blue-600 break-all">{banner.link}</p>
                </div>
              )}

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Button</p>
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-6 h-6 rounded-full border"
                    style={{ backgroundColor: banner.buttonColor }}
                  ></div>
                  <span className="font-medium">{banner.buttonText}</span>
                </div>
              </div>
            </div>

            {/* Meta Information */}
            <div className="border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-500">
                <p>ID: {banner._id}</p>
                <p>Last Updated: {formatDate(banner.updatedAt)}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white flex justify-end p-4 border-t">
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