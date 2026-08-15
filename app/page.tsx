import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import TripFinder from "@/components/TripFinder";
import DestinationShowcase from "@/components/DestinationShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import PackageShowcase from "@/components/PackageShowcase";
import WhyExplorekey from "@/components/WhyExplorekey";
import HowItWorks from "@/components/HowItWorks";
import TravelStories from "@/components/TravelStories";
import WhatsAppConversion from "@/components/WhatsAppConversion";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <TripFinder />
      <DestinationShowcase />
      <ExperienceSection />
      <PackageShowcase />
      <WhyExplorekey />
      <HowItWorks />
      <TravelStories />
      <WhatsAppConversion />
      <FinalCTA />
    </>
  );
}