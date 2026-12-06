"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Eye, 
  Target, 
  Heart, 
  HeartHandshake, 
  FlaskConical, 
  Settings, 
  Users,
  ShieldCheck,
  Droplets,
  ClipboardCheck,
  CheckCircle2,
  Award,
  Truck,
  Layers,
  Tag,
  MapPin,
  Phone,
  Building2,
  ExternalLink
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import icon from '@/assets/icon.png';
import { THANE_CENTRES, PUNE_CENTRES } from '@/data/centres';

// Custom Magnetic Button Component
const MagneticButton = ({ children, className, onClick }) => {
  const ref = useRef(null);
  
  // Use motion values to track position without triggering React re-renders
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Apply a buttery smooth spring physics
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.6);
    y.set(middleY * 0.6);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type="button"
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: smoothX, y: smoothY }}
      className={className}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default function AboutClient() {
  const router = useRouter();

  return (
    <main className="bg-transparent relative overflow-hidden" role="main">
      
      {/* Global Ambient Background Orbs */}
      <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* 1. ABOUT HERO */}
      <section className="pt-32 pb-10 md:pb-12">
        <div className="container px-4 md:px-8 lg:px-0">
          
          {/* Eyebrow, Main Heading & Intro */}
          <div className="mb-10 md:mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-6 md:mb-8">
                <Sparkles size={14} className="text-secondary" />
                <span className="text-primary font-bold">6 Years of Eco-Safe Care</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-[1.05] max-w-4xl mb-5">
                Caring for What <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                  Matters Most
                </span>
              </h1>

              <p className="text-slate-600 text-base md:text-lg font-medium leading-relaxed max-w-3xl mb-6">
                For over six years, Clezo has combined eco-friendly hydrocarbon dry cleaning with heartfelt neighbourhood trust-protecting your favourite outfits, footwear, and home fabrics across five centres in Thane and Pune.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-linear-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-widest shadow-[0_10px_25px_rgba(0,174,230,0.3)] hover:shadow-[0_14px_35px_rgba(0,174,230,0.45)] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>Book Free Doorstep Pickup</span>
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>

          {/* Story Content & Visual Balance (Section 2: The Heart Behind Clezo) */}
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-stretch">
            
            {/* Story Description Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-1/2 bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-6 sm:p-10 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-[0_10px_35px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-500 flex flex-col justify-center text-left relative overflow-hidden group"
            >
              {/* Subtle Architectural Clezo Logo Watermark */}
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -right-16 w-64 h-64 sm:w-72 sm:h-72 pointer-events-none select-none z-0 opacity-[0.07] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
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

              <div className="relative z-10 space-y-4 md:space-y-5 text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-black uppercase tracking-widest text-primary w-fit">
                  <span>The Heart Behind Clezo</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  Memories Deserve Gentler Fabric Care
                </h2>
                <p>
                  Every garment in your wardrobe carries a moment you never want to lose - the Paithani saree draped at a family wedding, the bridal lehenga stored carefully in your trousseau, the blazer worn to your biggest presentation, or the plush teddy bear your child hugs to sleep every night. When we started Clezo six years ago, we saw how conventional chemical washes dulled delicate zari, weakened fine threads, and left harsh odours behind. We built Clezo around a simpler, kinder promise: to treat every item entrusted to us with the same care you would at home - using odourless, PERC-free hydrocarbon dry cleaning, soft water, and precision hand finishing.
                </p>
                <div className="pt-2">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-primary text-primary hover:text-white border border-primary/25 font-black text-xs uppercase tracking-wider shadow-xs transition-all duration-300"
                  >
                    <span>Explore Our Care Services</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right Images (Staggered Bento Grid) */}
            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-4 md:space-y-6 pt-6 md:pt-10 flex flex-col justify-between"
              >
                <div className="h-52 sm:h-64 md:h-72 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-sm border border-white/60 group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600&q=80" 
                    alt="Clezo Garment Inspection and Care" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="space-y-4 md:space-y-6 flex flex-col justify-between"
              >
                <div className="h-52 sm:h-64 md:h-72 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-sm border border-white/60 group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80" 
                    alt="Clezo Advanced Laundry Machinery" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUSTED STATISTICS (SEO Section 4: Six Years of Neighbourhood Trust) */}
      <section className="py-10 md:py-14">
        <div className="container px-4 md:px-8 lg:px-0">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
              <Sparkles size={13} className="text-secondary" />
              <span className="text-primary font-bold">Trusted Across Thane &amp; Pune</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
              Six Years of <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Neighbourhood Trust</span>
            </h2>
            <p className="text-slate-600 font-medium text-sm md:text-base leading-relaxed">
              From our first store to five active centres, thousands of families rely on Clezo every week for hygienic, doorstep garment care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            
            {/* Stat 01 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-7 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col items-center justify-center text-center group"
            >
              <span className="text-primary font-black text-3xl sm:text-4xl leading-none mb-2.5 group-hover:scale-105 transition-transform duration-300">
                6+ Years
              </span>
              <span className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                Dedicated offline and doorstep garment care experience
              </span>
            </motion.div>

            {/* Stat 02 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-7 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col items-center justify-center text-center group"
            >
              <span className="text-secondary font-black text-3xl sm:text-4xl leading-none mb-2.5 group-hover:scale-105 transition-transform duration-300">
                5 Centres
              </span>
              <span className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                Serving households across Thane West and Pune
              </span>
            </motion.div>

            {/* Stat 03 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-7 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col items-center justify-center text-center group"
            >
              <span className="text-primary font-black text-3xl sm:text-4xl leading-none mb-2.5 group-hover:scale-105 transition-transform duration-300">
                100% PERC-Free
              </span>
              <span className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                Eco-safe hydrocarbon dry cleaning for delicate wear
              </span>
            </motion.div>

            {/* Stat 04 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-7 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col items-center justify-center text-center group"
            >
              <span className="text-secondary font-black text-2xl sm:text-3xl leading-none mb-2.5 group-hover:scale-105 transition-transform duration-300">
                ₹500+ Free Pickup
              </span>
              <span className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                Complimentary doorstep pickup and delivery on orders above ₹500
              </span>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. THREE FEATURE CARDS (SEO Section 3: PERC-Free Eco-Safe Technology) */}
      <section className="py-10 md:py-16">
        <div className="container px-4 md:px-8 lg:px-0">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
              <FlaskConical size={13} className="text-secondary" />
              <span className="text-primary font-bold">PERC-Free Eco-Safe Technology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Gentler on <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Fabrics and Skin</span>
            </h2>
            <p className="text-slate-600 font-medium text-sm md:text-base leading-relaxed">
              Ordinary dry cleaning relies on harsh petrochemical solvents that strip natural softness from silk, wool, and leather. Clezo uses advanced, biodegradable hydrocarbon dry cleaning designed for modern wardrobes and sensitive skin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Pillar 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_45px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 text-center md:text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3 md:mb-4">
                  Zero Harsh Chemical Odours
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                  Your clothes return smelling fresh and clean - never like industrial solvents.
                </p>
              </div>
            </motion.div>

            {/* Pillar 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_45px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 text-center md:text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-secondary rounded-xl md:rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3 md:mb-4">
                  True Colour &amp; Zari Protection
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                  Gentle stain removal lifts haldi, oil, and party spills while keeping embroidery, sequins, and dyes vibrant.
                </p>
              </div>
            </motion.div>

            {/* Pillar 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_45px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 text-center md:text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                  <Droplets size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3 md:mb-4">
                  Shrink-Free, Soft-Touch Finish
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                  Controlled-temperature cycles and individual wash drums preserve the original drape and fit of delicate clothes.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. NEW COMPACT COMPANY TIMELINE */}
      <section className="py-12 md:py-20 relative">
        <div className="container px-4 md:px-8 lg:px-0">
          
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
              <Sparkles size={14} className="text-secondary" />
              <span className="text-primary font-bold">OUR JOURNEY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-on-surface tracking-tight">
              Three Years of Research. <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">One Clear Vision.</span>
            </h2>
          </div>

          {/* Timeline Milestones Container */}
          <div className="relative max-w-5xl mx-auto">
            
            {/* Desktop Subtle Connecting Line */}
            <div className="hidden md:block absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-linear-to-r from-primary/30 via-secondary/40 to-primary/30 pointer-events-none z-0" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              
              {/* Milestone 01 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Milestone Marker */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-primary/40 shadow-[0_0_20px_rgba(0,174,230,0.15)] flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-primary transition-all duration-300">
                  <div className="w-4 h-4 rounded-full bg-linear-to-br from-primary to-secondary" />
                </div>
                
                {/* Milestone Content Card */}
                <div className="w-full bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-6 sm:p-8 rounded-[2rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex-1 flex flex-col justify-start">
                  <span className="text-primary font-black text-2xl md:text-3xl tracking-tight mb-2 block">
                    2018
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3">
                    The Idea
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                    A question sparked our journey: Why can&apos;t garment care be better?
                  </p>
                </div>
              </motion.div>

              {/* Milestone 02 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Milestone Marker */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-secondary/40 shadow-[0_0_20px_rgba(2,132,199,0.15)] flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-secondary transition-all duration-300">
                  <div className="w-4 h-4 rounded-full bg-linear-to-br from-secondary to-primary" />
                </div>
                
                {/* Milestone Content Card */}
                <div className="w-full bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-6 sm:p-8 rounded-[2rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex-1 flex flex-col justify-start">
                  <span className="text-secondary font-black text-2xl md:text-3xl tracking-tight mb-2 block">
                    2018–2020
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3">
                    Research &amp; Preparation
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                    Nearly three years exploring garment-care technologies, machinery, cleaning methods and customer expectations.
                  </p>
                </div>
              </motion.div>

              {/* Milestone 03 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Milestone Marker */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-primary/40 shadow-[0_0_20px_rgba(0,174,230,0.15)] flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-primary transition-all duration-300">
                  <div className="w-4 h-4 rounded-full bg-linear-to-br from-primary to-secondary" />
                </div>
                
                {/* Milestone Content Card */}
                <div className="w-full bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-6 sm:p-8 rounded-[2rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex-1 flex flex-col justify-start">
                  <span className="text-primary font-black text-2xl md:text-3xl tracking-tight mb-2 block">
                    2020
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3">
                    First Live Store
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                    The Clezo vision became a real customer experience with the launch of our first live store.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </section>

      {/* 5. FOUR PROMISES BEHIND EVERY ORDER (SEO Section 5) */}
      <section className="py-16 md:py-20 relative">
        <div className="container px-4 md:px-8 lg:px-0">
          
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
              <Sparkles size={14} className="text-secondary" />
              <span className="text-primary font-bold">Our Everyday Commitment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              Four Promises Behind <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Every Order</span>
            </h2>
            <p className="text-slate-600 font-medium text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Every pickup is backed by strict fabric-safety standards, transparent pricing, and thoughtful customer rewards.
            </p>
          </div>

          {/* Four Feature Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto">
            
            {/* 01. Individual Care, Never Mixed */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-primary rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400 font-mono bg-white/80 px-3 py-1 rounded-full border border-primary/15 shadow-xs">
                    01
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors duration-300">
                  Individual Care, Never Mixed
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                  From bridal couture to weekly laundry by kilo, every customer&apos;s garments are tagged, inspected, and processed in dedicated loads.
                </p>
              </div>
            </motion.div>

            {/* 02. Six Specialized Verticals Under One Roof */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-secondary rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Layers size={24} />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400 font-mono bg-white/80 px-3 py-1 rounded-full border border-primary/15 shadow-xs">
                    02
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 group-hover:text-secondary transition-colors duration-300">
                  Six Specialized Verticals Under One Roof
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                  We bring together hydrocarbon dry cleaning, shoe spa and leather care, sofa and curtain dry cleaning, laundry by kilo, steam press, and trolley bag and soft toy dry cleaning.
                </p>
              </div>
            </motion.div>

            {/* 03. Doorstep Convenience Built for Busy Lives */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-primary rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Truck size={24} />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400 font-mono bg-white/80 px-3 py-1 rounded-full border border-primary/15 shadow-xs">
                    03
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors duration-300">
                  Doorstep Convenience Built for Busy Lives
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                  Schedule a pickup on WhatsApp in 30 seconds and enjoy free home pickup and delivery across Thane and Pune on orders ₹500 and above.
                </p>
              </div>
            </motion.div>

            {/* 04. Honest Pricing & Rewarding Loyalty */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_18px_40px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white border border-primary/20 shadow-sm text-secondary rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Award size={24} />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400 font-mono bg-white/80 px-3 py-1 rounded-full border border-primary/15 shadow-xs">
                    04
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 group-hover:text-secondary transition-colors duration-300">
                  Honest Pricing &amp; Rewarding Loyalty
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                  With transparent starting rates, 20% OFF your first order, monthly memberships with complimentary dry cleaning, and our Gold Loyalty Card, quality care stays effortless year-round.
                </p>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 6. OUR CORE PHILOSOPHY */}
      <section className="py-16 md:py-20 relative">
        <div className="container px-4 md:px-8 lg:px-0 relative z-10">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Our Core <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Philosophy</span>
            </h2>
            <p className="text-slate-600 font-medium mt-4 max-w-2xl mx-auto text-lg">
              The driving forces behind every garment we process and every customer we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Vision */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_40px_rgba(0,174,230,0.16)] hover:border-primary/40 transition-all duration-500 text-center group flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm border border-primary/20 group-hover:border-transparent">
                  <Eye size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  Our Vision
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  To establish Clezo as a recognised Pan-India garment-care brand through technology, innovation, professional operations and a growing network.
                </p>
              </div>
            </motion.div>

            {/* Mission (Dark Contrast Card) */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 100 }}
              className="bg-[#002333] border border-primary/25 p-8 md:p-10 rounded-[2.5rem] shadow-xl hover:shadow-[0_20px_40px_rgba(0,174,230,0.28)] hover:border-primary/50 transition-all duration-500 text-center group relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[40px] rounded-full pointer-events-none" />
              <div>
                <div className="w-16 h-16 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:text-white group-hover:-rotate-6 transition-all duration-500 shadow-sm relative z-10 border border-white/20 group-hover:border-transparent">
                  <Target size={32} />
                </div>
                <h3 className="text-2xl font-black text-white mb-4 transition-colors duration-300 relative z-10">
                  Our Mission
                </h3>
                <p className="text-slate-300 leading-relaxed font-medium relative z-10">
                  To deliver a more professional, organised and customer-focused garment-care experience built on quality, consistency and trust.
                </p>
              </div>
            </motion.div>

            {/* Work Ethics */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 100 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_40px_rgba(0,174,230,0.16)] hover:border-primary/40 transition-all duration-500 text-center group flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm border border-primary/20 group-hover:border-transparent">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  Work Ethics
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  To uphold honesty, reliability and responsibility in our customer relationships, service delivery and business operations.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 7. CSR INITIATIVE */}
      <section id="csr" className="py-10 scroll-mt-32">
        <div className="container px-4 md:px-8 lg:px-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-16 shadow-sm group hover:shadow-xl transition-all duration-500"
          >
            {/* Transparent Glare Effects */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/20 rounded-full blur-[80px] -mt-20 -mr-20 pointer-events-none group-hover:scale-125 transition-transform duration-1000 ease-out" />
            <div className="absolute bottom-[-10%] left-[-5%] w-64 h-64 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
            
            <div className="w-full md:w-1/3 flex justify-center shrink-0 relative z-10">
               <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(16,185,129,0.15)] relative">
                  <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-10"></div>
                  <HeartHandshake size={56} className="text-emerald-500 drop-shadow-sm" />
               </div>
            </div>

            <div className="w-full md:w-2/3 relative z-10 text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-emerald-600 font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mb-4 bg-white/80 border border-emerald-200/50 shadow-sm px-4 py-1.5 rounded-full">
                Corporate Social Responsibility
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4 tracking-tight">
                The <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500">Give & Share</span> Initiative
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium text-lg mb-6">
                At Clezo, we're not just about premium laundry services; we're committed to making a positive impact. Donate your old clothes with your laundry order, and we'll ensure they reach those in need. 
              </p>
              <p className="text-slate-500 leading-relaxed font-medium">
                Together, let's create a more sustainable and compassionate community. Thank you for being a part of our commitment to social responsibility.
              </p>
              <div className="mt-8 font-black text-emerald-700 tracking-wider">
                - Team Clezo
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 7.5 FIVE CENTRES ACROSS TWO CITIES (SEO Section 6) */}
      <section className="py-16 md:py-20 relative">
        <div className="container px-4 md:px-8 lg:px-0">
          <div className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
              <MapPin size={14} className="text-secondary" />
              <span className="text-primary font-bold">Growing Closer to Your Home</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-5">
              Five Centres Across{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Two Cities
              </span>
            </h2>
            <p className="text-slate-600 font-medium text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              What began as a trusted local store has grown into five active centres across Thane and Pune - combining walk-in warmth with fast doorstep pickup.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 max-w-7xl mx-auto">
            {/* Thane Centres Hub */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/20 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,174,230,0.07)] hover:border-primary/40 transition-all relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -right-12 w-48 h-48 pointer-events-none select-none opacity-[0.045] -rotate-12"
              >
                <Image src={icon} alt="" fill sizes="192px" className="object-contain" draggable={false} />
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-primary/15">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-primary/20 shadow-xs text-primary flex items-center justify-center">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                        Thane Centres
                      </h3>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        3 Neighbourhood Stores
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://thane.clezo.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-primary text-primary hover:text-white border border-primary/25 text-xs font-bold shadow-xs transition-all"
                  >
                    <span>thane.clezo.in</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {THANE_CENTRES.map((centre) => (
                    <div
                      key={centre.id}
                      className="p-4 rounded-2xl bg-white/85 border border-primary/15 hover:border-primary/40 shadow-xs transition-all flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 font-black text-sm text-slate-900">
                          <MapPin size={14} className="text-primary shrink-0" />
                          <span>{centre.name}</span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                          {centre.address}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        {centre.phone && (
                          <a
                            href={`tel:${centre.phone.replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary transition-colors whitespace-nowrap"
                          >
                            <Phone size={12} className="shrink-0" />
                            <span>{centre.phone}</span>
                          </a>
                        )}
                        <a
                          href={centre.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-primary transition-colors"
                          title={`Open Clezo ${centre.name} in Google Maps`}
                        >
                          <span>Directions</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Pune Centres Hub */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/20 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,174,230,0.07)] hover:border-primary/40 transition-all relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -right-12 w-48 h-48 pointer-events-none select-none opacity-[0.045] -rotate-12"
              >
                <Image src={icon} alt="" fill sizes="192px" className="object-contain" draggable={false} />
              </div>

              <div className="relative z-10 h-full flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-primary/15">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-primary/20 shadow-xs text-secondary flex items-center justify-center">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                        Pune Centres
                      </h3>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        2 Neighbourhood Stores
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://pune.clezo.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-primary text-primary hover:text-white border border-primary/25 text-xs font-bold shadow-xs transition-all"
                  >
                    <span>pune.clezo.in</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  {PUNE_CENTRES.map((centre) => (
                    <div
                      key={centre.id}
                      className="p-4 rounded-2xl bg-white/85 border border-primary/15 hover:border-primary/40 shadow-xs transition-all flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 font-black text-sm text-slate-900">
                          <MapPin size={14} className="text-primary shrink-0" />
                          <span>{centre.name}</span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                          {centre.address}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Walk-in &amp; Pickup
                        </span>
                        <a
                          href={centre.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                          title={`Open Clezo ${centre.name} in Google Maps`}
                        >
                          <span>Directions</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA WITH MAGNETIC BUTTON */}
      <section className="py-10 pb-32">
        <div className="container px-4 md:px-8 lg:px-0">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-2xl border border-primary/20 rounded-[2rem] md:rounded-[4rem] p-8 md:p-20 shadow-[0_15px_50px_rgba(0,174,230,0.08)] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 group"
          >
            
            {/* Background Details */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 to-transparent opacity-50 blur-2xl pointer-events-none"></div>

            {/* Subtle Architectural Clezo Logo Watermark */}
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-16 w-72 h-72 sm:w-80 sm:h-80 pointer-events-none select-none z-0 opacity-[0.06] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
            >
              <Image
                src={icon}
                alt=""
                fill
                sizes="320px"
                className="object-contain"
                draggable={false}
              />
            </div>

            {/* Left Content (SEO Section 7) */}
            <div className="w-full lg:w-3/5 relative z-10 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] md:text-xs uppercase tracking-[0.25em] mb-4 md:mb-6 bg-white/80 border border-primary/20 shadow-sm px-4 md:px-5 py-2 rounded-full">
                <Sparkles size={14} /> Experience the Clezo Difference
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tighter mb-6">
                Let Us Care for <br className="hidden sm:block" /> Your Wardrobe
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium text-base md:text-lg max-w-xl mb-6">
                Enjoy Flat 20% OFF your first order plus free doorstep pickup and delivery on orders ₹500 and above in Thane and Pune.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-primary text-primary hover:text-white border border-primary/25 font-black text-xs uppercase tracking-wider shadow-xs transition-all duration-300"
              >
                <Tag size={14} />
                <span>View Service Rate Card</span>
              </Link>
            </div>

            {/* Right Content - Massive Magnetic Button */}
            <div className="w-full lg:w-2/5 relative z-10 flex justify-center lg:justify-end mt-4 lg:mt-0">
              <div className="relative group/magnetic p-4">
                {/* Magnetic Button Outer Glow */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl scale-90 group-hover/magnetic:scale-110 group-hover/magnetic:bg-primary/40 transition-all duration-500 z-0"></div>
                
                <MagneticButton 
                  onClick={() => window.open('https://wa.me/919152337000?text=Hi%20Clezo%2C%20I%20would%20like%20to%20claim%20Flat%2020%25%20OFF%20on%20my%20first%20order.', '_blank', 'noopener,noreferrer')}
                  className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 bg-linear-to-br from-primary via-[#00c6ff] to-secondary rounded-full text-white font-black uppercase tracking-widest text-[11px] sm:text-xs md:text-sm flex flex-col items-center justify-center gap-2 md:gap-3 shadow-[0_15px_40px_rgba(0,174,230,0.4)] group border border-white/20 ring-4 ring-white/10 hover:ring-white/30 transition-all duration-300 p-6 text-center cursor-pointer"
                >
                  <FaWhatsapp size={24} className="relative z-10 drop-shadow-md" />
                  <span className="relative z-10 drop-shadow-md text-center leading-snug">
                    Claim 20% OFF <br /> on WhatsApp
                  </span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform md:w-[24px] md:h-[24px] drop-shadow-md" />
                </MagneticButton>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

    </main>
  );
}
