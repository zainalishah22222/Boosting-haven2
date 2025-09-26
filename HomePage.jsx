import React from "react";
import HeroSection from "../components/HeroSection";
import EafcSection from "../components/EafcSection";
import PricingSection from "../components/PricingSection";
import FeaturesSection from "../components/FeaturesSection";
import ReviewsSection from "../components/ReviewsSection";
import StatsSection from "../components/StatsSection";
import WhyChooseUsSection from "../components/WhyChooseUsSection";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <EafcSection />
      <PricingSection />
      <FeaturesSection />
      <ReviewsSection />
      <StatsSection />
      <WhyChooseUsSection />
    </main>
  );
};

export default HomePage;