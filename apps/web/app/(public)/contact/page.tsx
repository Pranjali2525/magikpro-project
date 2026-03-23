import { headers } from "next/headers";
import { getTheme } from "../../../lib/getTheme";
import { brandApi } from "../../../lib/api/brand";
import ContactHero from "../../../components/contact/ContactHero";
import ContactInfo from "../../../components/contact/ContactInfo";
import ContactMap from "../../../components/contact/ContactMap";
import ContactFAQ from "../../../components/contact/ContactFAQ";
import ContactTabs from "../../../components/contact/ContactTabs";

const getBrandId = (brand: string) => {
  return brand === "magikpro"
    ? "69960b4bcf9512a705fec179"
    : "69960b5fcf9512a705fec17d";
};

// Helper function to safely convert null to undefined
const safeString = (value: string | null | undefined): string | undefined => {
  if (value === null || value === undefined) return undefined;
  return value;
};

export default async function ContactPage() {
  const headerList = await headers();
  const brandSlug = headerList.get("x-brand") || "magikpro";
  const theme = getTheme(brandSlug);
  const brandId = getBrandId(brandSlug);
  const isMagikPro = brandSlug === "magikpro";

  try {
    // Fetch brand data from API
    const brandData = await brandApi.getBrandAbout(brandSlug);
    
    // Convert null values to undefined for proper type safety
    const brand = {
      phone: safeString(brandData.phone),
      email: safeString(brandData.email),
      address: safeString(brandData.address),
      name: brandData.name,
      slug: brandData.slug,
      primaryColor: safeString(brandData.primaryColor),
      secondaryColor: safeString(brandData.secondaryColor),
      logo: safeString(brandData.logo),
    };

    return (
      <div className="min-h-screen bg-white">
        {/* Hero Section with Natural Badges */}
        <ContactHero theme={theme} isMagikPro={isMagikPro} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Centered Tabs */}
          <ContactTabs brandId={brandId} theme={theme} isMagikPro={isMagikPro} />

          {/* Form Section - Takes full width */}
          <div className="mt-8">
            {/* Form content is inside ContactTabs component */}
          </div>

          {/* Get in Touch Section - Centered after form */}
          <div className="mt-16 flex justify-center">
            <div className="w-full max-w-3xl">
              <ContactInfo brand={brand} theme={theme} isMagikPro={isMagikPro} />
            </div>
          </div>

          {/* Map Section */}
          <ContactMap theme={theme} isMagikPro={isMagikPro} brand={brandSlug} />

          {/* FAQ Section */}
          <ContactFAQ theme={theme} isMagikPro={isMagikPro} />
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching brand data:", error);

    // Fallback with default data
    const fallbackBrand = {
      email: isMagikPro ? "hello@magikpro.com" : "hello@nutrinative.com",
      phone: isMagikPro ? "+91 98765 43210" : "+91 98765 43211",
      address: isMagikPro 
        ? "123 Wellness Avenue, Green Valley, Mumbai - 400001"
        : "456 Nature Park, Organic District, Bangalore - 560001",
      name: isMagikPro ? "MagikPro" : "NutriNative",
      slug: brandSlug,
      primaryColor: isMagikPro ? "#2563EB" : "#059669",
      secondaryColor: isMagikPro ? "#3B82F6" : "#10B981",
      logo: null,
    };

    // Convert fallback values as well
    const safeFallbackBrand = {
      ...fallbackBrand,
      primaryColor: safeString(fallbackBrand.primaryColor),
      secondaryColor: safeString(fallbackBrand.secondaryColor),
      logo: safeString(fallbackBrand.logo),
    };

    return (
      <div className="min-h-screen bg-white">
        <ContactHero theme={theme} isMagikPro={isMagikPro} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ContactTabs brandId={brandId} theme={theme} isMagikPro={isMagikPro} />

          <div className="mt-8" />

          <div className="mt-16 flex justify-center">
            <div className="w-full max-w-3xl">
              <ContactInfo brand={safeFallbackBrand} theme={theme} isMagikPro={isMagikPro} />
            </div>
          </div>

          <ContactMap theme={theme} isMagikPro={isMagikPro} brand={brandSlug} />
          <ContactFAQ theme={theme} isMagikPro={isMagikPro} />
        </div>
      </div>
    );
  }
}