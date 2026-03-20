// components/promos/AnnouncementsList.tsx
"use client";

import { Announcement } from "@/types/promo.types";
import { useState } from "react";
import AnnouncementModal from "./AnnouncementModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface AnnouncementsListProps {
  announcements: Announcement[];
  onToggle: (id: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onEdit: (announcement: Announcement) => void;
  onCreate: () => void;
  onReorder: (items: { id: string; order: number }[]) => Promise<boolean>;
}

export default function AnnouncementsList({ 
  announcements, 
  onToggle, 
  onDelete, 
  onEdit,
  onCreate,
  onReorder
}: AnnouncementsListProps) {
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    announcementId: string;
    announcementMessage: string;
  }>({
    isOpen: false,
    announcementId: '',
    announcementMessage: ''
  });

  const [statusConfirm, setStatusConfirm] = useState<{
    isOpen: boolean;
    announcementId: string;
    announcementMessage: string;
    currentStatus: boolean;
  }>({
    isOpen: false,
    announcementId: '',
    announcementMessage: '',
    currentStatus: false
  });

  // const handleDelete = async (id: string, message: string) => {
  //   if (confirm(`Are you sure you want to delete this announcement?`)) {
  //     await onDelete(id);
  //   }
  // };

   const handleDeleteClick = (id: string, message: string) => {
    setDeleteConfirm({
      isOpen: true,
      announcementId: id,
      announcementMessage: message
    });
  };

  const handleConfirmDelete = async () => {
    await onDelete(deleteConfirm.announcementId);
    setDeleteConfirm({ isOpen: false, announcementId: '', announcementMessage: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, announcementId: '', announcementMessage: '' });
  };

  const handleStatusToggleClick = (id: string, message: string, currentStatus: boolean) => {
    setStatusConfirm({
      isOpen: true,
      announcementId: id,
      announcementMessage: message,
      currentStatus
    });
  };

  const handleConfirmStatusToggle = async () => {
    await onToggle(statusConfirm.announcementId);
    setStatusConfirm({ isOpen: false, announcementId: '', announcementMessage: '', currentStatus: false });
  };

  const handleCancelStatusToggle = () => {
    setStatusConfirm({ isOpen: false, announcementId: '', announcementMessage: '', currentStatus: false });
  };

  const handleDragStart = (index: number) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const newAnnouncements = [...announcements];
    const [dragged] = newAnnouncements.splice(draggedItem, 1);
    newAnnouncements.splice(index, 0, dragged);
    
    // Update order numbers
    const reorderData = newAnnouncements.map((item, idx) => ({
      id: item._id,
      order: idx
    }));
    
    onReorder(reorderData);
    setDraggedItem(index);
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-lg font-semibold">Announcements</h2>
        <button
          onClick={onCreate}
          className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Announcement</span>
        </button>
      </div>

      <div className="p-4 space-y-3">
        {announcements.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No announcements yet. Click "Add Announcement" to create one.
          </div>
        ) : (
          announcements.map((item, index) => (
            <div
              key={item._id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              className="border rounded-lg p-4 hover:shadow-md transition cursor-move"
              style={{
                borderLeftWidth: '4px',
                borderLeftColor: item.backgroundColor
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm font-medium text-gray-500">Order: {item.displayOrder}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      item.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                    {item.isMarquee && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Marquee
                      </span>
                    )}
                  </div>
                  
                  <div 
                    className="p-3 rounded-lg mb-2"
                    style={{ 
                      backgroundColor: item.backgroundColor,
                      color: item.textColor
                    }}
                  >
                    {item.message}
                  </div>
                  
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" 
                       className="text-xs text-blue-600 hover:underline">
                      Link: {item.link}
                    </a>
                  )}
                  
                  {item.startDate && (
                    <div className="text-xs text-gray-500 mt-1">
                      Schedule: {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate || '').toLocaleDateString()}
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleStatusToggleClick(item._id, item.message, item.isActive)}
                    className={`p-1.5 rounded ${
                      item.isActive 
                        ? 'text-yellow-600 hover:bg-yellow-50' 
                        : 'text-green-600 hover:bg-green-50'
                    }`}
                    title={item.isActive ? 'Deactivate' : 'Activate'}
                  >
                    {item.isActive ? (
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
                    onClick={() => onEdit(item)}
                    className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded"
                    title="Edit"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDeleteClick(item._id, item.message)}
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
          ))
        )}
      </div>
    </div>

    <ConfirmDialog
        isOpen={statusConfirm.isOpen}
        title={statusConfirm.currentStatus ? "Deactivate Announcement" : "Activate Announcement"}
        message={`Are you sure you want to ${statusConfirm.currentStatus ? 'deactivate' : 'activate'} this announcement?`}
        onConfirm={handleConfirmStatusToggle}
        onCancel={handleCancelStatusToggle}
        confirmText={statusConfirm.currentStatus ? "Deactivate" : "Activate"}
        confirmButtonColor={statusConfirm.currentStatus ? "bg-orange-600" : "bg-green-600"}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Announcement"
        message={`Are you sure you want to delete this announcement?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Delete"
        confirmButtonColor="bg-red-600"
      />

    </>
  );
}