'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Address, AddressFormData, AddressType } from '../../../../types/address';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Home, Briefcase, MapPin } from 'lucide-react';
import Input from '../../../../components/ui/Input';
import Button from '../../../../components/ui/Button';


const addressSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  addressLine1: z.string().min(5, 'Address must be at least 5 characters').max(200, 'Address too long'),
  addressLine2: z.string().optional(),
  landmark: z.string().optional(), 
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Please enter a valid 6-digit pincode'),
  country: z.string().optional(), 
  type: z.enum(['home', 'office', 'other'] as const),
  isDefault: z.boolean().optional(), 
});

export type AddressFormDataFromSchema = z.infer<typeof addressSchema>;

interface AddressFormModalProps{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AddressFormData) => Promise<void>;
  address?: Address | null;
  theme: any;
}

export default function AddressFormModal({
  isOpen,
  onClose,
  onSubmit,
  address,
  theme
}: AddressFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isMagikPro = theme.name === 'magikpro';
  const brandColor = isMagikPro ? 'blue' : 'emerald';

  const { register, handleSubmit, reset, formState: { errors }, setValue, watch } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      landmark: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
      type: 'home',
      isDefault: false,
    },
  });

  const selectedType = watch('type');

  useEffect(() => {
    if (address) {
      reset({
        name: address.name,
        phone: address.phone,
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2 || '',
        landmark: address.landmark || '',
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        country: address.country ?? 'India',
        type: address.type,
        isDefault: address.isDefault || false,
      });
    } else {
      reset({
        name: '',
        phone: '',
        addressLine1: '',
        addressLine2: '',
        landmark: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
        type: 'home',
        isDefault: false,
      });
    }
  }, [address, reset]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleFormSubmit = async (data: AddressFormData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await onSubmit(data);
      reset();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save address');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
        <div className="flex items-center justify-center min-h-screen px-4 py-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="presentation"
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: 'spring', damping: 20, stiffness: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto focus:outline-none"
          >
            {/* Header */}
            <div className={`sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10 ${
                isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
              }`}>
              <h2 className="text-xl font-semibold text-gray-900">
                {address ? 'Edit Address' : 'Add New Address'}
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/50 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-6">
              {error &&(
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    {...register('name')}
                    error={errors.name?.message}
                    placeholder="Recipient name"
                  />
                  <Input
                    label="Phone Number"
                    {...register('phone')}
                    error={errors.phone?.message}
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Address Details
                </h3>
                <Input
                  label="Address Line 1"
                  {...register('addressLine1')}
                  error={errors.addressLine1?.message}
                  placeholder="House/Flat No., Building Name"
                />
                <Input
                  label="Address Line 2 (Optional)"
                  {...register('addressLine2')}
                  error={errors.addressLine2?.message}
                  placeholder="Area, Colony, Street"
                />
                <Input
                  label="Landmark (Optional)"
                  {...register('landmark')}
                  error={errors.landmark?.message}
                  placeholder="Nearby landmark"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    {...register('city')}
                    error={errors.city?.message}
                    placeholder="City"
                  />
                  <Input
                    label="State"
                    {...register('state')}
                    error={errors.state?.message}
                    placeholder="State"
                  />
                  <Input
                    label="Pincode"
                    {...register('pincode')}
                    error={errors.pincode?.message}
                    placeholder="6-digit pincode"
                  />
                </div>

                <Input
                  label="Country"
                  {...register('country')}
                  error={errors.country?.message}
                />
              </div>

              {/* Address Type */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Address Type
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setValue('type', 'home')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                        selectedType === 'home'
                          ? `border-${brandColor}-500 bg-${brandColor}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <Home className={`mx-auto mb-2 ${
                        selectedType === 'home' ? `text-${brandColor}-600` : 'text-gray-400'
                      }`} size={24} />
                    <span className={`text-sm font-medium ${
                        selectedType === 'home' ? `text-${brandColor}-600` : 'text-gray-600'
                      }`}>Home</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValue('type', 'office')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                        selectedType === 'office'
                          ? `border-${brandColor}-500 bg-${brandColor}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <Briefcase className={`mx-auto mb-2 ${
                        selectedType === 'office' ? `text-${brandColor}-600` : 'text-gray-400'
                      }`} size={24} />
                    <span className={`text-sm font-medium ${
                        selectedType === 'office' ? `text-${brandColor}-600` : 'text-gray-600'
                      }`}>Office</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValue('type', 'other')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                        selectedType === 'other'
                          ? `border-${brandColor}-500 bg-${brandColor}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <MapPin className={`mx-auto mb-2 ${
                        selectedType === 'other' ? `text-${brandColor}-600` : 'text-gray-400'
                      }`} size={24} />
                    <span className={`text-sm font-medium ${
                        selectedType === 'other' ? `text-${brandColor}-600` : 'text-gray-600'
                    }`}>Other</span>
                  </button>
                </div>
              </div>

              {/* Set as Default */}
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  {...register('isDefault')}
                  id="isDefault"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="isDefault" className="text-sm text-gray-700">
                  Set as default address
                </label>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                  className={isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}
                >
                  {address ? 'Update Address' : 'Save Address'}
                </Button >
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}