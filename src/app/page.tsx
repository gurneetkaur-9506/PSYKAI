import { CuratedCollections } from "@/components/landing/CuratedCollections";
import { DiscoverByFormat } from "@/components/landing/DiscoverByFormat";
import { EditorsPicks } from "@/components/landing/EditorsPicks";
import { ExploreTopics } from "@/components/landing/ExploreTopics";
import { HeroSection } from "@/components/landing/HeroSection";
import { IntelligentDiscovery } from "@/components/landing/IntelligentDiscovery";

export default function Home() {
  return (
    <main id="top">
      <HeroSection />
      <EditorsPicks />
      <ExploreTopics />
      <DiscoverByFormat />
      <CuratedCollections />
      <IntelligentDiscovery />
    </main>
  );
}
