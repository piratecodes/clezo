import React from 'react';
import Hero from '@/components/services/Hero';
import DynamicSection from '@/components/services/DynamicSections';
import ServiceProducts from '@/components/services/ServiceProducts';
import Testimonials from '@/components/landing/testimonials';

export default function ServiceTemplate({ categoryData }) {
  // Extract fields from categoryData
  const {
    headerBadge,
    headerTitle,
    headerIntroText,
    name,
    sections,
    faqBadge,
    faqTitle,
    faqDescription,
    faqCtaBadge,
    faqCtaTitle,
    faqCtaDescription,
    faqs,
  } = categoryData;

  return (
    <main className="bg-slate-50/30 overflow-x-clip">
      
      {/* 1. HERO */}
      <Hero
        badge={headerBadge}
        title={headerTitle || name}
        introText={headerIntroText || `Experience the best ${name} services with premium garment care.`}
      />

      {/* 2. DYNAMIC CONTENT (Sections + FAQs) */}
      <DynamicSection
        sections={sections}
        faqs={faqs}
        faqBadge={faqBadge}
        faqTitle={faqTitle}
        faqDescription={faqDescription}
        faqCtaBadge={faqCtaBadge}
        faqCtaTitle={faqCtaTitle}
        faqCtaDescription={faqCtaDescription}
      />

      {/* 3. DYNAMIC PRODUCTS */}
      {categoryData.options && categoryData.options.length > 0 && (
        <ServiceProducts products={categoryData.options} />
      )}

      {/* 4. STATIC SECTIONS */}
      <Testimonials />

    </main>
  );
}