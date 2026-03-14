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
  Loader2,
} from 'lucide-react';
import { FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';
import { useAuth } from '../../lib/context/AuthContext';

interface Props {
  theme?: any;
  brand?: 'magikpro' | 'nutrinative';
  onToggle?: () => void; 
}

/* PASSWORD STRENGTH */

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

export default function LoginForm({
  theme,
  brand = 'magikpro',
  onToggle,
}: Props) {

  const router = useRouter();
  const { login } = useAuth();

  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [loading,setLoading]=useState(false);

  const sky =
    theme?.background ??
    'linear-gradient(#87CEEB,#e0f2fe)';

   const primaryColor = theme?.primary || "#3B82F6";

  const emailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const strength = getStrength(password);
  // typed and ensure fallback never undefined
  const strengthLevel: {label: string; color: string;} =
    levels[strength] ?? levels[0]!;

  const handleSubmit = async (e:FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email,password);
      router.push('/dashboard');
    } catch (err:any) {
      alert(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">

      <div className="absolute inset-0" style={{ background: sky }} />

      <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9"
        className="absolute top-0 w-full opacity-40 object-cover"/>

      <img src="https://images.unsplash.com/photo-1499346030926-9a72daac6c63"
        className="absolute bottom-0 w-full opacity-70 object-cover"/>

      <Tilt glareEnable glareMaxOpacity={0.35}>
        <motion.div className="w-120 rounded-[44px] p-10 bg-white/70 backdrop-blur-2xl shadow-2xl z-10">

          {/* TOGGLE */}
          <div className="relative flex bg-gray-200 rounded-2xl p-1 mb-6">
            <motion.div layout className="absolute left-1 top-1 bottom-1 w-1/2 bg-white rounded-xl shadow"/>
            <button className="w-1/2 py-2 font-semibold z-10">
              Login
            </button>
            <button
              onClick={onToggle ?? (()=>router.push('/signup'))}
              className="w-1/2 py-2 z-10"
            >
              Register
            </button>
          </div>

          <h2 className="text-3xl text-center font-semibold mb-6">
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-500"/>
              <input
                required
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Email"
                className="w-full pl-11 pr-10 p-3.5 rounded-2xl bg-white/80 border"
              />
              {email && (
                <div className="absolute right-4 top-4">
                  {emailValid ? <MailCheck/> : <MailX/>}
                </div>
              )}
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-500"/>
              <input
                type={showPassword?'text':'password'}
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-11 pr-10 p-3.5 rounded-2xl bg-white/80 border"
              />
              <button type="button"
                onClick={()=>setShowPassword(!showPassword)}
                className="absolute right-4 top-4">
              </button>
            </div>

            {/* STRENGTH */}
            {password && (
              <div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    animate={{width:`${(strength+1)*20}%`}}
                    className={`h-full ${strengthLevel.color}`}
                  />
                </div>
                <p className="text-sm mt-1">{strengthLevel.label}</p>
              </div>
            )}

            <p
              onClick={()=>router.push('/forgot-password')}
              className="text-right text-sm cursor-pointer text-blue-600"
            >
              Forgot password?
            </p>

            <motion.button
              whileHover={{scale:1.03}}
              whileTap={{scale:0.96}}
              style={{ backgroundColor: primaryColor }}
              className={`w-full py-4 rounded-2xl text-white shadow-lg`}
            >
              {loading
                ? <Loader2 className="animate-spin mx-auto"/>
                : 'Sign In'}
            </motion.button>

            {/* SOCIAL */}
            <div className="flex justify-center gap-6">
              {[FaGoogle,FaFacebook,FaTwitter].map((Icon,i)=>(
                <motion.button
                  key={i}
                  type="button"
                  whileHover={{
                    scale:1.2,
                    boxShadow:'0 0 25px rgba(59,130,246,0.7)'
                  }}
                  className="p-4 rounded-2xl bg-white/80 border"
                >
                  <Icon size={20}/>
                </motion.button>
              ))}
            </div>

          </form>
        </motion.div>
      </Tilt>
    </main>
  );
}