import React from 'react';
import OffersClient from './OffersClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Special Offers & App Coupons | Clezo Express Laundry',
  description: 'Explore promotional offers and mobile app coupons from Clezo Express Laundry across Thane and Pune.',
};

const JsonLd = {
  "@context": "https://schema.org",
  "@type": "SpecialAnnouncement",
  "name": "Clezo Mobile App Exclusive Offers",
  "text": "Promotional discounts on dry cleaning, laundry by kilo, shoe spa, and garment care across Thane and Pune.",
  "category": "https://schema.org/OnlineEventAttendanceMode",
  "url": "https://clezo.in/offers",
};

async function getOffers() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api/v1';
    const res = await fetch(`${apiUrl}/offers`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const list = data?.data?.offers;
    return Array.isArray(list) ? list : null;
  } catch (err) {
    console.error("Failed to fetch public offers:", err);
    return null;
  }
}

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JsonLd) }} />
      <OffersClient initialOffers={offers} />
    </>
  );
}
