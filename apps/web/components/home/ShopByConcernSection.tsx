'use client';
import Image from "next/image";

interface ShopByConcernSectionProps {
  theme: {
    primary: string;
    secondary?: string;
    name?: string;
  };
}

const concerns = [
  { title: 'High Nutrition', subtitle: 'Gentle daily nutrition support', image: 'HighNutrition.png', accent: '#fb7185' },
  { title: 'Kids Wellness', subtitle: 'Balanced taste and nourishment', image: 'KidsWellness.png', accent: '#f59e0b' },
  { title: 'Traditional Products', subtitle: 'Mindful choices for daily routine', image: 'TraditionalProducts.png', accent: '#10b981' },
  { title: 'High-Protein Essentials', subtitle: 'Fuel strength and satiety', image: 'HighProtein.png', accent: '#3b82f6' },
];



function SectionLabel({ text, color }: { text: string; color: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <span className="h-px w-10 bg-gray-300" />
      <span className="text-lg font-semibold uppercase tracking-widest" style={{ color }}>{text}</span>
      <span className="h-px w-10 bg-gray-300" />
    </div>
  );
}

export default function ShopByConcernSection({ theme }: ShopByConcernSectionProps) {
  return (
    <section className="bg-white-100 pt-10 pb-15">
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
          <div className="mt-14 grid grid-cols-2 gap-y-12 gap-x-6">
            {concerns.map((item) => (
              <div key={item.title} className="flex justify-center group">
                <div className="relative h-50 w-130 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                  <Image
                    src={`/miniBanner/${item.image}`}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-2 flex items-center">
          <div className="flex-grow h-px bg-gray-200"></div>
          <div
            className="mx-4 h-1 w-10 rounded-full"
            style={{ backgroundColor: theme.primary }}
          ></div>
          <div className="flex-grow h-px bg-gray-200"></div>
        </div>

        {/* ── Why Choose Us ── */}
        <div className="px-6 sm:px-10 py-12">
          <div className="mb-8 text-center">
            <span
              className="text-lg font-semibold uppercase tracking-widest mb-3 inline-block"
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

          {/* Brand banner */}
          <div className="flex justify-center">
            <div
              className={`w-full rounded-xl overflow-hidden shadow-md relative ${theme.name === 'magikpro'
                  ? 'h-[320px] sm:h-[400px]'
                  : 'h-[420px] sm:h-[550px]'
                }`}
            >
              <Image
                src={`/miniBanner/${theme.name === 'magikpro' ? 'MagikPro.png' : 'NutriNative.png'}`}
                alt={theme.name === 'magikpro' ? 'MagikPro Banner' : 'NutriNative Banner'}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}