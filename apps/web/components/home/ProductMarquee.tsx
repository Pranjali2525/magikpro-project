'use client';
import Link from 'next/link';

interface Ingredient {
  name: string;
  suggestion?: string;
}

type Brand = 'magikpro' | 'nutrinative';

const magikproItems: Ingredient[] = [
  { name: 'Chocolate', suggestion: 'Kids Favourites' },
  { name: 'Coffee', suggestion: 'Great for mornings' },
  { name: 'Cho-Coffee', suggestion: 'Best of both worlds' },
  { name: 'Jaggery', suggestion: 'Natural Sweetness' },
  { name: 'Organic', suggestion: 'Pure and Natural' },
];

const nutrinativeItems: Ingredient[] = [
  { name: 'Dips', suggestion: 'Perfect for parties' },
  { name: 'Organic', suggestion: 'Pure and Natural' },
  { name: 'Spices', suggestion: 'Elevate your dishes' },
  { name: 'Nuts', suggestion: 'Healthy & crunchy' },
  { name: 'Seeds', suggestion: 'Packed with nutrients' },
];

const logoMap: Record<Brand, Record<string, string>> = {
  magikpro: {
    'Chocolate': 'Chocolate.png',
    'Coffee': 'coffee.png',
    'Cho-Coffee': 'drink.png',
    'Jaggery': 'Jaggery.png',
    'Organic': 'organic.png',
  },
  nutrinative: {
    'Dips': 'dips.png',
    'Organic': 'organic.png',
    'Spices': 'Spices.png',
    'Nuts': 'nuts.png',
    'Seeds': 'Seeds.png',
  },
};

interface ProductMarqueeProps {
  theme: { primary: string };
  brand: Brand;
}

const ITEM_WIDTH = 112; // px — w-28 = 7rem = 112px at 16px base

export default function ProductMarquee({ theme, brand }: ProductMarqueeProps) {
  const activeItems = brand === 'magikpro' ? magikproItems : nutrinativeItems;

  // One set = N items * ITEM_WIDTH px. Animate exactly that many px then reset — seamless.
  const singleSetWidth = activeItems.length * ITEM_WIDTH;
  const duration = activeItems.length * 2.5; // seconds, tweak to taste

  // Render 4 copies so wide screens never show empty space
  const copies = [...activeItems, ...activeItems, ...activeItems, ...activeItems];

  return (
    <section className="py-8 bg-white border-y border-gray-100 overflow-hidden">
      {/* Inject keyframe once */}
      <style>{`
        @keyframes marquee-scroll {
          0%   { transform: translateX(0px); }
          100% { transform: translateX(-${singleSetWidth}px); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll ${duration}s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="overflow-hidden w-full">
        <div className="marquee-track">
          {copies.map((item, index) => {
            const logoFile = logoMap[brand][item.name];
            return (
              <Link
                key={`${item.name}-${index}`}
                href="/products"
                className="shrink-0 flex flex-col items-center text-center group"
                style={{ width: ITEM_WIDTH }}
              >
                <div className="w-20 h-20 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
                  <img
                    src={`/logos/${brand}/${logoFile}`}
                    alt={item.name}
                    className="w-20 h-20 object-contain"
                    draggable={false}
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-gray-800 group-hover:text-gray-900 px-2 leading-tight">
                  {item.name}
                </p>
                {item.suggestion && (
                  <p
                    className="mt-1 text-[10px] leading-tight px-2"
                    style={{ color: theme.primary }}
                  >
                    {item.suggestion}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}