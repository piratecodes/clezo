"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Disclosure, DisclosureButton, DisclosurePanel, Tab, TabGroup, TabList, TabPanel, TabPanels, Transition } from "@headlessui/react";
import toast from "react-hot-toast";
import { MapPin, Phone, Mail, Copy, Check, ChevronDown, Loader2, Sparkles, ArrowRight, Building2, Calendar, Clock, User, Layers, FileText, CheckCircle2, Briefcase, ExternalLink, Truck, Navigation, MessageSquare } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import SupportBox from "@/components/landing/SupportBox";
import icon from "@/assets/icon.png";

const CENTRAL_WA_DISPLAY = "+91 7900004333";
const CENTRAL_WA_NUMBER = "917900004333";
const DEFAULT_OFFICIAL_EMAIL = "clezo.connect@gmail.com";
const PICKUP_SCHEDULER_URL =
  "https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup";
// Keep the custom CRM upsell pickup form hidden from visitors for now
const SHOW_CRM_PICKUP_FORM = false;

const STORE_CENTRES = [
  {
    id: "manpada",
    city: "Thane West",
    name: "Manpada",
    address: "Ghodbunder Rd, Chitalsar, Thane West 400610",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7533.920079943922!2d72.97401189214337!3d19.240573227993178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bb5a1faf8d41%3A0x366510791c00a08f!2sClezo%20%7C%20Manpada%20%7C%20Dry%20Cleaning%20%26%20Laundry%20Services%2C%20Thane!5e0!3m2!1sen!2sin!4v1796506908931!5m2!1sen!2sin",
    mapLink: "https://maps.app.goo.gl/oPBbW7oh8BUHNqRx9",
    phone: "8373006000",
  },
  {
    id: "panchpakhadi",
    city: "Thane West",
    name: "Panchpakhadi",
    address: "Shop No. 17, Lakhani's Empire Towers, LBS Marg, Teen Hath Naka Flyover, Thane 400602",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.1180236685987!2d72.96123661175866!3d19.190046748305427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b9920adc7e9f%3A0x7e94eabe730f4956!2sClezo%20%7C%20Panchpakhadi%20%7C%20Dry%20Cleaning%20and%20Laundry!5e0!3m2!1sen!2sin!4v1796507285842!5m2!1sen!2sin",
    mapLink: "https://maps.app.goo.gl/kPsKcW7F2LeNhbex6",
    phone: "070211 12858",
  },
  {
    id: "hiranandani",
    city: "Thane West",
    name: "Hiranandani Estate",
    address: "Shop No. 5, Penrose Building, Ghodbunder Rd, Thane West 400607",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.577161852812!2d72.9796526117596!3d19.257251346179665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bbb15fcd6d3d%3A0x19bed46e4e21ed44!2sClezo%20%7C%20Hiranandani%20Estate%20%7C%20Dry%20Cleaning%20%26%20Laundry!5e0!3m2!1sen!2sin!4v1796507243895!5m2!1sen!2sin",
    mapLink: "https://maps.app.goo.gl/dqnJhfQ9cER6ZKKB6",
    phone: "091366 61644",
  },
  {
    id: "mohammed-wadi",
    city: "Pune",
    name: "Mohammed Wadi",
    address: "Shop No. 12 & 13, B-Wing, Raheja Circle, near Tribeca High Street, Pune 411060",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.234440044251!2d73.90840491174842!3d18.473036970549867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eb3b4b91d001%3A0xc8902ed5a86f1f7!2sClezo%20Express%20Laundry!5e0!3m2!1sen!2sin!4v1796507197389!5m2!1sen!2sin",
    mapLink: "https://maps.app.goo.gl/JXALkZHDvC9qRYLv5",
    phone: null,
  },
  {
    id: "bhoslenagar",
    city: "Pune",
    name: "Bhoslenagar",
    address: "Siddha Sankul, 3, Range Hill Rd, Ashok Nagar, Pune 411007",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.712110290245!2d73.83461451174908!3d18.541907368447674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf0010f7c29d%3A0x5cd237a0ee193874!2sClezo%20express%20laundry!5e0!3m2!1sen!2sin!4v1796507375268!5m2!1sen!2sin",
    mapLink: "https://maps.app.goo.gl/muKy36juc1bZ9i6h7",
    phone: null,
  },
];

const SERVICE_OPTIONS = [
  "Hydrocarbon Dry Cleaning",
  "Shoe Spa & Leather Care",
  "Sofa, Curtain & Carpet Dry Cleaning",
  "Laundry by Kilo",
  "Steam Press",
  "Soft Toys & Trolley Bag Dry Cleaning",
];

const TIME_SLOTS = [
  "Morning (9:00 AM - 12:00 PM)",
  "Afternoon (12:00 PM - 4:00 PM)",
  "Evening (4:00 PM - 8:00 PM)",
  "Express / Urgent Callback",
];

