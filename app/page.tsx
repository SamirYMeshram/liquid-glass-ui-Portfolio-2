import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { CapabilityDeck } from '@/components/sections/CapabilityDeck';
import { JourneyStrip } from '@/components/sections/JourneyStrip';
import { ContactPanel } from '@/components/sections/ContactPanel';

export default function HomePage() {
  return (
    <main className="page-main page-main--home">
      <HeroSection />
      <FeaturedProjects />
      <CapabilityDeck />
      <JourneyStrip />
      <ContactPanel />
    </main>
  );
}
