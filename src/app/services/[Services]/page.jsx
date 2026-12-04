import React from 'react';
import { notFound } from 'next/navigation';
import ServiceTemplate from '@/components/templates/ServiceTemplate';

const sanitiseServiceTitle = (text) => {
  if (typeof text !== 'string') return text;
  return text.replace(/Clening/g, 'Cleaning');
};

// --- 1. DATA FETCHER ---
async function getCategoryData(slug) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api/v1';

  try {
    const res = await fetch(`${apiUrl}/service-categories/slug/${slug}`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) return null;
    const json = await res.json();
    let categoryData = json.success ? json.data?.gallery || json.data?.category || json.data : (json.id ? json : null);

    // Fetch products (options) separately since categoryId might be null in the DB
    if (categoryData) {
      const optionsRes = await fetch(`${apiUrl}/service-options/service/${slug}`, {
        next: { revalidate: 60 }
      });
      if (optionsRes.ok) {
        const optionsJson = await optionsRes.json();
        categoryData.options = optionsJson.success ? optionsJson.data?.options : [];
      }
    }
    return categoryData;
  } catch (error) {
    return null;
  }
}

// --- 2. DYNAMIC SEO ENGINE ---
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.Services;

  const categoryData = await getCategoryData(slug);
  if (!categoryData) return {};

  const serviceName = sanitiseServiceTitle(categoryData.name);

  return {
    title: categoryData.seoMetaTitle || `${serviceName} | Clezo Express Laundry`,
    description:
      categoryData.seoMetaDescription ||
      `Professional ${serviceName} services by Clezo Express Laundry across Thane and Pune.`,
    keywords: categoryData.seoMetaKeywords
      ? categoryData.seoMetaKeywords.split(',').map((k) => k.trim())
      : [serviceName, 'Clezo Express Laundry', 'garment care', 'dry cleaning', 'Thane', 'Pune'],
    alternates: {
      canonical: categoryData.seoCanonicalUrl || `https://clezo.com/services/${slug}`,
    },
    robots: {
      index: !categoryData.seoIsNoIndex,
      follow: !categoryData.seoIsNoIndex,
    }
  };
}

// --- 3. THE PAGE COMPONENT ---
export default async function ServicePageRouter({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.Services;

  // Reject legacy city-suffixed URLs
  if (slug.includes('-in-')) {
    return notFound();
  }

  const categoryData = await getCategoryData(slug);

  if (!categoryData) {
    return notFound();
  }

  const serviceName = sanitiseServiceTitle(categoryData.name);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description":
      categoryData.seoMetaDescription ||
      categoryData.description ||
      `Professional ${serviceName} service by Clezo Express Laundry.`,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Clezo Express Laundry",
      "telephone": "+91 79000 04333",
      "areaServed": ["Thane", "Pune"]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ServiceTemplate categoryData={categoryData} />
    </>
  );
}