const getContactFaqs = (officialEmail) => [
  {
    q: "How do I book a doorstep dry cleaning pickup?",
    a: "Message or call our central WhatsApp desk at +91 7900004333, or submit the pickup form on our Contact page.",
  },
  {
    q: "What is Clezo's official email address?",
    a: `Email us anytime at ${officialEmail} for garment care support, bulk family orders, or franchise inquiries.`,
  },
  {
    q: "Where are Clezo's centres located in Thane West?",
    a: "We have three centres in Thane West: Manpada (8373006000), Panchpakhadi (070211 12858), and Hiranandani Estate (091366 61644).",
  },
  {
    q: "Where are Clezo's centres located in Pune?",
    a: "We serve Pune from two centres: Mohammed Wadi (Raheja Circle, near Tribeca High Street, 411060) and Bhoslenagar (Range Hill Rd, Ashok Nagar, 411007).",
  },
  {
    q: "Is doorstep pickup and delivery free?",
    a: "Yes, doorstep pickup and delivery are completely free across Thane and Pune on all orders of ₹500 and above.",
  },
  {
    q: "What are Clezo's starting dry cleaning and laundry rates?",
    a: "Hydrocarbon dry cleaning starts at ₹155, laundry by kilo is ₹199/kg, steam press is ₹45/piece, and shoe spa starts at ₹449.",
  },
  {
    q: "How do I claim the 20% OFF first-order welcome offer?",
    a: 'Mention "FIRST20" on WhatsApp (+91 7900004333) or in our Contact form to get Flat 20% OFF your first order.',
  },
  {
    q: "What membership, referral, and loyalty rewards are available?",
    a: "Get 1 complimentary dry cleaning monthly on our Membership plan, 10% OFF on referrals, and Flat 20% OFF every order with our Gold Loyalty Card.",
  },
  {
    q: "Can I visit a Clezo store directly instead of booking home pickup?",
    a: "Yes, walk into any of our 5 centres in Thane West or Pune for direct drop-off and delicate fabric consultation.",
  },
  {
    q: "What payment methods does Clezo accept?",
    a: "We accept Google Pay, all UPI apps, online payments, and cash on delivery.",
  },
  {
    q: "How do I contact Clezo for franchise opportunities?",
    a: `Email ${officialEmail} or message +91 7900004333 to speak with our franchise team.`,
  },
];

function extractUsername(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    const pathSegments = parsed.pathname.split("/").filter(Boolean);
    let username = pathSegments[pathSegments.length - 1] || "";
    username = username.split("?")[0];
    if (username.startsWith("@")) username = username.substring(1);
    return username ? `@${username}` : url;
  } catch {
    return url;
  }
}

const getTodayDateString = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().split("T")[0];
};

const MapCard = ({ centreName, address, embedUrl: customEmbedUrl, mapLink: customMapLink }) => {
  const [loaded, setLoaded] = useState(false);
  const encodedFallback = encodeURIComponent(address || "Thane West, Maharashtra");
  const embedUrl =
    customEmbedUrl || `https://maps.google.com/maps?q=${encodedFallback}&output=embed`;
  const mapLink =
    customMapLink || `https://maps.google.com/maps?q=${encodedFallback}`;

  useEffect(() => {
    setLoaded(false);
  }, [embedUrl]);

  return (
    <div className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 rounded-[2rem] p-3 border border-primary/20 shadow-[0_12px_35px_rgba(0,174,230,0.08)] relative group overflow-clip">
      <div className="relative w-full aspect-16/10 sm:aspect-video rounded-[1.5rem] overflow-clip bg-slate-100">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
            <Loader2 className="animate-spin text-primary w-8 h-8" />
          </div>
        )}
        <iframe
          key={embedUrl}
          src={embedUrl} style={{ border: 0 }}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          referrerPolicy="strict-origin-when-cross-origin"
          title={`Clezo ${centreName || "Centre"} Map`}
        />
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-5 py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold text-slate-800 border border-primary/20 hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center gap-2 whitespace-nowrap"
        >
          <MapPin size={15} />
          <span>Open {centreName || "Location"} in Maps</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
};

