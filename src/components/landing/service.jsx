"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  CheckCircle2, 
  ArrowRight, 
  RotateCw, 
  RotateCcw, 
  MessageCircle, 
  Phone, 
  Sparkles 
} from 'lucide-react';

// Helper to format phone for WhatsApp wa.me links
const cleanPhoneForWa = (num) => {
  if (!num) return '919876543210';
  const cleaned = num.replace(/\D/g, '');
  return cleaned.length === 10 ? `91${cleaned}` : cleaned;
};

// Helper to format phone for tel: links
const cleanPhoneForTel = (num) => {
  if (!num) return '+919876543210';
  return num.replace(/\s+/g, '');
};

function ServiceFlipCard({ item, index, serviceUrl, contactData }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      // Don't flip if user pressed Enter on an anchor or button inside the card
      if (e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        toggleFlip();
      }
    }
  };

  const activeUrl = item.serviceUrl || serviceUrl || '/services';
  const waNumber = cleanPhoneForWa(contactData.whatsappNumber || contactData.primaryPhone);
  const telNumber = cleanPhoneForTel(contactData.primaryPhone);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, type: "spring", stiffness: 100 }}
      className="h-[460px] sm:h-[490px] [perspective:1000px] select-none group/card"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={`${item.title} service card. Press Enter or tap to flip for details.`}
    >
      <div
        className={`relative w-full h-full rounded-[2.2rem] transition-transform duration-700 ease-out [transform-style:preserve-3d] motion-reduce:transition-none cursor-pointer ${
          isFlipped ? '[transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'
        }`}
      >
        {/* FRONT FACE (Full-Bleed Image with Clezo Light Blue Gradient Overlay) */}
        <div
          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(0deg)] p-6 sm:p-7 rounded-[2.2rem] bg-gradient-to-b from-[#f8fcff] to-[#edf7fd] border border-primary/20 shadow-[0_10px_35px_rgba(0,174,230,0.08)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.22)] hover:border-primary/50 transition-all duration-500 flex flex-col justify-between overflow-hidden"
        >
          {/* Full-Bleed Background Image */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transform group-hover/card:scale-110 transition-transform duration-1000 ease-out"
          />

          {/* Clezo Signature Light Blue Gradient Overlays (Inspired by globals.css theme) */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#eaf6fd] via-[#f3f9fe]/92 via-55% to-[#e0f2fe]/10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#e0f2fe]/60 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-primary/15 rounded-[2.2rem] pointer-events-none" />

          {/* Front Content: Top Row */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3.5 py-1.5 bg-[#f0f9ff]/90 backdrop-blur-md text-primary text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full border border-primary/30 shadow-xs">
              {item.subtitle}
            </span>

            <span className="px-3 py-1.5 bg-[#f0f9ff]/90 backdrop-blur-md text-slate-700 border border-primary/20 text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-xs flex items-center gap-1.5">
              <RotateCw size={11} className="text-secondary animate-pulse" /> Flip for info
            </span>
          </div>

          {/* Front Content: Bottom Content */}
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 tracking-tight group-hover/card:text-primary transition-colors duration-300">
              {item.title}
            </h3>

            <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
              {item.description}
            </p>

            <div className="pt-3.5 border-t border-primary/15 flex items-center justify-between text-xs font-bold text-primary">
              <span className="inline-flex items-center gap-1.5 text-primary group-hover/card:translate-x-1.5 transition-transform font-bold">
                Explore Details <ArrowRight size={14} />
              </span>
              <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                Tap / hover to flip <RotateCw size={11} />
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE (Clezo Light Blue Glass with Subtle Image Backdrop) */}
        <div
          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] p-6 sm:p-7 rounded-[2.2rem] bg-gradient-to-br from-[#f8fcff] via-[#f0f9ff] to-[#e1f3fd] border border-primary/35 shadow-[0_20px_50px_rgba(0,174,230,0.2)] flex flex-col justify-between overflow-hidden"
          onClick={(e) => {
            // Prevent flipping back when clicking interactive buttons or links
            if (e.target.closest('a') || e.target.closest('button.action-btn')) {
              e.stopPropagation();
            }
          }}
        >
          {/* Subtle Background Image Ambient */}
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover scale-105 filter blur-[2px] opacity-15 pointer-events-none"
          />

          {/* Clezo Signature Light Blue Glass Background Overlays */}
          <div className="absolute inset-0 bg-[#f4faff]/95 backdrop-blur-xl pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#f0f9ff]/90 via-[#e0f2fe]/40 to-[#c4ecfa]/30 pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-primary/20 rounded-[2.2rem] pointer-events-none" />

          {/* Back Header & Description */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-primary font-black text-[11px] uppercase tracking-widest">
                {item.subtitle}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="action-btn text-slate-500 hover:text-primary bg-[#f0f9ff] hover:bg-white border border-primary/20 p-1.5 rounded-full transition-colors shadow-xs"
                aria-label={`Flip back to front for ${item.title}`}
                title="Flip back"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">
              {item.title}
            </h3>

            <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed mb-4">
              {item.backDescription}
            </p>

            {/* Feature Badges */}
            <div className="flex flex-col gap-2 mb-4">
              {item.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2.5 px-3 py-1.5 bg-[#f0f9ff] border border-primary/15 rounded-xl shadow-xs">
                  <CheckCircle2 size={14} className="text-secondary shrink-0" />
                  <span className="text-xs font-bold text-slate-700 tracking-wide">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Back Actions (Connected with Live API Data) */}
          <div className="relative z-10 pt-3 border-t border-primary/15 flex flex-col gap-2.5">
            {/* Primary Action to Service Page */}
            <Link
              href={activeUrl}
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_5px_15px_rgba(0,174,230,0.35)] hover:shadow-[0_8px_20px_rgba(0,174,230,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <span>View Service Details</span>
              <ArrowRight size={14} />
            </Link>

            {/* Live Backend API WhatsApp & Call Us Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi Clezo, I am inquiring about your ${item.title} service.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/90 rounded-xl text-[11px] font-bold transition-all shadow-xs"
                title="Chat on WhatsApp"
                onClick={(e) => e.stopPropagation()}
              >
                <MessageCircle size={13} className="text-emerald-600" /> WhatsApp
              </a>
              <a
                href={`tel:${telNumber}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 rounded-xl text-[11px] font-bold transition-all shadow-xs"
                title="Call Clezo"
                onClick={(e) => e.stopPropagation()}
              >
                <Phone size={13} className="text-primary" /> Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Curated Authentic Clezo Fallback Services (Used when backend has missing/incomplete fields or dev server)
const FALLBACK_SERVICES = [
  {
    key: "dry-cleaning",
    title: "Dry Cleaning",
    subtitle: "Hydrocarbon Technology",
    description: "Specialised hydrocarbon-based dry cleaning engineered for delicate couture, designer suits, sarees, and fine fabrics.",
    backDescription: "Our hydrocarbon cleaning technology ensures thorough stain extraction and shape preservation without harsh petrochemical odor or fabric fatigue.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
    features: ["Hydrocarbon Solvents", "Designer & Silk Safe", "Shape & Texture Retention"],
    slug: "dry-cleaning"
  },
  {
    key: "shoe-spa",
    title: "Shoe Spa & Leather Care",
    subtitle: "Footwear & Leather Care",
    description: "Expert restoration and material-specific cleaning for sports sneakers, luxury leather footwear, and fine accessories.",
    backDescription: "Detailed hand-cleaning, deep leather conditioning, and delicate suede brushing to revive your footwear and leather essentials.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    features: ["Sneaker Deep Detailing", "Leather Conditioning", "Suede & Nubuck Revival"],
    slug: "shoe-spa-leather-care"
  },
  {
    key: "curtains-sofa-carpet",
    title: "Curtains, Sofa & Carpet Cleaning",
    subtitle: "Home Upholstery Care",
    description: "Professional extraction and sanitisation for curtains, living room sofas, and carpets according to fabric condition.",
    backDescription: "On-site and in-facility deep cleaning that extracts trapped dust, allergens, and spots from drapery, carpets, and upholstery.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    features: ["Deep Dust Extraction", "Upholstery Sanitization", "Gentle Fabric Treatment"],
    slug: "curtains-sofa-carpet"
  },
  {
    key: "wash-and-fold",
    title: "Laundry by Kilo",
    subtitle: "Everyday Wash & Fold",
    description: "Everyday laundry washed, tumble-dried, and neatly folded with transparent weight-based pricing for daily ease.",
    backDescription: "Dedicated individual washer drums for complete hygiene, paired with fabric-softening rinses and ready-to-wear fold packaging.",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&q=80",
    features: ["Weight-Based Pricing", "Individual Washer Drums", "Neat Wardrobe Folding"],
    slug: "wash-and-fold"
  },
  {
    key: "steam-press",
    title: "Steam Press",
    subtitle: "Wrinkle-Free Finishing",
    description: "Precision vertical steam pressing for flawless wrinkle removal and crisp garment finishing across all fabric types.",
    backDescription: "Vacuum-assisted steam tables deliver crisp crease lines and burn-safe smoothing, giving your wardrobe a sharp, fresh finish.",
    image: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=800&q=80",
    features: ["Vacuum Steam Tables", "Crisp Crease Lines", "Burn-Safe Smoothing"],
    slug: "steam-press"
  },
  {
    key: "toys-trolley-bags",
    title: "Toys & Trolley Bags",
    subtitle: "Luggage & Plush Sanitization",
    description: "Safe sanitisation for children's soft toys alongside intensive cleaning for luggage, travel trolley bags, and suitcases.",
    backDescription: "Hygienic dust and spot removal for plush soft toys, plus intensive outer-shell and inner-lining sanitisation for travel gear.",
    image: "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=800&q=80",
    features: ["Plush Toy Sanitization", "Hard & Soft Trolley Care", "Odor & Dust Neutralizing"],
    slug: "toys-trolley-bags"
  }
];

// Helper: Extract real image from backend category record (checking root fields and sections array)
const extractCategoryImage = (cat, fallbackImage) => {
  if (cat?.image?.url && typeof cat.image.url === 'string' && cat.image.url.trim()) return cat.image.url;
  if (typeof cat?.image === 'string' && cat.image.trim()) return cat.image;
  if (typeof cat?.imageUrl === 'string' && cat.imageUrl.trim()) return cat.imageUrl;
  if (typeof cat?.coverImage === 'string' && cat.coverImage.trim()) return cat.coverImage;
  if (typeof cat?.bannerImage === 'string' && cat.bannerImage.trim()) return cat.bannerImage;

  // Search inside sections array (backend stores section images in Cloudinary!)
  if (Array.isArray(cat?.sections) && cat.sections.length > 0) {
    const sectionWithImg = cat.sections.find(
      (s) => s?.image?.url && typeof s.image.url === 'string' && s.image.url.trim() !== ''
    );
    if (sectionWithImg) return sectionWithImg.image.url;
  }

  return fallbackImage;
};

// Helper: Extract real feature bullets from backend category record (checking bullets and sections array)
const extractCategoryBullets = (cat, fallbackBullets = []) => {
  if (Array.isArray(cat?.bullets) && cat.bullets.length > 0) {
    const valid = cat.bullets.filter((b) => typeof b === 'string' && b.trim());
    if (valid.length > 0) return valid.slice(0, 3);
  }

  // Search inside sections array (backend stores section bullets!)
  if (Array.isArray(cat?.sections) && cat.sections.length > 0) {
    const allSectionBullets = cat.sections.flatMap((s) =>
      Array.isArray(s?.bullets) ? s.bullets.filter((b) => typeof b === 'string' && b.trim()) : []
    );
    if (allSectionBullets.length > 0) {
      return allSectionBullets.slice(0, 3);
    }
  }

  return fallbackBullets;
};

// Helper: Find matching fallback profile for default properties if backend field is missing
const findMatchingFallback = (cat) => {
  const slug = (cat.slug || '').toLowerCase();
  const name = (cat.name || '').toLowerCase();

  return FALLBACK_SERVICES.find((f) => {
    const fKey = f.key.toLowerCase();
    const fTitle = f.title.toLowerCase();
    const fSlug = (f.slug || '').toLowerCase();

    return (
      slug === fKey ||
      slug === fSlug ||
      slug.includes(fKey) ||
      fKey.includes(slug) ||
      name.includes(fTitle) ||
      fTitle.includes(name) ||
      (fKey.includes('dry') && (slug.includes('dry') || name.includes('dry'))) ||
      (fKey.includes('shoe') && (slug.includes('shoe') || name.includes('shoe') || name.includes('leather'))) ||
      (fKey.includes('curtain') && (slug.includes('curtain') || slug.includes('sofa') || name.includes('curtain') || name.includes('sofa') || name.includes('carpet'))) ||
      (fKey.includes('wash') && (slug.includes('wash') || slug.includes('kilo') || slug.includes('fold') || name.includes('kilo') || name.includes('fold') || name.includes('wash'))) ||
      (fKey.includes('steam') && (slug.includes('steam') || slug.includes('press') || name.includes('steam') || name.includes('press'))) ||
      (fKey.includes('toy') && (slug.includes('toy') || slug.includes('trolley') || slug.includes('bag') || name.includes('toy') || name.includes('trolley') || name.includes('luggage')))
    );
  });
};

// Helper: Transform a backend category object into a complete card model
const transformCategoryToCard = (cat) => {
  const match = findMatchingFallback(cat);
  const fallback = match || {
    key: cat.slug || cat.name,
    title: cat.name,
    subtitle: "Specialised Care",
    description: cat.description || `Professional and premium garment care for ${cat.name}.`,
    backDescription: cat.headerIntroText || cat.description || `Specialised treatment for ${cat.name} with advanced care.`,
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=800&q=80",
    features: ["Professional Care", "Quality Inspection", "Hygienic Packaging"],
    slug: cat.slug
  };

  // 1. Title: real backend name
  const title = cat.name || fallback.title;

  // 2. Subtitle: real badge/headerTitle from backend, or fallback
  const subtitle =
    cat.sections?.[0]?.badge?.text ||
    cat.headerTitle ||
    cat.icon ||
    fallback.subtitle;

  // 3. Descriptions: real description / headerIntroText from backend
  const description =
    cat.description ||
    cat.headerIntroText ||
    cat.sections?.[0]?.description ||
    fallback.description;

  const backDescription =
    cat.headerIntroText ||
    cat.sections?.[0]?.description ||
    cat.description ||
    fallback.backDescription;

  // 4. Image: real Cloudinary / backend image from category or sections
  const image = extractCategoryImage(cat, fallback.image);

  // 5. Bullets: real feature bullets from sections or category
  const features = extractCategoryBullets(cat, fallback.features);

  // 6. Direct real URL slug from backend
  const serviceUrl = `/services/${cat.slug || fallback.slug}`;

  return {
    id: cat.id,
    title,
    subtitle,
    description,
    backDescription,
    image,
    features,
    serviceUrl,
    matchedKey: match?.key
  };
};

export default function ServicesSection() {
  const [categories, setCategories] = useState([]);
  const [contactData, setContactData] = useState({
    primaryPhone: '+91 98765 43210',
    whatsappNumber: '+91 98765 43210',
    alternatePhone: '',
    supportEmail: 'support@clezo.in'
  });

  // Fetch live contact data & service categories from backend API
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    // 1. Fetch live contact details (primaryPhone, whatsappNumber, alternatePhone)
    const fetchContact = async () => {
      try {
        const res = await fetch(`${apiUrl}/contact/`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.contact) {
            setContactData((prev) => ({ ...prev, ...json.data.contact }));
          }
        }
      } catch (err) {
        console.error("Failed to fetch contact details for services section:", err);
      }
    };

    // 2. Fetch live service categories (with sections, bullets, images, slugs)
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${apiUrl}/service-categories`);
        if (res.ok) {
          const json = await res.json();
          const data = json.success && Array.isArray(json.data) ? json.data : (Array.isArray(json) ? json : []);
          setCategories(data);
        }
      } catch (err) {
        console.error("Failed to fetch service categories:", err);
      }
    };

    fetchContact();
    fetchCategories();
  }, []);

  // Dynamically compute display services:
  // - If production has full category list: uses 100% backend data (names, descriptions, bullets, Cloudinary images, URLs)
  // - If dev server has sparse categories (e.g. 2 items): displays real backend items first, supplements remaining slots with fallback categories
  // - If offline/error: gracefully displays all 6 fallback categories
  const displayServices = useMemo(() => {
    if (!categories || categories.length === 0) {
      return FALLBACK_SERVICES.map((f) => ({
        ...f,
        serviceUrl: `/services/${f.slug}`
      }));
    }

    const activeBackendCats = categories.filter((c) => c.isActive !== false);
    const backendCards = activeBackendCats.map((c) => transformCategoryToCard(c));

    // Production case: 6 or more categories present in backend DB
    if (backendCards.length >= 6) {
      return backendCards;
    }

    // Dev server case: fewer than 6 categories present in backend DB
    // Keep all real backend categories, supplement remaining slots up to 6 with un-represented fallback services
    const coveredKeys = new Set(backendCards.map((c) => c.matchedKey).filter(Boolean));
    const remainingFallbacks = FALLBACK_SERVICES.filter((f) => !coveredKeys.has(f.key));

    const needed = 6 - backendCards.length;
    const supplementalCards = remainingFallbacks.slice(0, needed).map((f) => {
      const matchedBackend = categories.find(
        (c) => c.slug === f.slug || c.slug === f.key || (c.name && c.name.toLowerCase().includes(f.title.toLowerCase()))
      );
      return {
        ...f,
        serviceUrl: matchedBackend ? `/services/${matchedBackend.slug}` : `/services/${f.slug}`
      };
    });

    return [...backendCards, ...supplementalCards];
  }, [categories]);

  const waNumber = cleanPhoneForWa(contactData.whatsappNumber || contactData.primaryPhone);
  const telNumber = cleanPhoneForTel(contactData.primaryPhone);

  return (
    <section className="py-24 relative z-10 overflow-hidden" aria-label="Clezo Services">
      
      {/* Living Ambient Glares in Background */}
      <motion.div 
        animate={{ x: [-100, 100, -100], scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/25 blur-[150px] rounded-full pointer-events-none -z-10"
      />
      <motion.div 
        animate={{ x: [100, -100, 100], scale: [1, 1.3, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/20 blur-[150px] rounded-full pointer-events-none -z-10"
      />

      <div className="container px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
            <Sparkles size={14} className="text-secondary" />
            <span className="text-primary font-bold">OUR SPECIALISED SERVICES</span>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black text-on-surface mb-4 md:mb-6 tracking-tight uppercase"
          >
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(0,174,230,0.6)]">Garment Care</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-on-surface-variant text-base md:text-lg font-medium leading-relaxed max-w-2xl px-4"
          >
            Explore our expert garment, footwear, upholstery, and household care solutions, tailored for uncompromising quality and convenience.
          </motion.p>
        </div>

        {/* 3x2 Premium Flip Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative z-10">
          {displayServices.map((item, index) => (
            <ServiceFlipCard 
              key={item.serviceUrl || item.title || index} 
              item={item} 
              index={index} 
              contactData={contactData}
            />
          ))}
        </div>

        {/* Prominent Section-Level Schedule Pickup CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="mt-16 sm:mt-20 p-8 sm:p-12 bg-gradient-to-br from-[#f0f9ff]/90 via-[#f8fcff]/90 to-[#e0f2fe]/90 backdrop-blur-2xl border border-primary/25 rounded-[2.5rem] shadow-[0_15px_45px_rgba(0,174,230,0.1)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 blur-[80px] rounded-full pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/15 blur-[80px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest text-primary mb-4 shadow-sm">
              <Sparkles size={13} className="text-secondary" />
              <span>Doorstep Pickup &amp; Delivery</span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-on-surface tracking-tight mb-3">
              Ready for Effortless <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Garment Care?</span>
            </h3>
            <p className="text-on-surface-variant font-medium text-sm sm:text-base leading-relaxed">
              Schedule your doorstep pickup in 60 seconds. Our experts collect, care for, and deliver your refreshed garments with complete hygiene and transparency.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-[0_10px_30px_rgba(0,174,230,0.35)] hover:shadow-[0_15px_40px_rgba(0,174,230,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 min-h-[48px]"
            >
              <span>Schedule Pickup</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I would like to schedule a garment pickup')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#f0f9ff] hover:bg-[#e0f2fe] text-slate-700 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full border border-primary/20 shadow-xs hover:shadow transition-all duration-300 min-h-[48px]"
            >
              <MessageCircle size={16} className="text-emerald-500" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={`tel:${telNumber}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full border border-primary/20 shadow-sm transition-all duration-300 min-h-[48px]"
            >
              <Phone size={16} className="text-primary" />
              <span>Call Us</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
