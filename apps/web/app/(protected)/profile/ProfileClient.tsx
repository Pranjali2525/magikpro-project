'use client';

import { useState } from 'react';
import { useProfile } from '../../../lib/hooks/useProfile';
import ProfileHeader from './components/ProfileHeader';
import ProfileForm from './components/ProfileForm';
import ChangePasswordModal from './components/ChangePasswordModal';
import ActivitySummary from './components/ActivitySummary';
import Button from '../../../components/ui/Button';
import Card, { CardBody } from '../../../components/ui/Card';
import { Key, RefreshCw, AlertCircle, ChevronRight } from 'lucide-react';

interface ProfileClientProps {
  theme: any;
  brand: string;
}

export default function ProfileClient({ theme, brand }: ProfileClientProps) {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const { profile, isLoading, error, refreshProfile } = useProfile();
  const isMagikPro = theme.name === 'magikpro';

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div
          className={`animate-spin rounded-full h-10 w-10 border-[3px] border-t-transparent ${isMagikPro ? 'border-blue-600' : 'border-emerald-600'
            }`}
        />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center max-w-sm w-full">
          <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-red-500" size={24} />
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-1">Couldn't load profile</h3>
          <p className="text-sm text-gray-400 mb-6">{error || 'Something went wrong. Please try again.'}</p>
          <Button onClick={refreshProfile} variant="primary" className="w-full justify-center">
            <RefreshCw size={15} className="mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Account</h1>
          <p className="text-sm text-gray-400 mt-1">Manage your profile and account preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left (main) */}
          <div className="lg:col-span-2 space-y-6">
            <ProfileHeader profile={profile} theme={theme} />
            <ProfileForm profile={profile} theme={theme} onUpdate={refreshProfile} />
          </div>

          {/* Right (sidebar) */}
          <div className="space-y-6">
            <ActivitySummary theme={theme} />

            {/* Account Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900">Account Settings</h3>
              </div>
              <div className="divide-y divide-gray-100">
                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Key size={15} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                    <span className="font-medium">Change Password</span>
                  </div>
                  <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                </button>
              </div>
            </div>

            {/* Account Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900">Account Details</h3>
              </div>
              <div className="px-5 py-4 space-y-3">
                {[
                  { label: 'Member since', value: new Date(profile.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) },
                  { label: 'Account type', value: profile.role },
                  { label: 'Brand', value: profile.brand },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">{label}</span>
                    <span className="text-xs text-gray-700 font-semibold capitalize">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        theme={theme}
      />
    </div>
  );
}