const SocialLinks = ({ facebookUrl, instagramUrl, twitterUrl, linkedinUrl }) => {
  const shouldReduceMotion = useReducedMotion();
  const platforms = [
    { url: facebookUrl, icon: FaFacebook, name: "Facebook" },
    { url: instagramUrl, icon: FaInstagram, name: "Instagram" },
    { url: twitterUrl, icon: FaTwitter, name: "X (Twitter)" },
    { url: linkedinUrl, icon: FaLinkedin, name: "LinkedIn" },
  ].filter((p) => p.url);

  if (platforms.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {platforms.map((platform, idx) => {
        const username = extractUsername(platform.url);
        return (
          <motion.a
            key={idx}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${platform.name}, ${username || platform.name}`}
            whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-xl border border-primary/15 shadow-xs text-slate-600 hover:text-primary hover:border-primary/35 transition-colors group"
          >
            <platform.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-xs">{username || platform.name}</span>
          </motion.a>
        );
      })}
    </div>
  );
};

export default function ContactClient({ contactData }) {
  const shouldReduceMotion = useReducedMotion();
  const [liveContact, setLiveContact] = useState(contactData || {});
  const pickupCardRef = useRef(null);
  const schedulerIframeRef = useRef(null);
  const pointerInsideIframeRef = useRef(false);

  // Prevent QuickDryCleaning iframe autofocus from scrolling card/window on load or tab switch
  useEffect(() => {
    const resetCardScroll = () => {
      if (pickupCardRef.current) {
        if (pickupCardRef.current.scrollTop !== 0) pickupCardRef.current.scrollTop = 0;
        if (pickupCardRef.current.scrollLeft !== 0) pickupCardRef.current.scrollLeft = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (document.activeElement?.tagName === "IFRAME") {
          document.activeElement.blur();
          window.focus();
        }
      } else {
        resetCardScroll();
        if (!pointerInsideIframeRef.current && document.activeElement?.tagName === "IFRAME") {
          document.activeElement.blur();
          window.focus();
        }
      }
    };

    const handleWindowBlur = () => {
      if (!pointerInsideIframeRef.current && document.activeElement === schedulerIframeRef.current) {
        const savedY = window.scrollY;
        requestAnimationFrame(() => {
          resetCardScroll();
          if (Math.abs(window.scrollY - savedY) > 10) {
            window.scrollTo({ top: savedY, behavior: "instant" });
          }
          schedulerIframeRef.current?.blur();
          window.focus();
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, []);

  useEffect(() => {
    const fetchLiveContact = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api/v1";
        const res = await fetch(`${apiUrl}/contact/`);
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data?.contact) {
            setLiveContact((prev) => ({ ...prev, ...result.data.contact }));
          }
        }
      } catch (err) {
        console.error("Failed to fetch live contact info:", err);
      }
    };

    fetchLiveContact();
  }, []);

  const {
    supportEmail,
    googleMapsLink,
    facebookUrl,
    instagramUrl,
    twitterUrl,
    linkedinUrl,
  } = liveContact;

  const officialEmail = supportEmail?.trim() || DEFAULT_OFFICIAL_EMAIL;
  const contactFaqs = getContactFaqs(officialEmail);

  // UI state
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeCentreId, setActiveCentreId] = useState(STORE_CENTRES[0].id);
  const [cityFilter, setCityFilter] = useState("ALL");
  const [schedulerLoaded, setSchedulerLoaded] = useState(false);

  // Pickup request form state
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "Thane",
    localityAndPin: "",
    service: SERVICE_OPTIONS[0],
    pickupDate: getTodayDateString(),
    pickupSlot: TIME_SLOTS[0],
    instructions: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState(null);

  const selectedCentre =
    STORE_CENTRES.find((c) => c.id === activeCentreId) || STORE_CENTRES[0];

  const visibleCentres =
    cityFilter === "ALL"
      ? STORE_CENTRES
      : STORE_CENTRES.filter((c) => c.city === cityFilter);

  const handleCopy = (key, text, label) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} copied`);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const buildWhatsAppMessage = (data, orderRef = null) => {
    const lines = [
      "Hi Clezo! I would like to schedule a Free Doorstep Pickup.",
      ...(orderRef ? [`Reference ID: ${orderRef}`] : []),
      `Name: ${data.fullName}`,
      `WhatsApp Mobile: +91 ${data.phone}`,
      `City: ${data.city}`,
      `Area / Locality & Pin: ${data.localityAndPin}`,
      `Service Needed: ${data.service}`,
      `Preferred Date & Slot: ${data.pickupDate} (${data.pickupSlot})`,
      ...(data.instructions.trim()
        ? [`Special Instructions: ${data.instructions.trim()}`]
        : []),
    ];
    return lines.join("\n");
  };

  const validatePickupForm = () => {
    const errs = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name";
    }
    const digitsOnly = formData.phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
      errs.phone = "Enter a valid 10-digit WhatsApp mobile number";
    }
    if (!formData.localityAndPin.trim() || formData.localityAndPin.trim().length < 4) {
      errs.localityAndPin = "Please enter your area/locality & pin code";
    }
    if (!formData.pickupDate) {
      errs.pickupDate = "Please pick a preferred date";
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePickupSubmit = async (e) => {
    e.preventDefault();
    if (!validatePickupForm()) return;

    setIsSubmitting(true);
    const cleanDigits = formData.phone.replace(/\D/g, "");
    const pinMatch = formData.localityAndPin.match(/\b\d{6}\b/);
    const extractedPin = pinMatch ? pinMatch[0] : undefined;

    let orderRef = null;
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api/v1";
      const res = await fetch(`${apiUrl}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceMode: "PICKUP_DROP",
          customerName: formData.fullName.trim(),
          customerPhone: cleanDigits,
          addressLine: `${formData.localityAndPin.trim()}, ${formData.city}`,
          locality: formData.city,
          ...(extractedPin ? { pincode: extractedPin } : {}),
          pickupDate: new Date(`${formData.pickupDate}T09:00:00`).toISOString(),
          pickupSlot: formData.pickupSlot,
          customerComment: `Service: ${formData.service}${
            formData.instructions.trim()
              ? ` | Instructions: ${formData.instructions.trim()}`
              : ""
          }`,
          source: "WEBSITE_CONTACT",
        }),
      });

      if (res.ok) {
        const json = await res.json();
        orderRef = json?.data?.orderId || null;
      }
    } catch {
      // Fallback gracefully to direct WhatsApp dispatch if API is unreachable
    }

    const waText = buildWhatsAppMessage({ ...formData, phone: cleanDigits }, orderRef);
    const waUrl = `https://wa.me/${CENTRAL_WA_NUMBER}?text=${encodeURIComponent(waText)}`;

    setSubmittedBooking({
      orderRef,
      waUrl,
      summary: { ...formData, phone: cleanDigits },
    });
    toast.success("Pickup request confirmed! You can also send it on WhatsApp.");
    setIsSubmitting(false);
  };

  const inputBase =
    "w-full px-4 py-3 bg-white/85 border border-primary/20 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-slate-800 placeholder:text-slate-400 text-sm font-medium transition-all";
  const labelBase =
    "block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-1.5";

  return (
    <main className="min-h-screen bg-[#f4faff] pb-24 overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 border-b border-primary/15 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-primary/15 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-secondary/10 blur-[110px] rounded-full pointer-events-none" />

        {/* Architectural Watermark */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-72 h-72 sm:w-96 sm:h-96 pointer-events-none select-none opacity-[0.045] -rotate-12"
        >
          <Image src={icon} alt="" fill sizes="384px" className="object-contain" draggable={false} />
        </div>

        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 bg-white/85 backdrop-blur-md border border-primary/25 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest shadow-xs mb-6"
          >
            <Sparkles size={14} className="text-secondary" />
            <span className="text-primary font-black">Fast Support &amp; Doorstep Pickup</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.08] mb-6"
          >
            Reach Out for{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-[#0099cc] to-secondary">
              Gentle Care
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-slate-600 text-base sm:text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed mb-9"
          >
            Whether you need urgent dry cleaning for a wedding saree, weekly laundry by kilo, or home sofa dry cleaning, our friendly team across Thane and Pune is just one message away.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={`https://wa.me/${CENTRAL_WA_NUMBER}?text=${encodeURIComponent(
                "Hi Clezo, I would like to book a doorstep dry cleaning pickup."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-linear-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_32px_rgba(0,174,230,0.32)] hover:shadow-[0_16px_40px_rgba(0,174,230,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <FaWhatsapp size={18} />
              <span>Book on WhatsApp</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("store-centres")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/90 hover:bg-white text-slate-800 hover:text-primary border border-primary/25 font-black text-xs sm:text-sm uppercase tracking-wider shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <MapPin size={16} className="text-primary" />
              <span>Find Nearest Store</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. ONLINE PICKUP REQUEST FORM + STORE FINDER / SUPPORT DESK */}
      <section id="pickup-form" className="pt-12 sm:pt-16 pb-10 px-4 scroll-mt-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN (7 cols): Online Pickup Request Form OR Existing Order Tracking & Support */}
            <div
              ref={pickupCardRef}
              onScroll={(e) => {
                if (e.currentTarget.scrollTop !== 0) e.currentTarget.scrollTop = 0;
                if (e.currentTarget.scrollLeft !== 0) e.currentTarget.scrollLeft = 0;
              }}
              className="lg:col-span-7 bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-2xl border border-primary/25 rounded-[2.25rem] p-6 sm:p-10 shadow-[0_16px_45px_rgba(0,174,230,0.09)] relative overflow-clip"
            >
              {/* Subtle Corner Watermark */}
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -right-14 w-56 h-56 pointer-events-none select-none opacity-[0.045] -rotate-12"
              >
                <Image src={icon} alt="" fill sizes="224px" className="object-contain" draggable={false} />
              </div>

              <div className="relative z-10">
                <TabGroup defaultIndex={0}>
                  {/* Mode Switcher: Book Pickup vs Support & Track */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-primary/15">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest">
                      <Truck size={13} className="text-secondary" />
                      <span className="text-primary font-black">Online Pickup Request Form</span>
                    </div>

                    <TabList className="inline-flex p-1 rounded-full bg-white/90 border border-primary/20 shadow-xs">
                      <Tab
                        className={({ selected }) =>
                          `px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer outline-none ${
                            selected
                              ? "bg-linear-to-r from-primary to-secondary text-white shadow-xs"
                              : "text-slate-600 hover:text-primary"
                          }`
                        }
                      >
                        Book Pickup
                      </Tab>
                      <Tab
                        className={({ selected }) =>
                          `inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer outline-none ${
                            selected
                              ? "bg-linear-to-r from-primary to-secondary text-white shadow-xs"
                              : "text-slate-600 hover:text-primary"
                          }`
                        }
                      >
                        <MessageSquare size={12} />
                        <span>Support &amp; Track</span>
                      </Tab>
                    </TabList>
                  </div>

                  <TabPanels>
                    <TabPanel unmount={false}>
                      <div className="mb-6">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
                          Schedule a Free{" "}
                          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                            Doorstep Pickup
                          </span>
                        </h2>
                        <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                          Fill in your details below and our rider will arrive at your doorstep—with free pickup and delivery on orders ₹500 and above plus Flat 20% OFF your first order.
                        </p>
                      </div>

                      {!SHOW_CRM_PICKUP_FORM ? (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-primary/15">
                          <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                            Online Pickup Scheduler
                          </span>
                          <a
                            href={PICKUP_SCHEDULER_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors"
                          >
                            <span>Open Direct Portal</span>
                            <ExternalLink size={13} />
                          </a>
                        </div>

                        <div
                          onMouseEnter={() => {
                            pointerInsideIframeRef.current = true;
                          }}
                          onMouseLeave={() => {
                            pointerInsideIframeRef.current = false;
                          }}
                          onTouchStart={() => {
                            pointerInsideIframeRef.current = true;
                          }}
                          className="relative w-full h-[560px] sm:h-[620px] rounded-2xl overflow-clip border border-primary/20 bg-white shadow-xs"
                        >
                          {!schedulerLoaded && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-primary z-10 pointer-events-none">
                              <Loader2 className="w-8 h-8 animate-spin mb-3" />
                              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                                Loading Pickup Scheduler...
                              </span>
                            </div>
                          )}
                          <iframe
                            ref={schedulerIframeRef}
                            src={PICKUP_SCHEDULER_URL}
                            loading="lazy"
                            onLoad={() => {
                              setSchedulerLoaded(true);
                              if (!pointerInsideIframeRef.current) {
                                if (pickupCardRef.current) pickupCardRef.current.scrollTop = 0;
                                schedulerIframeRef.current?.blur();
                                window.focus();
                              }
                            }}
                            className="w-full h-full border-0 bg-white"
                            title="Schedule Pickup with Clezo Express"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-medium text-slate-500">
                          <span>Scheduler not loading in browser?</span>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <a
                              href={PICKUP_SCHEDULER_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                            >
                              <span>Open in New Tab</span>
                              <ExternalLink size={12} />
                            </a>
                            <span className="text-slate-300">|</span>
                            <a
                              href={`https://wa.me/${CENTRAL_WA_NUMBER}?text=${encodeURIComponent(
                                "Hi Clezo, I would like to schedule a doorstep pickup."
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-emerald-600 hover:underline"
                            >
                              <FaWhatsapp size={13} />
                              <span>Book via WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <AnimatePresence mode="wait">
                      {submittedBooking ? (
                        <motion.div
                          key="booking-confirmed"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-white/90 border border-primary/20 rounded-3xl p-6 sm:p-8 text-center shadow-sm"
                        >
                          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-xs">
                            <CheckCircle2 size={34} />
                          </div>
                          <h3 className="text-2xl font-black text-slate-900 mb-2">
                            Pickup Request Received!
                          </h3>
                          <p className="text-slate-600 text-sm font-medium max-w-md mx-auto mb-5 leading-relaxed">
                            Thank you, <strong className="text-slate-900">{submittedBooking.summary.fullName}</strong>. Our doorstep team for <strong className="text-slate-900">{submittedBooking.summary.city}</strong> has your request for{" "}
                            <strong className="text-slate-900">{submittedBooking.summary.service}</strong>.
                          </p>

                          {submittedBooking.orderRef && (
                            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#f0f9ff] border border-primary/25 mb-6">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                Booking ID:
                              </span>
                              <span className="font-mono font-black text-primary text-base">
                                {submittedBooking.orderRef}
                              </span>
                            </div>
                          )}

                          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <a
                              href={submittedBooking.waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-linear-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] transition-transform"
                            >
                              <FaWhatsapp size={16} />
                              <span>Confirm Slot on WhatsApp</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => setSubmittedBooking(null)}
                              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              Book Another Pickup
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="pickup-form-fields"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          onSubmit={handlePickupSubmit}
                          className="space-y-5"
                          noValidate
                        >
                          {/* Row 1: Full Name + WhatsApp Mobile Number */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="pickup-fullname" className={labelBase}>
                                Full Name *
                              </label>
                              <div className="relative">
                                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                  id="pickup-fullname"
                                  type="text"
                                  value={formData.fullName}
                                  onChange={(e) => {
                                    setFormData({ ...formData, fullName: e.target.value });
                                    if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: "" });
                                  }}
                                  placeholder="Enter your full name"
                                  className={`${inputBase} pl-10 ${formErrors.fullName ? "border-red-400" : ""}`}
                                />
                              </div>
                              {formErrors.fullName && (
                                <p className="text-red-500 text-xs font-semibold mt-1">{formErrors.fullName}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="pickup-phone" className={labelBase}>
                                WhatsApp Mobile Number *
                              </label>
                              <div className="relative flex">
                                <span className="inline-flex items-center px-3.5 bg-[#e0f2fe]/80 border border-primary/20 border-r-0 rounded-l-xl text-slate-700 font-black text-xs">
                                  +91
                                </span>
                                <input
                                  id="pickup-phone"
                                  type="tel"
                                  maxLength={10}
                                  value={formData.phone}
                                  onChange={(e) => {
                                    setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") });
                                    if (formErrors.phone) setFormErrors({ ...formErrors, phone: "" });
                                  }}
                                  placeholder="10-digit WhatsApp number"
                                  className={`${inputBase} rounded-l-none ${formErrors.phone ? "border-red-400" : ""}`}
                                />
                              </div>
                              {formErrors.phone && (
                                <p className="text-red-500 text-xs font-semibold mt-1">{formErrors.phone}</p>
                              )}
                            </div>
                          </div>

                          {/* Row 2: Select Your City + Area / Locality & Pin Code */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <span className={labelBase}>Select Your City *</span>
                              <div className="grid grid-cols-2 gap-2.5">
                                {["Thane", "Pune"].map((cityName) => {
                                  const active = formData.city === cityName;
                                  return (
                                    <button
                                      key={cityName}
                                      type="button"
                                      onClick={() => setFormData({ ...formData, city: cityName })}
                                      className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                                        active
                                          ? "bg-linear-to-r from-primary to-secondary text-white border-transparent shadow-sm"
                                          : "bg-white/85 text-slate-700 border-primary/20 hover:border-primary/45"
                                      }`}
                                    >
                                      {cityName}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div>
                              <label htmlFor="pickup-locality" className={labelBase}>
                                Area / Locality &amp; Pin Code *
                              </label>
                              <div className="relative">
                                <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                  id="pickup-locality"
                                  type="text"
                                  value={formData.localityAndPin}
                                  onChange={(e) => {
                                    setFormData({ ...formData, localityAndPin: e.target.value });
                                    if (formErrors.localityAndPin) setFormErrors({ ...formErrors, localityAndPin: "" });
                                  }}
                                  placeholder="e.g. Manpada, 400610"
                                  className={`${inputBase} pl-10 ${formErrors.localityAndPin ? "border-red-400" : ""}`}
                                />
                              </div>
                              {formErrors.localityAndPin && (
                                <p className="text-red-500 text-xs font-semibold mt-1">{formErrors.localityAndPin}</p>
                              )}
                            </div>
                          </div>

                          {/* Row 3: Service Needed */}
                          <div>
                            <label htmlFor="pickup-service" className={labelBase}>
                              Service Needed *
                            </label>
                            <div className="relative">
                              <Layers size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                              <select
                                id="pickup-service"
                                value={formData.service}
                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                className={`${inputBase} pl-10 pr-10 appearance-none cursor-pointer`}
                              >
                                {SERVICE_OPTIONS.map((svc) => (
                                  <option key={svc} value={svc}>
                                    {svc}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                          </div>

                          {/* Row 4: Preferred Pickup Date & Time Slot */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="pickup-date" className={labelBase}>
                                Preferred Pickup Date *
                              </label>
                              <div className="relative">
                                <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                <input
                                  id="pickup-date"
                                  type="date"
                                  min={getTodayDateString()}
                                  value={formData.pickupDate}
                                  onChange={(e) => {
                                    setFormData({ ...formData, pickupDate: e.target.value });
                                    if (formErrors.pickupDate) setFormErrors({ ...formErrors, pickupDate: "" });
                                  }}
                                  className={`${inputBase} pl-10 ${formErrors.pickupDate ? "border-red-400" : ""}`}
                                />
                              </div>
                              {formErrors.pickupDate && (
                                <p className="text-red-500 text-xs font-semibold mt-1">{formErrors.pickupDate}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="pickup-slot" className={labelBase}>
                                Preferred Time Slot *
                              </label>
                              <div className="relative">
                                <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                <select
                                  id="pickup-slot"
                                  value={formData.pickupSlot}
                                  onChange={(e) => setFormData({ ...formData, pickupSlot: e.target.value })}
                                  className={`${inputBase} pl-10 pr-10 appearance-none cursor-pointer`}
                                >
                                  {TIME_SLOTS.map((slot) => (
                                    <option key={slot} value={slot}>
                                      {slot}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                              </div>
                            </div>
                          </div>

                          {/* Row 5: Special Garment Instructions (Optional) */}
                          <div>
                            <label htmlFor="pickup-instructions" className={labelBase}>
                              Special Garment Instructions (Optional)
                            </label>
                            <div className="relative">
                              <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                              <textarea
                                id="pickup-instructions"
                                rows={3}
                                value={formData.instructions}
                                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                                placeholder='Mention "FIRST20" for 20% OFF, stain details, saree roll press, or delivery notes...'
                                className={`${inputBase} pl-10 resize-none`}
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 px-6 rounded-2xl bg-linear-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_30px_rgba(0,174,230,0.3)] hover:shadow-[0_16px_38px_rgba(0,174,230,0.45)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 size={18} className="animate-spin" />
                                <span>Scheduling Pickup...</span>
                              </>
                            ) : (
                              <>
                                <Truck size={18} />
                                <span>Confirm Free Doorstep Pickup</span>
                                <ArrowRight size={16} />
                              </>
                            )}
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                    )}
                    </TabPanel>

                    <TabPanel unmount={false}>
                      <SupportBox compactMode={true} />
                    </TabPanel>
                  </TabPanels>
                </TabGroup>
              </div>
            </div>

            {/* RIGHT COLUMN (5 cols): Store Directory (#store-centres), Live Map & Socials */}
            <div id="store-centres" className="lg:col-span-5 flex flex-col gap-6 scroll-mt-24">
              {/* Store Selector Card */}
              <div className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 backdrop-blur-xl border border-primary/20 rounded-[2rem] p-6 shadow-[0_12px_35px_rgba(0,174,230,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                        5 Store Centres
                      </h3>
                      <p className="text-[11px] font-bold text-slate-500">
                        Select a store to view on map
                      </p>
                    </div>
                  </div>

                  {/* City Filter */}
                  <div className="inline-flex p-1 rounded-full bg-white border border-primary/20 text-[10px] font-black uppercase tracking-wider">
                    {["ALL", "Thane West", "Pune"].map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setCityFilter(city)}
                        className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                          cityFilter === city
                            ? "bg-primary text-white shadow-xs"
                            : "text-slate-600 hover:text-primary"
                        }`}
                      >
                        {city === "ALL" ? "All (5)" : city === "Thane West" ? "Thane" : "Pune"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {visibleCentres.map((centre) => {
                    const isSelected = selectedCentre.id === centre.id;
                    return (
                      <div
                        key={centre.id}
                        onClick={() => setActiveCentreId(centre.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveCentreId(centre.id);
                          }
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-white border-primary shadow-[0_6px_20px_rgba(0,174,230,0.14)]"
                            : "bg-white/70 border-primary/15 hover:border-primary/35 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2">
                            <Navigation
                              size={13}
                              className={isSelected ? "text-primary" : "text-slate-400"}
                            />
                            <span className="font-black text-sm text-slate-900">
                              {centre.name}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                              {centre.city}
                            </span>
                          </div>

                          {centre.phone && (
                            <a
                              href={`tel:${centre.phone.replace(/\s+/g, "")}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary whitespace-nowrap"
                            >
                              <Phone size={11} />
                              <span>{centre.phone}</span>
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed pl-5">
                          {centre.address}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Map */}
              <MapCard
                centreName={selectedCentre.name}
                address={selectedCentre.address}
                embedUrl={selectedCentre.embedUrl}
                mapLink={selectedCentre.mapLink}
              />

              {/* Social Channels (if configured in backend) */}
              <SocialLinks
                facebookUrl={facebookUrl}
                instagramUrl={instagramUrl}
                twitterUrl={twitterUrl}
                linkedinUrl={linkedinUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE EASY WAYS TO CONNECT */}
      <section className="py-16 sm:py-20 px-4 relative">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-4">
              <Sparkles size={13} className="text-secondary" />
              <span className="text-primary font-black">Three Easy Ways to Connect</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Book Your Pickup in{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Seconds
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
              Skip the traffic and queues - connect directly with our central pickup desk or your nearest neighbourhood centre.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Option 1: Instant WhatsApp Booking */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              transition={{ duration: 0.25 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/20 rounded-[2rem] p-7 sm:p-8 shadow-[0_12px_32px_rgba(0,174,230,0.07)] hover:border-primary/45 transition-all flex flex-col justify-between gap-6 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <FaWhatsapp size={26} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("wa", CENTRAL_WA_DISPLAY, "WhatsApp number")}
                    className="p-2 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                    title="Copy WhatsApp number"
                    aria-label="Copy WhatsApp number"
                  >
                    {copiedKey === "wa" ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                  </button>
                </div>

                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1.5">
                  Contact Option 1
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Instant WhatsApp Booking
                </h3>
                <a
                  href={`https://wa.me/${CENTRAL_WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-lg sm:text-xl font-black text-primary hover:text-secondary transition-colors mb-3"
                >
                  {CENTRAL_WA_DISPLAY}
                </a>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  Share your address and preferred slot on WhatsApp for quick doorstep pickup and delivery across Thane and Pune.
                </p>
              </div>

              <a
                href={`https://wa.me/${CENTRAL_WA_NUMBER}?text=${encodeURIComponent(
                  "Hi Clezo, I would like to book an instant doorstep pickup."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl bg-white/90 hover:bg-primary text-primary hover:text-white border border-primary/20 font-black text-xs uppercase tracking-wider transition-all"
              >
                <span>Message on WhatsApp</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* Option 2: Official Email Desk */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              transition={{ duration: 0.25 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/20 rounded-[2rem] p-7 sm:p-8 shadow-[0_12px_32px_rgba(0,174,230,0.07)] hover:border-primary/45 transition-all flex flex-col justify-between gap-6 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-white border border-primary/20 text-primary flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Mail size={24} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", officialEmail, "Email address")}
                    className="p-2 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    {copiedKey === "email" ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                  </button>
                </div>

                <span className="text-[10px] font-black uppercase tracking-widest text-secondary block mb-1.5">
                  Contact Option 2
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Official Email Desk
                </h3>
                <a
                  href={`mailto:${officialEmail}`}
                  className="inline-block text-base sm:text-lg font-black text-primary hover:text-secondary transition-colors break-all mb-3"
                >
                  {officialEmail}
                </a>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  Write to us for special garment care queries, bulk family packages, feedback, or franchise inquiries.
                </p>
              </div>

              <a
                href={`mailto:${officialEmail}?subject=Clezo%20Garment%20Care%20Enquiry`}
                className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl bg-white/90 hover:bg-primary text-primary hover:text-white border border-primary/20 font-black text-xs uppercase tracking-wider transition-all"
              >
                <span>Send an Email</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* Option 3: Direct Store Helpline */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              transition={{ duration: 0.25 }}
              className="bg-linear-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/75 backdrop-blur-xl border border-primary/20 rounded-[2rem] p-7 sm:p-8 shadow-[0_12px_32px_rgba(0,174,230,0.07)] hover:border-primary/45 transition-all flex flex-col justify-between gap-6 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-white border border-primary/20 text-secondary flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Phone size={24} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/90 border border-primary/20 text-[10px] font-black uppercase tracking-wider text-primary">
                    5 Centres
                  </span>
                </div>

                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1.5">
                  Contact Option 3
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Direct Store Helpline
                </h3>
                <p className="text-base sm:text-lg font-black text-slate-800 mb-3">
                  Walk In or Call Your Local Centre
                </p>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  Speak directly with our store managers in Thane West or Pune for express dry cleaning and delicate fabric consultations.
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("store-centres")}
                className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl bg-white/90 hover:bg-primary text-primary hover:text-white border border-primary/20 font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>View Thane &amp; Pune Centres</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. GROW WITH A TRUSTED BRAND (FRANCHISE CTA BANNER) */}
      <section className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.25rem] md:rounded-[3rem] bg-[#002333] border border-primary/30 p-8 sm:p-12 md:p-14 shadow-[0_20px_50px_rgba(0,35,51,0.18)] flex flex-col lg:flex-row items-center justify-between gap-8 group">
            {/* Ambient Glow & Watermark */}
            <div className="absolute -top-20 -right-16 w-80 h-80 bg-primary/20 blur-[90px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-secondary/20 blur-[90px] rounded-full pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-12 w-72 h-72 pointer-events-none select-none opacity-[0.05] -rotate-12"
            >
              <Image src={icon} alt="" fill sizes="288px" className="object-contain" draggable={false} />
            </div>

            <div className="max-w-2xl relative z-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4">
                <Briefcase size={13} />
                <span>Grow With a Trusted Brand</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                Partner With Clezo{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-[#7dd3fc] to-secondary">
                  in India
                </span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                Passionate about bringing eco-safe, PERC-free hydrocarbon dry cleaning to your city? Connect with our business development team to explore Clezo franchise opportunities backed by 6 years of operational trust.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 shrink-0 relative z-10 w-full lg:w-auto">
              <a
                href={`https://wa.me/${CENTRAL_WA_NUMBER}?text=${encodeURIComponent(
                  "Hi Clezo, I would like to inquire about Clezo franchise opportunities in India."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-linear-to-r from-primary to-secondary text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_30px_rgba(0,174,230,0.35)] hover:shadow-[0_16px_40px_rgba(0,174,230,0.5)] hover:scale-[1.03] transition-all"
              >
                <FaWhatsapp size={17} />
                <span>Inquire About Franchise</span>
                <ArrowRight size={15} />
              </a>

              <a
                href={`mailto:${officialEmail}?subject=Clezo%20Franchise%20Opportunity%20Inquiry`}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-primary transition-colors"
              >
                <Mail size={13} className="text-primary" />
                <span>Or email {officialEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HELPFUL BOOKING INFORMATION (11-ITEM FAQ) */}
      <section className="container py-12 sm:py-16 px-4">
        {/* <div className="container"> */}
          <div className="bg-linear-to-br from-white/75 via-[#f8fcff]/70 to-[#e0f2fe]/50 backdrop-blur-2xl border border-primary/20 rounded-[2.25rem] md:rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-[0_16px_45px_rgba(0,174,230,0.08)]">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-full mb-4 font-black text-[10px] sm:text-xs uppercase tracking-widest">
                <Sparkles size={13} className="text-secondary" />
                <span>Helpful Booking Information</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
                Quick Answers Before{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                  You Book
                </span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
                Everything you should know before scheduling your first doorstep pickup with Clezo.
              </p>
            </div>

            <div className="space-y-3.5">
              {contactFaqs.map((faq, idx) => (
                <Disclosure key={faq.q} defaultOpen={idx === 0}>
                  {({ open }) => (
                    <div
                      className={`rounded-2xl border transition-all overflow-clip ${
                        open
                          ? "bg-white border-primary/35 shadow-[0_10px_25px_rgba(0,174,230,0.08)]"
                          : "bg-white/80 border-primary/15 hover:border-primary/30"
                      }`}
                    >
                      <DisclosureButton className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer focus:outline-none">
                        <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                          {faq.q}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-primary transition-transform duration-200 ${
                            open ? "rotate-180" : ""
                          }`}
                        />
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
                          className="px-5 sm:px-6 pb-5 pt-3 text-slate-600 font-medium text-sm sm:text-base leading-relaxed border-t border-slate-100/80"
                        >
                          {faq.a}
                        </DisclosurePanel>
                      </Transition>
                    </div>
                  )}
                </Disclosure>
              ))}
            </div>
          </div>
        {/* </div> */}
      </section>
    </main>
  );
}
