import React from 'react';
import AboutClient from './AboutClient';

export const metadata = {
  title: 'About Clezo | Built on Research. Driven by Trust.',
  description: 'Learn about Clezo: our journey from 2018 research to our first live store in 2020, our specialized garment-care technologies, and our commitment to trust and professional standards.',
};

const JsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Clezo Express Laundry",
  "url": "https://clezo.com/",
  "image": "https://clezo.com/logo.png",
  "telephone": "+91 79000 04333",
  "description": "Clezo Express Laundry provides professional garment-care services including hydrocarbon dry cleaning, wet cleaning, shoe spa and leather care, curtains, sofa and carpet cleaning, laundry by kilo, steam pressing, and soft toy & trolley bag cleaning.",
  "areaServed": ["Thane", "Pune"],
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  }
};

export default function AboutPage() {
  return (
    <>
      {/* Add JSON-LD to your page for AEO/SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JsonLd) }} />
      
      {/* Render the highly animated Client Component */}
      <AboutClient />
    </>
  );
}