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
  title: 'CLEZO Express Laundry Service - Dry Cleaning & Home Care',
  description: '6 years of care for clothes with CLEZO Express Laundry Service - hydrocarbon dry cleaning, shoe spa, sofas, kilo laundry, steam press & bags in Thane & Pune.',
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
