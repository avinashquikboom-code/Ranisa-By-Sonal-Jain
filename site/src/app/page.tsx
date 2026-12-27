import { HeroSection } from "@/components/home/HeroSection";
import { CollectionSection } from "@/components/home/CollectionSection";
import { TrendingRentals } from "@/components/home/TrendingRentals";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyRentFromRanisa } from "@/components/home/WhyRentFromRanisa";
import { VisitStore } from "@/components/home/VisitStore";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionSection />
      <TrendingRentals />
      <HowItWorks />
      <WhyRentFromRanisa />
      <VisitStore />
    </>
  );
}
