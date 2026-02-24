'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProfile } from '../../../../lib/hooks/useProfile';
import Input from '../../../../components/ui/Input';
import Button from '../../../../components/ui/Button';
import { Lock, AlertCircle, Eye, EyeOff, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type PasswordFormData = z.infer<typeof passwordSchema>;

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: any;
}

export default function ChangePasswordModal({ isOpen, onClose, theme }: ChangePasswordModalProps) {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { changePassword, isChangingPassword } = useProfile();
  const isMagikPro = theme.name === 'magikpro';

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  // Prevent body scroll when modal is open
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

  const onSubmit = async (data: PasswordFormData) => {
    const result = await changePassword(data);
    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setTimeout(() => {
        setMessage(null);
        reset();
        onClose();
      }, 2000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleClose = () => {
    reset();
    setMessage(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-100 overflow-y-auto">
        {/* Backdrop - with immediate background color */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Modal Container - centered */}
        <div className="flex items-center justify-center min-h-screen px-4 py-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, delay: 0.05 }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className={`px-6 py-4 border-b border-gray-200 flex items-center justify-between ${
                isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
              }`}>
                <h3 className="text-lg font-semibold text-gray-900">Change Password</h3>
                <button
                  onClick={handleClose}
                  className="p-1 hover:bg-white/50 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-6">
                  Ensure your account is secure by using a strong password
                </p>

                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-4 p-3 rounded-lg flex items-center space-x-2 ${
                      message.type === 'success' 
                        ? 'bg-green-50 text-green-700 border border-green-200' 
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    <span className="text-sm">{message.text}</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="relative">
                    <Input
                      label="Current Password"
                      type={showPassword.current ? 'text' : 'password'}
                      {...register('currentPassword')}
                      error={errors.currentPassword?.message}
                      icon={<Lock size={18} className="text-gray-400" />}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('current')}
                      className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword.current ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <Input
                      label="New Password"
                      type={showPassword.new ? 'text' : 'password'}
                      {...register('newPassword')}
                      error={errors.newPassword?.message}
                      icon={<Lock size={18} className="text-gray-400" />}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('new')}
                      className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword.new ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <Input
                      label="Confirm New Password"
                      type={showPassword.confirm ? 'text' : 'password'}
                      {...register('confirmPassword')}
                      error={errors.confirmPassword?.message}
                      icon={<Lock size={18} className="text-gray-400" />}
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility('confirm')}
                      className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {/* Password strength indicator */}
                  <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <p className="font-medium mb-1">Password requirements:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>At least 6 characters long</li>
                      <li>Contains at least one letter</li>
                      <li>Contains at least one number</li>
                    </ul>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={isChangingPassword}
                      className={isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}
                    >
                      Change Password
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}