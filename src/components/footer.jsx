"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaFacebookSquare, FaInstagram, FaTwitter, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MapPin, Phone, Mail, ArrowRight, Sparkles, ExternalLink, Building2 } from 'lucide-react';

import icon from '@/assets/icon.png';

const THANE_CENTRES = [
  {
    name: "Manpada",
    address: "Ghodbunder Rd, Chitalsar, Thane West 400610",
    phone: "8373006000",
    mapLink: "https://maps.app.goo.gl/oPBbW7oh8BUHNqRx9"
  },
  {
    name: "Panchpakhadi",
    address: "Shop No. 17, Lakhani's Empire Towers, LBS Marg, Teen Hath Naka Flyover, Thane 400602",
    phone: "070211 12858",
    mapLink: "https://maps.app.goo.gl/kPsKcW7F2LeNhbex6"
  },
  {
    name: "Hiranandani Estate",
    address: "Shop No. 5, Penrose Building, Ghodbunder Rd, Thane West 400607",
    phone: "091366 61644",
    mapLink: "https://maps.app.goo.gl/dqnJhfQ9cER6ZKKB6"
  }
];

const PUNE_CENTRES = [
  {
    name: "Mohammed Wadi",
    address: "Shop No. 12 & 13, B-Wing, Raheja Circle, near Tribeca High Street, Pune 411060",
    mapLink: "https://maps.app.goo.gl/JXALkZHDvC9qRYLv5"
  },
  {
    name: "Bhoslenagar",
    address: "Siddha Sankul, 3, Range Hill Rd, Ashok Nagar, Pune 411007",
    mapLink: "https://maps.app.goo.gl/muKy36juc1bZ9i6h7"
  }
];

