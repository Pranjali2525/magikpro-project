'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface BrandSwitchProps {
  brand: string;
}

export default function BrandSwitch({ brand }: BrandSwitchProps) {
  const isMagikPro = brand === 'magikpro';

  const other = isMagikPro
    ? {
        name: 'NutriNative',
        domain: 'nutrinative.localhost:3000',
        label: 'Indian Traditional Chutneys',
        desc: 'Handcrafted chutneys rooted in authentic Indian home recipes',
        cta: 'Shop Chutneys',
        emoji: '🌿',
        gradient: 'linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)',
        pill: '#bbf7d0',
        pillText: '#14532d',
        ctaBg: '#ffffff',
        ctaText: '#14532d',
        ctaHover: '#f0fdf4',
      }
    : {
        name: 'MagikPro',
        domain: 'magikpro.localhost:3000',
        label: 'Healthy Drinks',
        desc: 'Power-packed nutritious drinks for your active lifestyle',
        cta: 'Shop Drinks',
        emoji: '⚡',
        gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)',
        pill: '#bfdbfe',
        pillText: '#1e3a8a',
        ctaBg: '#ffffff',
        ctaText: '#1e3a8a',
        ctaHover: '#eff6ff',
      };

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{ background: other.gradient }}
          className="relative rounded-2xl overflow-hidden px-6 py-7 sm:px-10 sm:py-8"
        >
          {/* Decorative blob */}
          <div
            className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-10 -translate-y-1/3 translate-x-1/4"
            style={{ background: '#ffffff' }}
          />
          <div
            className="absolute right-16 bottom-0 w-32 h-32 rounded-full opacity-10 translate-y-1/3"
            style={{ background: '#ffffff' }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            {/* Left content */}
            <div className="flex items-start sm:items-center gap-4">
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
                {other.emoji}
              </div>

              <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-white/70 text-xs font-medium uppercase tracking-widest">
                    Also from our family
                  </span>
                </div>

                {/* Brand name + tag */}
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-white text-xl font-bold leading-tight">
                    {other.name}
                  </span>
                  <span
                    style={{ background: other.pill, color: other.pillText }}
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  >
                    {other.label}
                  </span>
                </div>

                <p className="text-white/80 text-sm max-w-sm leading-relaxed">
                  {other.desc}
                </p>
              </div>
            </div>

            {/* CTA */}
            <Link
              href={`http://${other.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: other.ctaBg, color: other.ctaText }}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all shrink-0 self-start sm:self-auto"
            >
              {other.cta}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}