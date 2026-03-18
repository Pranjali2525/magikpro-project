'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import {
  Mail,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { passwordResetApi } from '../../lib/api/passwordReset';

/* ================= VALIDATION ================= */

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

interface ForgotPasswordFormProps {
  theme: any;
  brand?: string; // ✅ make optional (important fix)
}

export default function ForgotPasswordForm({
  theme,
  brand,
}: ForgotPasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ================= BRAND FIX ================= */

  // ✅ ALWAYS guarantee brand exists
  const safeBrand = brand || theme?.name || 'magikpro';

  const isMagikPro = safeBrand === 'magikpro';

  const primaryButton = isMagikPro
    ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
    : 'bg-gradient-to-r from-emerald-500 to-green-600';

  /* ================= SKY PHASE ================= */

  const [phase, setPhase] =
    useState<'sunrise' | 'day' | 'sunset' | 'night'>('day');

  useEffect(() => {
    const h = new Date().getHours();

    if (h >= 5 && h < 9) setPhase('sunrise');
    else if (h >= 9 && h < 17) setPhase('day');
    else if (h >= 17 && h < 20) setPhase('sunset');
    else setPhase('night');
  }, []);

  const sky =
    phase === 'night'
      ? 'linear-gradient(#020617,#0f172a)'
      : phase === 'sunset'
      ? 'linear-gradient(#fb923c,#fde68a)'
      : phase === 'sunrise'
      ? 'linear-gradient(#fca5a5,#93c5fd)'
      : 'linear-gradient(#87CEEB,#e0f2fe)';

  /* ================= FORM ================= */

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      console.log('Sending reset email:', {
        email: data.email,
        brand: safeBrand,
      });

      const response = await passwordResetApi.forgotPassword(
        { email: data.email },
        safeBrand // ✅ FIXED
      );

      if (response?.status === 'success') {
        setIsSubmitted(true);
      } else {
        setError(response?.message || 'Something went wrong');
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err?.response?.data?.message || 'Failed to send reset email'
      );
    } finally {
      setIsLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <main className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: sky }} />

        <img
          src="https://images.unsplash.com/photo-1502082553048-f009c37129b9"
          className="absolute top-0 w-full h-full object-cover opacity-40"
          alt=""
        />

        <img
          src="https://images.unsplash.com/photo-1499346030926-9a72daac6c63"
          className="absolute bottom-0 w-full h-full object-cover opacity-70"
          alt=""
        />
      </div>

      {/* CENTER */}
        <Tilt glareEnable glareMaxOpacity={0.35}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl mx-4 rounded-[44px] p-10 bg-white/70 backdrop-blur-2xl shadow-2xl z-10"
        >
            {isSubmitted ? (
              /* SUCCESS */
              <div className="text-center">
                <CheckCircle
                  size={70}
                  className="text-green-500 mx-auto mb-6"
                />

                <h2 className="text-2xl font-semibold mb-3">
                  Check Your Email
                </h2>

                <p className="text-gray-600 mb-6">
                  We've sent a password reset link. It expires in 1 hour.
                </p>

                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-black"
                >
                  <ArrowLeft size={16} />
                  Back to Login
                </Link>
              </div>
            ) : (
              <>
                {/* HEADER */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-semibold mb-2">
                    Forgot Password?
                  </h1>
                  <p className="text-gray-600">
                    Enter your email to receive a reset link.
                  </p>
                </div>

                {/* ERROR */}
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                    <AlertCircle
                      size={18}
                      className="text-red-500 mt-0.5"
                    />
                    <span className="text-sm text-red-600">{error}</span>
                  </div>
                )}

                {/* FORM */}
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {/* EMAIL */}
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-4 text-gray-500"
                      size={18}
                    />
                    <input
                      type="email"
                      {...register('email')}
                      placeholder="Email"
                      disabled={isLoading}
                      className={`w-full pl-11 p-3.5 rounded-2xl bg-white/80 border ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                    />
                  </div>

                  {errors.email && (
                    <p className="text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}

                  {/* BUTTON */}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    disabled={isLoading}
                    className={`w-full py-4 rounded-2xl text-white font-semibold flex justify-center shadow-lg ${primaryButton}`}
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      'Send Reset Link'
                    )}
                  </motion.button>

                  {/* BACK */}
                  <div className="text-center">
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-black"
                    >
                      <ArrowLeft size={14} />
                      Back to Login
                    </Link>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </Tilt>
    </main>
  );
}