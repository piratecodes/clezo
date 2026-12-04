"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Tab, Disclosure, Transition, TabPanel, TabPanels, TabGroup, TabList, DisclosurePanel, DisclosureButton  } from '@headlessui/react';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  Phone, 
  MessageCircle, 
  Truck, 
  ExternalLink,
  Layers
} from 'lucide-react';

import icon from '@/assets/icon.png';

// Eleven Customer-Centric FAQs for Clezo Express Laundry
const faqs = [
  {
    id: 1,
    category: "Cleaning & Garment Care",
    question: "What is hydrocarbon dry cleaning, and how is it safer than regular dry cleaning?",
    answer: "Hydrocarbon dry cleaning uses a gentle, PERC-free, biodegradable organic solvent instead of harsh petrochemicals. It leaves zero chemical odour, prevents colour fading and fabric shrinkage, and protects delicate fibres - making it ideal for silk sarees, bridal lehengas, woollens, and sensitive skin."
  },
  {
    id: 2,
    category: "Cleaning & Garment Care",
    question: "Why choose eco-friendly dry cleaning for delicate clothes and wedding outfits?",
    answer: "Conventional chemical solvents can dull metallic zari, loosen sequin work, and stiffen fine fabrics over time. Clezo's eco-friendly dry cleaning lifts stubborn oil, haldi, and party stains while preserving original softness, embroidery shine, and garment fit."
  },
  {
    id: 3,
    category: "Cleaning & Garment Care",
    question: "How does Clezo care for silk, Paithani, and Banarasi sarees?",
    answer: "Every silk, Paithani, or Banarasi saree undergoes individual fabric inspection, gentle spot treatment, PERC-free hydrocarbon dry cleaning, and precision saree roll press and polishing so pleats drape crisply without scorching shine."
  },
  {
    id: 4,
    category: "Cleaning & Garment Care",
    question: "Can heavy bridal lehengas and sherwanis be safely dry cleaned?",
    answer: "Yes. Our bridal lehenga dry cleaning and sherwani dry cleaning processes protect zardosi embroidery, mirror work, velvet, and raw silk using controlled-temperature hydrocarbon cycles and cushioned steam finishing."
  },
  {
    id: 5,
    category: "Services & Pricing",
    question: "What is Clezo's dry cleaning price list and starting rate card?",
    answer: "Hydrocarbon dry cleaning starts at ₹155 (up to ₹399+ for heavy sarees, suits, and lehengas), laundry by kilo is ₹199/kg (wash and fold / wash and iron), steam press is ₹45/piece, and shoe spa and leather care starts at ₹449."
  },
  {
    id: 6,
    category: "Pickup & Delivery",
    question: "How do I book doorstep dry cleaning pickup and delivery?",
    isBooking: true,
    answer: "Message Clezo on WhatsApp at 9152337000 with your pickup address and preferred time slot. Our rider collects your garments, tags every item, processes them at your nearest Clezo centre, and delivers them fresh and neatly packed to your door."
  },
  {
    id: 7,
    category: "Pickup & Delivery",
    question: "Is doorstep pickup and delivery free?",
    answer: "Yes. Clezo provides free doorstep pickup and delivery across Thane and Pune on all orders of ₹500 and above."
  },
  {
    id: 8,
    category: "Services & Pricing",
    question: "Can suede shoes, white sneakers, and leather handbags be dry cleaned safely?",
    answer: "Yes. Clezo's specialized shoe spa and leather bag dry cleaning use fabric-specific conditioning, white sole brightening, and low-moisture sanitization to restore suede, nubuck, mesh sneakers, leather jackets, and designer handbags without stiffness or colour bleed."
  },
  {
    id: 9,
    category: "Services & Pricing",
    question: "Do you provide sofa dry cleaning, curtain dry cleaning, and carpet dry cleaning?",
    answer: "Yes. Our low-moisture upholstery care removes dust mites, allergens, and spills from fabric sofas, leather couches, heavy curtains, and carpets without shrinking fibres or leaving damp odours."
  },
  {
    id: 10,
    category: "Services & Pricing",
    question: "How does laundry by kilo work at Clezo?",
    answer: "With laundry by kilo (₹199/kg), your everyday clothes are weighed transparently and washed in an individual drum - never mixed with other households - using fabric-safe detergents and softeners, then returned neatly folded or crisp on hangers."
  },
  {
    id: 11,
    category: "Services & Pricing",
    question: "Do you offer trolley bag dry cleaning and soft toy dry cleaning?",
    answer: "Yes. Clezo offers trolley bag dry cleaning for hard-shell suitcases, cabin luggage, and backpacks alongside soft toy dry cleaning for teddy bears, plush toys, and baby strollers using skin-safe sanitization."
  }
];

