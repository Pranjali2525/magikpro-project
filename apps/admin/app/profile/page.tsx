"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Layout from "@/layouts/Layout";
import { useAuth } from "../contexts/AuthContext";

function ProfileContent() {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Profile Settings</h1>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="bg-linear-to-r from-blue-500 to-blue-600 px-6 py-8">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-2xl font-bold text-blue-600">
                {user?.name?.split(" ").map((n : any) => n[0]).join("").toUpperCase()}
              </div>
              <div className="text-white">
                <h2 className="text-2xl font-semibold">{user?.name}</h2>
                <p className="text-blue-100">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-lg font-medium mb-4">Account Information</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Full Name</label>
                  <div className="p-3 bg-gray-50 rounded border">
                    <p className="font-medium">{user?.name}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email Address</label>
                  <div className="p-3 bg-gray-50 rounded border">
                    <p className="font-medium">{user?.email}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Role</label>
                  <div className="p-3 bg-gray-50 rounded border">
                    <p className="font-medium capitalize">{user?.role}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">User ID</label>
                  <div className="p-3 bg-gray-50 rounded border">
                    <p className="font-medium text-sm">{user?.id}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}


export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}