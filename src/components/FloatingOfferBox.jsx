"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useAnimationControls } from 'framer-motion';
import { ChevronUp, X, Truck, ArrowRight, Sparkles, PhoneCall, ArrowUpRight } from 'lucide-react';

import icon from '@/assets/icon.png';

const LAYOUT_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 24,
  mass: 0.85,
};

const getShortOfferTitle = (offer) => {
  const raw = (offer?.title || offer?.badge || '').trim();
  if (!raw) return 'Special Offer';
  if (raw.includes(':')) {
    const prefix = raw.split(':')[0].trim();
    if (prefix.length >= 6 && prefix.length <= 28) return prefix;
  }
  return raw;
};

const isOfferCurrentlyRunning = (offer, nowMs) => {
  if (!offer || offer.isActive !== true) return false;
  if (!offer.slug || !(offer.title || offer.badge)) return false;

  if (offer.startDate) {
    const startMs = new Date(offer.startDate).getTime();
    if (!Number.isNaN(startMs) && startMs > nowMs) return false;
  }

  if (offer.isLimitedTime !== false && offer.endDate) {
    const endMs = new Date(offer.endDate).getTime();
    if (!Number.isNaN(endMs) && endMs <= nowMs) return false;
  }

  return true;
};

export default function FloatingOfferBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [otherOffers, setOtherOffers] = useState([]);
  const pathname = usePathname();
  const controls = useAnimationControls();
  const isAnimatingRef = useRef(false);

  // Fetch live active & non-expired offers for direct slug links inside the popup
  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api/v1';

    fetch(`${apiUrl}/offers`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const list = json?.data?.offers;
        if (Array.isArray(list)) {
          const nowMs = Date.now();
          const runningOffers = list
            .filter((o) => isOfferCurrentlyRunning(o, nowMs))
            .slice(0, 3);
          setOtherOffers(runningOffers);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Failed to fetch offers for FloatingOfferBox:', err);
        }
      });

    return () => controller.abort();
  }, []);

  // Collapse back into the compact pill smoothly whenever navigating across routes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Tactile squeeze-then-jump morph without ever unmounting or vanishing the box
  const handleToggle = async (nextState) => {
    if (isAnimatingRef.current || nextState === isOpen) return;
    isAnimatingRef.current = true;

    try {
      await controls.start({
        scaleX: 0.92,
        scaleY: 0.86,
        transition: { duration: 0.08, ease: "easeIn" },
      });

      setIsOpen(nextState);

      controls.start({
        scaleX: 1,
        scaleY: 1,
        transition: { type: "spring", stiffness: 460, damping: 14, mass: 0.7 },
      });
    } finally {
      isAnimatingRef.current = false;
    }
  };

  return (
    <div className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 pointer-events-none ${isOpen ? 'z-[110]' : 'z-50'}`}>
      {/* Outer squeeze/bounce wrapper anchored bottom-left (isolated from layout transform) */}
      <motion.div
        animate={controls}
        style={{ originX: 0, originY: 1 }}
        className="pointer-events-auto"
      >
        {/* Persistent single glassmorphic shell that morphs seamlessly without vanishing */}
        <motion.div
          layout
          initial={false}
          role={isOpen ? "dialog" : undefined}
          aria-label={isOpen ? "Welcome Offer Details" : undefined}
          animate={{ borderRadius: isOpen ? 28 : 32 }}
          transition={{
            layout: LAYOUT_SPRING,
            borderRadius: LAYOUT_SPRING,
          }}
          whileHover={!isOpen ? { y: -2, scale: 1.02 } : undefined}
          onClick={!isOpen ? () => handleToggle(true) : undefined}
          className={`relative overflow-hidden backdrop-blur-2xl border ring-1 ring-primary/25 transition-shadow duration-300 ${
            isOpen
              ? 'w-[calc(100vw-2rem)] max-w-[345px] sm:w-[360px] p-5 rounded-[28px] bg-gradient-to-br from-white/92 via-[#f0f9ff]/90 to-[#c4ecfa]/82 border-white/90 shadow-[0_24px_60px_rgba(0,174,230,0.22)] group'
              : 'w-max max-w-[calc(100vw-6rem)] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[32px] bg-gradient-to-r from-white/92 via-[#f0f9ff]/92 to-[#e0f2fe]/88 border-primary/30 shadow-[0_10px_30px_rgba(0,174,230,0.2)] hover:shadow-[0_14px_35px_rgba(0,174,230,0.3)] hover:border-primary/50 cursor-pointer select-none group'
          }`}
        >
          {/* Ambient Specular Glass Glows */}
          <div
            aria-hidden="true"
            className={`absolute -top-12 -right-12 w-36 h-36 bg-primary/20 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
              isOpen ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/15 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
              isOpen ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle Architectural Clezo Watermark (Visible when open) */}
          {isOpen && (
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -right-10 w-36 h-36 pointer-events-none select-none z-0 opacity-[0.06] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
            >
              <Image
                src={icon}
                alt=""
                fill
                sizes="144px"
                className="object-contain"
                draggable={false}
              />
            </div>
          )}

          {/* Inner content cross-fades smoothly while shell stays continuously visible */}
          {!isOpen ? (
            <motion.button
              key="pill-inner"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(true);
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
              aria-expanded={false}
              aria-label="Open Welcome Offer details"
              className="relative z-10 flex items-center gap-2.5 text-on-primary-fixed cursor-pointer outline-none"
            >
              {/* Specular hover sweep */}
              <span
                aria-hidden="true"
                className="absolute -inset-4 bg-gradient-to-r from-transparent via-white/70 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
              />

              {/* Pulsing Brand Indicator Dot */}
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary shadow-[0_0_8px_rgba(0,174,230,0.8)]" />
              </span>

              <span className="relative z-10 flex items-center gap-1.5 text-[11px] sm:text-xs leading-none">
                <span className="font-bold text-slate-700">Claim</span>
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-black tracking-wide shadow-xs">
                  20% OFF
                </span>
                <span className="font-bold text-slate-800">First Order</span>
              </span>

              <ChevronUp
                size={15}
                className="relative z-10 text-secondary group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </motion.button>
          ) : (
            <motion.div
              key="card-inner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.18, delay: 0.04 }}
              className="relative z-10"
            >
                {/* Top Header Row: Welcome Offer Eyebrow + Minimize Button */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                      Welcome Offer
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => handleToggle(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    aria-label="Minimize Welcome Offer"
                    className="w-7 h-7 rounded-full bg-white/80 hover:bg-white border border-primary/20 text-slate-600 hover:text-primary flex items-center justify-center shadow-xs cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <X size={14} strokeWidth={2.5} />
                  </motion.button>
                </div>

                {/* 1. Primary Welcome Offer Headline */}
                <h3 className="text-xl sm:text-[1.35rem] font-black text-slate-900 tracking-tight leading-snug">
                  Enjoy Flat{" "}
                  <span className="inline-block px-2 py-0.5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white shadow-[0_4px_12px_rgba(0,174,230,0.3)] align-baseline">
                    20% OFF
                  </span>{" "}
                  Your First Order
                </h3>

                {/* 2. Live Running "Other Offers" Slug Links (Below Welcome Offer, Above <hr>) */}
                {otherOffers.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1 text-[10px]">
                    <span className="font-extrabold uppercase tracking-wider text-slate-500 text-[9px] shrink-0 mr-0.5">
                      Other Offers:
                    </span>
                    {otherOffers.map((offer) => (
                      <Link
                        key={offer.id || offer.slug}
                        href={`/offers/${offer.slug}`}
                        title={offer.title}
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/85 hover:bg-primary text-secondary hover:text-white border border-primary/25 font-bold transition-colors shadow-2xs max-w-[96px]"
                      >
                        <span className="truncate">{getShortOfferTitle(offer)}</span>
                        <ArrowUpRight size={9} className="shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}

                {/* 3. Hairline Glass Divider (<hr>) */}
                <hr className="my-3.5 border-0 h-px bg-gradient-to-r from-primary/30 via-secondary/20 to-transparent" />

                {/* 4. Single Extra Highlight Bullet (Secondary Text) */}
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/75 border border-primary/15 shadow-2xs">
                  <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Truck size={13} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 leading-snug">
                    Free Doorstep Pickup on{" "}
                    <span className="inline-block px-1.5 py-0.5 rounded-md bg-on-primary-fixed text-inverse-primary font-black tracking-tight">
                      ₹500+
                    </span>{" "}
                    Orders
                  </span>
                </div>

                {/* 5. Two Equal Action Links (flex-1 each) */}
                <div className="flex items-center gap-2.5 mt-4">
                  <Link
                    href="/offers"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-black text-[11px] uppercase tracking-wider shadow-[0_6px_18px_rgba(0,174,230,0.3)] hover:shadow-[0_10px_24px_rgba(0,174,230,0.4)] hover:scale-[1.02] active:scale-[0.97] transition-all whitespace-nowrap"
                  >
                    <Sparkles size={12} />
                    <span>View Offers</span>
                    <ArrowRight size={12} />
                  </Link>

                  <Link
                    href="/contact"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 hover:text-primary border border-primary/25 font-bold text-[11px] uppercase tracking-wider shadow-xs hover:scale-[1.02] active:scale-[0.97] transition-all whitespace-nowrap"
                  >
                    <PhoneCall size={12} className="text-primary" />
                    <span>Contact Us</span>
                  </Link>
                </div>
              </motion.div>
            )}
        </motion.div>
      </motion.div>
    </div>
  );
}
