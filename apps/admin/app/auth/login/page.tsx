"use client";

import { useState, useEffect, useMemo } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import PublicRoute from "@/components/PublicRoute";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
  type MotionValue,
  AnimatePresence,
} from "framer-motion";
import { Mail, Lock, ArrowRight, Loader2, AlertCircle, Sparkles } from "lucide-react";

const Particle = ({ item, mouseX, mouseY, dimensions }: { item: any, mouseX: MotionValue<number>, mouseY: MotionValue<number>, dimensions: { width: number, height: number } }) => {
  const initialX = (item.x / 100) * dimensions.width - dimensions.width / 2;
  const initialY = (item.y / 100) * dimensions.height - dimensions.height / 2;

  const x = useTransform([mouseX, mouseY], ([mx, my]: number[]) => {
    const dx = mx - initialX;
    const dy = my - initialY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 300;

    if (distance < maxDistance) {
      const force = (1 - distance / maxDistance) * 100;
      return (dx / distance) * -force;
    }
    return 0;
  });

  const y = useTransform([mouseX, mouseY], ([mx, my]: number[]) => {
    const dx = mx - initialX;
    const dy = my - initialY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 300;

    if (distance < maxDistance) {
      const force = (1 - distance / maxDistance) * 100;
      return (dy / distance) * -force;
    }
    return 0;
  });

  const scale = useTransform([mouseX, mouseY], ([mx, my]: number[]) => {
    const dx = mx - initialX;
    const dy = my - initialY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 300;
    if (distance < maxDistance) {
      return 1 + (1 - distance / maxDistance) * 0.5;
    }
    return 1;
  });

  return (
    <motion.div
      className="absolute"
      style={{ left: `${item.x}%`, top: `${item.y}%`, x, y, scale }}
    >
      <motion.div
        className="rounded-full bg-blue-400/20 backdrop-blur-sm"
        style={{ width: item.size, height: item.size }}
        animate={{
          y: [0, -40, 0],
          x: [0, item.moveX, 0],
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: item.duration, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
      />
    </motion.div>
  );
};

const btnSpringConfig = { stiffness: 150, damping: 15, mass: 0.1 };

function LoginContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [waves, setWaves] = useState<{ id: number; x: number; y: number }[]>([]);

  const { login } = useAuth();
  const router = useRouter();

  // Magnetic Button Logic
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const btnXSpring = useSpring(btnX, btnSpringConfig);
  const btnYSpring = useSpring(btnY, btnSpringConfig);

  const handleBtnMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btnX.set(x * 0.35); // Pull factor
    btnY.set(y * 0.35);
  };

  const handleBtnMouseLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  // Mouse position state for parallax effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Grid moves away from cursor (opposite direction)
  const gridX = useTransform(smoothX, (value) => value * -0.05);
  const gridY = useTransform(smoothY, (value) => value * -0.05);

  // Dynamic mask for the glow effect
  // We offset the mask position slightly to account for the grid's parallax movement (1 + 0.05 = 1.05)
  const maskImage = useMotionTemplate`radial-gradient(300px circle at calc(50% + ${useTransform(smoothX, x => x * 1.05)}px) calc(50% + ${useTransform(smoothY, y => y * 1.05)}px), black, transparent)`;

  // Generate random particles
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      moveX: Math.random() * 20 - 10,
    }));
  }, []);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Calculate position relative to center
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleWaveClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setWaves((prev) => [...prev, { id: Date.now(), x, y }]);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden cursor-pointer" onClick={handleWaveClick}>
        {/* Subtle Grid Pattern */}
        <motion.div
          style={{ x: gridX, y: gridY }}
          className="absolute inset-[-50%] w-[200%] h-[200%] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px]" 
        />
        
        {/* Glowing Grid Overlay */}
        <motion.div
          style={{ x: gridX, y: gridY, WebkitMaskImage: maskImage, maskImage }}
          className="absolute inset-[-50%] w-[200%] h-[200%] bg-[linear-gradient(to_right,#3b82f640_1px,transparent_1px),linear-gradient(to_bottom,#3b82f640_1px,transparent_1px)] bg-size-[24px_24px] z-0" 
        />
        
        {/* Animated Orbs */}
        <motion.div 
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        >
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              x: [0, 30, 0],
              y: [0, 20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-linear-to-br from-blue-100/40 to-transparent blur-3xl rounded-full mix-blend-multiply" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, -30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] bg-linear-to-tl from-purple-100/40 to-transparent blur-3xl rounded-full mix-blend-multiply" 
          />
        </motion.div>

        {/* Particles */}
        {mounted && dimensions.width > 0 && particles.map((particle) => (
          <Particle
            key={particle.id}
            item={particle}
            mouseX={smoothX}
            mouseY={smoothY}
            dimensions={dimensions}
          />
        ))}

        {/* Interactive Waves */}
        <AnimatePresence>
          {waves.map((wave) => (
            <motion.div
              key={wave.id}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              onAnimationComplete={() => setWaves((prev) => prev.filter((w) => w.id !== wave.id))}
              className="absolute rounded-full bg-blue-500/10 border border-blue-500/20 pointer-events-none z-0"
              style={{
                left: wave.x,
                top: wave.y,
                width: 600,
                height: 600,
                x: "-50%",
                y: "-50%",
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
        className="w-full max-w-md p-6 relative z-10"
      >
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl overflow-hidden">
          <div className="p-8 pb-0">
             <div className="flex flex-col items-center text-center mb-8">
                <div className="w-14 h-14 bg-linear-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-5 transform rotate-3">
                   <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome Back</h1>
                <p className="text-slate-500 mt-2 text-sm">Enter your credentials to access the admin panel</p>
             </div>
          </div>

          <div className="px-8 pb-8">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mb-6 p-4 bg-red-50/80 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-medium"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                    placeholder="admin@example.com"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                    placeholder="••••••••"
                    disabled={loading}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                style={{ x: btnXSpring, y: btnYSpring }}
                onMouseMove={handleBtnMouseMove}
                onMouseLeave={handleBtnMouseLeave}
                className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group mt-2 relative z-20"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100/80 text-center">
               <p className="text-xs text-slate-400 mb-2">Demo Account</p>
               <div className="inline-block px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 text-xs font-mono text-slate-600 select-all">
                  admin@gmail.com / password123
               </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}


export default function LoginPage() {
  return (
    <PublicRoute>
      <LoginContent />
    </PublicRoute>
  );
}