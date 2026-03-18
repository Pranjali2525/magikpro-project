'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight, Sparkles, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmptyWishlistProps {
  theme: any;
}

export default function EmptyWishlist({ theme }: EmptyWishlistProps) {
  const isMagikPro = theme?.name === 'magikpro';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 50
      }
    }
  };

  const themeColors = isMagikPro 
    ? {
        text: 'text-blue-600',
        border: 'border-blue-100',
        button: 'bg-blue-600 hover:bg-blue-700',
        iconBg: 'bg-blue-100',
        gradientFrom: 'from-blue-50',
        blob: 'bg-blue-500/10'
      }
    : {
        text: 'text-emerald-600',
        border: 'border-emerald-100',
        button: 'bg-emerald-600 hover:bg-emerald-700',
        iconBg: 'bg-emerald-100',
        gradientFrom: 'from-emerald-50',
        blob: 'bg-emerald-500/10'
      };

  return (
    <div className="min-h-[60vh] flex items-center justify-center w-full py-12 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl w-full text-center"
      >
        {/* Main Illustration */}
        <motion.div variants={itemVariants} className="relative mb-10 inline-block">
          {/* Background Glow */}
          <div className={`absolute inset-0 ${themeColors.blob} blur-3xl rounded-full scale-150 animate-pulse`} />
          
          <div className={`
            relative w-32 h-32 md:w-40 md:h-40 rounded-4xl 
            bg-linear-to-br ${themeColors.gradientFrom} to-white 
            border ${themeColors.border} shadow-xl 
            flex items-center justify-center 
            rotate-3 transform transition-transform hover:rotate-6 duration-500 mx-auto
          `}>
            <Heart 
              size={64} 
              className={themeColors.text} 
              strokeWidth={1.5}
            />
             <motion.div 
                className="absolute -top-4 -right-4"
                animate={{ y: [0, -5, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             >
               <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100">
                 <Sparkles size={24} className="text-yellow-400 fill-yellow-400" />
               </div>
             </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div variants={itemVariants} className="space-y-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Your wishlist is waiting
          </h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto leading-relaxed">
            Keep track of the products you love. Add items to your wishlist and we'll remember them for you until you're ready.
          </p>
        </motion.div>

        {/* Primary Action */}
        <motion.div variants={itemVariants} className="mb-16">
          <Link
            href="/products"
            className={`
              group inline-flex items-center gap-3 px-8 py-4 rounded-full 
              text-white font-semibold text-lg
              shadow-lg hover:shadow-xl hover:-translate-y-1 
              transition-all duration-300
              ${themeColors.button}
            `}
          >
            <ShoppingBag size={20} />
            Start Shopping
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100"
        >
          {[
            { icon: Heart, title: 'Save Favorites', desc: 'Curate your own personal collection' },
            { icon: ShoppingBag, title: 'Quick Access', desc: 'Easily move items to your cart' },
            { icon: TrendingDown, title: 'Price Drops', desc: 'Get notified when prices go down' }
          ].map((feature, idx) => (
            <div key={idx} className="group p-5 rounded-2xl hover:bg-gray-50 transition-colors duration-300 text-center md:text-left flex flex-col items-center md:items-start">
              <div className={`
                w-12 h-12 rounded-xl ${themeColors.iconBg} ${themeColors.text}
                flex items-center justify-center mb-4 
                group-hover:scale-110 transition-transform duration-300
              `}>
                <feature.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-snug">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}