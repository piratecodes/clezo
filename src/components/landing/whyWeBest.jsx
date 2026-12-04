"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Crown, 
  Share2, 
  Award, 
  Sparkles, 
  ChevronDown, 
  ArrowRight 
} from 'lucide-react';

import icon from '@/assets/icon.png';

const REWARDS = [
  {
    id: 1,
    num: "01",
    tag: "Offer 01",
    title: "First-Order Welcome Offer",
    description: "Enjoy Flat 20% OFF your first dry cleaning or laundry pickup with free doorstep service on ₹500+ orders.",
    icon: Gift,
    color: "from-primary/20 via-sky-100/30 to-secondary/15",
    accent: "text-primary"
  },
  {
    id: 2,
    num: "02",
    tag: "Offer 02",
    title: "Clezo Care Pass Membership",
    description: "Get 1 complimentary dry cleaning every month plus priority pickup slots with our monthly membership plan.",
    icon: Crown,
    color: "from-sky-500/15 via-[#e0f2fe]/40 to-primary/15",
    accent: "text-secondary"
  },
  {
    id: 3,
    num: "03",
    tag: "Offer 03",
    title: "Share the Care Referral",
    description: "Refer a friend or neighbour and enjoy 10% OFF once they complete their first doorstep pickup.",
    icon: Share2,
    color: "from-emerald-500/15 via-teal-100/30 to-primary/10",
    accent: "text-emerald-600"
  },
  {
    id: 4,
    num: "04",
    tag: "Offer 04",
    title: "Clezo Gold Loyalty Card",
    description: "Order weekly for 3 months plus 3 referrals to enjoy a Flat 20% Discount on every future transaction.",
    icon: Award,
    color: "from-primary/25 via-[#c4ecfa]/35 to-secondary/20",
    accent: "text-primary"
  }
];

