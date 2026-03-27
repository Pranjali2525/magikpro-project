'use client';
import { Baby, Dumbbell, HandHeart, Leaf, FlaskConicalOff, ShieldCheck, Sprout } from 'lucide-react';

interface ShopByConcernSectionProps {
  theme: {
    primary: string;
    secondary?: string;
    name?: string;
  };
}

const concerns = [
  { title: 'High Nutrition', subtitle: 'Gentle daily nutrition support', icon: HandHeart, accent: '#fb7185' },
  { title: 'Kids Wellness', subtitle: 'Balanced taste and nourishment', icon: Baby, accent: '#f59e0b' },
  { title: 'Traditional Products', subtitle: 'Mindful choices for daily routine', icon: Sprout, accent: '#10b981' },
  { title: 'High-Protein Essentials', subtitle: 'Fuel strength and satiety', icon: Dumbbell, accent: '#3b82f6' },
];

function JainSymbol({ size = 34, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Jain Ahimsa symbol">
      <path d="M32 56C32 56 14 46 14 30V20C14 18.343 15.343 17 17 17C18.657 17 20 18.343 20 20V30" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M20 28V16C20 14.343 21.343 13 23 13C24.657 13 26 14.343 26 16V28" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M26 26V14C26 12.343 27.343 11 29 11C30.657 11 32 12.343 32 14V26" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M32 26V16C32 14.343 33.343 13 35 13C36.657 13 38 14.343 38 16V28" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M38 28V22C38 20.343 39.343 19 41 19C42.657 19 44 20.343 44 22V34C44 43 38 52 32 56" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="29" cy="36" r="3" fill={color} />
      <path d="M24 42 Q29 45 34 42" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const trustPoints = [
  { title: '100% Natural', description: 'Clean ingredient-first approach for everyday nourishment.', icon: Leaf, isJain: false },
  { title: 'No Preservatives & No Added Colours', description: 'No artificial preservatives or unnecessary color additives.', icon: FlaskConicalOff, isJain: false },
  { title: 'Lab Tested & 100% Hygiene', description: 'Quality-tested products with careful hygiene standards.', icon: ShieldCheck, isJain: false },
  { title: 'Jain Friendly & Travel Friendly', description: 'Easy to carry and suitable for practical daily lifestyle needs.', icon: null, isJain: true },
];

function SectionLabel({ text, color }: { text: string; color: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <span className="h-px w-10 bg-gray-300" />
      <span className="text-xs font-semibold uppercase tracking-widest" style={{ color }}>{text}</span>
      <span className="h-px w-10 bg-gray-300" />
    </div>
  );
}

export default function ShopByConcernSection({ theme }: ShopByConcernSectionProps) {
  return (
    <section className="bg-white pt-10 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Shop by Health Goal ── */}
        <div className="mb-20">
          <SectionLabel text="For every need" color={theme.primary} />

          <h2 className="text-center text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
            Shop by Your{' '}
            <span style={{ color: theme.primary }}>Health Goal</span>
          </h2>

          <p className="text-center text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Trusted, everyday products picked for{' '}
            <span style={{ color: theme.primary }} className="font-semibold">real wellness needs</span>
            {' '}— choose with confidence.
          </p>

          {/* Centered icon grid */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
            {concerns.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center group">
                <div
                  className="mb-5 h-20 w-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.accent}18`, color: item.accent }}
                >
                  <item.icon size={32} strokeWidth={1.7} />
                </div>
                <span className="inline-block h-1.5 w-1.5 rounded-full mb-3" style={{ backgroundColor: item.accent }} />
                {/* Each card title uses its own accent color */}
                <p className="text-sm font-bold leading-snug" style={{ color: item.accent }}>{item.title}</p>
                <p className="mt-1.5 text-xs text-gray-400 leading-relaxed max-w-[130px]">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Why Choose Us ── */}
        <div
          className="rounded-2xl px-6 sm:px-10 py-12"
          style={{ backgroundColor: `${theme.primary}0d` }}
        >
          {/* Header */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span
                className="text-xs font-semibold uppercase tracking-widest mb-3 inline-block"
                style={{ color: theme.primary }}
              >
                Our promise
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                {theme.name === 'magikpro' ? (
                  <>Why Choose <span style={{ color: theme.primary }}>MagikPro</span>?</>
                ) : (
                  <>Why Choose <span style={{ color: theme.primary }}>Nutri Native</span>?</>
                )}
              </h2>
            </div>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed sm:text-right">
              Every product is crafted around{' '}
              <span style={{ color: theme.primary }} className="font-semibold">values you can trust</span>
              , every single day.
            </p>
          </div>

          {/* Trust cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {trustPoints.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-5 bg-white rounded-xl px-6 py-5"
              >
                {/* Icon container */}
                <div
                  className="shrink-0 h-12 w-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}
                >
                  {item.isJain
                    ? <JainSymbol size={26} color={theme.primary} />
                    : item.icon && <item.icon size={22} strokeWidth={1.7} />
                  }
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest mb-1 inline-block"
                    style={{ color: theme.primary, opacity: 0.6 }}
                  >
                    0{index + 1}
                  </span>
                  {/* Trust point titles use theme color */}
                  <h4 className="text-sm font-bold leading-snug" style={{ color: theme.primary }}>
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}