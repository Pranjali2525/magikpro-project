'use client';

import { Baby, Dumbbell, HandHeart, Stethoscope, Leaf, ShieldCheck, FlaskConicalOff, BriefcaseMedical } from 'lucide-react';

interface ShopByConcernSectionProps {
  theme: {
    primary: string;
    secondary?: string;
    name?: string;
  };
}

const concerns = [
  {
    title: 'High Nutrition',
    subtitle: 'Gentle daily nutrition support',
    icon: HandHeart,
    accent: '#fb7185',
  },
  {
    title: 'Kids Wellness',
    subtitle: 'Balanced taste and nourishment',
    icon: Baby,
    accent: '#f59e0b',
  },
  {
    title: 'Diabetes-Friendly',
    subtitle: 'Mindful choices for daily routine',
    icon: Stethoscope,
    accent: '#10b981',
  },
  {
    title: 'High-Protein Essentials',
    subtitle: 'Fuel strength and satiety',
    icon: Dumbbell,
    accent: '#3b82f6',
  },
];

const nutriNativeTrustPoints = [
  {
    title: '100% Natural',
    description: 'Clean ingredient-first approach for everyday nourishment.',
    icon: Leaf,
  },
  {
    title: 'No Preservatives & No Added Colours',
    description: 'No artificial preservatives or unnecessary color additives.',
    icon: FlaskConicalOff,
  },
  {
    title: 'Lab Tested & 100% Hygiene',
    description: 'Quality-tested products with careful hygiene standards.',
    icon: ShieldCheck,
  },
  {
    title: 'Jain Friendly & Travel Friendly',
    description: 'Easy to carry and suitable for practical daily lifestyle needs.',
    icon: BriefcaseMedical,
  },
];

export default function ShopByConcernSection({ theme }: ShopByConcernSectionProps) {
  const title = theme.name === 'magikpro' ? 'Why Choose MagikPro?' : 'Why Choose Nutri Native?';

  return (
    <section className="bg-white pt-8 md:pt-10 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-gray-200 bg-linear-to-br from-white via-gray-50 to-white py-6 sm:py-8">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">SHOP BY YOUR HEALTH GOAL</h3>
            <p className="mt-2 text-sm text-gray-600">Find trusted, everyday products picked for real wellness needs, so you can choose with confidence.</p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {concerns.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white border border-gray-200 p-4 text-center shadow-xs">
                <div
                  className="mx-auto mb-3 h-16 w-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                >
                  <item.icon size={30} />
                </div>
                <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                <p className="mt-1 text-xs text-gray-500">{item.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-gray-200 pt-10">
            <h3 className="text-center text-2xl font-bold text-gray-900">{title}</h3>
            <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {nutriNativeTrustPoints.map((item) => (
              <article key={item.title} className="text-center rounded-2xl bg-white border border-gray-200 p-5">
                <div
                  className="mx-auto mb-4 h-20 w-20 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: `${theme.primary}66`, color: theme.primary }}
                >
                  <item.icon size={34} />
                </div>
                <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                <p className="mt-2 text-sm text-gray-600 leading-6">{item.description}</p>
              </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
