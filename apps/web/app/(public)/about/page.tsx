import { headers } from 'next/headers';
import { brandApi } from '../../../lib/api/brand';
import HeroSection from '../../../components/about/HeroSection';
import StorySection from '../../../components/about/StorySection';
import MissionVision from '../../../components/about/MissionVision';
import ValuesSection from '../../../components/about/ValuesSection';
import StatsSection from '../../../components/about/StatsSection';
import TeamSection from '../../../components/about/TeamSection';
import ContactCTA from '../../../components/about/ContactCTA';

export default async function AboutPage() {
  const headerList = await headers();
  const brandSlug = headerList.get('x-brand') || 'magikpro';
  
  try {
    const brand = await brandApi.getBrandAbout(brandSlug);

    return (
      <div className="min-h-screen bg-white">
        <HeroSection brand={brand} />
        <StorySection brand={brand} />
        <MissionVision brand={brand} />
        <StatsSection brand={brand} />
        <ValuesSection brand={brand} />
        <TeamSection brand={brand} />
        <ContactCTA brand={brand} />
      </div>
    );
  } catch (error) {
    return (
      <div className="min-h-screen bg-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">About Us</h1>
            <p className="text-gray-600">
              Failed to load about page information. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }
}