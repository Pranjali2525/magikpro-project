// components/promos/AnnouncementsList.tsx
"use client";

import { Announcement } from '@/types/promo.types';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Power, Edit2, Trash2, Calendar, Link as LinkIcon, Plus, Megaphone, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import AnnouncementModal from "./AnnouncementModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface AnnouncementsListProps {
  announcements: Announcement[];
  onToggle: (id: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onEdit: (announcement: Announcement) => void;
  onCreate: () => void;
}

export default function AnnouncementsList({
  announcements,
  onToggle,
  onDelete,
  onEdit,
  onCreate
}: AnnouncementsListProps) {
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (isActive: boolean) => {
    const styles = isActive
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles}`}>
        {isActive ? 'Active' : 'Inactive'}
      </span>
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-linear-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-800/50">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-blue-500" />
              Announcements
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your website's top banner alerts</p>
          </div>
          <button
            onClick={onCreate}
            className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 shadow-lg shadow-blue-200 dark:shadow-blue-900/20 hover:shadow-blue-300 dark:hover:shadow-blue-900/40"
          >
            <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-200" />
            <span>Create New</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Message Preview</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Schedule</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              <AnimatePresence>
                {announcements.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                          <AlertCircle className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-lg font-medium text-slate-600 dark:text-slate-300">No announcements yet</p>
                        <p className="text-sm mt-1 max-w-xs mx-auto">Create your first announcement to display important messages on your site.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  announcements.map((item, index) => (
                    <motion.tr
                      key={item._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
                    >
                      <td className="px-6 py-4 max-w-md w-full">
                        <div className="flex flex-col gap-2 w-full">
                          <div
                            className="h-10 w-full rounded-lg overflow-hidden relative flex items-center shadow-sm border border-slate-200 dark:border-slate-700 select-none ring-1 ring-black/5"
                            style={{ backgroundColor: item.backgroundColor, color: item.textColor }}
                          >
                            <div className="w-full min-w-0">
                              {item.isMarquee ? (
                                <div className="flex animate-marquee whitespace-nowrap pl-4 w-max">
                                  {[1, 2, 3, 4].map(i => (
                                    <span key={i} className="mx-4 font-medium text-sm">{item.message}</span>
                                  ))}
                                </div>
                              ) : (
                                <div className="w-full text-center font-medium text-sm px-4 truncate">
                                  {item.message}
                                </div>
                              )}
                            </div>
                          </div>
                          {item.link && (
                            <div className="flex items-center gap-2 pl-1">
                              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Link</span>
                              <a href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors text-xs truncate max-w-50">
                                <LinkIcon className="w-3 h-3" />
                                <span className="truncate">{item.link}</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex flex-col gap-1">
                          {item.startDate ? (
                            <>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                <span>{formatDate(item.startDate)}</span>
                              </div>
                              {item.endDate && (
                                <div className="flex items-center gap-2 text-slate-400">
                                  <ArrowRight className="w-3.5 h-3.5" />
                                  <span>{formatDate(item.endDate)}</span>
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 w-fit px-2 py-1 rounded-md text-xs font-medium">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Always active</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {getStatusBadge(item.isActive)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleStatusToggleClick(item._id, item.message, item.isActive)}
                            className={`p-2 rounded-lg transition-all duration-200 ${item.isActive
                                ? 'text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:scale-105 active:scale-95'
                                : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:scale-105 active:scale-95'
                              }`}
                            title={item.isActive ? 'Deactivate' : 'Activate'}
                          >
                            <Power className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onEdit(item)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(item._id, item.message)}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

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

      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0%); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
          display: flex;
        }
        tr:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}