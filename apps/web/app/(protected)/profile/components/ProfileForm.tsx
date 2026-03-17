'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserProfile } from '../../../../types/profile';
import { useProfile } from '../../../../lib/hooks/useProfile';
import Input from '../../../../components/ui/Input';
import Button from '../../../../components/ui/Button';
import Card, { CardBody, CardHeader, CardFooter } from '../../../../components/ui/Card';
import { User, Phone, Calendar, CheckCircle2, XCircle } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  phone: z
    .string()
    .regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number')
    .optional()
    .or(z.literal('')),
  gender: z.enum(['male', 'female', 'other']).optional(),
  dateOfBirth: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  profile: UserProfile;
  theme: any;
  onUpdate: () => void;
}

export default function ProfileForm({ profile, theme, onUpdate }: ProfileFormProps) {
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { updateProfile, isUpdating } = useProfile();
  const isMagikPro = theme.name === 'magikpro';

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profile.name,
      phone: profile.phone || '',
      gender: profile.gender || undefined,
      dateOfBirth: profile.dateOfBirth
        ? new Date(profile.dateOfBirth).toISOString().split('T')[0]
        : '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    const result = await updateProfile(data);
    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      onUpdate();
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const btnClass = isMagikPro
    ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
    : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500';

  return (
    <Card className="shadow-sm border border-gray-100 rounded-2xl overflow-hidden">
      <CardHeader className="border-b border-gray-100 bg-gray-50/60 px-6 py-4">
        <h2 className="text-base font-semibold text-gray-900">Personal Information</h2>
        <p className="text-xs text-gray-400 mt-0.5">Keep your details up to date</p>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardBody className="space-y-5 px-6 py-6">
          {/* Status banner */}
          {message && (
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${message.type === 'success'
                  ? 'bg-green-50 text-green-700 border border-green-100'
                  : 'bg-red-50 text-red-700 border border-red-100'
                }`}
            >
              {message.type === 'success' ? (
                <CheckCircle2 size={16} className="flex-shrink-0" />
              ) : (
                <XCircle size={16} className="flex-shrink-0" />
              )}
              {message.text}
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400">
              Full Name
            </label>
            <Input
              {...register('name')}
              error={errors.name?.message}
              icon={<User size={16} className="text-gray-400" />}
              placeholder="Your full name"
            />
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400">
              Phone Number
            </label>
            <Input
              {...register('phone')}
              error={errors.phone?.message}
              icon={<Phone size={16} className="text-gray-400" />}
              placeholder="10-digit mobile number"
            />
          </div>

          {/* Gender + DOB */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400">
                Gender
              </label>
              <select
                {...register('gender')}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-blue-200 focus:border-blue-400 transition-colors"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p className="text-xs text-red-500">{errors.gender.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400">
                Date of Birth
              </label>
              <Input
                type="date"
                {...register('dateOfBirth')}
                error={errors.dateOfBirth?.message}
                icon={<Calendar size={16} className="text-gray-400" />}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </CardBody>

        <CardFooter className="flex items-center justify-between px-6 py-4 bg-gray-50/60 border-t border-gray-100">
          <p className="text-xs text-gray-400">All fields are optional except name</p>
          <Button
            type="submit"
            variant="primary"
            isLoading={isUpdating}
            className={`${btnClass} text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-all`}
          >
            Save Changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}