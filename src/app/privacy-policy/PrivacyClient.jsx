"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Sparkles, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

import icon from '@/assets/icon.png';

export default function PrivacyClient() {
  const [activeId, setActiveId] = useState("introduction");
  const [contactEmail, setContactEmail] = useState("Clezo.connect@gmail.com");

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
        const res = await fetch(`${apiUrl}/contact/`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.contact?.supportEmail) {
            setContactEmail(json.data.contact.supportEmail);
          }
        }
      } catch (err) {
        console.error("Failed to fetch support email for Privacy Policy:", err);
      }
    };

    fetchContact();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['introduction', 'collection', 'usage', 'third-party', 'retention', 'security', 'contact'];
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
      {/* Ambient Radial Glares (isolated so sticky sidebar stays intact) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/15 rounded-full blur-[110px]" />
        <div className="absolute top-40 -left-40 w-96 h-96 bg-primary/15 rounded-full blur-[110px]" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10 mx-auto max-w-7xl">
        
        {/* Page Header */}
        <div className="text-center mb-12 sm:mb-16 relative">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black tracking-widest uppercase">
            <ShieldCheck size={14} className="text-secondary" />
            <span>Legal</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-5 tracking-tight">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Policy</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg font-medium max-w-2xl mx-auto">
            How we collect, protect, and manage your data while providing reliable garment care.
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
                  <span>Contents</span>
                </h4>
                <ul className="space-y-3.5 text-sm font-bold text-slate-500">
                  <li><a href="#introduction" className={`transition-colors block ${activeId === 'introduction' ? 'text-primary font-black' : 'hover:text-primary'}`}>1. Introduction</a></li>
                  <li><a href="#collection" className={`transition-colors block ${activeId === 'collection' ? 'text-primary font-black' : 'hover:text-primary'}`}>2. Information We Collect</a></li>
                  <li><a href="#usage" className={`transition-colors block ${activeId === 'usage' ? 'text-primary font-black' : 'hover:text-primary'}`}>3. How We Use Data</a></li>
                  <li><a href="#third-party" className={`transition-colors block ${activeId === 'third-party' ? 'text-primary font-black' : 'hover:text-primary'}`}>4. Third-Party Integrations</a></li>
                  <li><a href="#retention" className={`transition-colors block ${activeId === 'retention' ? 'text-primary font-black' : 'hover:text-primary'}`}>5. Data Retention</a></li>
                  <li><a href="#security" className={`transition-colors block ${activeId === 'security' ? 'text-primary font-black' : 'hover:text-primary'}`}>6. Data Security</a></li>
                  <li><a href="#contact" className={`transition-colors block ${activeId === 'contact' ? 'text-primary font-black' : 'hover:text-primary'}`}>7. Contact Us</a></li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content Box */}
          <section className="w-full lg:w-3/4 bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/60 backdrop-blur-2xl p-6 sm:p-10 md:p-12 lg:p-14 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,174,230,0.06)] border border-primary/20">
            <div className="space-y-12 sm:space-y-14 text-slate-600 leading-relaxed text-base sm:text-lg font-medium">
              
              <div id="introduction" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">1</span>
                  <span>Introduction</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>
                    At <strong className="text-slate-900">Clezo Express Laundry</strong>, we respect your privacy and are committed to protecting the personal data you share with us. This Privacy Policy outlines how we handle the information collected through our website, mobile application, and in-store interactions.
                  </p>
                  <p>
                    By browsing our website, booking a pickup, or using our garment-care services, you consent to the data collection and usage practices described in this document.
                  </p>
                </div>
              </div>

              <div id="collection" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center text-lg shrink-0">2</span>
                  <span>Information We Collect</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>
                    To provide you with seamless laundry and dry-cleaning services, we collect necessary information to process orders and coordinate delivery. This includes:
                  </p>
                  <ul className="grid gap-4 mt-5">
                    <li className="bg-white/80 p-4 rounded-2xl border border-primary/15 flex items-start gap-3.5 shadow-xs">
                      <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                      <div>
                        <strong className="text-slate-900 block mb-1">Personal Details</strong>
                        Your name, email address, and primary phone/WhatsApp number submitted during registration or booking.
                      </div>
                    </li>
                    <li className="bg-white/80 p-4 rounded-2xl border border-primary/15 flex items-start gap-3.5 shadow-xs">
                      <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                      <div>
                        <strong className="text-slate-900 block mb-1">Service Data</strong>
                        Pickup and delivery addresses, specific garment care instructions, fabric sensitivities, and service preferences.
                      </div>
                    </li>
                    <li className="bg-white/80 p-4 rounded-2xl border border-primary/15 flex items-start gap-3.5 shadow-xs">
                      <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                      <div>
                        <strong className="text-slate-900 block mb-1">Automated Usage Data</strong>
                        Your IP address, browser type, device type, and usage patterns collected via cookies to support website performance.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div id="usage" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-lg shrink-0">3</span>
                  <span>How We Use Your Data</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>The data collected on our platform is used to:</p>
                  <ul className="list-disc pl-6 space-y-2.5 text-slate-600">
                    <li>Schedule and coordinate laundry pickups and deliveries.</li>
                    <li>Process payments and provide transparent billing statements.</li>
                    <li>Meet specific garment care preferences such as dry cleaning or steam pressing.</li>
                    <li>Communicate order updates, scheduling alerts, or service announcements.</li>
                  </ul>
                </div>
              </div>

              <div id="third-party" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">4</span>
                  <span>Third-Party Integrations</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>
                    To support convenient bookings and payments, your data may be processed through trusted service tools:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                    <div className="p-5 rounded-2xl border border-primary/15 bg-white/80 shadow-xs">
                      <strong className="text-slate-900 block mb-1.5">Payment Processors</strong>
                      <span className="text-sm text-slate-600">Authorized payment gateways handle online transactions. We never store raw card credentials on our servers.</span>
                    </div>
                    <div className="p-5 rounded-2xl border border-primary/15 bg-white/80 shadow-xs">
                      <strong className="text-slate-900 block mb-1.5">Delivery &amp; Coordination Tools</strong>
                      <span className="text-sm text-slate-600">Operations and delivery personnel receive only the address and contact details needed for pickup and drop-off.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div id="retention" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center text-lg shrink-0">5</span>
                  <span>Data Retention &amp; Privacy</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-4">
                  <p>
                    We retain order records to support repeat service coordination, billing reference, and customer support inquiries.
                  </p>
                  <div className="bg-primary/5 border border-primary/20 p-5 sm:p-6 rounded-2xl">
                    <strong className="text-primary block mb-1.5">Your Right to Deletion</strong>
                    <span className="text-sm sm:text-base text-slate-700">
                      If you wish to request deletion of your personal details from our customer records, you may contact our support desk at any time. We do not sell your personal data to external marketers.
                    </span>
                  </div>
                </div>
              </div>

              <div id="security" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">6</span>
                  <span>Data Security</span>
                </h2>
                <div className="pl-0 sm:pl-14">
                  <p>
                    We apply standard digital security safeguards, including encrypted HTTPS transmission, to protect customer contact and booking details. Access to customer records is restricted to authorized Clezo personnel handling order fulfillment and support.
                  </p>
                </div>
              </div>

              <div id="contact" className="scroll-mt-32 group">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-5 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg shrink-0">7</span>
                  <span>Contact Us</span>
                </h2>
                <div className="pl-0 sm:pl-14 space-y-5">
                  <p>
                    If you have questions about this Privacy Policy, our data practices, or wish to exercise your privacy rights, please reach out:
                  </p>
                  <div className="bg-white/90 shadow-sm p-6 rounded-2xl border border-primary/20 inline-block transition-transform hover:-translate-y-0.5 duration-300">
                    <p className="font-black text-slate-900 text-base sm:text-lg mb-2 flex items-center gap-2">
                      <Sparkles size={16} className="text-secondary" />
                      <span>Clezo Customer Support</span>
                    </p>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex items-center gap-2.5 text-primary font-bold hover:text-secondary transition-colors text-sm sm:text-base"
                    >
                      <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Mail size={15} />
                      </span>
                      <span>{contactEmail}</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
