"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  CalendarDays, 
  Truck, 
  PackageCheck, 
  Loader2, 
  Phone, 
  MessageCircle, 
  ExternalLink,
  Layers
} from 'lucide-react';

import icon from '@/assets/icon.png';

// Helper to sanitise phone for WhatsApp wa.me links
const cleanPhoneForWa = (num) => {
  if (!num) return '917900004333';
  const cleaned = num.replace(/\D/g, '');
  return cleaned.length === 10 ? `91${cleaned}` : cleaned;
};

// Helper to sanitise phone for tel: links
const cleanPhoneForTel = (num) => {
  if (!num) return '+917900004333';
  return num.replace(/\s+/g, '');
};

// Curated authentic Clezo fallback services (used when backend data is unavailable)
const FALLBACK_SERVICES = [
  {
    key: "dry-cleaning",
    title: "Dry Cleaning",
    subtitle: "Hydrocarbon Technology",
    description: "Specialised hydrocarbon-based dry cleaning engineered for delicate couture, designer suits, sarees, and fine fabrics.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
    slug: "dry-cleaning"
  },
  {
    key: "shoe-spa",
    title: "Shoe Spa & Leather Care",
    subtitle: "Footwear & Leather Care",
    description: "Expert restoration and material-specific cleaning for sports sneakers, luxury leather footwear, and fine accessories.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    slug: "shoe-spa-leather-care"
  },
  {
    key: "curtains-sofa-carpet",
    title: "Curtains, Sofa & Carpet Cleaning",
    subtitle: "Home Upholstery Care",
    description: "Professional extraction and sanitisation for curtains, living room sofas, and carpets according to fabric condition.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    slug: "curtains-sofa-carpet"
  },
  {
    key: "wash-and-fold",
    title: "Laundry by Kilo",
    subtitle: "Everyday Wash & Fold",
    description: "Everyday laundry washed, tumble-dried, and neatly folded with transparent weight-based pricing for daily ease.",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&q=80",
    slug: "wash-and-fold"
  },
  {
    key: "steam-press",
    title: "Steam Press",
    subtitle: "Wrinkle-Free Finishing",
    description: "Precision vertical steam pressing for flawless wrinkle removal and crisp garment finishing across all fabric types.",
    image: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=800&q=80",
    slug: "steam-press"
  },
  {
    key: "toys-trolley-bags",
    title: "Toys & Trolley Bags",
    subtitle: "Luggage & Plush Sanitization",
    description: "Safe sanitisation for children's soft toys alongside intensive cleaning for luggage, travel trolley bags, and suitcases.",
    image: "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=800&q=80",
    slug: "toys-trolley-bags"
  }
];

const extractCategoryImage = (cat, fallbackImage) => {
  if (cat?.image?.url && typeof cat.image.url === 'string' && cat.image.url.trim()) return cat.image.url;
  if (typeof cat?.image === 'string' && cat.image.trim()) return cat.image;
  if (typeof cat?.imageUrl === 'string' && cat.imageUrl.trim()) return cat.imageUrl;
  if (typeof cat?.coverImage === 'string' && cat.coverImage.trim()) return cat.coverImage;
  if (typeof cat?.bannerImage === 'string' && cat.bannerImage.trim()) return cat.bannerImage;

  if (Array.isArray(cat?.sections) && cat.sections.length > 0) {
    const sectionWithImg = cat.sections.find(
      (s) => s?.image?.url && typeof s.image.url === 'string' && s.image.url.trim() !== ''
    );
    if (sectionWithImg) return sectionWithImg.image.url;
  }

  return fallbackImage;
};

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

const transformCategory = (cat) => {
  const match = findMatchingFallback(cat);
  const fallback = match || {
    key: cat.slug || cat.name,
    title: cat.name,
    subtitle: "Specialised Care",
    description: cat.description || `Professional garment care tailored for ${cat.name}.`,
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=800&q=80",
    slug: cat.slug
  };

  let title = cat.name || fallback.title;
  if (typeof title === 'string' && title.includes('Clening')) {
    title = title.replace(/Clening/g, 'Cleaning');
  }

  const subtitle =
    cat.sections?.[0]?.badge?.text ||
    cat.headerTitle ||
    cat.icon ||
    fallback.subtitle;

  const description =
    cat.description ||
    cat.headerIntroText ||
    cat.sections?.[0]?.description ||
    fallback.description;

  const image = extractCategoryImage(cat, fallback.image);
  const serviceUrl = `/services/${cat.slug || fallback.slug}`;

  return {
    id: cat.id || cat.slug || fallback.key,
    title,
    subtitle,
    description,
    image,
    serviceUrl
  };
};

