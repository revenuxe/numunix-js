import Link from "next/link";
import Header from "@/components/numunix/Header";
import Hero from "@/components/numunix/Hero";
import LogoMarquee from "@/components/numunix/LogoMarquee";
import PlatformIntro from "@/components/numunix/WorkflowVisualization";
import FeatureScroller from "@/components/numunix/FeatureScroller";
import IndustriesSection from "@/components/numunix/IndustriesSection";
import {
  AIAgentsSection,
  DispatchSection,
  SecuritySection,
  BuiltWithNumunix,
  FinalCTA,
} from "@/components/numunix/DarkSections";
import {
  AutomationWorkflow,
  IndustryCarousel,
  FeatureDirectory,
  AnalyticsDemo,
  BlogCards,
} from "@/components/numunix/LightSections";
import Footer from "@/components/numunix/Footer";
import { ContactFormSection } from "@/components/numunix/ContactFormSection";
import { HOMEPAGE_REPAIR, type RepairCategory } from "@/content/homepage-repairs";
import { CategoryProvider } from "./category";

export function RepairHomepage({ category }: { category: RepairCategory }) {
  return (
    <CategoryProvider category={category}>
      <HomepageContent category={category} />
    </CategoryProvider>
  );
}

function HomepageContent({ category }: { category: RepairCategory }) {
  const content = HOMEPAGE_REPAIR[category];
  return (
    <div className="bg-ink-900" data-repair-category={category}>
      <Header />
      <main>
        <Hero
          breadcrumb={
            <nav aria-label="Breadcrumb" className="text-sm text-navytext">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/" className="text-primary underline underline-offset-4">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">
                  {category === "electronics" ? "Electronics repair" : "Home appliance repair"}
                </li>
              </ol>
            </nav>
          }
          headline={content.headline}
          accent={content.accent}
          intro={content.intro}
          primaryLabel="BOOK A REPAIR"
          secondaryLabel="WHAT WE REPAIR"
        />
        <LogoMarquee />
        <PlatformIntro />
        <nav aria-label="Other repair category" className="border-y border-border bg-paper py-6">
          <div className="shell flex flex-wrap items-center justify-between gap-3">
            <p className="text-base text-navytext">
              {category === "electronics"
                ? "Need help with a home appliance?"
                : "Looking for electronics repair?"}
            </p>
            <a
              href={category === "electronics" ? "/appliances" : "/electronics"}
              className="text-sm text-primary underline underline-offset-4"
            >
              {category === "electronics"
                ? "Explore appliance repairs in Bangalore"
                : "Explore electronics repairs in Bangalore"}
            </a>
          </div>
        </nav>
        <FeatureScroller />
        <AIAgentsSection />
        <AutomationWorkflow />
        <DispatchSection />
        <IndustryCarousel />
        <FeatureDirectory />
        <IndustriesSection />
        <SecuritySection />
        <BuiltWithNumunix />
        <AnalyticsDemo />
        <BlogCards />
        <FinalCTA />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
}
