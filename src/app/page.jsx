import React from "react";
import HeroSection from "@/components/landing/hero";
// import LeadGenerationForm from "@/components/landing/LeadGenerationForm";
import SupportBox from "@/components/landing/SupportBox";
// import TrustBadges from "@/components/landing/TrustBadges";
import AboutSection from "@/components/landing/about";
// import CsrBanner from "@/components/landing/CsrBanner";
import ServicesSection from "@/components/landing/service";
// import HowItWorksSection from "@/componant/landing/howto";
import WhyChooseUsSection from "@/components/landing/whyWeBest";
import TestimonialsSection from "@/components/landing/testimonials";
import FaqSection from "@/components/landing/faq";
import AppDownloadSection from "@/components/landing/AppDownloadSection";

export const metadata = {
  title: "CLEZO - India's Leading Dry Cleaning And Laundry Chain",
  description: "6 years of care for clothes with CLEZO - 100% PERC-free eco friendly dry cleaning and laundry services for clothes, shoes, sofas, steam press & bags in Thane & Pune.",
};

export default function Home() {
  return (
    <React.Fragment>
      <HeroSection />
      <main role="main" className="relative">
        {/* <TrustBadges /> */}
        <AboutSection />
        {/* <CsrBanner /> */}
        {/* <LeadGenerationForm /> */}
        <SupportBox />
        <ServicesSection />
        {/* <HowItWorksSection /> */}
        <WhyChooseUsSection />
        <TestimonialsSection />
        <FaqSection />
        <AppDownloadSection />
      </main>
    </React.Fragment>
  );
}
