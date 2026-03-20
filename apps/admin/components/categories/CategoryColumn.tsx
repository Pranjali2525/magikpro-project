"use client";

import { Category } from "@/types/category.types";
import { Brand } from "@/types/brand.types";
import { useState } from "react";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface CategoryColumnProps {
  brand: Brand;
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
  onAdd: (brandId: string) => void;
  loading?: boolean;
}

export default function CategoryColumn({ 
  brand, 
  categories, 
  onEdit, 
  onDelete, 
  onAdd,
  loading = false 
}: CategoryColumnProps) {
  
  // const handleDelete = (id: string, name: string) => {
  //   if (confirm(`Are you sure you want to delete "${name}"?`)) {
  //     onDelete(id);
  //   }
  // };

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    categoryId: string;
    categoryName: string;
  }>({
    isOpen: false,
    categoryId: '',
    categoryName: ''
  });


  const handleDeleteClick = (id: string, name: string) => {
    setDeleteConfirm({
      isOpen: true,
      categoryId: id,
      categoryName: name
    });
  };

  const handleConfirmDelete = () => {
    onDelete(deleteConfirm.categoryId);
    setDeleteConfirm({ isOpen: false, categoryId: '', categoryName: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, categoryId: '', categoryName: '' });
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Column Header */}
      <div className="bg-linear-to-r from-blue-500 to-blue-600 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {brand.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={brand.logo} 
                alt={brand.name}
                className="w-6 h-6 rounded-full bg-white"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold text-blue-600">
                {brand.name.charAt(0)}
              </div>
            )}
            <h2 className="text-lg font-semibold text-white">{brand.name}</h2>
          </div>
          <span className="bg-white text-blue-600 text-xs font-medium px-2 py-1 rounded-full">
            {categories.length} categories
          </span>
        </div>
      </div>

      {/* Categories List */}
      <div className="p-4">
        {loading ? (
          // Loading skeletons
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-gray-100 rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-8">
            <svg className="w-12 h-12 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <p className="text-gray-500 mb-4">No categories found</p>
            <button
              onClick={() => onAdd(brand._id)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add First Category
            </button>
          </div>
        ) : (
          <ul className="space-y-2">
            {categories.map((category) => (
              <li 
                key={category._id}
                className="group flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <span className="font-medium text-gray-800">{category.name}</span>
                <div className="flex items-center space-x-2 transition">
                  <button
                    onClick={() => onEdit(category)}
                    className="p-1 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded"
                    title="Edit"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDeleteClick(category._id, category.name)}
                    className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Add Category Button */}
        {/* {categories.length > 0 && (
          <button
            onClick={() => onAdd(brand._id)}
            className="mt-4 w-full flex items-center justify-center px-3 py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Category
          </button>
        )} */}
      </div>
    </div>

    <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteConfirm.categoryName}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}