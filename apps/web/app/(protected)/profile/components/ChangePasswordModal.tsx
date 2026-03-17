'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProfile } from '../../../../lib/hooks/useProfile';
import Input from '../../../../components/ui/Input';
import Button from '../../../../components/ui/Button';
import { Lock, CheckCircle2, XCircle, Eye, EyeOff, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .regex(/^(?=.*[A-Za-z])(?=.*\d)/, 'Must contain at least one letter and one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type PasswordFormData = z.infer<typeof passwordSchema>;

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: any;
}

// Password requirement checker
function usePasswordStrength(password: string) {
  return {
    minLength: password.length >= 6,
    hasLetter: /[A-Za-z]/.test(password),
    hasNumber: /\d/.test(password),
  };
}

function Req({ met, label }: { met: boolean; label: string }) {
  return (
    <li className={`flex items-center gap-1.5 transition-colors ${met ? 'text-green-600' : 'text-gray-400'}`}>
      <CheckCircle2 size={11} className={met ? 'opacity-100' : 'opacity-30'} />
      <span>{label}</span>
    </li>
  );
}

export default function ChangePasswordModal({ isOpen, onClose, theme }: ChangePasswordModalProps) {
  const [showPassword, setShowPassword] = useState({ current: false, new: false, confirm: false });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { changePassword, isChangingPassword } = useProfile();
  const isMagikPro = theme.name === 'magikpro';

  const btnClass = isMagikPro
    ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
    : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500';
  const iconBg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const iconColor = isMagikPro ? 'text-blue-600' : 'text-emerald-600';

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const newPasswordValue = watch('newPassword', '');
  const strength = usePasswordStrength(newPasswordValue);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const onSubmit = async (data: PasswordFormData) => {
    const result = await changePassword(data);
    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setTimeout(() => { setMessage(null); reset(); onClose(); }, 2000);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const toggle = (field: 'current' | 'new' | 'confirm') =>
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));

  const handleClose = () => { reset(); setMessage(null); onClose(); };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-[100] overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Modal */}
        <div className="flex items-center justify-center min-h-screen px-4 py-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

              {/* Header — clean white, no tinted bg */}
              <div className="px-6 pt-6 pb-5 flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                    <ShieldCheck size={18} className={iconColor} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Change Password</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Keep your account secure</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="h-px bg-gray-100" />

              {/* Body */}
              <div className="px-6 py-5">
                {/* Status banner */}
                <AnimatePresence>
                  {message && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className={`mb-5 flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium border ${message.type === 'success'
                          ? 'bg-green-50 text-green-700 border-green-100'
                          : 'bg-red-50 text-red-700 border-red-100'
                        }`}
                    >
                      {message.type === 'success'
                        ? <CheckCircle2 size={15} className="flex-shrink-0" />
                        : <XCircle size={15} className="flex-shrink-0" />}
                      {message.text}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Current password */}
                  <PasswordField
                    label="Current Password"
                    fieldKey="current"
                    register={register('currentPassword')}
                    error={errors.currentPassword?.message}
                    show={showPassword.current}
                    onToggle={() => toggle('current')}
                  />

                  {/* New password */}
                  <PasswordField
                    label="New Password"
                    fieldKey="new"
                    register={register('newPassword')}
                    error={errors.newPassword?.message}
                    show={showPassword.new}
                    onToggle={() => toggle('new')}
                  />

                  {/* Live requirements — only show when user starts typing */}
                  {newPasswordValue.length > 0 && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-[11px] space-y-1 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100"
                    >
                      <Req met={strength.minLength} label="At least 6 characters" />
                      <Req met={strength.hasLetter} label="Contains a letter" />
                      <Req met={strength.hasNumber} label="Contains a number" />
                    </motion.ul>
                  )}

                  {/* Confirm password */}
                  <PasswordField
                    label="Confirm New Password"
                    fieldKey="confirm"
                    register={register('confirmPassword')}
                    error={errors.confirmPassword?.message}
                    show={showPassword.confirm}
                    onToggle={() => toggle('confirm')}
                  />

                  {/* Footer */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={handleClose} className="text-sm">
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={isChangingPassword}
                      className={`${btnClass} text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm`}
                    >
                      Update Password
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

// Sub-component: password input with eye toggle
function PasswordField({
  label, register, error, show, onToggle,
  fieldKey,
}: {
  label: string;
  fieldKey: string;
  register: any;
  error?: string;
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400">
        {label}
      </label>
      <div className="relative">
        <Input
          type={show ? 'text' : 'password'}
          {...register}
          error={error}
          icon={<Lock size={15} className="text-gray-400" />}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600 transition-colors"
          tabIndex={-1}
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
    </div>
  );
}