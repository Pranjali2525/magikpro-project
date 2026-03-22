'use client';

import React, { useState, FormEvent, useEffect, useMemo, useRef } from 'react';
import { motion, useMotionValue, useTransform, MotionValue } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Mail,
  MailCheck,
  MailX,
  Lock,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../../lib/context/AuthContext';

interface Props {
  theme?: any;
  brand?: 'magikpro' | 'nutrinative';
  onToggle?: () => void; 
}

const Bubble = ({ bubble, mouseX, mouseY }: { bubble: any; mouseX: MotionValue; mouseY: MotionValue }) => {
  const factor = bubble.size / 2; // Larger bubbles move more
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

export default function LoginForm({
  theme,
  brand,
  onToggle,
}: Props) {

  const router = useRouter();
  const { login } = useAuth();

  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [loading,setLoading]=useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  // Memoize random values to prevent animation jumps on re-renders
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

  const sky =
    theme?.background ??
    'linear-gradient(#87CEEB,#e0f2fe)';

  const safeBrand = brand || theme?.name || 'magikpro';
  const isMagikPro = safeBrand === 'magikpro';

  const primaryButtonClass = isMagikPro
    ? 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800'
    : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700';

  const emailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e:FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email,password);
      setLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    } catch (err:any) {
      alert(err?.message || 'Login failed');
      setLoading(false);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, staggerChildren: 0.1, ease: "easeOut" as const }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">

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

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-4 rounded-3xl p-8 bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/60 z-10 relative"
      >

        {isSuccess ? (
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
              Login Successful!
            </h2>
            <p className="text-gray-600">
              Redirecting you to the dashboard...
            </p>
          </motion.div>
        ) : (
          <>
          {/* BRAND SPLASH / LOGO */}
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} 
            className="flex justify-center mb-8"
          >
            <div className={`w-60 h-16 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl bg-gradient-to-tr ${isMagikPro ? 'from-blue-500 to-indigo-600' : 'from-emerald-400 to-teal-600'}`}>
              {isMagikPro ? 'MAGIKPRO' : 'NUTRINATIVE'}
            </div>
          </motion.div>

          {/* TOGGLE */}
          <div className="relative flex bg-gray-100/50 p-1 rounded-2xl mb-8 border border-gray-200/50">
            <motion.div layout className="absolute left-1 top-1 bottom-1 w-1/2 bg-white rounded-xl shadow"/>
            <button className="w-1/2 py-2 font-semibold z-10">
              Login
            </button>
            <button
              onClick={onToggle ?? (()=>router.push('/signup'))}
              className="w-1/2 py-2 z-10 text-gray-500 hover:text-gray-700 transition-colors"
            >
              Register
            </button>
          </div>

          <h2 className="text-3xl text-center font-bold mb-8 text-gray-800 tracking-tight">
            Welcome Back
          </h2>

          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-5"
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >

            {/* EMAIL */}
            <motion.div variants={itemVariants} className="relative">
              <Mail className="absolute left-4 top-4 text-gray-500"/>
              <input
                required
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Email"
                className="w-full pl-11 pr-10 p-4 rounded-2xl bg-white/50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-gray-800 placeholder:text-gray-400"
              />
              {email && (
                <div className="absolute right-4 top-4">
                  {emailValid ? <MailCheck className="text-green-500"/> : <MailX className="text-red-500"/>}
                </div>
              )}
            </motion.div>

            {/* PASSWORD */}
            <motion.div variants={itemVariants} className="relative">
              <Lock className="absolute left-4 top-4 text-gray-500"/>
              <input
                type={showPassword?'text':'password'}
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-11 pr-10 p-4 rounded-2xl bg-white/50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-gray-800 placeholder:text-gray-400"
              />
              <button type="button"
                onClick={()=>setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
              </button>
            </motion.div>

            <motion.p
              variants={itemVariants}
              onClick={()=>router.push('/forgot-password')}
              className="text-right text-sm cursor-pointer text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Forgot password?
            </motion.p>

            <motion.button
              variants={itemVariants}
              whileHover={{scale:1.03}}
              whileTap={{scale:0.96}}
              className={`w-full py-4 rounded-2xl text-white shadow-lg font-bold tracking-wide ${primaryButtonClass}`}
            >
              {loading
                ? <Loader2 className="animate-spin mx-auto"/>
                : 'Sign In'}
            </motion.button>

          </motion.form>
          </>
        )}
      </motion.div>
    </main>
  );
}