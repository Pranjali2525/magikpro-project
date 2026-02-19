// components/dashboard/RecentUsers.tsx
"use client";

import { RecentUser } from "@/types/dashboard.types";
import { useRouter } from "next/navigation";

interface RecentUsersProps {
  users: RecentUser[];
}

export default function RecentUsers({ users }: RecentUsersProps) {
  const router = useRouter();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Recent Users</h2>
        <button
          onClick={() => router.push("/users")}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          View All
        </button>
      </div>

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user._id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            // onClick={() => router.push(`/users/${user._id}`)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">{formatDate(user.createdAt)}</p>
                <div className="flex items-center mt-1">
                  <span className={`w-2 h-2 rounded-full mr-1 ${user.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                  <span className="text-xs text-gray-500">{user.isActive ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
              <div className={`text-xs px-2 py-1 rounded-full ${user.brand === 'magikpro' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                {user.brand}
              </div>
            </div>
          </div>
        ))}

        {users.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No recent users
          </div>
        )}
      </div>
    </div>
  );
}