import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeSection } from '@/components/sections/MarqueeSection';
import { FeaturedCollection } from '@/components/sections/FeaturedCollection';
import { MaterialsSection } from '@/components/sections/MaterialsSection';
import { SocialProofSection } from '@/components/sections/SocialProofSection';
import { AIDiscoverySection } from '@/components/sections/AIDiscoverySection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <FeaturedCollection />
      <MaterialsSection />
      <SocialProofSection />
      <AIDiscoverySection />
      <CTASection />
    </>
  );
}
