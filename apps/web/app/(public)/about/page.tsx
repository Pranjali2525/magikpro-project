// app/(public)/about/page.tsx
import { headers } from "next/headers";
import { getTheme } from "../../../lib/getTheme";
import { brandApi } from "../../../lib/api/brand";
import HeroSection from "../../../components/about/HeroSection";
import StorySection from "../../../components/about/StorySection";
import MissionVision from "../../../components/about/MissionVision";
import ValuesSection from "../../../components/about/ValuesSection";
import StatsSection from "../../../components/about/StatsSection";
import TeamSection from "../../../components/about/TeamSection";
import ContactCTA from "../../../components/about/ContactCTA";
import PhilosophySection from "../../../components/about/PhilosophySection";
import HeritageSection from "../../../components/about/HeritageSection";

const safeString = (value: string | null | undefined): string | undefined => {
  if (value === null || value === undefined) return undefined;
  return value;
};

export default async function AboutPage() {
  const headerList = await headers();
  const brandSlug = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brandSlug);
  const isMagikPro = brandSlug === "magikpro";

  try {
    // Fetch brand about data from API
    const brandData = await brandApi.getBrandAbout(brandSlug);
    
    // Convert null values to undefined for proper type safety
    // Include all required fields for the Brand type
    const brand = {
      // Required fields from Brand type
      id: brandData.id || brandData._id || '',
      name: brandData.name || (isMagikPro ? "MagikPro" : "NutriNative"),
      slug: brandData.slug || brandSlug,
      domain: brandData.domain || (isMagikPro ? "magikpro.com" : "nutrinative.com"),
      createdAt: brandData.createdAt || new Date().toISOString(),
      // Optional fields
      phone: safeString(brandData.phone),
      email: safeString(brandData.email),
      address: safeString(brandData.address),
      primaryColor: safeString(brandData.primaryColor),
      secondaryColor: safeString(brandData.secondaryColor),
      logo: safeString(brandData.logo),
      about: brandData.about,
    };

    return (
      <div className="min-h-screen bg-white">
        <HeroSection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <PhilosophySection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <HeritageSection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <StorySection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <MissionVision brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <StatsSection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <ValuesSection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <TeamSection brand={brand} theme={theme} isMagikPro={isMagikPro} />
        <ContactCTA brand={brand} theme={theme} isMagikPro={isMagikPro} />
      </div>
    );
  } catch (error) {
    console.error("Error fetching about page data:", error);

    // Fallback with default data
    const fallbackBrand = {
      id: `fallback-${brandSlug}`,
      name: isMagikPro ? "MagikPro" : "NutriNative",
      slug: brandSlug,
      domain: isMagikPro ? "magikpro.com" : "nutrinative.com",
      createdAt: new Date().toISOString(),
      email: isMagikPro ? "hello@magikpro.com" : "hello@nutrinative.com",
      phone: isMagikPro ? "+91 98765 43210" : "+91 98765 43211",
      address: isMagikPro 
        ? "123 Wellness Avenue, Green Valley, Mumbai - 400001"
        : "456 Nature Park, Organic District, Bangalore - 560001",
      primaryColor: isMagikPro ? "#2563EB" : "#059669",
      secondaryColor: isMagikPro ? "#3B82F6" : "#10B981",
      logo: null,
      about: {
        title: `About ${isMagikPro ? "MagikPro" : "NutriNative"}`,
        description: isMagikPro 
          ? "MagikPro is dedicated to providing innovative solutions for your digital transformation journey."
          : "NutriNative is committed to bringing you the finest natural, preservative-free nutrition products.",
        mission: "To deliver quality and innovation in everything we do.",
        vision: "To be the most trusted brand in our industry.",
        story: `Founded in 2020, ${isMagikPro ? "MagikPro" : "NutriNative"} has grown from a small startup to a trusted name in the industry.`,
        values: ["Customer First", "Quality Assurance", "Innovation", "Integrity", "Sustainability"],
        stats: {
          founded: "2020",
          customers: "10,000+",
          products: "500+",
          employees: "50+"
        },
        team: [
          { name: "John Doe", role: "Founder & CEO", image: null },
          { name: "Jane Smith", role: "Head of Operations", image: null }
        ]
      }
    };

    // Convert fallback values
    const safeFallbackBrand = {
      ...fallbackBrand,
      primaryColor: safeString(fallbackBrand.primaryColor),
      secondaryColor: safeString(fallbackBrand.secondaryColor),
      logo: safeString(fallbackBrand.logo),
    };

    return (
      <div className="min-h-screen bg-white">
        <HeroSection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <PhilosophySection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <HeritageSection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <StorySection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <MissionVision brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <StatsSection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <ValuesSection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <TeamSection brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
        <ContactCTA brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
      </div>
    );
  }
}