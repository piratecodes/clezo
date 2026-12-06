"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Disclosure, DisclosureButton, DisclosurePanel, Transition } from '@headlessui/react';
import { 
  Sparkles, CheckCircle2, ShieldCheck, Star, Check, ChevronDown, HelpCircle, Truck, Phone, MessageCircle, ExternalLink 
} from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import icon from '@/assets/icon.png';

const cleanPhoneForWa = (num) => {
  if (!num) return '917900004333';
  const cleaned = String(num).replace(/\D/g, '');
  return cleaned.length === 10 ? `91${cleaned}` : cleaned;
};

const cleanPhoneForTel = (num) => {
  if (!num) return '+917900004333';
  return String(num).replace(/\s+/g, '');
};

// STAGGER ANIMATIONS
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const itemFadeUp = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 20 } }
};

const itemSlideRight = {
  hidden: { opacity: 0, x: -15 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 20 } }
};

// GLOWING CORNERS MAGICAL COMPONENT (Glassmorphic Orbs)
const MagicCorners = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2rem] z-0">
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -left-10 w-24 h-24 bg-primary/30 blur-[30px] rounded-full" />
    <motion.div animate={{ rotate: -360, scale: [1, 1.2, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -bottom-10 -right-10 w-24 h-24 bg-cyan-400/30 blur-[30px] rounded-full" />
  </div>
);

const SectionBadge = ({ badge, centered = false }) => {
  if (!badge?.text || badge.text.trim() === '') return null;
  const textColor = badge.color === 'secondary' ? 'text-blue-500 shadow-blue-500/20' : 'text-primary shadow-primary/20';
  
  return (
    <motion.span variants={itemFadeUp} className={`w-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-black text-[10px] tracking-[0.1em] border border-white/40 bg-white/20 backdrop-blur-xl shadow-lg mb-3 ${textColor} ${centered ? 'mx-auto' : ''}`}>
      <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <Sparkles size={12} />
      </motion.div>
      {badge.text}
    </motion.span>
  );
};

const SectionHeading = ({ heading, centered = false }) => {
  if (!heading?.text || heading.text.trim() === '') return null;
  
  const words = heading.text.split(' ');
  const highlightCount = words.length > 3 ? 2 : 1;
  const highlight = words.length > 1 ? words.splice(-highlightCount).join(' ') : '';
  const restOfText = words.join(' ');

  const mainColor = heading.color === 'secondary' ? 'text-blue-600' : 'text-slate-800';

  return (
    <motion.h2 variants={itemFadeUp} className={`text-2xl md:text-3xl font-black leading-tight tracking-tight mb-3 whitespace-pre-line ${mainColor} ${centered ? 'text-center' : ''}`}>
      {restOfText} {highlight && <span className="text-primary italic font-serif relative inline-block">
        {highlight}
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute bottom-1 left-0 w-full h-1 bg-primary/30 rounded-full origin-left -z-10" />
      </span>}
    </motion.h2>
  );
};

const SectionDescription = ({ text, centered = false }) => {
  if (!text || text.trim() === '') return null;
  return (
    <motion.p variants={itemFadeUp} className={`text-slate-600 text-sm md:text-base font-medium leading-relaxed whitespace-pre-line mb-4 ${centered ? 'text-center mx-auto max-w-2xl' : ''}`}>
      {text}
    </motion.p>
  );
};

// Helper for dummy images
const fallbackImg = "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1000&auto=format&fit=crop";

// Glass Card Wrapper
const GlassCard = ({ children, className = "" }) => (
  <div className={`relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden ${className}`}>
    <MagicCorners />
    <div className="relative z-10 w-full h-full p-4 md:p-6">
      {children}
    </div>
  </div>
);

export default function DynamicSections({
  sections,
  faqs,
  faqBadge,
  faqTitle,
  faqDescription,
  faqCtaBadge,
  faqCtaTitle,
  faqCtaDescription,
}) {
  const [contactData, setContactData] = useState({
    primaryPhone: '+91 7900004333',
    whatsappNumber: '+91 7900004333',
  });

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api/v1';
        const res = await fetch(`${apiUrl}/contact/`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.contact) {
            setContactData((prev) => ({ ...prev, ...json.data.contact }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch contact details for service FAQs:', err);
      }
    };
    fetchContact();
  }, []);

  const hasSections = Array.isArray(sections) && sections.length > 0;
  const hasFaqs = Array.isArray(faqs) && faqs.length > 0;
  if (!hasSections && !hasFaqs) return null;

  const displayPhone = contactData.primaryPhone?.trim() || '+91 7900004333';
  const telNumber = cleanPhoneForTel(displayPhone);
  const waNumber = cleanPhoneForWa(contactData.whatsappNumber?.trim() || displayPhone);
  const resolvedFaqTitle = faqTitle?.trim() || 'Frequently Asked Questions';

  return (
    <div className="w-full font-sans text-slate-900 bg-transparent overflow-x-clip">
      
      {(sections || []).slice(0, 10).map((section, index) => {
        const layoutType = index % 4;

        if (layoutType === 0) {
          // Layout 0: Image Left, Text Right (Z-Pattern)
          return (
            <section key={index} className="py-6 md:py-10 relative z-10">
              <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} className="container mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000} className="w-full">
                  <GlassCard className="p-2 md:p-2">
                    <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-white/20">
                      <Image draggable={false} src={section.image?.url || fallbackImg} alt={section.image?.alt || "Section Image"} width={600} height={400} className="w-full h-full object-cover" />
                    </div>
                  </GlassCard>
                </Tilt>
                
                <div className="flex flex-col">
                  <SectionBadge badge={section.badge} />
                  <SectionHeading heading={section.heading} />
                  <SectionDescription text={section.description} />
                  
                  {section.bullets && section.bullets.length > 0 && (
                    <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {section.bullets.map((bullet, i) => (
                        <Tilt key={i} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={1500}>
                          <motion.div variants={itemFadeUp} className="flex items-center gap-2 p-2.5 bg-white/20 backdrop-blur-xl border border-white/40 rounded-xl shadow-[0_4px_15px_-5px_rgba(0,0,0,0.05)]">
                            <CheckCircle2 className="text-primary shrink-0" size={16} />
                            <span className="text-slate-800 font-bold text-xs leading-tight">{bullet}</span>
                          </motion.div>
                        </Tilt>
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </section>
          );
        }

        if (layoutType === 1) {
          // Layout 1: Center Text, Animated Card Grid
          return (
            <section key={index} className="py-6 md:py-10 relative z-10">
              <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} className="container mx-auto max-w-6xl px-4 text-center">
                
                <div className="max-w-2xl mx-auto mb-6 flex flex-col items-center">
                  <SectionBadge badge={section.badge} centered={true} />
                  <SectionHeading heading={section.heading} centered={true} />
                  <SectionDescription text={section.description} centered={true} />
                </div>
                
                {section.bullets && section.bullets.length > 0 && (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 text-left">
                    {section.bullets.map((bullet, i) => (
                      <Tilt key={i} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.03} transitionSpeed={2000}>
                        <motion.div variants={itemFadeUp} className="h-full">
                          <GlassCard className="p-4 flex flex-row gap-3 items-center group">
                            <div className="w-8 h-8 rounded-xl bg-white/40 border border-white/50 flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                              <Star size={14} />
                            </div>
                            <p className="font-bold text-slate-800 text-xs md:text-sm leading-relaxed">{bullet}</p>
                          </GlassCard>
                        </motion.div>
                      </Tilt>
                    ))}
                  </div>
                )}
              </motion.div>
            </section>
          );
        }

        if (layoutType === 2) {
          // Layout 2: Text Left, Image Right
          return (
            <section key={index} className="py-6 md:py-10 relative z-10">
              <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                 
                 <div className="flex flex-col lg:order-1 order-2">
                    <SectionBadge badge={section.badge} />
                    <SectionHeading heading={section.heading} />
                    <SectionDescription text={section.description} />
                    
                    {section.bullets && section.bullets.length > 0 && (
                      <div className="space-y-2 pt-2">
                         {section.bullets.map((b, i) => (
                           <motion.div key={i} variants={itemSlideRight} className="flex items-center gap-2 group">
                              <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                                <Check size={10} className="text-blue-500" strokeWidth={4} />
                              </div>
                              <span className="font-bold text-slate-700 text-sm group-hover:text-primary transition-colors">{b}</span>
                           </motion.div>
                         ))}
                      </div>
                    )}
                 </div>

                 <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000} className="w-full lg:order-2 order-1">
                   <GlassCard className="p-2 md:p-2">
                     <div className="relative aspect-video rounded-[1.5rem] overflow-hidden">
                       <Image draggable={false} src={section.image?.url || fallbackImg} alt={section.image?.alt || "Section Image"} width={600} height={400} className="w-full h-full object-cover" />
                     </div>
                   </GlassCard>
                 </Tilt>

              </motion.div>
            </section>
          );
        }

        if (layoutType === 3) {
          // Layout 3: Center Image (Compact)
          return (
            <section key={index} className="py-6 md:py-10 relative z-10">
              <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} className="container mx-auto max-w-5xl px-4 text-center flex flex-col items-center">
                
                <div className="max-w-2xl mx-auto mb-4">
                  <SectionBadge badge={section.badge} centered={true} />
                  <SectionHeading heading={section.heading} centered={true} />
                  <SectionDescription text={section.description} centered={true} />
                </div>

                {section.image?.url && (
                  <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={3000} className="w-full mb-6">
                    <GlassCard className="p-2 md:p-2">
                      <div className="w-full relative aspect-[21/7] rounded-[1.5rem] overflow-hidden">
                        <Image draggable={false} src={section.image.url} alt={section.image?.alt || "Visual"} width={1000} height={400} className="w-full h-full object-cover" />
                      </div>
                    </GlassCard>
                  </Tilt>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <div className="w-full grid sm:grid-cols-2 gap-3 text-left">
                     {section.bullets.map((b, i) => (
                       <Tilt key={i} tiltMaxAngleX={6} tiltMaxAngleY={6} scale={1.02} transitionSpeed={2000}>
                         <motion.div variants={itemFadeUp} className="bg-white/10 backdrop-blur-xl border border-white/30 p-3 rounded-2xl flex items-center gap-3 shadow-sm">
                            <ShieldCheck className="text-primary shrink-0" size={16} />
                            <p className="font-bold text-slate-800 text-xs md:text-sm">{b}</p>
                         </motion.div>
                       </Tilt>
                     ))}
                  </div>
                )}

              </motion.div>
            </section>
          );
        }
        
        return null;
      })}

      {/* FAQs Section (Two-column Sticky Left Header + Scrollable Right Accordion, ParallaxTilt Off) */}
      {hasFaqs && (
        <section
          className="py-16 sm:py-24 relative w-full bg-linear-to-b from-transparent via-[#f0f9ff]/40 to-transparent z-20"
          aria-label={resolvedFaqTitle}
        >
          {/* Isolated ambient glow wrapper so sticky stays functional */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-primary/10 rounded-full blur-[130px]" />
            <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[130px]" />
          </div>

          <div className="w-full max-w-345 mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">

              {/* LEFT COLUMN: Sticky Eyebrow, Title, Description & Direct Support */}
              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 lg:z-20 self-start space-y-6 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-xs">
                    <HelpCircle size={13} className="text-secondary" />
                    <span className="text-primary font-bold">{faqBadge?.trim() || 'Questions?'}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.15]">
                    {resolvedFaqTitle}
                  </h2>

                  {faqDescription?.trim() && (
                    <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                      {faqDescription}
                    </p>
                  )}
                </motion.div>

                {/* Quick Assistance Card */}
                <div className="p-5 sm:p-6 rounded-3xl bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 border border-primary/20 shadow-[0_8px_25px_rgba(0,174,230,0.06)] space-y-4 relative overflow-clip group">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-12 -right-12 w-40 h-40 pointer-events-none select-none z-0 opacity-[0.06] mix-blend-multiply -rotate-12 group-hover:scale-105 group-hover:-rotate-6 transition-transform duration-700"
                  >
                    <Image
                      src={icon}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-wider mb-1">
                      <Sparkles size={12} className="text-secondary" />
                      <span>{faqCtaBadge?.trim() || 'Direct Support'}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                      {faqCtaTitle?.trim() || 'Still Have Questions?'}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mt-1">
                      {faqCtaDescription?.trim() || 'Reach out to our team for delicate garment queries or quick doorstep pickup scheduling.'}
                    </p>
                  </div>

                  <div className="relative z-10 space-y-2 pt-1">
                    <a
                      href="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-linear-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_4px_14px_rgba(0,174,230,0.3)] hover:shadow-[0_6px_20px_rgba(0,174,230,0.4)] hover:scale-[1.02] transition-all"
                    >
                      <Truck size={14} />
                      <span>Schedule Pickup</span>
                      <ExternalLink size={12} />
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${telNumber}`}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-primary font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200/90 shadow-xs transition-colors"
                      >
                        <Phone size={13} className="text-primary" />
                        <span>Call Us</span>
                      </a>

                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I have a question regarding your garment care services.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-emerald-200/80 shadow-xs transition-colors"
                      >
                        <MessageCircle size={13} className="text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Headless UI FAQ Accordion (unmount={true}) */}
              <div className="lg:col-span-7 xl:col-span-8 space-y-3.5 sm:space-y-4">
                {faqs.map((faq, i) => (
                  <Disclosure key={i} defaultOpen={i === 0}>
                    {({ open }) => (
                      <div
                        className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-clip ${
                          open
                            ? 'bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 border-primary/35 shadow-[0_8px_30px_rgba(0,174,230,0.08)]'
                            : 'bg-white/80 hover:bg-white border-slate-200/80 hover:border-primary/25 shadow-xs'
                        }`}
                      >
                        <DisclosureButton className="w-full p-5 sm:p-6 flex items-center justify-between text-left gap-4 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl sm:rounded-3xl">
                          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 transition-colors ${
                                open ? 'bg-primary text-white shadow-xs' : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {i + 1 < 10 ? `0${i + 1}` : i + 1}
                            </div>
                            <h3
                              className={`text-sm sm:text-base md:text-lg font-black tracking-tight leading-snug transition-colors ${
                                open ? 'text-slate-900' : 'text-slate-700'
                              }`}
                            >
                              {faq.question}
                            </h3>
                          </div>

                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                              open ? 'rotate-180 bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <ChevronDown size={16} />
                          </div>
                        </DisclosureButton>

                        <Transition
                          unmount={true}
                          enter="transition duration-200 ease-out"
                          enterFrom="transform opacity-0 -translate-y-1.5"
                          enterTo="transform opacity-100 translate-y-0"
                          leave="transition duration-150 ease-in"
                          leaveFrom="transform opacity-100 translate-y-0"
                          leaveTo="transform opacity-0 -translate-y-1.5"
                        >
                          <DisclosurePanel
                            unmount={true}
                            className="px-5 sm:px-6 pb-6 pt-3 text-slate-600 text-xs sm:text-sm font-medium leading-relaxed border-t border-slate-100/80"
                          >
                            <div
                              dangerouslySetInnerHTML={{ __html: faq.answer }}
                              className="prose prose-sm prose-slate max-w-none"
                            />
                          </DisclosurePanel>
                        </Transition>
                      </div>
                    )}
                  </Disclosure>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}

    </div>
  );
}
