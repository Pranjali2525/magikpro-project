'use client';

import React, { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { useRouter } from 'next/navigation';
import {
  Mail,
  MailCheck,
  MailX,
  Lock,
  User,
  Loader2,
} from 'lucide-react';
import { FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';
import { useAuth } from '../../lib/context/AuthContext';

interface Props {
  theme?: any;
  brand?: 'magikpro' | 'nutrinative';
  onToggle?: () => void;
}

/* ================= PASSWORD STRENGTH ================= */

const getStrength = (p: string) => {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
};

const levels = [
  { label: 'Very Weak', color: 'bg-red-400' },
  { label: 'Weak', color: 'bg-orange-400' },
  { label: 'Fair', color: 'bg-yellow-400' },
  { label: 'Good', color: 'bg-lime-400' },
  { label: 'Strong', color: 'bg-emerald-500' },
];

export default function SignupForm({
  theme,
  brand = 'magikpro',
  onToggle,
}: Props) {
  const router = useRouter();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const sky = theme?.background ?? 'linear-gradient(#87CEEB,#e0f2fe)';

  /* ================= BRAND BUTTON ================= */

 const primaryColor = theme?.primary || "#3B82F6";

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  const strength = getStrength(form.password);

  const strengthLevel =
    levels[Math.min(strength, levels.length - 1)] ?? levels[0]!;

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await signup(form.name, form.email, form.password);
      router.push('/login');
    } catch (err: any) {
      alert(err?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <main className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0" style={{ background: sky }} />

      <img
        src="https://images.unsplash.com/photo-1502082553048-f009c37129b9"
        className="absolute top-0 w-full opacity-40 object-cover"
        alt=""
      />

      <img
        src="https://images.unsplash.com/photo-1499346030926-9a72daac6c63"
        className="absolute bottom-0 w-full opacity-70 object-cover"
        alt=""
      />

      <Tilt glareEnable glareMaxOpacity={0.35}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl mx-4 rounded-[44px] p-12 bg-white/70 backdrop-blur-2xl shadow-2xl z-10"
        >
          {/* TOGGLE */}
          <div className="relative flex bg-gray-200 rounded-2xl p-1 mb-6">
            <motion.div
              layout
              animate={{ x: '100%' }}
              className="absolute left-1 top-1 bottom-1 w-1/2 bg-white rounded-xl shadow"
            />

            <button
              onClick={onToggle ?? (() => router.push('/login'))}
              className="w-1/2 py-2 z-10"
            >
              Login
            </button>

            <button className="w-1/2 py-2 font-semibold z-10">
              Register
            </button>
          </div>

          <h2 className="text-3xl text-center font-semibold mb-6">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6 w-full">
            {/* NAME */}
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-500" />
              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full pl-11 p-3.5 rounded-2xl bg-white/80 border"
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-500" />
              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full pl-11 pr-10 p-3.5 rounded-2xl bg-white/80 border"
              />

              {form.email && (
                <div className="absolute right-4 top-4">
                  {emailValid ? <MailCheck /> : <MailX />}
                </div>
              )}
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="w-full pl-11 pr-10 p-3.5 rounded-2xl bg-white/80 border"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-500" />
              <input
                type="password"
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={(e) =>
                  setForm({ ...form, confirm: e.target.value })
                }
                className="w-full pl-11 p-3.5 rounded-2xl bg-white/80 border"
              />
            </div>

            {/* STRENGTH BAR */}
            {form.password && (
              <div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${(strength + 1) * 20}%` }}
                    className={`h-full ${strengthLevel.color}`}
                  />
                </div>
                <p className="text-sm mt-1">{strengthLevel.label}</p>
              </div>
            )}

            {/* SUBMIT */}
            <motion.button
  type="submit"
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.96 }}
  style={{ backgroundColor: primaryColor }}
  className={`w-full py-4 rounded-2xl text-white shadow-lg`}
>
              {loading ? (
                <Loader2 className="animate-spin mx-auto" />
              ) : (
                'Create Account'
              )}
            </motion.button>

            {/* SOCIAL */}
            <div className="flex justify-center gap-6">
              {[FaGoogle, FaFacebook, FaTwitter].map((Icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{
                    scale: 1.2,
                    boxShadow: '0 0 25px rgba(16,185,129,0.7)',
                  }}
                  className="p-4 rounded-2xl bg-white/80 border"
                >
                  <Icon size={20} />
                </motion.button>
              ))}
            </div>
          </form>
        </motion.div>
      </Tilt>
    </main>
  );
}