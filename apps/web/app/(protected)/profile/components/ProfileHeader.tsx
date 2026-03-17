'use client';

import { UserProfile } from '../../../../types/profile';
import { Calendar, Mail, Phone, ShieldCheck, User } from 'lucide-react';
import { format } from 'date-fns';

interface ProfileHeaderProps {
  profile: UserProfile;
  theme: any;
}

export default function ProfileHeader({ profile, theme }: ProfileHeaderProps) {
  const isMagikPro = theme.name === 'magikpro';
  const joinDate = format(new Date(profile.createdAt), 'MMMM yyyy');

  const accentColor = isMagikPro ? '#2563EB' : '#059669';
  const badgeBg = isMagikPro
    ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
    : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100';
  const roleBg = isMagikPro ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 pt-6 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

          <div className="flex items-start gap-4">
            <div
              className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-xl bg-gray-50 flex-shrink-0`}
            >
              <User size={18} className="text-gray-400" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                  {profile.name}
                </h1>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${badgeBg}`}>
                  <ShieldCheck size={10} />
                  Verified
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1 font-medium">
                Member since {joinDate}
              </p>
            </div>
          </div>

          <span className={`self-start inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest ${roleBg}`}>
            {profile.role}
          </span>
        </div>
      </div>

      <div className="h-px bg-gray-100 mx-6" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-6 py-5">
        <InfoChip icon={<Mail size={13} />} label="Email" value={profile.email} accentColor={accentColor} />
        {profile.phone && (
          <InfoChip icon={<Phone size={13} />} label="Phone" value={profile.phone} accentColor={accentColor} />
        )}
        {profile.dateOfBirth && (
          <InfoChip
            icon={<Calendar size={13} />}
            label="Birthday"
            value={format(new Date(profile.dateOfBirth), 'MMM dd, yyyy')}
            accentColor={accentColor}
          />
        )}
      </div>
    </div>
  );
}

function InfoChip({
  icon, label, value, accentColor,
}: {
  icon: React.ReactNode; label: string; value: string; accentColor: string;
}) {
  return (
    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
      <span style={{ color: accentColor }} className="flex-shrink-0 opacity-80">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">{label}</p>
        <p className="text-sm text-gray-800 font-semibold truncate">{value}</p>
      </div>
    </div>
  );
}