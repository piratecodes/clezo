import React from 'react';
import ServicesClient from './ServicesClient';

export const metadata = {
  title: 'Our Services | Clezo Express Laundry',
  description: 'Explore Clezo Express Laundry services including hydrocarbon dry cleaning, shoe spa and leather care, curtains, sofa and carpet cleaning, laundry by kilo, steam pressing, and soft toy & trolley bag care.',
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
