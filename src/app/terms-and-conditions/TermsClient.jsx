"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Truck, Scale, Sparkles, FileText, ChevronRight } from 'lucide-react';

import icon from '@/assets/icon.png';

export default function TermsClient() {
  const [activeId, setActiveId] = useState("service");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['service', 'delivery', 'payment', 'general'];
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveId(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen pt-32 pb-24 relative bg-gradient-to-b from-[#f8fafc] via-[#f0f9ff]/35 to-transparent" role="main">
      {/* Ambient Radial Glares */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/15 rounded-full blur-[110px]" />
        <div className="absolute top-40 -left-40 w-96 h-96 bg-primary/15 rounded-full blur-[110px]" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10 mx-auto max-w-7xl">
        
        {/* Page Header */}
        <div className="text-center mb-12 sm:mb-16 relative">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black tracking-widest uppercase">
            <FileText size={14} className="text-secondary" />
            <span>Legal</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-5 tracking-tight">
            Terms &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Conditions</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg font-medium max-w-2xl mx-auto">
            Operational guidelines, garment care policies, and service agreements for Clezo Express Laundry.
          </p>
          <p className="text-xs sm:text-sm text-slate-400 mt-5 font-bold tracking-widest uppercase">
            Effective Date: March 2026
          </p>
        </div>

        {/* Layout: Sticky Sidebar + Content Box */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sticky Sidebar Navigation */}
          <aside className="hidden lg:block w-1/4 sticky top-28 shrink-0">
            <div className="bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl p-7 rounded-[2rem] shadow-[0_10px_35px_rgba(0,174,230,0.06)] border border-primary/20 relative overflow-hidden">
              {/* Subtle Corner Clezo Logo Watermark */}
              <div
                aria-hidden="true"
                className="absolute -bottom-10 -right-10 w-36 h-36 pointer-events-none select-none z-0 opacity-[0.07] mix-blend-multiply -rotate-12"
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

              <div className="relative z-10">
                <h4 className="font-black text-slate-900 mb-5 uppercase tracking-widest text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Table of Contents</span>
                </h4>
                <ul className="space-y-3.5 text-sm font-bold text-slate-500">
                  <li><a href="#service" className={`transition-colors block ${activeId === 'service' ? 'text-primary font-black' : 'hover:text-primary'}`}>1. Service</a></li>
                  <li><a href="#delivery" className={`transition-colors block ${activeId === 'delivery' ? 'text-primary font-black' : 'hover:text-primary'}`}>2. Delivery</a></li>
                  <li><a href="#payment" className={`transition-colors block ${activeId === 'payment' ? 'text-primary font-black' : 'hover:text-primary'}`}>3. Payment</a></li>
                  <li><a href="#general" className={`transition-colors block ${activeId === 'general' ? 'text-primary font-black' : 'hover:text-primary'}`}>4. General</a></li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content Box */}
          <section className="w-full lg:w-3/4 bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/60 backdrop-blur-2xl p-6 sm:p-10 md:p-12 lg:p-14 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,174,230,0.06)] border border-primary/20">
            <div className="space-y-12 sm:space-y-14 text-slate-600 leading-relaxed text-base sm:text-lg font-medium">
              
              {/* SECTION 1: Service */}
              <div id="service" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">1</span>
                  <span>Service</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-5">
                  <p>
                    While Clezo strives to provide the best professional cleaning services, all articles are accepted at the customer&apos;s risk. Clezo will not be liable for damage arising during the cleaning process.
                  </p>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Clezo accepts no responsibility for colour bleeding during Dry Cleaning, Wet cleaning or Laundry process.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>We cannot guarantee that damage if any can be identified at the time garments drop off at our store or picked up from home. We examine each garment at our factory once we receive them and inform the customer of any damage if identified. However, we don&apos;t guarantee that every damage will be identified before processing.</p>
                    </li>
                    <li className="flex items-start gap-3 bg-white/80 p-4 rounded-xl border border-primary/15 shadow-xs">
                      <Sparkles size={18} className="text-secondary shrink-0 mt-1" />
                      <p>Any damage must be brought to notice within 24 hours of receipt of the garment.</p>
                    </li>
                    <li className="flex items-start gap-3 bg-white/80 p-4 rounded-xl border border-primary/15 shadow-xs">
                      <Sparkles size={18} className="text-secondary shrink-0 mt-1" />
                      <p>In case of misplacement or damage in process or damage due to any other causes of the garment, a maximum liability will be 5 times the cost of processing that garment.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Clezo will not be responsible for loss or damage due to natural calamities and Fire.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Clezo shall not be held responsible whatsoever for garments not collected within 30 days of the delivery date. We will do our best to contact the customer of such garments.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Clezo shall not be held responsible for loss or damage of any personal effects left in garments or bags handed in for cleaning like money, jewellery or any such valuables.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Clezo is proud of our professional expertise and we will do our best to remove stains. However, there is no guarantee for stain removal.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <p>Cleaning charges apply in case stains cannot be removed despite our best efforts.</p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* SECTION 2: Delivery */}
              <div id="delivery" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center text-lg shrink-0">2</span>
                  <span>Delivery</span>
                </h2>
                <div className="pl-0 sm:pl-14">
                  <ul className="grid gap-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-secondary shrink-0 mt-1" />
                      <p>Regular Cleaning service delivery is within 3 working days.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-secondary shrink-0 mt-1" />
                      <p>Urgent delivery (extra charges applicable) is by the next day evening 7 pm.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-secondary shrink-0 mt-1" />
                      <p>Public Holidays or Company annual holiday / training days are not counted while arriving at the delivery date.</p>
                    </li>
                    <li className="flex items-start gap-3.5 bg-emerald-50/90 border border-emerald-200/80 p-5 rounded-2xl mt-2">
                      <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-xs">
                        <Truck size={20} />
                      </div>
                      <p className="text-sm sm:text-base font-bold text-emerald-800 self-center">
                        Minimum billing of Rs. 500 is required for free home pickup and delivery.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* SECTION 3: Payment */}
              <div id="payment" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-lg shrink-0">3</span>
                  <span>Payment</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>
                    All customer bills are in the name of Clezo India Private Limited. We accept payment by cash or online link sent via SMS for home-delivered orders, and for walk-in customers by cash, card, or online.
                  </p>
                  
                  <ul className="space-y-4 mt-5">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-emerald-600 shrink-0 mt-1" />
                      <p>The facilitation fee for the use of a Credit Card or digital card payment gateway is 2% + GST wherever applicable and will be borne by customers.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-emerald-600 shrink-0 mt-1" />
                      <p>All home picked-up orders will be billed at the store and a bill sent to the customer via e-mail or WhatsApp.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-emerald-600 shrink-0 mt-1" />
                      <p>Prices are subject to change without prior notice.</p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* SECTION 4: General */}
              <div id="general" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center text-lg shrink-0">4</span>
                  <span>General</span>
                </h2>
                <div className="pl-0 sm:pl-14">
                  <ul className="grid gap-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-amber-600 shrink-0 mt-1" />
                      <p>Terms and conditions are subject to change without prior notice.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-amber-600 shrink-0 mt-1" />
                      <p>No employee or agent of Clezo has the authority to alter these terms and conditions in any manner whatsoever.</p>
                    </li>
                    <li className="flex items-start gap-3.5 bg-primary/5 p-5 sm:p-6 rounded-2xl border border-primary/20 mt-2">
                      <div className="w-10 h-10 rounded-xl bg-white border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-xs">
                        <Scale size={20} />
                      </div>
                      <p className="font-bold text-slate-900 text-sm sm:text-base self-center">
                        The terms and conditions on this site are subject to the Indian Laws and Jurisdiction of Mumbai Courts only.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
