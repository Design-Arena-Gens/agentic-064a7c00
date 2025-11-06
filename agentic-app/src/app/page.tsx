import { HeroSection } from "@/components/HeroSection";
import { KnowledgeHub } from "@/components/KnowledgeHub";
import { MetricGrid } from "@/components/MetricGrid";
import { PriorityActions } from "@/components/PriorityActions";
import { ProgramHighlights } from "@/components/ProgramHighlights";
import { RegionalSpotlight } from "@/components/RegionalSpotlight";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportSection } from "@/components/SupportSection";
import { TrendInsights } from "@/components/TrendInsights";

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="space-y-20 pb-20 pt-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-0">
          <HeroSection />
        </div>
        <MetricGrid />
        <ProgramHighlights />
        <PriorityActions />
        <TrendInsights />
        <RegionalSpotlight />
        <KnowledgeHub />
        <SupportSection />
      </main>
      <SiteFooter />
    </div>
  );
}
