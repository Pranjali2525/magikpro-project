import { headers } from "next/headers";
import { getTheme } from "../../lib/getTheme";
import { homeApi } from "../../lib/api/home";
import HeroSlider from "../../components/home/HeroSlider";
import TrustedCustomerVideos from "../../components/home/TrustedCustomerVideos";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import ShopByConcernSection from "../../components/home/ShopByConcernSection";
import Testimonials from "../../components/home/Testimonials";
import NewsletterSection from "../../components/home/NewsletterSection";
import BrandSwitch from "../../components/home/BrandSwitch";
import SectionReveal from "../../components/common/SectionReveal";
import ProductMarquee from "../../components/home/ProductMarquee";
import HeroContent from "../../components/home/HeroContent";

type BrandType = "magikpro" | "nutrinative";

export default async function HomePage() {
  const headerList = await headers();
  const brandSlug = headerList.get("x-brand") || "magikpro";

  const brand: BrandType =
    brandSlug === "magikpro" || brandSlug === "nutrinative"
      ? (brandSlug as BrandType)
      : "magikpro";

  const theme = getTheme(brand);

  try {
    const response = await homeApi.getHomeData(brand);

    if (response.status !== "success" || !response.data) {
      throw new Error("Failed to load home data");
    }

    const { banners, featuredProducts, testimonials } = response.data;

    return (
      <main className="min-h-screen overflow-x-hidden bg-white">
        <SectionReveal>
          <HeroSlider banners={banners} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.02}>
          <ProductMarquee theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.02}>
          <HeroContent theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.04}>
          <ShopByConcernSection theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <FeaturedProducts products={featuredProducts} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.12}>
          <TrustedCustomerVideos theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.16}>
          <Testimonials testimonials={testimonials} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <BrandSwitch brand={brand} />
        </SectionReveal>
        {/* <BrandIntroSection intro={brandIntro} theme={theme} /> */}
        <SectionReveal delay={0.24}>
          <NewsletterSection theme={theme} />
        </SectionReveal>
      </main>
    );
  } catch (error) {
    console.error("Error loading home page:", error);

    // Fallback with default content
    return (
      <main className="min-h-screen overflow-x-hidden bg-white">
        <SectionReveal>
          <HeroSlider banners={[]} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.02}>
          <ProductMarquee theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.02}>
          <HeroContent theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.04}>
          <FeaturedProducts products={[]} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <ShopByConcernSection theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.12}>
          <TrustedCustomerVideos theme={theme} brand={brand} />
        </SectionReveal>
        <SectionReveal delay={0.16}>
          <Testimonials testimonials={[]} theme={theme} />
        </SectionReveal>
        <SectionReveal delay={0.18}>
          <BrandSwitch brand={brand} />
        </SectionReveal>
        {/* <BrandIntroSection
          intro={{
            title: `Welcome to ${theme.displayName}`,
            description: theme.name === 'magikpro'
              ? 'Discover innovative solutions for your digital transformation journey.'
              : 'Embrace a healthier lifestyle with our natural products.',
            yearsInBusiness: 5,
            customers: '10,000+',
            products: 50
          }}
          theme={theme}
        /> */}
        <SectionReveal delay={0.24}>
          <NewsletterSection theme={theme} />
        </SectionReveal>
      </main>
    );
  }
}
