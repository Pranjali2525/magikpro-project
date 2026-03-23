"use client";

import { Category } from "@/types/category.types";
import { Brand } from "@/types/brand.types";
import { useState } from 'react';
import { Plus, Tag, Edit2, Trash2 } from 'lucide-react';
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
          
          <button 
            onClick={() => onAdd(brand._id)}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:hover:text-blue-400 rounded-lg transition-colors"
            title="Add Category"
          >
            <Plus className="w-5 h-5" />
          </button>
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
            <Tag className="w-12 h-12 mx-auto text-gray-400 mb-3" strokeWidth={1.5} />
            <p className="text-gray-500 mb-4">No categories found</p>
            <button
              onClick={() => onAdd(brand._id)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
            >
              <Plus className="w-4 h-4 mr-1" />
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
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(category._id, category.name)}
                    className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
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