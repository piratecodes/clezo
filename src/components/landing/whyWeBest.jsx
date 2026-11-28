"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Shirt, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  History, 
  CheckCircle2, 
  ChevronDown 
} from 'lucide-react';

import Img from '@/assets/how.png';

export default function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Six verified Clezo feature themes based on operational capabilities and company story
  const features = [
    {
      id: 1,
      num: "01",
      tag: "Advanced Technology",
      shortTitle: "Technology-Led Care",
      heading: "Technology That Elevates Garment Care",
      icon: Cpu,
      description: "Clezo combines specialised garment-care equipment with modern cleaning methods to handle different garment requirements. Our technology choices reflect years of industry research and operational experience.",
      keyPoints: [
        "Hydrocarbon-based dry-cleaning technology",
        "Modern wet-cleaning solutions",
        "Professional garment-care equipment"
      ],
      color: "from-primary/20 via-sky-100/30 to-secondary/15",
      accent: "text-primary"
    },
    {
      id: 2,
      num: "02",
      tag: "Fabric Science",
      shortTitle: "Fabric-Specific Treatment",
      heading: "Every Fabric Deserves the Right Approach",
      icon: Shirt,
      description: "Different garments require different cleaning methods. Clezo focuses on assessing fabric type, construction and care requirements before selecting a suitable treatment.",
      keyPoints: [
        "Garment assessment before treatment",
        "Methods selected according to fabric requirements",
        "Specialised attention to delicate and premium garments"
      ],
      color: "from-sky-500/15 via-[#e0f2fe]/40 to-primary/15",
      accent: "text-secondary"
    },
    {
      id: 3,
      num: "03",
      tag: "Process & Inspection",
      shortTitle: "Professional Handling",
      heading: "Care Beyond the Cleaning Process",
      icon: ShieldCheck,
      description: "Garment care involves more than washing or cleaning. Inspection, appropriate handling, finishing and quality checks all contribute to the overall customer experience.",
      keyPoints: [
        "Attention to garment condition",
        "Professional handling and finishing",
        "Quality checks before service completion"
      ],
      color: "from-emerald-500/15 via-teal-100/30 to-primary/10",
      accent: "text-emerald-600"
    },
    {
      id: 4,
      num: "04",
      tag: "Specialised Services",
      shortTitle: "Beyond Everyday Laundry",
      heading: "Specialised Care for More Than Clothes",
      icon: Sparkles,
      description: "From everyday laundry to footwear, leather accessories, home furnishings, soft toys and travel luggage, Clezo offers a wider range of professional cleaning services.",
      keyPoints: [
        "Dry cleaning and laundry by kilo",
        "Shoe spa and leather care",
        "Curtains, sofas, carpets, toys and trolley bags"
      ],
      color: "from-indigo-500/15 via-sky-100/30 to-primary/15",
      accent: "text-indigo-600"
    },
    {
      id: 5,
      num: "05",
      tag: "Doorstep Logistics",
      shortTitle: "Convenient Logistics",
      heading: "Professional Care, Made Convenient",
      icon: Truck,
      description: "Clezo aims to make garment care easier through convenient pickup and delivery coordination, helping customers manage their cleaning requirements with less effort.",
      keyPoints: [
        "Convenient pickup coordination",
        "Delivery support",
        "Multiple garment-care services through one brand"
      ],
      color: "from-amber-500/15 via-sky-100/30 to-primary/15",
      accent: "text-amber-600"
    },
    {
      id: 6,
      num: "06",
      tag: "Research & Experience",
      shortTitle: "Built on Research",
      heading: "A Journey Built on Research",
      icon: History,
      description: "Clezo's journey began with industry research in 2018, followed by nearly three years of preparation and the launch of its first live store in 2020. Since then, the brand has continued developing its services, operational experience and franchise vision.",
      keyPoints: [
        "Journey began in 2018",
        "First live store launched in 2020",
        "Continued investment in technology and operational development"
      ],
      color: "from-primary/25 via-[#c4ecfa]/35 to-secondary/20",
      accent: "text-primary"
    }
  ];

  // Auto-cycle through features with pause on hover/interaction (5 seconds for readability)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, features.length]);

  // Keyboard navigation support for accessibility
  const handleKeyDown = useCallback((e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveIndex(index);
      setIsPaused(true);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % features.length);
      setIsPaused(true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + features.length) % features.length);
      setIsPaused(true);
    }
  }, [features.length]);

  return (
    <section 
      className="py-24 relative w-full overflow-hidden" 
      aria-label="Why Choose Clezo Express Laundry"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        
        {/* Animated Title Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end text-center md:text-left justify-between gap-6 md:gap-8 mb-12 md:mb-16 relative z-10">
          <div className="max-w-2xl flex flex-col items-center md:items-start">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4 md:mb-5"
            >
              <Sparkles size={13} className="text-secondary" />
              <span className="text-primary font-bold">WHY CLEZO EXPRESS LAUNDRY</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-[1.15]"
            >
              Why Clezo Is The <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Gold Standard in Care.
              </span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-slate-600 font-medium text-sm sm:text-base md:text-lg max-w-md pb-2 leading-relaxed"
          >
            Explore the technology, fabric assessment, and dedicated operational experience that elevate our garment care beyond everyday cleaning.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* 1. DESKTOP: SIGNATURE HORIZONTAL EXPANDING ACCORDION (md+)   */}
        {/* ============================================================ */}
        <div 
          className="hidden md:flex h-[620px] lg:h-[640px] w-full gap-3 lg:gap-4 relative z-10"
          role="tablist"
          aria-label="Clezo core operational pillars"
        >
          {features.map((feature, index) => {
            const isActive = activeIndex === index;
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                role="tab"
                id={`tab-${feature.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${feature.id}`}
                tabIndex={0}
                onMouseEnter={() => { setActiveIndex(index); setIsPaused(true); }}
                onClick={() => { setActiveIndex(index); setIsPaused(true); }}
                onKeyDown={(e) => handleKeyDown(e, index)}
                animate={{ flex: isActive ? 4.5 : 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-[2.2rem] overflow-hidden cursor-pointer border select-none outline-none focus-visible:ring-2 focus-visible:ring-primary will-change-[flex] transition-colors duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 border-primary/35 shadow-[0_20px_50px_rgba(0,174,230,0.18)]' 
                    : 'bg-white/50 hover:bg-white/80 border-slate-200/80 hover:border-primary/30 shadow-xs'
                }`}
              >
                {/* Background Image Texture (Smooth hardware-accelerated CSS opacity fade, no mount/unmount lag) */}
                <div 
                  className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ease-out ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Image 
                    src={Img} 
                    alt=""
                    role="presentation"
                    fill 
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-[0.06]" 
                    priority={index === 0}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-40`} />
                  {/* Luminous light-blue gradient scrim for optimal readability */}
                  <div className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-white via-white/85 to-transparent" />
                </div>

                {/* Card Interior */}
                <div className="relative z-10 w-full h-full flex flex-col justify-between p-6 lg:p-8">
                  
                  {/* Top Bar: Icon & Category Tag */}
                  <div className="flex items-center justify-between w-full">
                    <div 
                      className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                        isActive 
                          ? `bg-white border-primary/30 ${feature.accent} shadow-md scale-105` 
                          : 'bg-white/80 border-slate-200/80 text-slate-500'
                      }`}
                    >
                      <Icon size={isActive ? 26 : 22} />
                    </div>

                    {/* Numeric tag when collapsed, pill badge when expanded */}
                    {isActive ? (
                      <span className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black text-[10px] lg:text-[11px] uppercase tracking-wider shadow-xs transition-opacity duration-300">
                        {feature.tag}
                      </span>
                    ) : (
                      <span className="text-xs font-black text-slate-400 font-mono tracking-wider">
                        {feature.num}
                      </span>
                    )}
                  </div>

                  {/* Bottom Text Area */}
                  <div className="relative flex-1 flex flex-col justify-end mt-6">
                    
                    {/* Active State: Rich Content & Key Points (Instant parallel transition without mode="wait" lag) */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`panel-${feature.id}`}
                          role="tabpanel"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full bg-white/70 backdrop-blur-md rounded-2xl p-6 lg:p-7 border border-primary/20 shadow-xs"
                        >
                          <span className="text-primary font-black text-[11px] uppercase tracking-widest block mb-1">
                            {feature.shortTitle}
                          </span>
                          
                          <h3 className="text-2xl lg:text-3xl font-black text-slate-900 mb-3 tracking-tight leading-snug">
                            {feature.heading}
                          </h3>

                          <p className="text-slate-600 text-xs lg:text-sm font-medium leading-relaxed mb-5 max-w-xl">
                            {feature.description}
                          </p>

                          {/* Key Points (3 Columns / Grid for readability) */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-4 border-t border-slate-200/70">
                            {feature.keyPoints.map((point, i) => (
                              <div 
                                key={i}
                                className="flex items-start gap-2.5 p-3 rounded-xl bg-white/90 border border-slate-100 shadow-xs hover:border-primary/30 transition-colors"
                              >
                                <CheckCircle2 size={15} className="text-secondary shrink-0 mt-0.5" />
                                <span className="text-xs font-bold text-slate-700 leading-snug">
                                  {point}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Inactive State: Vertical Title */}
                    <AnimatePresence initial={false}>
                      {!isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="absolute inset-0 flex flex-col items-center justify-end pb-8 pointer-events-none"
                        >
                          <span 
                            className="text-xs lg:text-sm font-extrabold text-slate-600 uppercase tracking-widest whitespace-nowrap group-hover:text-primary transition-colors"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                          >
                            {feature.shortTitle}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* 2. MOBILE: RESPONSIVE VERTICAL ACCORDION (md:hidden)         */}
        {/* ============================================================ */}
        <div className="flex md:hidden flex-col gap-3.5 relative z-10">
          {features.map((feature, index) => {
            const isActive = activeIndex === index;
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isActive 
                    ? 'bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 border-primary/35 shadow-md' 
                    : 'bg-white/70 border-slate-200/80 shadow-xs'
                }`}
              >
                {/* Mobile Accordion Header Button */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(isActive ? -1 : index);
                    setIsPaused(true);
                  }}
                  className="w-full p-4 flex items-center justify-between text-left gap-3 select-none"
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                      isActive 
                        ? `bg-white border-primary/30 ${feature.accent} shadow-xs` 
                        : 'bg-white/80 border-slate-200/80 text-slate-500'
                    }`}>
                      <Icon size={18} />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-400 font-mono">
                          {feature.num}
                        </span>
                        <span className="text-primary font-bold text-[10px] uppercase tracking-wider">
                          {feature.tag}
                        </span>
                      </div>
                      <h4 className="text-base font-black text-slate-900 tracking-tight leading-snug">
                        {feature.shortTitle}
                      </h4>
                    </div>
                  </div>

                  <div className={`w-7 h-7 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 transition-transform duration-300 ${
                    isActive ? 'rotate-180 bg-primary/10 text-primary' : ''
                  }`}>
                    <ChevronDown size={15} />
                  </div>
                </button>

                {/* Mobile Expanded Content */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-1 border-t border-slate-200/60">
                        <h3 className="text-lg font-black text-slate-900 mb-2 leading-snug">
                          {feature.heading}
                        </h3>

                        <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mb-4">
                          {feature.description}
                        </p>

                        <div className="flex flex-col gap-2 pt-2">
                          {feature.keyPoints.map((point, i) => (
                            <div 
                              key={i}
                              className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/90 border border-slate-100 shadow-xs"
                            >
                              <CheckCircle2 size={14} className="text-secondary shrink-0 mt-0.5" />
                              <span className="text-xs font-bold text-slate-700 leading-snug">
                                {point}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
