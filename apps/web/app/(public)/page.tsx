import { headers } from 'next/headers';
import { getTheme } from '../../lib/getTheme';
import { homeApi } from '../../lib/api/home';
import HeroSlider from '../../components/home/HeroSlider';
import BrandIntroSection from '../../components/home/BrandIntro';
import FeaturedProducts from '../../components/home/FeaturedProducts';
import CategoryShowcase from '../../components/home/CategoryShowcase';
import Testimonials from '../../components/home/Testimonials';
import CTASection from '../../components/home/CTASection';
import NewsletterSection from '../../components/home/NewsletterSection';
import BrandSwitch from '../../components/home/BrandSwitch';

export default async function HomePage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  try {
    const response = await homeApi.getHomeData(brand);
    
    if (response.status !== 'success' || !response.data) {
      throw new Error('Failed to load home data');
    }

    const { banners, brandIntro, featuredProducts, categories, testimonials } = response.data;

    return (
      <main className="min-h-screen">
        <HeroSlider banners={banners} theme={theme} />
        <BrandIntroSection intro={brandIntro} theme={theme} />
        <FeaturedProducts products={featuredProducts} theme={theme} />
        <CategoryShowcase categories={categories} theme={theme} />
         <BrandSwitch theme={theme} brand={brand} /> 
        <Testimonials testimonials={testimonials} theme={theme} />
        <CTASection theme={theme} />
        <NewsletterSection theme={theme} />
      </main>
    );

  } catch (error) {
    console.error('Error loading home page:', error);
    
    // Fallback with default content
    return (
      <main className="min-h-screen">
        <HeroSlider banners={[]} theme={theme} />
        <BrandIntroSection 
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
        />
        <BrandSwitch theme={theme} brand={brand} />
        <CTASection theme={theme} />
        <NewsletterSection theme={theme} />
      </main>
    );
  }
}