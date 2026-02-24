'use client';

import { useState, useEffect } from 'react';
import { UserProfile, UpdateProfileData, ChangePasswordData } from '../../types/profile';
import { profileApi } from '../../lib/api/profile';
import { useAuth } from '../../lib/context/AuthContext';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const { brand } = useAuth();

  // Fetch profile
  useEffect(() => {
    fetchProfile();
  }, [brand]);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await profileApi.getProfile(brand);
      setProfile(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  // Update profile
  const updateProfile = async (data: UpdateProfileData) => {
    try {
      setIsUpdating(true);
      setError(null);
      const updatedProfile = await profileApi.updateProfile(data, brand);
      setProfile(updatedProfile);
      return { success: true, message: 'Profile updated successfully' };
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
      return { success: false, message: err.message };
    } finally {
      setIsUpdating(false);
    }
  };

  // Change password
  const changePassword = async (data: ChangePasswordData) => {
    try {
      setIsChangingPassword(true);
      setError(null);
      const message = await profileApi.changePassword(data, brand);
      return { success: true, message };
    } catch (err: any) {
      setError(err.message || 'Failed to change password');
      return { success: false, message: err.message };
    } finally {
      setIsChangingPassword(false);
    }
  };

  return {
    profile,
    isLoading,
    error,
    isUpdating,
    isChangingPassword,
    updateProfile,
    changePassword,
    refreshProfile: fetchProfile,
  };
}