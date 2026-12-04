"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  RotateCw, 
  RotateCcw, 
  MessageCircle, 
  Phone, 
  Sparkles,
  CalendarCheck,
  Droplets,
  Truck
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import icon from '@/assets/icon.png';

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
        {/* FRONT FACE (Full-Bleed Image with Clezo Light Blue linear Overlay) */}
        <div
          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(0deg)] p-6 sm:p-7 rounded-[2.2rem] bg-linear-to-b from-[#f8fcff] to-[#edf7fd] border border-primary/20 shadow-[0_10px_35px_rgba(0,174,230,0.08)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.22)] hover:border-primary/50 transition-all duration-500 flex flex-col justify-between overflow-hidden"
        >
          {/* Full-Bleed Background Image */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transform group-hover/card:scale-110 transition-transform duration-1000 ease-out"
          />

          {/* Clezo Signature Light Blue linear Overlays (Inspired by globals.css theme) */}
          <div className="absolute inset-0 bg-linear-to-t from-[#eaf6fd] via-[#f3f9fe]/92 via-55% to-[#e0f2fe]/10 pointer-events-none" />
          <div className="absolute inset-0 bg-linear-to-b from-[#e0f2fe]/60 via-transparent to-transparent pointer-events-none" />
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
          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] p-6 sm:p-7 rounded-[2.2rem] bg-linear-to-br from-[#f8fcff] via-[#f0f9ff] to-[#e1f3fd] border border-primary/35 shadow-[0_20px_50px_rgba(0,174,230,0.2)] flex flex-col justify-between overflow-hidden"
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
          <div className="absolute inset-0 bg-linear-to-br from-[#f0f9ff]/90 via-[#e0f2fe]/40 to-[#c4ecfa]/30 pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-primary/20 rounded-[2.2rem] pointer-events-none" />

          {/* Back Header & Description (No crowded bullets - clean teaser focus) */}
          <div className="relative z-10 flex-1 flex flex-col justify-start">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full border border-primary/25 shadow-xs">
                {item.subtitle}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="action-btn text-slate-500 hover:text-primary bg-white/90 hover:bg-white border border-primary/20 p-1.5 rounded-full transition-colors shadow-xs"
                aria-label={`Flip back to front for ${item.title}`}
                title="Flip back"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2.5 tracking-tight leading-snug">
              {item.title}
            </h3>

            <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed line-clamp-6">
              {item.backDescription}
            </p>
          </div>

          {/* Back Actions (Connected with Live API Data) */}
          <div className="relative z-10 pt-3 border-t border-primary/15 flex flex-col gap-2.5">
            {/* Primary Action to Service Page */}
            <Link
              href={activeUrl}
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-linear-to-r from-primary to-secondary text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_5px_15px_rgba(0,174,230,0.35)] hover:shadow-[0_8px_20px_rgba(0,174,230,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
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

  // 1. Title: real backend name (safely sanitise typos such as "Clening")
  let title = cat.name || fallback.title;
  if (typeof title === 'string' && title.includes('Clening')) {
    title = title.replace(/Clening/g, 'Cleaning');
  }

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

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Book First",
    description: "Share your Thane or Pune address and pick a convenient doorstep slot in 30 seconds.",
    icon: FaWhatsapp,
    accentIcon: CalendarCheck,
  },
  {
    num: "02",
    title: "Hydrocarbon Care",
    description: "Each item is tagged, spot-treated, and processed in eco-safe hydrocarbon or individual wash drums.",
    icon: Droplets,
    accentIcon: Sparkles,
  },
  {
    num: "03",
    title: "Doorstep Delivery",
    description: "Receive fresh, odour-free clothes neatly packed at your door—with free pickup and delivery above ₹500.",
    icon: Truck,
    accentIcon: ArrowRight,
  }
];

function DoorstepProcessBanner({ waNumber, telNumber }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="mt-16 sm:mt-20 p-6 sm:p-10 lg:p-14 bg-linear-to-br from-white/95 via-[#f0f9ff]/92 to-[#c4ecfa]/78 backdrop-blur-2xl border border-white/90 ring-1 ring-primary/25 rounded-[2.5rem] shadow-[0_24px_65px_rgba(0,174,230,0.14)] relative overflow-hidden group/banner"
    >
      {/* Living Ambient Glass Glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[90px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/15 blur-[90px] rounded-full pointer-events-none"
      />

      {/* Architectural Corner-Bleed Clezo Logo Watermark */}
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -right-14 w-64 h-64 sm:w-72 sm:h-72 pointer-events-none select-none z-0 opacity-[0.06] mix-blend-multiply -rotate-12 group-hover/banner:scale-105 group-hover/banner:-rotate-6 transition-transform duration-700"
      >
        <Image
          src={icon}
          alt=""
          fill
          sizes="288px"
          className="object-contain"
          draggable={false}
        />
      </div>

      {/* Top Header Row: Badge, Headline, Description + Action Cluster */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 text-center lg:text-left">
        <div className="max-w-2xl flex flex-col items-center lg:items-start">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest text-primary mb-4 shadow-xs">
            <Sparkles size={13} className="text-secondary animate-pulse" />
            <span>Simple 3-Step Doorstep Process</span>
          </div>

          <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.12] mb-3">
            Fresh Clothes{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
              Without Stepping Out
            </span>
          </h3>

          <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed max-w-xl">
            Convenience built around your busy week, from quick WhatsApp scheduling to crisp doorstep delivery.
          </p>
        </div>

        {/* Live Actions Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-3 shrink-0 w-full lg:w-auto">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-linear-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-full shadow-[0_10px_28px_rgba(0,174,230,0.35)] hover:shadow-[0_14px_38px_rgba(0,174,230,0.5)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 min-h-[48px] group/cta"
          >
            <span>Schedule Your Pickup Now</span>
            <ArrowRight size={16} className="group-hover/cta:translate-x-1 transition-transform" />
          </Link>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I would like to book a doorstep pickup.')}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Schedule on WhatsApp"
              title="Message Clezo on WhatsApp"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-emerald-50/90 hover:bg-emerald-500 text-emerald-700 hover:text-white font-bold text-xs uppercase tracking-wider rounded-full border border-emerald-200 hover:border-emerald-500 shadow-xs transition-all duration-300 min-h-[48px]"
            >
              <FaWhatsapp size={17} />
              <span className="sm:hidden lg:inline">WhatsApp</span>
            </a>

            <a
              href={`tel:${telNumber}`}
              aria-label="Call Clezo"
              title="Call Clezo Customer Care"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-white/90 hover:bg-primary text-primary hover:text-white font-bold text-xs uppercase tracking-wider rounded-full border border-primary/25 hover:border-primary shadow-xs transition-all duration-300 min-h-[48px]"
            >
              <Phone size={15} />
              <span className="sm:hidden lg:inline">Call Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 3-Step Pipeline */}
      <div className="relative z-10">
        {/* Desktop Animated Connecting Pipeline Track */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-11 left-[15%] right-[15%] h-1 rounded-full bg-primary/15 overflow-hidden z-0"
        >
          <motion.div
            animate={{ x: ["-30%", "130%"] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            className="w-1/3 h-full rounded-full bg-linear-to-r from-transparent via-primary to-secondary shadow-[0_0_12px_rgba(0,174,230,0.9)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 relative z-10">
          {PROCESS_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const AccentIcon = step.accentIcon;
            const isHighlighted = activeStep === idx;

            return (
              <motion.div
                key={step.num}
                onMouseEnter={() => {
                  setActiveStep(idx);
                  setIsPaused(true);
                }}
                onClick={() => setActiveStep(idx)}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`relative rounded-[1.85rem] p-6 sm:p-7 border backdrop-blur-xl transition-all duration-400 cursor-pointer overflow-hidden flex flex-col justify-between group/step ${
                  isHighlighted
                    ? 'bg-white/92 border-primary/45 shadow-[0_18px_45px_rgba(0,174,230,0.18)] ring-1 ring-primary/25'
                    : 'bg-white/65 hover:bg-white/85 border-white/90 hover:border-primary/30 shadow-xs'
                }`}
              >
                {/* Traveling Shimmer Sweep on Active Card */}
                {isHighlighted && (
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ duration: 1.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-linear-to-r from-transparent via-primary/10 to-transparent skew-x-12 pointer-events-none"
                  />
                )}

                {/* Editorial Oversized Step Watermark */}
                <span
                  aria-hidden="true"
                  className={`absolute top-3 right-5 font-black text-5xl sm:text-6xl tracking-tighter select-none pointer-events-none transition-colors duration-300 ${
                    isHighlighted ? 'text-primary/15' : 'text-slate-300/40'
                  }`}
                >
                  {step.num}
                </span>

                {/* Top Icon Cluster */}
                <div className="relative z-10 flex items-center gap-3 mb-6">
                  <motion.div
                    animate={isHighlighted ? { scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] } : { scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-linear-to-br from-primary to-secondary text-white border-transparent shadow-[0_8px_22px_rgba(0,174,230,0.35)]'
                        : 'bg-white text-primary border-primary/20'
                    }`}
                  >
                    <StepIcon size={24} />
                  </motion.div>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-1">
                      <AccentIcon size={11} className="text-secondary" />
                      <span>Step {step.num}</span>
                    </span>
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug">
                      {step.title}
                    </h4>
                  </div>
                </div>

                {/* Step Description */}
                <p className="relative z-10 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                  {step.description}
                </p>

                {/* Bottom Active Progress Bar */}
                <div className="relative z-10 mt-5 pt-3 border-t border-primary/10 flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    isHighlighted ? 'text-primary' : 'text-slate-400'
                  }`}>
                    {isHighlighted ? 'Active Step' : `Phase ${step.num}`}
                  </span>
                  <div className="w-16 h-1.5 rounded-full bg-slate-200/70 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: isHighlighted ? "100%" : "25%" }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        isHighlighted ? 'bg-linear-to-r from-primary to-secondary' : 'bg-slate-300'
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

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
            <span className="text-primary font-bold">Six Specialized Care Verticals</span>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black text-on-surface mb-4 md:mb-6 tracking-tight uppercase"
          >
            Complete <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(0,174,230,0.6)]">Wardrobe </span>and <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary drop-shadow-[0_0_15px_rgba(0,174,230,0.6)]">Home</span> Care
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-on-surface-variant text-base md:text-lg font-medium leading-relaxed max-w-6xl px-4"
          >
            Thoughtful doorstep dry cleaning, laundry by kilo, and steam press solutions tailored for delicate couture, daily wear, footwear, and living spaces.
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

        {/* Interactive 3-Step Doorstep Process CTA Showcase */}
        <DoorstepProcessBanner waNumber={waNumber} telNumber={telNumber} />

      </div>
    </section>
  );
}
