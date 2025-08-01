import Hero from "./Hero";
import AboutSection from "./AboutSection";
import StatsSection from "./StatsSection";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./HowItWorksSection";
import TestimonialsSection from "./TestimonialsSection";
import JoinViberrSection from "./JoinViberrSection";
import FAQSection from "./FAQSection";
import MissionSection from "./MissionSection";
import WaitlistBanner from "./WaitlistBanner";
import Footer from "./Footer";

export default function Page() {
  return (
    <div>
      <Hero />
      <div className="mx-auto max-w-7xl">
        <AboutSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <JoinViberrSection />
        <FAQSection />
        {/* <MissionSection /> */}
      </div>
      <WaitlistBanner />
      <Footer />
    </div>
  );
}
