'use client';

import { UserProfile } from '../../../../types/profile';
import Avatar from '../../../../components/ui/Avatar';
import { Calendar, Mail, Phone, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface ProfileHeaderProps {
  profile: UserProfile;
  theme: any;
}

export default function ProfileHeader({ profile, theme }: ProfileHeaderProps) {
  const isMagikPro = theme.name === 'magikpro';
  const brandColor = isMagikPro ? 'blue' : 'emerald';
  const joinDate = format(new Date(profile.createdAt), 'MMMM yyyy');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Cover Image */}
      <div className={`h-32 bg-linear-to-r ${
        isMagikPro 
          ? 'from-blue-500 to-blue-600' 
          : 'from-emerald-500 to-emerald-600'
      }`} />
      
      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end -mt-12 mb-4">
          <Avatar
            src={profile.avatar}
            name={profile.name}
            size="xl"
            className="border-4 border-white shadow-lg"
          />
          <div className="mt-4 sm:mt-0 sm:ml-4 flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
            <p className="text-gray-500 flex items-center mt-1">
              <Mail size={14} className="mr-1" />
              {profile.email}
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              isMagikPro
                ? 'bg-blue-50 text-blue-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}>
              Member since {joinDate}
            </span>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
          {profile.phone && (
            <div className="flex items-center text-gray-600">
              <Phone size={18} className="mr-2 text-gray-400" />
              <span>{profile.phone}</span>
            </div>
          )}
          {profile.dateOfBirth && (
            <div className="flex items-center text-gray-600">
              <Calendar size={18} className="mr-2 text-gray-400" />
              <span>{format(new Date(profile.dateOfBirth), 'MMMM dd, yyyy')}</span>
            </div>
          )}
          {profile.gender && (
            <div className="flex items-center text-gray-600">
              <MapPin size={18} className="mr-2 text-gray-400" />
              <span className="capitalize">{profile.gender}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}