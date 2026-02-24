'use client';

import { useState } from 'react';
import { useProfile } from '../../../lib/hooks/useProfile';
import ProfileHeader from './components/ProfileHeader';
import ProfileForm from './components/ProfileForm';
import ChangePasswordModal from './components/ChangePasswordModal';
import ActivitySummary from './components/ActivitySummary';
import Button from '../../../components/ui/Button';
import Card, { CardBody } from '../../../components/ui/Card';
import { Key, RefreshCw, AlertCircle } from 'lucide-react';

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
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card>
            <CardBody className="text-center py-12">
              <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load profile</h3>
              <p className="text-gray-500 mb-4">{error || 'Something went wrong'}</p>
              <Button onClick={refreshProfile} variant="primary">
                <RefreshCw size={16} className="mr-2" />
                Try Again
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-500">Manage your personal information and account settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Header & Activity */}
          <div className="lg:col-span-2 space-y-8">
            <ProfileHeader profile={profile} theme={theme} />
            <ProfileForm profile={profile} theme={theme} onUpdate={refreshProfile} />
          </div>

          {/* Right Column - Activity & Actions */}
          <div className="space-y-6">
            <ActivitySummary theme={theme} />
            
            <Card>
              <CardBody>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setIsPasswordModalOpen(true)}
                    className="justify-center"
                  >
                    <Key size={16} className="mr-2" />
                    Change Password
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    className="justify-center text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                  >
                    Delete Account
                  </Button>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Account Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Member since</span>
                    <span className="text-gray-900 font-medium">
                      {new Date(profile.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Account type</span>
                    <span className="text-gray-900 font-medium capitalize">{profile.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Brand</span>
                    <span className="text-gray-900 font-medium capitalize">{profile.brand}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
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