export default function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through rewards with pause on hover/interaction
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REWARDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Keyboard navigation support for accessibility
  const handleKeyDown = useCallback((e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveIndex(index);
      setIsPaused(true);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % REWARDS.length);
      setIsPaused(true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + REWARDS.length) % REWARDS.length);
      setIsPaused(true);
    }
  }, []);

  return (
    <section 
      className="py-24 relative w-full overflow-hidden" 
      aria-label="Exclusive Clezo Member Rewards"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end text-center md:text-left justify-between gap-6 md:gap-8 mb-12 md:mb-14 relative z-10">
          <div className="max-w-2xl flex flex-col items-center md:items-start">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4 md:mb-5"
            >
              <Sparkles size={13} className="text-secondary" />
              <span className="text-primary font-bold">Exclusive Clezo Member Rewards</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]"
            >
              Thoughtful Savings <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                on Every Order
              </span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-slate-600 font-medium text-sm sm:text-base md:text-lg max-w-md pb-1 leading-relaxed"
          >
            Whether it is your first visit or your weekly routine, enjoy rewards designed to care for your wardrobe and wallet.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* 1. DESKTOP: HORIZONTAL EXPANDING REWARDS ACCORDION (md+)     */}
        {/* ============================================================ */}
        <div 
          className="hidden md:flex h-[430px] lg:h-[450px] w-full gap-3 lg:gap-4 relative z-10"
          role="tablist"
          aria-label="Clezo member reward offers"
        >
          {REWARDS.map((reward, index) => {
            const isActive = activeIndex === index;
            const Icon = reward.icon;

            return (
              <motion.div
                key={reward.id}
                role="tab"
                id={`reward-tab-${reward.id}`}
                aria-selected={isActive}
                aria-controls={`reward-panel-${reward.id}`}
                tabIndex={0}
                onMouseEnter={() => { setActiveIndex(index); setIsPaused(true); }}
                onClick={() => { setActiveIndex(index); setIsPaused(true); }}
                onKeyDown={(e) => handleKeyDown(e, index)}
                animate={{ flex: isActive ? 3.5 : 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-[2.2rem] overflow-hidden cursor-pointer border select-none outline-none focus-visible:ring-2 focus-visible:ring-primary will-change-[flex] transition-colors duration-300 group ${
                  isActive 
                    ? 'bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 border-primary/35 shadow-[0_20px_50px_rgba(0,174,230,0.18)]' 
                    : 'bg-white/60 hover:bg-white/85 border-slate-200/80 hover:border-primary/30 shadow-xs'
                }`}
              >
                {/* Ambient Scrim & Subtle Clezo Logo Watermark on Active Card */}
                <div 
                  className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ease-out ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${reward.color} opacity-45`} />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-14 -right-14 w-64 h-64 pointer-events-none select-none opacity-[0.06] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
                  >
                    <Image
                      src={icon}
                      alt=""
                      fill
                      sizes="256px"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>
                </div>

                {/* Card Interior */}
                <div className="relative z-10 w-full h-full flex flex-col justify-between p-6 lg:p-8">
                  
                  {/* Top Bar: Icon & Tag */}
                  <div className="flex items-center justify-between w-full">
                    <div 
                      className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                        isActive 
                          ? `bg-white border-primary/30 ${reward.accent} shadow-md scale-105` 
                          : 'bg-white/85 border-slate-200/80 text-slate-500'
                      }`}
                    >
                      <Icon size={isActive ? 25 : 21} />
                    </div>

                    {isActive ? (
                      <span className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-black text-[10px] lg:text-[11px] uppercase tracking-wider shadow-xs">
                        {reward.tag}
                      </span>
                    ) : (
                      <span className="text-xs font-black text-slate-400 font-mono tracking-wider">
                        {reward.num}
                      </span>
                    )}
                  </div>

                  {/* Bottom Text Area */}
                  <div className="relative flex-1 flex flex-col justify-end mt-6">
                    
                    {/* Active State: Offer Title & Description */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`reward-panel-${reward.id}`}
                          role="tabpanel"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full bg-white/75 backdrop-blur-md rounded-2xl p-6 lg:p-7 border border-primary/20 shadow-xs"
                        >
                          <h3 className="text-2xl lg:text-3xl font-black text-slate-900 mb-3 tracking-tight leading-snug">
                            {reward.title}
                          </h3>

                          <p className="text-slate-600 text-sm lg:text-base font-medium leading-relaxed max-w-xl">
                            {reward.description}
                          </p>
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
                            {reward.title}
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
        {/* 2. MOBILE: RESPONSIVE VERTICAL REWARDS ACCORDION (md:hidden) */}
        {/* ============================================================ */}
        <div className="flex md:hidden flex-col gap-3.5 relative z-10">
          {REWARDS.map((reward, index) => {
            const isActive = activeIndex === index;
            const Icon = reward.icon;

            return (
              <div
                key={reward.id}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isActive 
                    ? 'bg-gradient-to-br from-white/95 via-[#f0f9ff]/90 to-[#e0f2fe]/80 border-primary/35 shadow-md' 
                    : 'bg-white/75 border-slate-200/80 shadow-xs'
                }`}
              >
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
                        ? `bg-white border-primary/30 ${reward.accent} shadow-xs` 
                        : 'bg-white/80 border-slate-200/80 text-slate-500'
                    }`}>
                      <Icon size={18} />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-400 font-mono">
                          {reward.num}
                        </span>
                        <span className="text-primary font-bold text-[10px] uppercase tracking-wider">
                          {reward.tag}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-slate-900 tracking-tight leading-snug">
                        {reward.title}
                      </h3>
                    </div>
                  </div>

                  <div className={`w-7 h-7 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 transition-transform duration-300 ${
                    isActive ? 'rotate-180 bg-primary/10 text-primary' : ''
                  }`}>
                    <ChevronDown size={15} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-2 border-t border-slate-200/60">
                        <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                          {reward.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Section Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 md:mt-12 flex justify-center relative z-10"
        >
          <Link
            href="/offers"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_28px_rgba(0,174,230,0.35)] hover:shadow-[0_14px_36px_rgba(0,174,230,0.48)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>Claim Your Welcome Offer</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
