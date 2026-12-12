import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import AboutSection from "@/components/home/AboutSection";
import FocusAreas from "@/components/home/FocusAreas";
import FeaturedProgrammes from "@/components/home/FeaturedProgrammes";
import SocialModel from "@/components/home/SocialModel";
import AwardsSection from "@/components/home/AwardsSection";
import NewsSection from "@/components/home/NewsSection";
import PartnersStrip from "@/components/home/PartnersStrip";
import DonateCta from "@/components/home/DonateCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AboutSection />
      <FocusAreas />
      <FeaturedProgrammes />
      <SocialModel />
      <AwardsSection />
      <NewsSection />
      <PartnersStrip />
      <DonateCta />
    </>
  );
}
