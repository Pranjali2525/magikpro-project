// components/dashboard/RecentUsers.tsx
"use client";

import { RecentUser } from "@/types/dashboard.types";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import UserViewModal from "../users/UserViewModal";
import { userService } from "@/services/user.service";
import { User } from "@/types/user.types";
import { 
  Users, 
  Mail, 
  Calendar, 
  ArrowUpRight, 
  CheckCircle2, 
  XCircle,
  ChevronRight,
  Copy
} from "lucide-react";

interface RecentUsersProps {
  users: RecentUser[];
}

export default function RecentUsers({ users }: RecentUsersProps) {
  const router = useRouter();
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleCopy = (e: React.MouseEvent, email: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleUserClick = async (user: RecentUser) => {
    try {
      const response = await userService.getUser(user._id);
      if (response.success && response.data) {
        setSelectedUser(response.data);
        setIsViewModalOpen(true);
      } else if (response.success && response.user) {
        // fallback if API returns `user` key for this endpoint
        setSelectedUser(response.user);
        setIsViewModalOpen(true);
      } else {
        throw new Error(response.message || "User not found");
      }
    } catch (error) {
      console.error("Failed to fetch user details:", error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
            <Users size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Recent Users</h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">Newest members joined</p>
          </div>
        </div>
        <button
          onClick={() => router.push("/users")}
          className="group flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 font-semibold transition-all px-3 py-1.5 rounded-lg hover:bg-indigo-50"
        >
          View All
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="flex-1 space-y-3">
        {users.map((user, index) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            key={user._id}
            onClick={() => handleUserClick(user)}
            className="group relative flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-200">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-gray-100">
                  {user.isActive ? (
                    <CheckCircle2 size={14} className="text-emerald-500 fill-emerald-50" />
                  ) : (
                    <XCircle size={14} className="text-gray-400 fill-gray-50" />
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-gray-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors group-hover:underline decoration-indigo-200 underline-offset-2">{user.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <Mail size={12} className="text-gray-400" />
                  {user.email}
                  <button
                    onClick={(e) => handleCopy(e, user.email)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-indigo-600 p-0.5 rounded-md"
                    title="Copy Email"
                  >
                    {copiedEmail === user.email ? (
                      <CheckCircle2 size={12} className="text-emerald-500" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right flex flex-col items-end gap-1.5">
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                  user.brand === 'magikpro' 
                    ? 'bg-blue-50 text-blue-700 border-blue-200' 
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}>
                  {user.brand}
                </span>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
                  <Calendar size={10} />
                  Joined {formatDate(user.createdAt)}
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-gray-50 hidden sm:flex items-center justify-center text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                <ChevronRight size={16} strokeWidth={2.5} />
              </div>
            </div>
          </motion.div>
        ))}

        {users.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-300 mb-3 shadow-sm border border-gray-100">
              <Users size={24} />
            </div>
            <p className="text-gray-900 font-medium">No recent users</p>
          </div>
        )}
      </div>

      <UserViewModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        user={selectedUser}
      />
    </div>
  );
}