export default function Footer() {
  const [contactData, setContactData] = useState({
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    twitterUrl: '',
    headOfficeAddress: 'Kolkata, West Bengal, India',
    primaryPhone: '+91 98765 43210',
    alternatePhone: '',
    supportEmail: 'Clezo.connect@gmail.com'
  });
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  
  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000/api/v1'}/contact/`);
        const result = await response.json();
        
        if (result.success && result.data && result.data.contact) {
          setContactData((prev) => ({ ...prev, ...result.data.contact }));
        }
      } catch (error) {
        console.error("Failed to fetch footer contact info:", error);
      }
    };

    fetchContactInfo();
  }, []);

  return (
    <footer className="relative bg-[#002333] text-slate-300 pt-20 pb-10 overflow-hidden border-t border-primary/20" role="contentinfo">
      {/* Ambient Magics */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Architectural Corner Logo Watermark */}
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -right-24 w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] pointer-events-none select-none z-0 opacity-[0.05] -rotate-12"
      >
        <Image
          src={icon}
          alt=""
          fill
          sizes="440px"
          className="object-contain"
          draggable={false}
        />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        
        {/* Top Section: 5 Centres Across Two Cities + WhatsApp Pickup Showcase */}
        <div className="mb-14 pb-12 border-b border-white/10 space-y-8">
          
          {/* Header & Primary Booking Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4 shadow-sm">
                <Sparkles size={13} className="text-primary animate-pulse" />
                <span>5 Centres Across Two Cities</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 tracking-tight leading-[1.12]">
                Visit Your Nearest{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#7dd3fc] to-secondary">
                  Clezo Centre
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
                Drop by your neighbourhood store or schedule a doorstep pickup across Thane and Pune today.
              </p>
            </div>

            {/* Central Booking Contacts & Primary WhatsApp CTA */}
            <div className="flex flex-col sm:items-start lg:items-end gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <a
                  href="https://wa.me/919152337000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 transition-colors"
                >
                  <FaWhatsapp size={14} className="text-emerald-400 shrink-0" />
                  <span className="text-slate-400">WhatsApp Booking:</span>
                  <strong className="text-white font-bold tracking-wide">9152337000</strong>
                </a>

                <a
                  href={`mailto:${contactData.supportEmail || 'Clezo.connect@gmail.com'}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 transition-colors"
                >
                  <Mail size={13} className="text-primary shrink-0" />
                  <strong className="text-white font-semibold">{contactData.supportEmail || 'Clezo.connect@gmail.com'}</strong>
                </a>
              </div>

              <a
                href="https://wa.me/919152337000?text=Hi%20Clezo%2C%20I%20would%20like%20to%20book%20a%20free%20doorstep%20pickup."
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_30px_rgba(0,174,230,0.35)] hover:shadow-[0_14px_38px_rgba(0,174,230,0.5)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
              >
                <FaWhatsapp size={17} />
                <span>Book Free Pickup on WhatsApp</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Interactive City Hubs Grid: Thane (3) + Pune (2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Thane Centres (3 Centres) */}
            <div className="lg:col-span-7 rounded-3xl bg-white/4 border border-primary/25 p-5 sm:p-6 backdrop-blur-md relative overflow-hidden hover:border-primary/45 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Building2 size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white tracking-tight">
                      Thane Centres
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      3 Neighbourhood Stores
                    </span>
                  </div>
                </div>

                <a
                  href="https://thane.clezo.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 hover:bg-primary text-primary hover:text-white border border-primary/30 text-xs font-bold transition-all"
                >
                  <span>thane.clezo.in</span>
                  <ExternalLink size={11} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {THANE_CENTRES.map((centre) => (
                  <div
                    key={centre.name}
                    className="p-3.5 rounded-2xl bg-[#001a28]/70 border border-white/10 hover:border-primary/40 transition-colors flex flex-col justify-between gap-3 group/card"
                  >
                    <div className="space-y-1.5">
                      <a
                        href={centre.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-white font-black text-xs sm:text-sm group-hover/card:text-primary transition-colors w-fit"
                        title={`Open Clezo ${centre.name} in Google Maps`}
                      >
                        <MapPin size={13} className="text-primary shrink-0" />
                        <span>{centre.name}</span>
                        <ExternalLink size={10} className="opacity-70" />
                      </a>
                      <p className="text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                        {centre.address}
                      </p>
                    </div>
                    {centre.phone && (
                      <a
                        href={`tel:${centre.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 pt-2.5 border-t border-white/10 text-[11px] sm:text-xs font-bold text-primary hover:text-white transition-colors whitespace-nowrap w-fit"
                      >
                        <Phone size={12} className="shrink-0" />
                        <span>{centre.phone}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pune Centres (2 Centres) */}
            <div className="lg:col-span-5 rounded-3xl bg-white/[0.04] border border-primary/25 p-5 sm:p-6 backdrop-blur-md relative overflow-hidden hover:border-primary/45 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-secondary/20 border border-secondary/35 flex items-center justify-center text-[#7dd3fc]">
                    <Building2 size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white tracking-tight">
                      Pune Centres
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      2 Neighbourhood Stores
                    </span>
                  </div>
                </div>

                <a
                  href="https://pune.clezo.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 hover:bg-primary text-primary hover:text-white border border-primary/30 text-xs font-bold transition-all"
                >
                  <span>pune.clezo.in</span>
                  <ExternalLink size={11} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PUNE_CENTRES.map((centre) => (
                  <div
                    key={centre.name}
                    className="p-3.5 rounded-2xl bg-[#001a28]/70 border border-white/10 hover:border-primary/40 transition-colors flex flex-col justify-between gap-2 group/card"
                  >
                    <a
                      href={centre.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-white font-black text-xs sm:text-sm group-hover/card:text-primary transition-colors w-fit"
                      title={`Open Clezo ${centre.name} in Google Maps`}
                    >
                      <MapPin size={13} className="text-primary shrink-0" />
                      <span>{centre.name}</span>
                      <ExternalLink size={10} className="opacity-70" />
                    </a>
                    <p className="text-[11px] sm:text-xs text-slate-300 font-medium leading-relaxed">
                      {centre.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Middle Section: Links & Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Socials */}
          <div className="flex flex-col gap-4">
            
            <Link
              href="/"
              className="flex items-center space-x-2 shrink-0 group"
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              <motion.div
                animate={isLogoHovered ? { rotate: [0, -15, 15, -15, 0], scale: 1.1 } : { rotate: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <Image
                  src={icon}
                  alt="Clezo Logo"
                  className="h-16 w-auto object-contain filter brightness-200"
                  draggable={false}
                  priority
                />
              </motion.div>
              <div className="relative overflow-hidden px-1 py-0.5 flex items-center">
                
                <span className={`relative z-10 self-center text-3xl font-black whitespace-nowrap tracking-widest uppercase transition-colors duration-500 ${isLogoHovered ? 'text-primary/10' : 'text-on-surface'}`}>
                  Clezo
                </span>
    
                
                <motion.span
                  className="absolute inset-0 z-20 self-center text-3xl font-black whitespace-nowrap tracking-widest uppercase bg-clip-text text-transparent pointer-events-none px-1 py-0.5 drop-shadow-sm"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 100'%3E%3Cpath fill='%237dd3fc' opacity='0.7' d='M0,45 Q50,65 100,45 T200,45 L200,150 L0,150 Z' /%3E%3Cpath fill='%2300aee6' d='M0,35 Q50,15 100,35 T200,35 L200,150 L0,150 Z' /%3E%3C/svg%3E")`,
                    backgroundSize: '60px 150%',
                    backgroundRepeat: 'repeat-x',
                  }}
                  initial={false}
                  animate={{
                    backgroundPositionX: ['0px', '-60px'],
                    backgroundPositionY: isLogoHovered ? '-5px' : '20px',
                    opacity: isLogoHovered ? 1 : 0
                  }}
                  transition={{
                    backgroundPositionX: { ease: "linear", duration: 1, repeat: Infinity },
                    backgroundPositionY: { duration: 0.6, type: "spring", bounce: 0.4 },
                    opacity: { duration: 0.3 }
                  }}
                >
                  Clezo
                </motion.span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 font-medium">
              Join thousands of satisfied clients who trust Clezo for their daily hygiene, product, and management needs.
            </p>

            {/* Branch Locations */}
            <div className="flex flex-col gap-1.5 text-xs text-slate-400 border-l-2 border-primary/40 pl-3 py-1 my-1">
              <span className="font-bold uppercase tracking-wider text-white text-[11px] flex items-center gap-1.5">
                <MapPin size={12} className="text-primary shrink-0" />
                Located @
              </span>
              <p className="leading-relaxed">
                <span className="font-bold text-slate-200">Thane:</span> Hiranandani Estate | Manpada | Pachpakhadi | Teen hath naka.
              </p>
              <p className="leading-relaxed">
                <span className="font-bold text-slate-200">Pune:</span> Bhosle nagar | Near Tribecca High Street mall Undri
              </p>
            </div>

            <div className="flex items-center gap-4 mt-1">
              {contactData.facebookUrl && (
                <a href={contactData.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-slate-400 hover:text-primary transition-colors hover:scale-110 transform">
                  <FaFacebookSquare size={20} />
                </a>
              )}
              {contactData.instagramUrl && (
                <a href={contactData.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-slate-400 hover:text-primary transition-colors hover:scale-110 transform">
                  <FaInstagram size={20} />
                </a>
              )}
              {contactData.linkedinUrl && (
                <a href={contactData.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-primary transition-colors hover:scale-110 transform">
                  <FaLinkedin size={20} />
                </a>
              )}
              {contactData.twitterUrl && (
                <a href={contactData.twitterUrl} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-slate-400 hover:text-primary transition-colors hover:scale-110 transform">
                  <FaTwitter size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Company</h4>
            <ul className="flex flex-col gap-3 text-sm font-medium text-slate-400">
              <li><Link href="/" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Services</Link></li>
              <li><Link href="/blogs" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Blogs</Link></li>
              <li><Link href="/photo-gallery" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Gallery</Link></li>
              <li><Link href="/offers" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Offers &amp; Deals</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Legal & Support</h4>
            <ul className="flex flex-col gap-3 text-sm font-medium text-slate-400">
              <li><Link href="/csr" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Corporate Responsibility</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Contact Support</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Terms & Conditions</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-primary/50" /> Sitemap</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Get In Touch</h4>
            <ul className="flex flex-col gap-3.5 text-sm font-medium">
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors">
                  <MapPin size={14} className="text-primary" />
                </div>
                <span className="text-slate-400 leading-relaxed pt-1">{contactData.headOfficeAddress}</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors">
                  <Phone size={14} className="text-primary" />
                </div>
                <div className="text-slate-400 pt-1 leading-relaxed">
                  <a href={`tel:${contactData.primaryPhone ? contactData.primaryPhone.replace(/\s/g,'') : ''}`} className="hover:text-white transition-colors">
                    {contactData.primaryPhone}
                  </a>
                  {contactData.alternatePhone?.trim() && (
                    <>
                      <span>, </span>
                      <a href={`tel:${contactData.alternatePhone.replace(/\s/g,'')}`} className="hover:text-white transition-colors">
                        {contactData.alternatePhone}
                      </a>
                    </>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors">
                  <Mail size={14} className="text-primary" />
                </div>
                <a href={`mailto:${contactData.supportEmail}`} className="text-slate-400 hover:text-white transition-colors truncate pt-1">
                  {contactData.supportEmail}
                </a>
              </li>
            </ul>

            {/* Operating Hours */}
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-[11px] uppercase tracking-widest font-bold text-slate-300 w-fit shadow-sm mt-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <span>Open 7 Days • 8 AM - 10 PM</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Clezo. All rights reserved.
          </p>
          
          <p className="text-center uppercase tracking-widest text-[10px]">
            Developed by: <a href="https://subhamsarkar.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white font-bold transition-colors sr-only">Subham Sarkar |</a> <a href="https://subham.digital" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary font-bold transition-colors">Straxcel Business Solutions</a>
          </p>
        </div>

      </div>
    </footer>
  );
}