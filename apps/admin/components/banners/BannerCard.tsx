// components/banners/BannerCard.tsx
"use client";

import { Banner } from "@/types/banner.types";
import { useState } from "react";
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
    <>
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition group">
      {/* Drag Handle (for reordering) */}
      <div 
        {...dragHandleProps}
        className="h-8 bg-gray-50 border-b flex items-center justify-center cursor-move text-gray-400 hover:text-gray-600"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
        </svg>
      </div>

      {/* Banner Image */}
      <div 
        className="h-40 bg-gray-100 cursor-pointer relative group"
        onClick={() => onView(banner)}
      >
        {!imageError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-400">Image not available</span>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            banner.active 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {banner.active ? 'Active' : 'Inactive'}
          </span>
        </div>

        {/* Order Badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            #{banner.order + 1}
          </span>
        </div>
      </div>

      {/* Banner Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{banner.title}</h3>
        {banner.subtitle && (
          <p className="text-sm text-gray-600 mb-2 line-clamp-1">{banner.subtitle}</p>
        )}
        
        {/* Button Preview */}
        {banner.buttonText && (
          <div className="mt-3 mb-3">
            <button
              className="text-sm px-3 py-1 rounded-lg text-white"
              style={{ backgroundColor: banner.buttonColor || '#3B82F6' }}
            >
              {banner.buttonText}
            </button>
          </div>
        )}

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mt-2 pt-2 border-t">
          <span>Order: {banner.order}</span>
          <span>Updated: {formatDate(banner.updatedAt)}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-2 mt-3 pt-2 border-t">
          <button
            onClick={() => onToggleStatus(banner._id, banner.active)}
            className={`p-1.5 rounded transition ${
              banner.active 
                ? 'text-yellow-600 hover:bg-yellow-50' 
                : 'text-green-600 hover:bg-green-50'
            }`}
            title={banner.active ? 'Deactivate' : 'Activate'}
          >
            {banner.active ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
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