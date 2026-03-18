"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight, Home, Sparkles } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface EmptyCartProps {
  theme: any;
}

export default function EmptyCart({ theme }: EmptyCartProps) {
  const primaryColor = theme?.primary || '#2563eb';
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 100 };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) / (width / 2);
    const y = (clientY - (top + height / 2)) / (height / 2);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // 3D tilt for the icon
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-15, 15]), springConfig);

  // Parallax for text and buttons
  const textTranslateX = useSpring(useTransform(mouseX, [-1, 1], [10, -10]), springConfig);
  const textTranslateY = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), springConfig);

  // Parallax for background blobs
  const blob1X = useSpring(useTransform(mouseX, [-1, 1], [-40, 40]), springConfig);
  const blob1Y = useSpring(useTransform(mouseY, [-1, 1], [-40, 40]), springConfig);
  const blob2X = useSpring(useTransform(mouseX, [-1, 1], [50, -50]), springConfig);
  const blob2Y = useSpring(useTransform(mouseY, [-1, 1], [50, -50]), springConfig);

  return (
    <motion.div 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-[80vh] flex items-center justify-center bg-slate-50 relative overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          style={{ x: blob1X, y: blob1Y }}
          className="absolute top-1/4 left-1/4 w-80 h-80 bg-slate-200/50 rounded-full blur-3xl mix-blend-multiply opacity-70" 
        />
        <motion.div 
          style={{ x: blob2X, y: blob2Y }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-200/50 rounded-full blur-3xl mix-blend-multiply opacity-70" 
        />
      </div>

      <div className="max-w-lg w-full px-6 relative z-10 text-center">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="inline-block relative mb-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="h-32 w-32 bg-white/50 backdrop-blur-lg rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-slate-900/10 border border-white/50 relative z-10"
          >
             <ShoppingBag size={52} style={{ color: primaryColor }} strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        <motion.div style={{ x: textTranslateX, y: textTranslateY }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl font-bold text-slate-800 mb-4"
          >
            Your Cart is Empty
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-slate-500 mb-10 text-lg max-w-sm mx-auto leading-relaxed"
          >
            Looks like you haven't added anything yet. 
            Discover our latest collections and find something you'll love!
          </motion.p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-full sm:w-auto"
          >
            <Link
              href="/products"
              style={{ backgroundColor: primaryColor, boxShadow: `0 8px 20px -6px ${primaryColor}60` }}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-2xl"
            >
              Start Shopping
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5, duration: 0.5 }}
             className="w-full sm:w-auto"
          >
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-medium text-slate-600 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all duration-300 hover:border-slate-300 hover:shadow-lg"
            >
              <Home size={18} />
              Return Home
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
