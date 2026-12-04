"use client";

import React from 'react';
import OfferBannerSlider from '@/components/offers/OfferBannerSlider';
import OfferUrgencyTicker from '@/components/offers/OfferUrgencyTicker';
import OfferCardGrid from '@/components/offers/OfferCardGrid';
import UniversalOfferTerms from '@/components/offers/UniversalOfferTerms';
import UniversalOfferFaqs from '@/components/offers/UniversalOfferFaqs';
import OfferAppBannerCard from '@/components/offers/OfferAppBannerCard';
import OfferCtaSection from '@/components/offers/OfferCtaSection';

// Fallback offers shown only when backend data is unavailable in dev/offline environments
const FALLBACK_OFFERS = [
  {
    id: 1,
    title: "Flat 30% Off On Your First Clezo App Order",
    headline: "Flat 30% Off On Your First Clezo App Order in Thane & Pune",
    slug: "flat-30-off-first-order",
    badge: "Welcome Offer",
    code: "CLEZO30",
    showCouponCode: true,
    discount: "30% OFF",
    discountType: "PERCENTAGE",
    description: "Enjoy a promotional 30% discount on hydrocarbon dry cleaning, laundry by kilo, and steam pressing via the Clezo Mobile App.",
    terms: [
      "Valid for bookings made via the Clezo Mobile App",
      "Applicable on first order across Thane & Pune service areas",
      "Minimum order value ₹499",
      "Cannot be combined with other promotional coupons"
    ],
    bannerImage: {
      url: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80",
      alt: "Clezo Express Laundry Promotional Offer"
    },
    bannerImageAlt: "Clezo Express Laundry Promotional Offer",
    appStoreUrl: "https://apps.apple.com/in/app/clezo-express-laundry/id6756257943",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.quickdrycleaning.clezo",
    isLimitedTime: false,
    isActive: true,
    isFeatured: true,
  },
  {
    id: 2,
    title: "Flat ₹150 Off On Hydrocarbon Dry Cleaning",
    headline: "Save ₹150 Flat On Designer & Formal Dry Cleaning",
    slug: "flat-150-off-express-dry-cleaning",
    badge: "Dry Cleaning",
    code: "EXPRESS150",
    showCouponCode: true,
    discount: "₹150 FLAT",
    discountType: "FIXED",
    description: "Specialised hydrocarbon dry-cleaning care for designer garments, formal suits, lehengas, and delicate sarees.",
    terms: [
      "Redeemable on the Clezo Mobile App",
      "Minimum order value ₹799",
      "Subject to service availability in Thane & Pune"
    ],
    bannerImage: {
      url: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1200&q=80",
      alt: "Hydrocarbon Dry Cleaning Offer"
    },
    bannerImageAlt: "Hydrocarbon Dry Cleaning Offer",
    appStoreUrl: "https://apps.apple.com/in/app/clezo-express-laundry/id6756257943",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.quickdrycleaning.clezo",
    isLimitedTime: false,
    isActive: true,
    isFeatured: false,
  },
  {
    id: 3,
    title: "Home Upholstery & Shoe Care: Flat 25% Off",
    headline: "Refresh Curtains, Carpets & Shoes With 25% Off",
    slug: "festival-curtains-shoes-care",
    badge: "Specialised Care",
    code: "CARE25",
    showCouponCode: true,
    discount: "25% OFF",
    discountType: "PERCENTAGE",
    description: "Material-assessed cleaning for footwear and leather care, living room curtains, sofas, and carpets.",
    terms: [
      "Exclusive to Clezo Mobile App orders",
      "Valid on Shoe Spa and Home Upholstery categories",
      "Cannot be combined with other promotional coupons"
    ],
    bannerImage: {
      url: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80",
      alt: "Shoe Spa & Curtain Care Special"
    },
    bannerImageAlt: "Shoe Spa & Curtain Care Special",
    appStoreUrl: "https://apps.apple.com/in/app/clezo-express-laundry/id6756257943",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.quickdrycleaning.clezo",
    isLimitedTime: false,
    isActive: true,
    isFeatured: false,
  }
];

export default function OffersClient({ initialOffers }) {
  const rawOffers = Array.isArray(initialOffers)
    ? initialOffers
    : FALLBACK_OFFERS;
  const offers = [...rawOffers].sort((a, b) => {
    const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return timeB - timeA;
  });
  const firstTargetEndDate = offers.find(o => o.endDate)?.endDate;

  return (
    <div className="min-h-screen text-slate-800 selection:bg-primary/20 selection:text-primary relative overflow-hidden">
      
      {/* 1. Splide Banner Slider */}
      <OfferBannerSlider offers={offers} />

      {/* 2. Urgency & Scarcity Live IST Ticker */}
      <OfferUrgencyTicker offers={offers} targetEndDate={firstTargetEndDate} />

      {/* 3. Active Offers Cards Grid */}
      <OfferCardGrid offers={offers} />

      {/* 4. Universal Terms & Conditions */}
      <UniversalOfferTerms />

      {/* 5. Universal FAQs Accordion */}
      <UniversalOfferFaqs />

      {/* 6. Mobile & App Store Download Card */}
      <OfferAppBannerCard offers={offers} />

      {/* 7. Conversion CTA Banner */}
      <OfferCtaSection />

    </div>
  );
}
