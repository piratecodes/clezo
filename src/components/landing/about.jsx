"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Building2, 
  SearchCheck, 
  Store, 
  Clock 
} from 'lucide-react';

import AboutImage from "@/assets/hero.png";
import icon from "@/assets/icon.png";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 120, damping: 20 } 
    }
  };

  return (
    <section 
      className="py-28 md:py-32 relative z-10 w-full bg-gradient-to-b from-[#f8fafc] via-[#f0f9ff]/30 to-transparent overflow-hidden"
      aria-label="About Clezo Express Laundry"
    >
      
      {/* Ambient Lighting Rays (Clezo light blue signature) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] flex justify-center opacity-70 pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1000px] h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/30 via-secondary/15 to-transparent blur-[100px]"
        />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* BENTO GRID LAYOUT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]"
        >
          
          {/* TILE 1: Main Story Narrative & CTA (Spans 2 cols, 2 rows) */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-2 lg:col-span-2 row-span-2 rounded-[2.5rem] bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-2xl border border-primary/20 p-8 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden group shadow-[0_10px_40px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.14)] hover:border-primary/40 transition-all duration-500"
          >
            {/* Color Splash / Ambient Radial Glare */}
            <motion.div 
              animate={{ rotate: [0, 90, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 w-[150%] h-[150%] bg-[conic-gradient(at_top_left,_var(--tw-gradient-stops))] from-primary/20 via-secondary/10 to-transparent blur-[80px] rounded-full -z-10 pointer-events-none"
            />
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-24 -right-24 w-80 h-80 bg-primary/20 blur-[90px] rounded-full -z-10 pointer-events-none"
            />
            
            {/* Header Eyebrow & Title */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full w-max shadow-sm mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                <span className="text-primary font-bold text-[10px] md:text-xs uppercase tracking-[0.25em]">Our Story</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black text-slate-900 leading-[1.1] tracking-tight uppercase">
                Built on <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Research.</span> <br/>
                Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Trust.</span>
              </h2>
            </div>

            {/* Editorial Description */}
            <div className="relative z-10 my-6 space-y-4 text-slate-600 text-sm md:text-base font-medium leading-relaxed">
              <p>
                Clezo began with a simple question in 2018: <strong className="text-slate-800 font-bold">Why can&apos;t garment care be better?</strong>
              </p>
              <p>
                What followed was nearly three years of research into garment-care technologies, machinery, cleaning methods and customer expectations. In 2020, that vision became reality with the launch of our first live store.
              </p>
              <p>
                Today, Clezo continues to evolve through specialised garment-care services, modern cleaning technologies and a growing vision for professional garment care across India.
              </p>
            </div>

            {/* Subtle Architectural Clezo Logo Watermark */}
            <div 
              aria-hidden="true"
              className="absolute -bottom-16 -right-16 w-72 h-72 sm:w-80 sm:h-80 pointer-events-none select-none z-0 opacity-[0.07] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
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

            {/* Clear, Prominent CTA Button Linking to Verified /about Route */}
            <div className="relative z-10 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-widest rounded-full shadow-[0_10px_25px_rgba(0,174,230,0.3)] hover:shadow-[0_15px_35px_rgba(0,174,230,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 w-fit group/btn"
              >
                <span>Discover Our Story</span>
                <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* TILE 2: Imagery & Milestone Badges (Spans 2 cols, 2 rows) */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-1 lg:col-span-2 row-span-2 rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-primary/20 relative overflow-hidden group min-h-[380px] lg:min-h-[440px] shadow-[0_10px_40px_rgba(0,174,230,0.06)]"
          >
            {/* Ambient Lighting behind image */}
            <motion.div 
              animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.08, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-primary/20 blur-[60px] -z-10 pointer-events-none"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-75" />
            
            <Image 
              src={AboutImage} 
              alt="Clezo Professional Garment Care and Operations" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              draggable={false}
              priority
              className="object-cover transform scale-105 group-hover:scale-110 transition-transform duration-[2s] ease-out z-0"
            />
            
            {/* Floating Glass Milestone Highlights inside the visual tile */}
            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 z-20 flex flex-wrap gap-3 sm:gap-4">
              <div className="bg-white/20 backdrop-blur-xl border border-white/40 rounded-2xl p-4 flex-1 min-w-[130px] flex flex-col items-center justify-center text-center transform hover:-translate-y-1.5 transition-transform shadow-lg">
                <Calendar className="text-white w-5 h-5 mb-1.5 drop-shadow-md" />
                <span className="text-white font-black text-xl lg:text-2xl drop-shadow-md">2018</span>
                <span className="text-white/90 font-bold text-[9px] uppercase tracking-widest">The Beginning</span>
              </div>
              <div className="bg-primary/50 backdrop-blur-xl border border-primary/30 rounded-2xl p-4 flex-1 min-w-[130px] flex flex-col items-center justify-center text-center transform hover:-translate-y-1.5 transition-transform shadow-[0_0_25px_rgba(0,174,230,0.5)]">
                <Building2 className="text-white w-5 h-5 mb-1.5 drop-shadow-md" />
                <span className="text-white font-black text-xl lg:text-2xl drop-shadow-md">2020</span>
                <span className="text-white/90 text-[9px] uppercase tracking-widest font-bold">First Live Store</span>
              </div>
            </div>
          </motion.div>

          {/* TILE 3: Supporting Highlight 1 — 2018 The Beginning (Spans 1 col, 1 row) */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-1 lg:col-span-1 row-span-1 rounded-[2.5rem] bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 backdrop-blur-xl border border-primary/25 p-7 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-[0_10px_30px_rgba(0,174,230,0.08)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.18)] hover:border-primary/40 hover:-translate-y-1 transition-all duration-500"
          >
            <motion.div 
              animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 via-secondary/15 to-transparent blur-[35px] -z-10 pointer-events-none"
            />
            
            <span className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary drop-shadow-sm mb-1 group-hover:scale-105 transition-transform duration-300">
              2018
            </span>
            <h3 className="text-slate-900 font-extrabold text-sm uppercase tracking-wider mb-1">
              The Beginning
            </h3>
            <p className="text-slate-600 font-medium text-xs leading-relaxed max-w-[180px]">
              The idea behind Clezo takes shape through industry exploration.
            </p>
          </motion.div>

          {/* TILE 4: Supporting Highlight 2 — 3 Years Research & Prep (Spans 2 cols, 1 row) */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-2 lg:col-span-2 row-span-1 rounded-[2.5rem] bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/25 p-7 sm:p-8 flex items-center justify-between group overflow-hidden relative shadow-[0_10px_40px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.16)] hover:border-primary/40 hover:-translate-y-1 transition-all duration-500"
          >
            <motion.div 
              animate={{ x: [0, -50, 0], scale: [1, 1.2, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-80 h-80 bg-primary/20 blur-[70px] rounded-full translate-x-1/3 -translate-y-1/3 -z-10 pointer-events-none"
            />

            <div className="max-w-md relative z-10">
              <div className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-wider mb-1">
                <Clock size={12} className="text-secondary" />
                <span>3 Years of Preparation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2 tracking-tight">
                Research &amp; Operational Groundwork
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                Nearly three years of extensive research into garment-care machinery, cleaning methods, and customer service standards before launch.
              </p>
            </div>

            <div className="hidden sm:flex w-16 h-16 lg:w-18 lg:h-18 rounded-2xl bg-white/90 border border-primary/20 shadow-sm items-center justify-center shrink-0 relative z-10 group-hover:rotate-6 group-hover:scale-105 transition-all duration-500 text-primary">
              <SearchCheck className="w-8 h-8 text-primary drop-shadow-xs" />
            </div>
          </motion.div>

          {/* TILE 5: Supporting Highlight 3 — 2020 First Live Store (Spans 1 col, 1 row) */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-3 lg:col-span-1 row-span-1 rounded-[2.5rem] bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 backdrop-blur-xl border border-primary/25 p-7 flex flex-col justify-center gap-2 group transition-all duration-500 shadow-[0_10px_40px_rgba(0,174,230,0.06)] hover:shadow-[0_20px_50px_rgba(0,174,230,0.18)] hover:border-primary/40 hover:-translate-y-1 relative overflow-hidden text-center sm:text-left lg:text-center"
          >
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 w-44 h-44 bg-secondary/20 blur-[45px] rounded-full -z-10 pointer-events-none"
            />

            <div className="w-10 h-10 rounded-xl bg-white border border-primary/20 flex items-center justify-center text-primary shadow-xs mx-auto sm:mx-0 lg:mx-auto group-hover:scale-110 transition-transform duration-300">
              <Store size={20} className="text-secondary" />
            </div>

            <div className="relative z-10">
              <div className="text-2xl font-black text-slate-900 tracking-tight">
                2020 Store Launch
              </div>
              <p className="text-slate-600 font-medium text-xs leading-relaxed mt-1">
                The vision became a real customer experience with our first live store.
              </p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