const categories = [
  "All", 
  "Cleaning & Garment Care", 
  "Services & Pricing", 
  "Pickup & Delivery"
];

// Helper to sanitise phone for WhatsApp links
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

export default function FaqSection() {
  // Dynamic Contact Data from Backend API (No hardcoding)
  const [contactData, setContactData] = useState({
    primaryPhone: '79000 04333',
    whatsappNumber: '',
    supportEmail: 'Clezo.connect@gmail.com'
  });

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
        const res = await fetch(`${apiUrl}/contact/`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.contact) {
            setContactData((prev) => ({
              ...prev,
              ...json.data.contact
            }));
          }
        }
      } catch (err) {
        console.error("Failed to fetch contact details for FAQ section:", err);
      }
    };
    fetchContact();
  }, []);

  const displayPhone = contactData.primaryPhone || '79000 04333';
  const telNumber = cleanPhoneForTel(displayPhone);
  const waNumber = cleanPhoneForWa(contactData.whatsappNumber || displayPhone);

  // Complete JSON-LD FAQ Schema for Google Rich Snippets & AEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      
      <section 
        className="py-20 sm:py-28 relative w-full bg-linear-to-b from-transparent via-[#f0f9ff]/30 to-transparent" 
        aria-label="Frequently Asked Questions"
      >
        {/* Ambient Radial Glares container with overflow-hidden isolated to avoid breaking position:sticky */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[140px]" />
        </div>

        {/* Full-width container without narrow max-w constraints */}
        <div className="w-full max-w-345 mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
          
          <TabGroup defaultIndex={0} as="div" className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
              
              {/* ================= LEFT COLUMN: STICKY LEAD, TABS & QUICK HELP ================= */}
              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 lg:z-20 self-start space-y-6 sm:space-y-7 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                
                {/* Header Information */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-xs">
                    <HelpCircle size={13} className="text-secondary" />
                    <span className="text-primary font-bold">Common Fabric Care Questions</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.15]">
                    Answers About Hydrocarbon <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                      Dry Cleaning.
                    </span>
                  </h2>

                  <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                    Everything you need to know about our eco-safe solvents, doorstep pickup rules, and delicate garment care.
                  </p>
                </motion.div>

                {/* Headless UI Category Tabs */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      Filter by Category
                    </span>
                    <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                      <Layers size={12} />
                      {faqs.length} Total FAQs
                    </span>
                  </div>

                  <TabList className="flex flex-col gap-2">
                    {categories.map((cat) => {
                      const count = cat === "All" ? faqs.length : faqs.filter(f => f.category === cat).length;

                      return (
                        <Tab
                          key={cat}
                          className={({ selected }) => `
                            w-full flex items-center justify-between px-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all duration-200 cursor-pointer outline-none select-none
                            ${selected
                              ? 'bg-linear-to-r from-primary to-secondary text-white shadow-[0_6px_20px_rgba(0,174,230,0.32)] translate-x-1.5'
                              : 'bg-white/80 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200/80 hover:border-primary/30 shadow-xs'
                            }
                          `}
                        >
                          {({ selected }) => (
                            <>
                              <span className="flex items-center gap-2.5">
                                <span className={`w-2 h-2 rounded-full transition-all ${
                                  selected ? 'bg-white scale-125 shadow-xs' : 'bg-slate-300'
                                }`} />
                                <span>{cat === "All" ? "All Questions" : cat}</span>
                              </span>
                              <span className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                                selected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {count}
                              </span>
                            </>
                          )}
                        </Tab>
                      );
                    })}
                  </TabList>
                </div>

                {/* Left Side Quick Assistance Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="p-5 sm:p-6 rounded-3xl bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 border border-primary/20 shadow-[0_8px_25px_rgba(0,174,230,0.06)] space-y-4 relative overflow-hidden group"
                >
                  {/* Subtle Sticky-Rail Logo Watermark */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-12 -right-12 w-44 h-44 pointer-events-none select-none z-0 opacity-[0.07] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
                  >
                    <Image
                      src={icon}
                      alt=""
                      fill
                      sizes="176px"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-wider mb-1">
                      <Sparkles size={12} className="text-secondary" />
                      <span>Direct Support</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                      Still Have Questions?
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mt-1">
                      Our customer care team is available to assist with custom garment queries or pickup schedules.
                    </p>
                  </div>

                  <div className="relative z-10 space-y-2 pt-1">
                    {/* Action 1: Schedule Pickup */}
                    <a
                      href="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-linear-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_4px_14px_rgba(0,174,230,0.3)] hover:shadow-[0_6px_20px_rgba(0,174,230,0.4)] hover:scale-[1.02] active:scale-98 transition-all"
                    >
                      <Truck size={14} />
                      <span>Schedule Pickup</span>
                      <ExternalLink size={12} />
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      {/* Action 2: Call Us */}
                      <a
                        href={`tel:${telNumber}`}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-primary font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200/90 shadow-xs transition-colors"
                        title={`Call Clezo at ${displayPhone}`}
                      >
                        <Phone size={13} className="text-primary" />
                        <span>Call Us</span>
                      </a>

                      {/* Action 3: WhatsApp Us */}
                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I have a question regarding your garment care services.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-emerald-200/80 shadow-xs transition-colors"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle size={13} className="text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>

              </div>

              {/* ================= RIGHT COLUMN: QUESTIONS DROPDOWNS ================= */}
              <div className="lg:col-span-7 xl:col-span-8">
                <TabPanels>
                  {categories.map((category) => {
                    const categoryFaqs = category === "All" ? faqs : faqs.filter(f => f.category === category);

                    return (
                      <TabPanel 
                        key={category} 
                        unmount={false} 
                        className="space-y-3.5 sm:space-y-4 focus:outline-none"
                      >
                        {categoryFaqs.map((faq, index) => (
                          <Disclosure 
                            key={faq.id} 
                            defaultOpen={category === "All" ? faq.id === 1 : index === 0}
                          >
                            {({ open }) => (
                              <div className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden select-none ${
                                open 
                                  ? 'bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 border-primary/35 shadow-[0_8px_30px_rgba(0,174,230,0.08)]' 
                                  : 'bg-white/80 hover:bg-white border-slate-200/80 hover:border-primary/25 shadow-xs'
                              }`}>
                                <DisclosureButton className="w-full p-5 sm:p-6 flex items-center justify-between text-left gap-4 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl sm:rounded-3xl">
                                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 transition-colors ${
                                      open 
                                        ? 'bg-primary text-white shadow-xs' 
                                        : 'bg-slate-100 text-slate-500'
                                    }`}>
                                      {faq.id < 10 ? `0${faq.id}` : faq.id}
                                    </div>

                                    <div>
                                      <div className="inline-block text-[10px] font-black uppercase tracking-wider text-primary mb-0.5">
                                        {faq.category}
                                      </div>
                                      <h3 className={`text-sm sm:text-base md:text-lg font-black tracking-tight leading-snug transition-colors ${
                                        open ? 'text-slate-900' : 'text-slate-700'
                                      }`}>
                                        {faq.question}
                                      </h3>
                                    </div>
                                  </div>

                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 shrink-0 transition-all duration-300 ${
                                    open ? 'rotate-180 bg-primary/10 text-primary' : 'group-hover:bg-slate-200'
                                  }`}>
                                    <ChevronDown size={16} />
                                  </div>
                                </DisclosureButton>

                                <Transition
                                  enter="transition duration-200 ease-out"
                                  enterFrom="transform opacity-0 -translate-y-1.5"
                                  enterTo="transform opacity-100 translate-y-0"
                                  leave="transition duration-150 ease-in"
                                  leaveFrom="transform opacity-100 translate-y-0"
                                  leaveTo="transform opacity-0 -translate-y-1.5"
                                  unmount={false}
                                >
                                  <DisclosurePanel 
                                    unmount={false} 
                                    className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed border-t border-slate-100/80"
                                  >
                                    {faq.isBooking ? (
                                      <div className="space-y-3.5">
                                        <p>{faq.answer}</p>
                                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                          <a
                                            href="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-linear-to-r from-primary to-secondary text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs hover:shadow transition-all"
                                          >
                                            <Truck size={13} />
                                            <span>Online Pickup Scheduler</span>
                                            <ExternalLink size={12} />
                                          </a>
                                          <a
                                            href="https://wa.me/919152337000?text=Hi%20Clezo%2C%20I%20would%20like%20to%20book%20a%20doorstep%20pickup."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200/80 shadow-xs transition-colors"
                                          >
                                            <MessageCircle size={13} className="text-emerald-600" />
                                            <span>WhatsApp: <strong className="text-emerald-900">9152337000</strong></span>
                                          </a>
                                          <a
                                            href={`tel:${telNumber}`}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-xs transition-colors"
                                          >
                                            <Phone size={13} className="text-primary" />
                                            <span>Customer Care: <strong className="text-slate-900">{displayPhone}</strong></span>
                                          </a>
                                        </div>
                                      </div>
                                    ) : (
                                      <p className="whitespace-pre-line">
                                        {faq.answer}
                                      </p>
                                    )}
                                  </DisclosurePanel>
                                </Transition>
                              </div>
                            )}
                          </Disclosure>
                        ))}
                      </TabPanel>
                    );
                  })}
                </TabPanels>
              </div>

            </div>
          </TabGroup>

        </div>
      </section>
    </>
  );
}
