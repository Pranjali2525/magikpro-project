'use client';

import { useState, useEffect, useMemo } from 'react';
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
import { motion, useMotionValue, useTransform, MotionValue } from 'framer-motion';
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

const Bubble = ({ bubble, mouseX, mouseY }: { bubble: any; mouseX: MotionValue; mouseY: MotionValue }) => {
  const factor = bubble.size / 2;
  const x = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-factor, factor]);
  const y = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [-factor, factor]);

  return (
    <motion.div
      className="absolute rounded-full backdrop-blur-sm border border-white/40 shadow-sm"
      style={{ 
        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), ${bubble.color})`,
        width: bubble.size, 
        height: bubble.size,
        x,
        y
      }}
      initial={{ bottom: "-10%", left: `${bubble.left}%`, scale: 0.5 }}
      animate={{ bottom: "120%", left: `${bubble.left}%`, scale: [0.5, 1.2, 0.5] }}
      transition={{ duration: bubble.duration, repeat: Infinity, delay: bubble.delay, ease: "linear" }}
    />
  );
};

export default function ForgotPasswordForm({
  theme,
  brand,
}: ForgotPasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Memoize random values for animations
  const juiceBubbles = useMemo(() => {
    const colors = ['rgba(255, 100, 100, 0.3)', 'rgba(255, 200, 50, 0.3)', 'rgba(100, 255, 100, 0.3)', 'rgba(100, 100, 255, 0.3)', 'rgba(200, 50, 255, 0.3)'];
    return [...Array(6)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 30 + Math.random() * 50,
      duration: 15 + Math.random() * 10,
      delay: i * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, []);

  const spiceParticles = useMemo(() => [...Array(30)].map((_, i) => ({
    id: i,
    color: ['#D97706', '#059669', '#B45309', '#F59E0B'][Math.floor(Math.random() * 4)],
    size: Math.random() * 8 + 4,
    top: Math.random() * 100,
    left: Math.random() * 100,
    moveX: Math.random() * 20 - 10,
    duration: 3 + Math.random() * 5,
    delay: Math.random() * 2,
  })), []);

  /* ================= BRAND FIX ================= */

  // ✅ ALWAYS guarantee brand exists
  const safeBrand = brand || theme?.name || 'magikpro';

  const isMagikPro = safeBrand === 'magikpro';

  const primaryButton = isMagikPro
    ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
    : 'bg-gradient-to-r from-emerald-500 to-green-600';

  const sky = theme?.background ?? 'linear-gradient(#87CEEB,#e0f2fe)';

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

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, staggerChildren: 0.1, ease: "easeOut" }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  /* ================= UI ================= */

  return (
    <main className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: sky }} />

        {/* ANIMATIONS */}
        {mounted && safeBrand === 'magikpro' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Juice Bubbles */}
            {juiceBubbles.map((bubble) => (
              <Bubble key={bubble.id} bubble={bubble} mouseX={mouseX} mouseY={mouseY} />
            ))}
          </div>
        )}

        {mounted && safeBrand === 'nutrinative' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Spices Particles */}
            {spiceParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full"
                style={{ backgroundColor: particle.color, width: particle.size, height: particle.size, top: `${particle.top}%`, left: `${particle.left}%` }}
                animate={{ y: [0, -30, 0], x: [0, particle.moveX, 0], rotate: [0, 360], opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
                transition={{ duration: particle.duration, repeat: Infinity, delay: particle.delay }}
              />
            ))}
          </div>
        )}
      </div>

      {/* CENTER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-4 rounded-3xl p-8 bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/60 z-10 relative"
      >
            {/* BRAND SPLASH / LOGO */}
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} 
              className="flex justify-center mb-8"
            >
              <div className={`w-60 h-16 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl bg-gradient-to-tr ${isMagikPro ? 'from-blue-500 to-indigo-600' : 'from-emerald-400 to-teal-600'}`}>
                {isMagikPro ? 'MAGIKPRO' : 'NUTRINATIVE'}
              </div>
            </motion.div>

            {isSubmitted ? (
              /* SUCCESS */
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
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
              </motion.div>
            ) : (
              <>
                {/* HEADER */}
                <div className="text-center mb-10">
                  <h1 className="text-3xl font-bold mb-2 text-gray-800 tracking-tight">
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
                <motion.form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  initial="hidden"
                  animate="visible"
                >
                  {/* EMAIL */}
                  <motion.div variants={itemVariants} className="relative">
                    <Mail
                      className="absolute left-4 top-4 text-gray-500"
                      size={18}
                    />
                    <input
                      type="email"
                      {...register('email')}
                      placeholder="Email"
                      disabled={isLoading}
                      className={`w-full pl-11 p-4 rounded-2xl bg-white/50 border focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-gray-800 placeholder:text-gray-400 ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-gray-200'
                      }`}
                    />
                  </motion.div>

                  {errors.email && (
                    <motion.p variants={itemVariants} className="text-sm text-red-500">
                      {errors.email.message}
                    </motion.p>
                  )}

                  {/* BUTTON */}
                  <motion.button
                    variants={itemVariants}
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
                  <motion.div variants={itemVariants} className="text-center">
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-black"
                    >
                      <ArrowLeft size={14} />
                      Back to Login
                    </Link>
                  </motion.div>
                </motion.form>
              </>
            )}
      </motion.div>
    </main>
  );
}