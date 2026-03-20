// components/promos/AnnouncementsList.tsx
"use client";

import { Announcement } from "@/types/promo.types";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, Power, Edit2, Trash2, Calendar, Link as LinkIcon } from "lucide-react";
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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0%); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
          display: flex;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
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
        <AnimatePresence mode='popLayout'>
        {announcements.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No announcements yet. Click "Add Announcement" to create one.
          </div>
        )}
        {announcements.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={item._id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              className="group/card border rounded-xl p-0 hover:shadow-lg transition-all duration-200 bg-white overflow-hidden cursor-move relative"
            >
              {/* Visual Preview Bar */}
              <div 
                className="h-12 w-full flex items-center overflow-hidden relative group"
                style={{ 
                  backgroundColor: item.backgroundColor,
                  color: item.textColor
                }}
              >
                 <div className="absolute left-0 top-0 bottom-0 w-8 bg-black/10 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                    <GripVertical className="w-4 h-4 text-white/70" />
                 </div>

                 {item.isMarquee ? (
                    <div className="flex animate-marquee whitespace-nowrap pl-8">
                      {[1, 2, 3, 4].map(i => (
                        <span key={i} className="mx-8 font-medium text-sm">{item.message}</span>
                      ))}
                    </div>
                 ) : (
                    <div className="w-full text-center font-medium text-sm px-8 truncate">
                      {item.message}
                    </div>
                 )}
              </div>

              <div className="p-3 flex items-center justify-between bg-gray-50/50">
                <div className="flex items-center gap-4 text-sm">
                   <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${item.isActive ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <span className="text-gray-600 font-medium">{item.isActive ? 'Active' : 'Inactive'}</span>
                   </div>
                   
                   {item.startDate && (
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-xs">
                          {new Date(item.startDate).toLocaleDateString()}
                          {item.endDate ? ` - ${new Date(item.endDate).toLocaleDateString()}` : ''}
                        </span>
                      </div>
                   )}

                   {item.link && (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 hover:underline">
                         <LinkIcon className="w-3.5 h-3.5" />
                         <span className="text-xs max-w-[150px] truncate">{item.link}</span>
                      </a>
                   )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onToggle(item._id)}
                    className={`p-2 rounded-lg transition-colors ${
                    onClick={() => handleStatusToggleClick(item._id, item.message, item.isActive)}
                    className={`p-1.5 rounded ${
                      item.isActive 
                        ? 'text-green-600 hover:bg-green-100' 
                        : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                    }`}
                    title={item.isActive ? 'Deactivate' : 'Activate'}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onEdit(item)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item._id, item.message)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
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