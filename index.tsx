import { createFileRoute } from "@tanstack/react-router";

import { CategoryGrid } from "@/components/home/CategoryGrid";
import { AboutTeaser, FaqSection, FeedbackSection } from "@/components/home/ClosingSections";
import { FeaturedCalculators } from "@/components/home/FeaturedCalculators";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { LearnTeaser } from "@/components/home/LearnTeaser";
import { PopularConversions } from "@/components/home/PopularConversions";
import { WhyChoose } from "@/components/home/WhyChoose";

const TITLE = "ConvertWise — Every Measurement. One Smart Platform.";
const DESCRIPTION =
  "Convert units accurately, explore scientific formulas, and understand the mathematics behind every measurement.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The home page is only a list of sections; each one lives in src/components/home/.
function Index() {
  return (
    <>
      <Hero description={DESCRIPTION} />
      <PopularConversions />
      <CategoryGrid />
      <FeaturedCalculators />
      <HowItWorks />
      <LearnTeaser />
      <WhyChoose />
      <FaqSection />
      <AboutTeaser />
      <FeedbackSection />
    </>
  );
}
