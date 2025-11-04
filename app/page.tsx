import { HeroSection } from "./components/HeroSection";
import { EpisodeCarousel } from "./components/EpisodeCarousel";
import { CharacterSpotlight } from "./components/CharacterSpotlight";
import { TeaserSequence } from "./components/TeaserSequence";
import { DistributionPlan } from "./components/DistributionPlan";
import { CallToAction } from "./components/CallToAction";

export default function Page() {
  return (
    <main>
      <div className="star-field" />
      <div className="grid" />
      <div className="noise" />

      <HeroSection />
      <TeaserSequence />
      <EpisodeCarousel />
      <CharacterSpotlight />
      <DistributionPlan />
      <CallToAction />
    </main>
  );
}
