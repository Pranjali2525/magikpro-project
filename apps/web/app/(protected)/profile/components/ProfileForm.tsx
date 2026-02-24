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
import { User, Phone, Calendar, Users, AlertCircle } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number').optional().or(z.literal('')),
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
      dateOfBirth: profile.dateOfBirth ? new Date(profile.dateOfBirth).toISOString().split('T')[0] : '',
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

  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg font-semibold text-gray-900">Edit Profile</h2>
        <p className="text-sm text-gray-500 mt-1">Update your personal information</p>
      </CardHeader>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardBody className="space-y-4">
          {message && (
            <div className={`p-3 rounded-lg flex items-center space-x-2 ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
            }`}>
              <AlertCircle size={18} />
              <span className="text-sm">{message.text}</span>
            </div>
          )}

          <Input
            label="Full Name"
            {...register('name')}
            error={errors.name?.message}
            icon={<User size={18} className="text-gray-400" />}
          />

          <Input
            label="Phone Number"
            {...register('phone')}
            error={errors.phone?.message}
            icon={<Phone size={18} className="text-gray-400" />}
            placeholder="10-digit mobile number"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select
                {...register('gender')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p className="text-sm text-red-500">{errors.gender.message}</p>
              )}
            </div>

            <Input
              label="Date of Birth"
              type="date"
              {...register('dateOfBirth')}
              error={errors.dateOfBirth?.message}
              icon={<Calendar size={18} className="text-gray-400" />}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        </CardBody>

        <CardFooter className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            isLoading={isUpdating}
            className={isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}
          >
            Save Changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}