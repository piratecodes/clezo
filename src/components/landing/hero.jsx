"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video && !video.paused && video.readyState >= 2) {
      queueMicrotask(() => setIsVideoPlaying(true));
    }
  }, []);

  return (
    <section 
      aria-label="Hero"
      className="relative w-full min-h-screen overflow-hidden flex items-center md:items-end justify-start pt-28 sm:pt-32 md:pt-0 pb-32 sm:pb-40 md:pb-56 bg-slate-950"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background watermark shown only until the video starts playing */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden pointer-events-none"
        initial={{ opacity: 1, scale: 1 }}
        animate={{ 
          scale: isHovered ? 1.08 : 1,
          opacity: isVideoPlaying ? 0 : 1
        }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        aria-hidden="true"
      >
        <span className="text-[10rem] sm:text-[14rem] md:text-[18rem] lg:text-[22rem] font-black text-white/10 whitespace-nowrap select-none tracking-wider">
          CLEZO
        </span>
      </motion.div>

      {/* Background Video with Transparency and Controlled Hover Scale */}
      <motion.video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex="-1"
        onPlaying={() => setIsVideoPlaying(true)}
        onError={() => setIsVideoPlaying(false)}
        animate={{ 
          scale: isHovered ? 1.04 : 1.08,
          opacity: isHovered ? 0.72 : 0.6
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover object-center z-10 pointer-events-none"
      >
        <source src="/assets/clezo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </motion.video>

      {/* Subtle Readability Vignette Gradient */}
      <div 
        className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-slate-950/20 to-slate-950/10 z-10 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Hero Content */}
      <div className="relative z-20 container px-4 sm:px-6 lg:px-8 w-full flex flex-col items-start text-left">
        
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-5 sm:mb-6 inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full border border-white/20 backdrop-blur-md bg-white/10 text-white text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
          <span>6 Years of Eco-Safe Care</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-5 sm:mb-6 tracking-tighter leading-[0.95] md:leading-[0.9] drop-shadow-sm"
        >
          Gentle Care For <br />
          <span className="text-sky-300 drop-shadow-[0_2px_12px_rgba(0,174,230,0.28)]">Cherished Memories</span>
        </motion.h1>
        
        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-200 mb-8 sm:mb-10 max-w-2xl font-medium drop-shadow-md leading-relaxed border-l-4 border-primary pl-4 sm:pl-6"
        >
          From your wedding lehenga and heirloom silk sarees to everyday wear, sneakers, and living room sofas, Clezo brings odourless, PERC-free hydrocarbon dry cleaning right to your doorstep across Thane and Pune.
        </motion.p>
        
        {/* Primary CTA: Schedule Pickup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <Link 
            href="/contact" 
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-full hover:scale-105 hover:shadow-[0_0_30px_rgba(0,174,230,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-all duration-300 min-h-[48px]"
          >
            <span>Claim 20% OFF First Pickup</span>
            <svg 
              className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300 shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Double Layered Wave Tide Divider */}
      <div 
        className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none translate-y-[1px]"
        aria-hidden="true"
      >
        <svg 
          className="relative block w-full h-[80px] sm:h-[110px] md:h-[160px]" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          {/* Layer 1 (Back, Tallest, Highly Transparent) */}
          <path d="M0,50 C200,100 400,0 600,50 C800,100 1000,0 1200,50 L1200,120 L0,120 Z" className="fill-white/20" />
          
          {/* Layer 2 (Middle, Medium, Semi-Transparent) */}
          <path d="M0,70 C250,120 450,20 650,70 C850,120 1050,20 1200,70 L1200,120 L0,120 Z" className="fill-white/40" />
          
          {/* Layer 3 (Front, Shortest, Solid Base) */}
          <path d="M0,90 C300,140 500,40 700,90 C900,140 1100,40 1200,90 L1200,120 L0,120 Z" className="fill-background" />
        </svg>
      </div>

    </section>
  );
}
