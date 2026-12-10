import React from 'react';
import ServicesClient from './ServicesClient';

export const metadata = {
  title: { absolute: 'Dry Cleaning and Laundry Services - CLEZO' },
  description: 'Book CLEZO online dry cleaning service across 6 verticals - hydrocarbon dry cleaning, shoe spa, sofas, steam press, bags & kilo wash in Thane and Pune.',
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Clezo Express Laundry Services",
  "description": "Professional garment-care and household cleaning services across Thane and Pune.",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Clezo Express Laundry",
    "telephone": "+91 79000 04333",
    "areaServed": ["Thane", "Pune"]
  }
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesClient />
    </>
  );
}