export default function ServicesClient() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [contactData, setContactData] = useState({
    primaryPhone: '79000 04333',
    whatsappNumber: '',
    supportEmail: 'Clezo.connect@gmail.com'
  });

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    const fetchServices = async () => {
      try {
        const res = await fetch(`${apiUrl}/service-categories`);
        if (res.ok) {
          const data = await res.json();
          const list = data.success && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
          setCategories(list.filter((item) => item?.isActive !== false));
        }
      } catch (err) {
        console.error("Failed to fetch services", err);
      } finally {
        setIsLoading(false);
      }
    };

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
        console.error("Failed to fetch contact info for services page", err);
      }
    };

    fetchServices();
    fetchContact();
  }, []);

  const displayServices = useMemo(() => {
    if (categories.length > 0) {
      return categories.map(transformCategory);
    }
    return FALLBACK_SERVICES.map((f) => ({
      id: f.key,
      title: f.title,
      subtitle: f.subtitle,
      description: f.description,
      image: f.image,
      serviceUrl: `/services/${f.slug}`
    }));
  }, [categories]);

  const displayPhone = contactData.primaryPhone || '79000 04333';
  const telNumber = cleanPhoneForTel(displayPhone);
  const waNumber = cleanPhoneForWa(contactData.whatsappNumber || displayPhone);

  const steps = [
    { icon: CalendarDays, title: "Book", desc: "Schedule a convenient pickup slot" },
    { icon: Truck, title: "Pickup", desc: "Doorstep collection across service areas" },
    { icon: Sparkles, title: "Care & Clean", desc: "Fabric-assessed treatment & finishing" },
    { icon: PackageCheck, title: "Delivery", desc: "Neatly packed & returned fresh" }
  ];

  return (
    <main className="min-h-screen pb-28 overflow-hidden bg-transparent relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden border-b border-primary/15">
        {/* Light Blue Ambient Backgrounds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -left-40 w-[560px] h-[560px] bg-primary/15 rounded-full blur-[110px]"
          />
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-32 -right-24 w-[480px] h-[480px] bg-secondary/15 rounded-full blur-[110px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00aee60d_1px,transparent_1px),linear-gradient(to_bottom,#00aee60d_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary shadow-xs mb-6 relative overflow-hidden group"
            >
              <Sparkles size={14} className="text-secondary animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-widest">Garment &amp; Fabric Care</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black text-slate-900 leading-[1.1] tracking-tight mb-6"
            >
              Specialised Care for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-xs">
                Every Garment &amp; Material
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto"
            >
              From hydrocarbon dry cleaning and everyday laundry by kilo to shoe spa, leather care, curtains, sofas, carpets, and steam pressing.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="py-16 sm:py-20 border-b border-primary/10 relative">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 text-primary text-[11px] font-black uppercase tracking-widest mb-2">
              <Sparkles size={12} className="text-secondary" />
              <span>Simple Process</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">How It Works</h2>
            <p className="text-slate-600 font-medium mt-2">Seamless coordination from doorstep pickup to neat delivery.</p>
          </div>

          <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 lg:gap-8 max-w-6xl mx-auto relative z-10">
            
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-primary/15 z-0 rounded-full overflow-hidden">
              <motion.div 
                animate={{ left: ["-20%", "120%"] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_15px_rgba(0,174,230,0.8)] rounded-full"
              />
              <motion.div 
                animate={{ left: ["-20%", "120%"] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear", delay: 1.4 }}
                className="absolute top-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent shadow-[0_0_15px_rgba(0,174,230,0.6)] rounded-full"
              />
            </div>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, type: "spring" }}
                  className="w-full md:w-1/4 bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-md border border-primary/20 rounded-[2rem] p-7 text-center shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-500 group relative z-10 flex flex-col"
                >
                  <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-xs border border-primary/15 group-hover:border-transparent relative z-10">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-1.5 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FULL-BLEED SERVICES CATALOG GRID */}
      <section className="py-16 sm:py-24 container px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium mt-1">
              Select any service to view detailed treatment processes and fabric care guidelines.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f0f9ff] rounded-full shadow-xs border border-primary/20">
            <Layers size={15} className="text-secondary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              {displayServices.length} Service Categories
            </span>
          </div>
        </div>

        {isLoading && categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={38} className="text-primary animate-spin mb-4" />
            <p className="text-slate-600 font-medium">Loading Clezo services...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08, type: "spring", stiffness: 100 }}
                className="group relative h-[430px] sm:h-[450px] rounded-[2.2rem] bg-gradient-to-b from-[#f8fcff] to-[#edf7fd] border border-primary/20 shadow-[0_10px_35px_rgba(0,174,230,0.08)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.2)] hover:border-primary/45 transition-all duration-500 flex flex-col justify-between overflow-hidden p-6 sm:p-7"
              >
                {/* Full-Bleed Service Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />

                {/* Clezo Light Blue Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#eaf6fd] via-[#f3f9fe]/92 via-55% to-[#e0f2fe]/15 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#e0f2fe]/55 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 ring-1 ring-inset ring-primary/15 rounded-[2.2rem] pointer-events-none" />

                {/* Top Category Eyebrow */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="px-3.5 py-1.5 bg-[#f0f9ff]/90 backdrop-blur-md text-primary text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full border border-primary/25 shadow-xs truncate max-w-[230px]">
                    {service.subtitle}
                  </span>
                </div>

                {/* Bottom Details + Actions */}
                <div className="relative z-10 flex flex-col gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-2xl font-black text-slate-900 mb-2 tracking-tight group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  {/* Direct Navigation & Live Contact Row */}
                  <div className="pt-3 border-t border-primary/15 flex flex-col gap-2.5">
                    <Link
                      href={service.serviceUrl}
                      className="inline-flex items-center justify-between w-full px-5 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_5px_15px_rgba(0,174,230,0.3)] hover:shadow-[0_8px_20px_rgba(0,174,230,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group/btn"
                    >
                      <span>View Service Details</span>
                      <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi Clezo, I am inquiring about your ${service.title} service.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-50/90 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/90 rounded-xl text-[11px] font-bold transition-all shadow-xs"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle size={13} className="text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${telNumber}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white/90 hover:bg-white text-primary border border-primary/25 rounded-xl text-[11px] font-bold transition-all shadow-xs"
                        title={`Call Clezo at ${displayPhone}`}
                      >
                        <Phone size={13} className="text-primary" />
                        <span>Call Us</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 4. BOTTOM PICKUP & CUSTOMER CARE CTA BANNER (With Clezo Logo Watermark) */}
      <section className="container px-4 sm:px-6 lg:px-8 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-2xl border border-primary/20 rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-14 shadow-[0_15px_45px_rgba(0,174,230,0.08)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 group"
        >
          {/* Corner-Bleed Architectural Clezo Logo Watermark */}
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -right-14 w-64 h-64 sm:w-72 sm:h-72 pointer-events-none select-none z-0 opacity-[0.07] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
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

          <div className="relative z-10 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-widest mb-2">
              <Sparkles size={12} className="text-secondary" />
              <span>Ready to Schedule?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
              Convenient Pickup &amp; Support Across Thane &amp; Pune.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              Book online or speak directly with our customer care team at <strong className="text-slate-800">{displayPhone}</strong>.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-wider rounded-full shadow-[0_8px_22px_rgba(0,174,230,0.35)] hover:shadow-[0_12px_28px_rgba(0,174,230,0.45)] hover:scale-105 active:scale-95 transition-all"
            >
              <Truck size={15} />
              <span>Schedule Pickup</span>
              <ExternalLink size={13} />
            </a>

            <a
              href={`tel:${telNumber}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 hover:text-primary font-bold text-xs uppercase tracking-wider rounded-full border border-slate-200 shadow-xs transition-colors"
            >
              <Phone size={14} className="text-primary" />
              <span>Call Us</span>
            </a>

            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I would like to book a pickup or inquire about your services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider rounded-full border border-emerald-200/80 shadow-xs transition-colors"
            >
              <MessageCircle size={14} className="text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </section>

    </main>
  );
}
