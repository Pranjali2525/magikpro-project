'use client';

import { useAuth } from '../../../lib/context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-lg">Welcome, {user?.name}!</p>
          <p className="text-gray-600">Email: {user?.email}</p>
          <p className="text-gray-600">Brand: {user?.brand}</p>
        </div>
      </div>
    </div>
  );
}