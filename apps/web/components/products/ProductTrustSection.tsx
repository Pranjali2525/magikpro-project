"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { promoApi } from "../../lib/api/promos";
import { ActivePromo } from "../../types/promo";
import {
  BadgeCheck,
  Compass,
  Eye,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Truck,
  UtensilsCrossed,
  Leaf,
  Recycle,
  Rocket,
  Search,
  Circle,
  ChevronDown,
} from "lucide-react";

interface ProductTrustSectionProps {
  brand: string;
  theme: any;
  imageSrc?: string;
}

export default function ProductTrustSection({ brand, theme, imageSrc }: ProductTrustSectionProps) {
  const accent = theme?.primary || "#16a34a";
  const isNutriNative = brand === "nutrinative";
  const isMagikPro = brand === "magikpro";
  const headingFont = { fontFamily: "\"Fraunces\", \"Georgia\", serif" };
  const [now, setNow] = useState(() => Date.now());
  const [activePromos, setActivePromos] = useState<ActivePromo[]>([]);
  const [openFaqIndexes, setOpenFaqIndexes] = useState<number[]>([]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 60000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchActivePromos = async () => {
      try {
        const response = await promoApi.getActivePromos(brand);
        if (response?.success && Array.isArray(response.promos)) {
          setActivePromos(response.promos);
        }
      } catch {
        setActivePromos([]);
      }
    };

    fetchActivePromos();

    const refreshInterval = window.setInterval(fetchActivePromos, 5 * 60 * 1000);
    return () => window.clearInterval(refreshInterval);
  }, [brand]);

  const promoMarqueeText = useMemo(() => {
    const getRemainingLabel = (endDate: string) => {
      const end = new Date(endDate);
      const diff = end.getTime() - now;

      if (!Number.isFinite(end.getTime()) || diff <= 0) return "ending soon";

      const totalMinutes = Math.floor(diff / (1000 * 60));
      const days = Math.floor(totalMinutes / (60 * 24));
      const hours = Math.floor((totalMinutes % (60 * 24)) / 60);

      if (days > 0) return `ends in ${days} day${days > 1 ? "s" : ""}`;
      return `ends in ${hours} hour${hours > 1 ? "s" : ""}`;
    };

    if (activePromos.length === 0) {
      return "Check active offers in our promotions section for latest savings and shipping deals.";
    }

    const parts = activePromos.map((promo) => {
      const discountLabel = promo.discountType === "percentage"
        ? `${promo.discountValue}% OFF`
        : `₹${promo.discountValue} OFF`;
      const minOrderLabel = promo.minOrderValue ? `on orders above ₹${promo.minOrderValue}` : "on eligible orders";
      const endLabel = getRemainingLabel(promo.endDate);
      return `${discountLabel} ${minOrderLabel}. Use code ${promo.code}. ${endLabel}.`;
    });

    return parts.join("  |  ");
  }, [activePromos, now]);

  const noPromoMessage = isMagikPro
    ? "No active promos right now. Check back soon for MagikPro offers."
    : "No active promos right now. Check back soon for fresh Nutri Native offers.";

  const quickRecipeItems = isNutriNative
    ? [
        "1 roti / paratha / tortilla / khakhra",
        "2 tbsp Shenga chutney",
        "Ghee or butter",
        "Grated carrot/cucumber (optional)",
      ]
    : [
        "MagikPro Mocha Chill - mix with cold milk + ice cubes. Shake well.",
        "Optional: add a dash of cinnamon or cacao nibs.",
      ];
  const highlights = isMagikPro
    ? [
        "100% Plant-Based Superfoods",
        "Light Caffeine Kick from Natural Coffee",
        "Naturally Sweetened with Dates",
        "No Refined Sugar, Preservatives, or Artificial Additives",
      ]
    : [
        "100% Natural",
        "No Preservatives",
        "Lab Tested",
        isNutriNative ? "No Artificial Flavours" : "Guilt-Free",
        "No Added Colours",
        isNutriNative ? "Travel & Tiffin Friendly" : "Gluten-Free",
        isNutriNative ? "Jain Friendly" : "Hygienic Processing",
        "100% Hygiene",
      ];

  const usageCards = isMagikPro
    ? [
        {
          title: "Add 2 Scoops",
          description: "Add 2 scoops of the drink mix to a glass.",
        },
        {
          title: "Stir or Shake",
          description: "Mix into hot or cold milk or water for a power-packed coffee drink.",
        },
        {
          title: "Sip and Enjoy",
          description: "Enjoy pre-workout or mid-day for energy without sugar.",
        },
      ]
    : [
        {
          title: isNutriNative ? "Spread It" : "Hot or Cold Milk",
          description: isNutriNative
            ? "On toast, sandwiches, or rotis for a protein-rich punch."
            : "Mix one serving in milk and stir well for a smooth daily drink.",
        },
        {
          title: isNutriNative ? "Sprinkle It" : "Blend in Smoothies",
          description: isNutriNative
            ? "Over salads, grain bowls, or roasted veggies for nutty crunch."
            : "Add with fruits, oats, or nuts for a richer nutrition boost.",
        },
        {
          title: isNutriNative ? "Dip or Mix It" : "10-Second Routine",
          description: isNutriNative
            ? "Blend with curd/yogurt/oil or stir into hot rice and millets."
            : "Quick to prepare for kids, adults, and busy professionals.",
        },
      ];

  const magikProBodyBenefits = [
    "Clean coffee energy with no spikes or crash.",
    "Sweetened with dates, not sugar.",
    "Adaptogens for hormone and mood support.",
    "No additives, no sugar, no compromise.",
  ];

  const bodyBenefits = [
    "Rich Plant Protein: fuels muscles and promotes satiety.",
    "Dietary Fiber: supports digestion and gut health.",
    "Heart-Healthy Fats: helps maintain healthy lipid balance.",
    "Natural antioxidants for everyday wellness support.",
  ];

  const magikProFaqItems = [
    {
      question: "Is there any added sugar or jaggery?",
      answer: "None. Only sweetened with dates.",
    },
    {
      question: "Can I drink this instead of coffee?",
      answer: "Yes. You can enjoy coffee flavors while fueling your body with clean, balanced nutrition.",
    },
    {
      question: "Will it keep me full?",
      answer: "Yes. Oats, nuts, and seeds provide lasting satiety.",
    },
    {
      question: "Is it suitable for women?",
      answer: "Absolutely. It is hormone-friendly and clean.",
    },
    {
      question: "Does it work with cold milk?",
      answer: "Absolutely. It tastes great with both hot or cold milk as well as water.",
    },
    {
      question: "Is this diabetic-friendly?",
      answer: "It is naturally sweetened with dates and has no added sugar, so it can be suitable for low-GI lifestyles.",
    },
  ];

  const faqItems = [
    {
      question: "Q: Is it Jain Friendly?",
      answer: "Yes, it is Jain-friendly. It doesn't contain onion, garlic, or any non-Jain ingredients.",
    },
    {
      question: "Q: Is it too spicy for kids?",
      answer: "No! It's crafted with balanced spice levels, mild to medium heat, family-friendly.",
    },
    {
      question: "Q: Can I use it daily?",
      answer: "Absolutely! It's designed for daily use to add both nutrition and flavor.",
    },
    {
      question: "Q: Is it vegan?",
      answer: "Yes. Completely plant-based, no animal products involved.",
    },
    {
      question: "Q: How long will it stay fresh?",
      answer: "Stays fresh up to 5 months when stored in an airtight container and a cool and dry place. Refrigeration extends freshness further.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaqIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const assuranceCards = [
    {
      title: "Fast Shipping",
      description: "Quick dispatch with careful packaging and local delivery support.",
      icon: <Truck size={18} />,
    },
    {
      title: "Purity and Hygiene",
      description: "Made with quality-first checks and clean handling standards.",
      icon: <ShieldCheck size={18} />,
    },
    {
      title: "Always Reachable",
      description: "Responsive support for order tracking, usage, and product queries.",
      icon: <Headphones size={18} />,
    },
  ];

  const valueStories = [
    {
      title: "Handpicked Ingredients",
      detail: "Selected ingredients for reliable quality and balanced nutrition.",
      icon: <Leaf size={17} />,
    },
    {
      title: "Sustainability Promise",
      detail: "Thoughtful sourcing and low-waste packaging where possible.",
      icon: <Recycle size={17} />,
    },
    {
      title: "Quick Recipe Tip",
      detail: "Use in milk, smoothies, oats, or daily snacks for easy nutrition.",
      icon: <UtensilsCrossed size={17} />,
    },
  ];

  const exploreCards = [
    {
      title: "Explore All Products",
      description: "Browse complete product range by goals, taste, and lifestyle.",
      href: "/products",
      icon: <Compass size={16} />,
    },
    {
      title: "Find What Fits You",
      description: "Use filters to quickly discover the right product for your routine.",
      href: "/products",
      icon: <Search size={16} />,
    },
    {
      title: "Check Product FAQs",
      description: "Get clear answers before buying for safer and confident choices.",
      href: "/faqs",
      icon: <ShieldCheck size={16} />,
    },
  ];

  return (
    <section
      className="relative mt-14 mb-10 overflow-hidden rounded-[28px] border border-emerald-100/70 text-[color:var(--trust-ink)] shadow-[0_18px_55px_-28px_rgba(15,118,110,0.55)]"
      style={{
        backgroundColor: "#f6fbf8",
        backgroundImage: "radial-gradient(circle at 10% 10%, rgba(16,185,129,0.18), transparent 55%), radial-gradient(circle at 85% 15%, rgba(14,165,233,0.18), transparent 55%), linear-gradient(135deg, rgba(236,253,245,0.95), rgba(255,251,235,0.95) 45%, rgba(240,249,255,0.95))",
        ["--trust-accent" as any]: accent,
        ["--trust-ink" as any]: "#0f172a",
      }}
    >
      <div className="border-b border-amber-200/70 bg-white/70 px-6 py-2.5 text-xs font-semibold text-amber-900 backdrop-blur sm:px-8 lg:px-10">
        {activePromos.length > 0 ? (
          <div className="relative overflow-hidden" aria-live="polite">
            <motion.div
              className="flex min-w-max whitespace-nowrap"
              animate={{ x: ["0%", "-33.333%"] }}
              transition={{ duration: 26, ease: "linear", repeat: Infinity }}
            >
              {[0, 1, 2].map((item) => (
                <span key={item} className="mr-10 inline-flex items-center gap-2">
                  <span>{promoMarqueeText}</span>
                </span>
              ))}
            </motion.div>
          </div>
        ) : (
          <p className="text-center text-xs font-semibold text-amber-900">
            {noPromoMessage}
          </p>
        )}
      </div>

      <div className="border-b border-emerald-100/70 bg-white/85 px-6 py-3.5 backdrop-blur sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2 text-sm md:flex-row md:items-center md:justify-between">
          <div className="inline-flex items-center gap-1.5 font-medium text-gray-700">
            <Eye size={15} className="text-emerald-600" />
            Popular products are being viewed heavily in the last 24 hours.
          </div>
          <div className="inline-flex items-center gap-3 text-gray-700">
            <span className="inline-flex items-center gap-1">
              <Circle size={10} className="fill-emerald-500 text-emerald-500" />
              20 people have this in cart
            </span>
            <span className="inline-flex items-center gap-1">
              <Rocket size={15} className="text-orange-500" />
              400+ units sold recently
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:p-10">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 transition-transform duration-300 hover:scale-105">
            <BadgeCheck size={14} style={{ color: accent }} />
            {isNutriNative
              ? "Trust, Purity and Jain Friendly"
              : isMagikPro
                ? "Bold Focus. Clean Energy. Zero Compromise."
                : "Trust, purity, and better choices"}
          </div>

          <h2 className="text-2xl font-bold leading-tight text-emerald-950 sm:text-3xl" style={headingFont}>
            {isNutriNative
              ? "Nutri Native - Naturally Nourishing, Perfectly Seasoned."
              : isMagikPro
                ? "MagikPro – Naturally Delicious Health Drinks for Every Lifestyle"
                : "Feel safe, choose confidently, and explore products you can trust."}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-900/80 sm:text-base">
            {isNutriNative
              ? "Crafted with superfoods, Ayurvedic wisdom, and natural ingredients for kids, teens, professionals, and families."
              : isMagikPro
                ? (
                    <>
                      Clean nutrition meets real flavor.<br />
                      Crafted with superfoods, Ayurvedic herbs, and natural sweetness for kids, teens, professionals, and families.<br />
                      For mindful professionals, coffee lovers, and clean eaters.
                    </>
                  )
                : "Every product goes through ingredient screening, hygiene checks, and clear labeling so customers can explore with confidence."}
          </p>

          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-emerald-100 bg-linear-to-r from-emerald-50 to-sky-50 p-4" />
            <div className="space-y-2 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
              <p className="text-sm font-semibold text-amber-900">Why customers choose us</p>
              <ul className="space-y-1.5 text-sm text-amber-900/80">
                <li>Ingredient quality that matches label claims</li>
                <li>Focused on clean and practical formulations</li>
                <li>Reliable support from order to delivery</li>
              </ul>
            </div>
          </div>

        </div>

        {imageSrc && (
          <div className="relative h-full min-h-64 overflow-hidden rounded-2xl border border-emerald-100/70 bg-white/80 shadow-[0_18px_40px_-28px_rgba(15,118,110,0.45)]">
            <img
              src={imageSrc}
              alt={isMagikPro ? "MagikPro product" : "Nutri Native product"}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        )}
      </div>

      <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200/70 bg-linear-to-br from-emerald-50/80 to-white p-5">
            <h3 className="text-base font-semibold text-emerald-900" style={headingFont}>
              {isMagikPro ? "Ingredients" : "Handpicked Ingredients"}
            </h3>
            <p className="mt-2 text-sm text-emerald-900/85">
              {isMagikPro
                ? "Dried Black Dates Powder, Ragi Flour, Cocoa Powder (Unsweetened), Skimmed Milk Powder, Vanilla Powder, Amaranth (Rajgira) Flour, Almonds, Walnuts, Pumpkin Seeds, Watermelon Seeds, Oats, Makhana, Ashwagandha, Shatavari, Rock Salt, Coffee."
                : "Groundnuts (Peanuts), Red Chilli Powder, Cumin Seeds, Rocksalt, Asafoetida."}
            </p>
          </div>

          <div className="rounded-2xl border border-sky-200/70 bg-linear-to-br from-sky-50/80 to-white p-5">
            <h3 className="text-base font-semibold text-sky-900" style={headingFont}>
              {isMagikPro ? "Health Benefits" : "Sustainability Promise"}
            </h3>
            {isMagikPro ? (
              <ul className="mt-2 space-y-1.5 text-sm text-sky-900/85">
                <li>Promotes clean energy and mental clarity</li>
                <li>Supports hormonal balance and metabolism</li>
                <li>No sugar crash for low-GI lifestyles</li>
                <li>Boosts mood, stamina, and focus naturally</li>
              </ul>
            ) : (
              <>
                <ul className="mt-2 space-y-1.5 text-sm text-sky-900/85">
                  <li>Eco-friendly packaging where possible</li>
                  <li>Sourced from trusted native farmers</li>
                  <li>Crafted in small batches for consistent quality</li>
                </ul>
                <p className="mt-2 text-xs font-medium text-sky-800">Rooted in tradition, crafted for today.</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-emerald-950" style={headingFont}>Why This Feels Trustworthy</h3>
          <span className="text-xs uppercase tracking-wider text-emerald-700">Clean, practical, transparent</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {valueStories.map((item) => (
            <div key={item.title} className="rounded-xl border border-emerald-200/70 bg-linear-to-br from-emerald-50/80 to-white p-4">
              <div className="mb-2 inline-flex rounded-lg p-2" style={{ backgroundColor: `${accent}1A`, color: accent }}>
                {item.icon}
              </div>
              <p className="text-sm font-semibold text-emerald-950">{item.title}</p>
              <p className="mt-1.5 text-xs leading-5 text-emerald-900/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-emerald-100/70 bg-white/70 px-6 py-5 backdrop-blur sm:px-8 lg:px-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Highlights</p>
        <div className="flex flex-wrap gap-2.5">
          {highlights.map((item, index) => {
            const highlightStyles = isMagikPro
              ? [
                  "border-amber-200/70 bg-amber-50 text-amber-900",
                  "border-sky-200/70 bg-sky-50 text-sky-900",
                  "border-rose-200/70 bg-rose-50 text-rose-900",
                  "border-emerald-200/70 bg-emerald-50 text-emerald-900",
                ]
              : [
                  "border-emerald-200/70 bg-emerald-50 text-emerald-900",
                  "border-amber-200/70 bg-amber-50 text-amber-900",
                  "border-sky-200/70 bg-sky-50 text-sky-900",
                  "border-rose-200/70 bg-rose-50 text-rose-900",
                ];

            const styleClass = highlightStyles[index % highlightStyles.length];
            return (
              <span
                key={item}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${styleClass}`}
              >
                <CheckCircle2 size={12} className="text-emerald-600" />
                {item}
              </span>
            );
          })}
        </div>
      </div>

      <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-6 backdrop-blur sm:px-8 lg:px-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-emerald-950" style={headingFont}>Explore With Confidence</h3>
          <span className="text-xs uppercase tracking-wider text-emerald-700">Safe choices, better discovery</span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {exploreCards.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-xl border border-emerald-200/70 bg-linear-to-br from-emerald-50/80 to-white p-4 transition-transform hover:-translate-y-0.5"
            >
              <div className="mb-2 inline-flex rounded-lg p-2" style={{ backgroundColor: `${accent}1A`, color: accent }}>
                {item.icon}
              </div>
              <p className="text-sm font-semibold text-emerald-950">{item.title}</p>
              <p className="mt-1.5 text-xs leading-5 text-emerald-900/80">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-emerald-950" style={headingFont}>How to Enjoy {isNutriNative ? "NutriNative" : "MagikPro"} Products</h3>
          <span className="text-xs uppercase tracking-wider text-emerald-700">in 30 sec</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-amber-200/70 bg-linear-to-br from-amber-50/90 via-orange-50/90 to-rose-50/90 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-amber-900" style={headingFont}>Quick Recipe Tip</p>
              <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                Quick Mix
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-amber-900/90">
              {quickRecipeItems.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-lg bg-white/80 px-3 py-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {usageCards.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-sky-100/70 bg-linear-to-br from-white to-sky-50/80 p-4">
                <div
                  className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {index + 1}
                </div>
                <p className="text-sm font-semibold text-emerald-950">{item.title}</p>
                <p className="mt-1.5 text-xs leading-5 text-emerald-900/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isNutriNative && (
        <>
          <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-200/70 bg-linear-to-br from-rose-50/80 to-white p-5">
                <h3 className="text-base font-semibold text-rose-900" style={headingFont}>Why Your Body Will Love It</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-rose-900/85">
                  {bodyBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-rose-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200/70 bg-linear-to-br from-amber-50/80 to-white p-5">
                <h3 className="text-base font-semibold text-amber-900" style={headingFont}>Rooted in Nature, Perfected by Tradition</h3>
                <p className="mt-2 text-sm leading-6 text-amber-900/85">
                  Each blend is crafted using native ingredients celebrated for generations. We combine food wisdom with modern nutrition so there are no shortcuts on quality or taste.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
            <h3 className="text-lg font-semibold text-emerald-950" style={headingFont}>Frequently Asked Questions (FAQs)</h3>
            <div className="mt-2 rounded-2xl border border-emerald-100 bg-white">
              {faqItems.map((item, index) => {
                const isOpen = openFaqIndexes.includes(index);
                return (
                  <div key={item.question} className="border-b border-emerald-100 last:border-b-0">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left sm:px-4"
                    >
                      <span className="text-sm font-medium text-amber-900">{item.question}</span>
                      <ChevronDown
                        size={14}
                        className={`shrink-0 text-amber-700 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3 pb-2.5 sm:px-4">
                        <p className="text-sm leading-relaxed text-amber-900/80">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {isMagikPro && (
        <>
          <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-200/70 bg-linear-to-br from-rose-50/80 to-white p-5">
                <h3 className="text-base font-semibold text-rose-900" style={headingFont}>Why Your Body Will Love It</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-rose-900/85">
                  {magikProBodyBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-rose-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200/70 bg-linear-to-br from-amber-50/80 to-white p-5">
                <h3 className="text-base font-semibold text-amber-900" style={headingFont}>Built for Clean Focus. Backed by Superfoods.</h3>
                <p className="mt-2 text-sm leading-6 text-amber-900/85">
                  MagikPro SuperHealth Dark Coffee is more than a coffee-flavored drink. It is your clean-energy companion made for clarity, stamina, and real health results.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-100/70 bg-white/85 px-6 py-7 backdrop-blur sm:px-8 lg:px-10">
            <h3 className="text-lg font-semibold text-emerald-950" style={headingFont}>Frequently Asked Questions (FAQs)</h3>
            <div className="mt-2 rounded-2xl border border-emerald-100 bg-white">
              {magikProFaqItems.map((item, index) => {
                const isOpen = openFaqIndexes.includes(index);
                return (
                  <div key={item.question} className="border-b border-emerald-100 last:border-b-0">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left sm:px-4"
                    >
                      <span className="text-sm font-medium text-amber-900">{item.question}</span>
                      <ChevronDown
                        size={14}
                        className={`shrink-0 text-amber-700 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3 pb-2.5 sm:px-4">
                        <p className="text-sm leading-relaxed text-amber-900/80">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <div className="border-t border-emerald-100/70 bg-white/75 px-6 py-4 backdrop-blur sm:px-8 lg:px-10">
        <div className="grid gap-3 text-sm md:grid-cols-3">
          {assuranceCards.map((item) => (
            <div key={item.title} className="rounded-xl border border-emerald-100 bg-white px-3.5 py-3">
              <div className="mb-2 inline-flex rounded-lg p-2" style={{ backgroundColor: `${accent}1A`, color: accent }}>
                {item.icon}
              </div>
              <p className="text-sm font-semibold text-emerald-950">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-emerald-900/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



