"use client";

import React, { useState, useEffect, Fragment, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Truck, 
  MessageSquare, 
  Send, 
  Phone, 
  User, 
  Mail, 
  FileText, 
  CheckCircle2, 
  Copy, 
  Search, 
  AlertCircle, 
  ChevronDown, 
  Check, 
  Loader2,
  Sparkles,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { Tab, RadioGroup, Listbox, Transition, RadioGroupOption, RadioGroupLabel } from '@headlessui/react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';

const statusLabels = {
  // Orders
  NEW: 'Booking received',
  CONFIRMED: 'Pickup scheduled',
  PICKED_UP: 'Clothes received',
  RECEIVED_AT_STORE: 'Clothes received',
  PROCESSING: 'Being cleaned',
  READY: 'Ready',
  OUT_FOR_DELIVERY: 'On the way',
  DELIVERED: 'Completed',
  COLLECTED: 'Completed',
  CANCELLED: 'Cancelled',
  PENDING_QUOTE: 'Quote in progress',
  QUOTED: 'Quote sent',
  // Tickets
  PENDING: 'Received',
  IN_PROGRESS: 'In progress',
  WAITING_CUSTOMER: 'Waiting for you',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
};

const categoryOptions = [
  { id: 'DAMAGE', name: 'Damaged item' },
  { id: 'LOST_ITEM', name: 'Lost item' },
  { id: 'DELAY', name: 'Delay' },
  { id: 'QUALITY', name: 'Quality issue' },
  { id: 'BILLING', name: 'Billing issue' },
  { id: 'STAFF_BEHAVIOUR', name: 'Staff behaviour' },
  { id: 'OTHER', name: 'Other' },
];

const schema = z.object({
  type: z.enum(['ENQUIRY', 'COMPLAINT']),
  name: z.string().min(2, 'Name is required'),
  phone: z.string().regex(/^[6-9]\d{9}$/, '10-digit number starting with 6-9'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Max 1000 characters'),
  category: z.string().optional(),
  orderNumber: z.string().optional(),
  website: z.string().optional(), // honeypot
}).superRefine((data, ctx) => {
  if (data.type === 'COMPLAINT' && !data.category) {
    ctx.addIssue({
      path: ['category'],
      message: 'Category is required for complaints',
      code: z.ZodIssueCode.custom,
    });
  }
});

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Helpers for sanitising phone numbers
const cleanPhoneForWa = (num) => {
  if (!num) return '917900004333';
  const cleaned = num.replace(/\D/g, '');
  return cleaned.length === 10 ? `91${cleaned}` : cleaned;
};

const cleanPhoneForTel = (num) => {
  if (!num) return '+917900004333';
  return num.replace(/\s+/g, '');
};

export default function SupportBox({ compactMode = false, onScheduleClick }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const tabBodyRef = useRef(null);
  const iframeRef = useRef(null);
  const pointerInsideIframeRef = useRef(false);
  const isInView = useInView(sectionRef, { once: true, margin: "200px" });

  const [activeTab, setActiveTab] = useState(compactMode ? 'support' : 'book'); // 'book' or 'support'
  const [supportMode, setSupportMode] = useState('MESSAGE'); // 'MESSAGE' or 'TRACK'
  
  // Live Backend Contact Data State
  const [contactData, setContactData] = useState({
    primaryPhone: '79000 04333',
    whatsappNumber: '',
    supportEmail: 'Clezo.connect@gmail.com'
  });

  // Track Status State
  const [trackRef, setTrackRef] = useState('');
  const [trackPhone, setTrackPhone] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [trackResult, setTrackResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  // Message Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState(null); // { ticketNumber, type }

  // Fetch live contact information from backend API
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
        console.error("Failed to fetch contact details for SupportBox:", err);
      }
    };

    fetchContact();
  }, []);

  // Prevent QuickDryCleaning iframe autofocus from scrolling the card/tabs out of view
  useEffect(() => {
    const resetScroll = () => {
      if (cardRef.current) cardRef.current.scrollTop = 0;
      if (tabBodyRef.current) tabBodyRef.current.scrollTop = 0;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (document.activeElement?.tagName === 'IFRAME') {
          document.activeElement.blur();
          window.focus();
        }
      } else {
        resetScroll();
        if (!pointerInsideIframeRef.current && document.activeElement?.tagName === 'IFRAME') {
          document.activeElement.blur();
          window.focus();
        }
      }
    };

    const handleWindowBlur = () => {
      if (!pointerInsideIframeRef.current && document.activeElement === iframeRef.current) {
        const savedY = window.scrollY;
        requestAnimationFrame(() => {
          resetScroll();
          if (Math.abs(window.scrollY - savedY) > 10) {
            window.scrollTo({ top: savedY, behavior: 'instant' });
          }
          iframeRef.current?.blur();
          window.focus();
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      type: 'ENQUIRY',
      name: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
      category: '',
      orderNumber: '',
      website: '',
    }
  });

  const formType = watch('type');

  const onSubmitMessage = async (data) => {
    setIsSubmitting(true);
    try {
      const payload = { ...data };
      if (!payload.category) delete payload.category;
      if (!payload.orderNumber) delete payload.orderNumber;
      if (!payload.email) delete payload.email;
      if (!payload.website) delete payload.website;

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
      const res = await fetch(`${apiUrl}/support-tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (res.ok && json.ticketNumber) {
        setSuccessData({ ticketNumber: json.ticketNumber, type: data.type });
        reset();
      } else {
        toast.error("Failed to submit ticket. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    }
    setIsSubmitting(false);
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackRef || !trackPhone) return;
    setIsTracking(true);
    setTrackError('');
    setTrackResult(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
      const res = await fetch(`${apiUrl}/track?ref=${encodeURIComponent(trackRef)}&phone=${encodeURIComponent(trackPhone)}`);
      if (res.ok) {
        const data = await res.json();
        setTrackResult(data);
      } else {
        setTrackError("We couldn't find a match. Check the ticket or order number and phone.");
      }
    } catch (err) {
      setTrackError("Network error. Please try again.");
    }
    setIsTracking(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Ticket number copied!');
  };

  const displayPhone = contactData.primaryPhone || '79000 04333';
  const telNumber = cleanPhoneForTel(displayPhone);
  const waNumber = cleanPhoneForWa(contactData.whatsappNumber || displayPhone);
  const displayEmail = contactData.supportEmail || 'Clezo.connect@gmail.com';

  const inputClass = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-700 transition-all";
  const inputErrorClass = "border-red-400 focus:border-red-500 focus:ring-red-500/20";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2";

  const innerContent = (
    <div
      ref={cardRef}
      onScroll={(e) => {
        if (e.currentTarget.scrollTop !== 0) e.currentTarget.scrollTop = 0;
      }}
      className="bg-gradient-to-br from-white/95 via-[#f8fcff]/90 to-[#e0f2fe]/70 rounded-[2.5rem] shadow-xl overflow-clip border border-primary/20 flex flex-col h-full backdrop-blur-2xl"
    >
      
      {/* 1. Customer Convenience & Quick Actions Bar */}
      <div className="p-4 sm:p-6 bg-gradient-to-r from-primary/5 via-sky-50/70 to-secondary/5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        
        {/* Prominent Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          {/* Primary Action A: Schedule Pickup */}
          {(!compactMode || onScheduleClick) && (
            <button
              type="button"
              onClick={() => {
                if (compactMode && onScheduleClick) {
                  onScheduleClick();
                } else {
                  setActiveTab('book');
                }
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer ${
                activeTab === 'book'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_4px_15px_rgba(0,174,230,0.35)] scale-105'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-primary/30'
              }`}
            >
              <Truck size={15} />
              <span>Schedule Pickup</span>
            </button>
          )}

          {/* Action B: Call Us (Tel link with customer care number) */}
          <a
            href={`tel:${telNumber}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-primary/10 text-slate-700 hover:text-primary border border-slate-200 hover:border-primary/30 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
            title={`Call Clezo Customer Care at ${displayPhone}`}
          >
            <Phone size={14} className="text-primary" />
            <span>Call Us: <strong className="font-black text-slate-900">{displayPhone}</strong></span>
          </a>

          {/* Action C: WhatsApp Us (WhatsApp link with verified destination) */}
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Clezo, I am reaching out for garment care assistance.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
            title="Chat with Clezo on WhatsApp"
          >
            <MessageCircle size={14} className="text-emerald-600" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Action D: Functional Mailto Email Support */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <Mail size={14} className="text-secondary shrink-0" />
          <span className="hidden lg:inline text-slate-400">Email:</span>
          <a 
            href={`mailto:${displayEmail}`} 
            className="hover:text-primary transition-colors font-bold underline underline-offset-4 decoration-primary/40 truncate"
            title={`Email Clezo Support at ${displayEmail}`}
          >
            {displayEmail}
          </a>
        </div>
      </div>

      {/* 2. Main Section Tabs */}
      {!compactMode && (
        <div className="flex flex-col sm:flex-row border-b border-slate-200/80 bg-slate-50/50">
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 font-black text-xs sm:text-sm uppercase tracking-wider transition-all ${
              activeTab === 'book' 
                ? 'bg-white text-primary border-b-2 border-primary shadow-xs' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
            }`}
          >
            <Truck size={17} /> 
            <span>Schedule Pickup</span>
          </button>
          
          <button
            type="button"
            onClick={() => setActiveTab('support')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 font-black text-xs sm:text-sm uppercase tracking-wider transition-all ${
              activeTab === 'support' 
                ? 'bg-white text-primary border-b-2 border-primary shadow-xs' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
            }`}
          >
            <MessageSquare size={17} /> 
            <span>Service Query &amp; Support</span>
          </button>
        </div>
      )}

      {/* 3. Tab Contents Container */}
      <div
        ref={tabBodyRef}
        onScroll={(e) => {
          if (e.currentTarget.scrollTop !== 0) e.currentTarget.scrollTop = 0;
        }}
        className="bg-white/40 min-h-[620px] relative overflow-clip flex-grow flex flex-col"
      >
        
        {/* TAB 1: SCHEDULE PICKUP (Interactive Verified Online Scheduler) */}
        {!compactMode && (
          <motion.div
            initial={false}
            animate={{ opacity: activeTab === 'book' ? 1 : 0, y: activeTab === 'book' ? 0 : 10 }}
            transition={{ duration: 0.3 }}
            className={`absolute inset-0 w-full h-full min-h-[620px] p-4 sm:p-6 transition-all flex flex-col ${
              activeTab === 'book' ? 'z-10 pointer-events-auto' : 'z-0 pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Doorstep Convenience</span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">Direct Online Pickup Scheduler</h3>
              </div>
              <a
                href="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors"
                title="Open scheduler in a new tab"
              >
                <span>Direct portal</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div
              onMouseEnter={() => { pointerInsideIframeRef.current = true; }}
              onMouseLeave={() => { pointerInsideIframeRef.current = false; }}
              onTouchStart={() => { pointerInsideIframeRef.current = true; }}
              className="w-full flex-grow min-h-[550px] rounded-2xl overflow-clip border border-slate-200/80 bg-white shadow-xs"
            >
              {isInView ? (
                <iframe 
                  ref={iframeRef}
                  src="https://pickup-scheduler.quickdrycleaning.com/en/ClezoExpress/pickup" 
                  loading="lazy"
                  onLoad={() => {
                    if (!pointerInsideIframeRef.current) {
                      if (cardRef.current) cardRef.current.scrollTop = 0;
                      if (tabBodyRef.current) tabBodyRef.current.scrollTop = 0;
                      iframeRef.current?.blur();
                      window.focus();
                    }
                  }}
                  className="w-full h-full min-h-[550px] border-none bg-white"
                  title="Schedule Pickup with Clezo Express"
                />
              ) : (
                <div className="w-full h-full min-h-[550px] flex items-center justify-center bg-slate-50">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 2: SERVICE QUERY & SUPPORT (Send Message / Track Status) */}
        <motion.div
          initial={false}
          animate={{ opacity: activeTab === 'support' ? 1 : 0, y: activeTab === 'support' ? 0 : 10 }}
          transition={{ duration: 0.3 }}
          className={`relative w-full max-w-2xl mx-auto py-8 sm:py-10 px-4 sm:px-8 bg-transparent transition-all flex-grow ${
            activeTab === 'support' ? 'z-10 pointer-events-auto' : 'z-0 pointer-events-none absolute inset-0'
          }`}
        >
          {/* Support Mode Tabs: Send a Message vs Track Status */}
          {!successData && (
            <Tab.Group selectedIndex={supportMode === 'MESSAGE' ? 0 : 1} onChange={(index) => setSupportMode(index === 0 ? 'MESSAGE' : 'TRACK')}>
              <Tab.List className="flex space-x-1 rounded-full bg-slate-100 p-1 mb-8 max-w-md mx-auto border border-slate-200">
                <Tab
                  className={({ selected }) =>
                    classNames(
                      'w-full rounded-full py-2.5 text-xs sm:text-sm font-bold leading-5 transition-all outline-none relative select-none',
                      selected ? 'text-primary' : 'text-slate-500 hover:text-slate-700'
                    )
                  }
                >
                  {({ selected }) => (
                    <>
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Send size={15} /> 
                        <span>Send a Message</span>
                      </span>
                      {selected && (
                        <motion.div layoutId="pill" className="absolute inset-0 bg-white rounded-full shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                      )}
                    </>
                  )}
                </Tab>
                <Tab
                  className={({ selected }) =>
                    classNames(
                      'w-full rounded-full py-2.5 text-xs sm:text-sm font-bold leading-5 transition-all outline-none relative select-none',
                      selected ? 'text-primary' : 'text-slate-500 hover:text-slate-700'
                    )
                  }
                >
                  {({ selected }) => (
                    <>
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Search size={15} /> 
                        <span>Track Status</span>
                      </span>
                      {selected && (
                        <motion.div layoutId="pill" className="absolute inset-0 bg-white rounded-full shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                      )}
                    </>
                  )}
                </Tab>
              </Tab.List>
            </Tab.Group>
          )}

          <AnimatePresence mode="wait">
            
            {/* SUCCESS SCREEN */}
            {successData ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 shadow-sm"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">Message Received!</h3>
                <p className="text-slate-600 mb-6 text-sm max-w-md mx-auto">
                  {successData.type === 'COMPLAINT' 
                    ? "We're sorry for the inconvenience. Our support team will contact you within 24 hours." 
                    : "Thank you for reaching out. We will review your query and reply within one working day."}
                </p>
                
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-sm mx-auto mb-8 shadow-xs">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Ticket Reference</p>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl font-black text-primary font-mono tracking-wider">{successData.ticketNumber}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(successData.ticketNumber)} 
                      className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-primary transition-colors shadow-xs"
                      title="Copy ticket number"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    type="button"
                    onClick={() => { setTrackRef(successData.ticketNumber); setSuccessData(null); setSupportMode('TRACK'); }} 
                    className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-xs"
                  >
                    Track this ticket
                  </button>
                  <button 
                    type="button"
                    onClick={() => setSuccessData(null)} 
                    className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Send another query
                  </button>
                </div>
              </motion.div>
            ) : supportMode === 'MESSAGE' ? (
              /* SEND A MESSAGE MODE */
              <motion.form
                key="message-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit(onSubmitMessage)}
                className="space-y-6"
              >
                
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup value={field.value} onChange={field.onChange} className="grid grid-cols-2 gap-4">
                      {['ENQUIRY', 'COMPLAINT'].map((opt) => (
                        <RadioGroupOption
                          key={opt}
                          value={opt}
                          className={({ active, checked }) =>
                            `${active ? 'ring-2 ring-primary/50 ring-offset-2' : ''}
                             ${checked ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}
                              relative flex cursor-pointer rounded-xl border p-4 shadow-xs focus:outline-none transition-all`
                          }
                        >
                          {({ checked }) => (
                            <div className="flex w-full items-center justify-between">
                              <div className="flex items-center">
                                <div className="text-sm">
                                  <RadioGroupLabel as="p" className={`font-bold ${checked ? 'text-primary' : 'text-slate-900'}`}>
                                    {opt === 'ENQUIRY' ? 'General Service Enquiry' : 'Complaint'}
                                  </RadioGroupLabel>
                                </div>
                              </div>
                              {checked && (
                                <div className="shrink-0 text-primary">
                                  <CheckCircle2 className="h-5 w-5" />
                                </div>
                              )}
                            </div>
                          )}
                        </RadioGroupOption>
                      ))}
                    </RadioGroup>
                  )}
                />

                {/* Complaint specific fields */}
                <AnimatePresence>
                  {formType === 'COMPLAINT' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-50"
                    >
                      <div className="pb-2">
                        <label className={labelClass}>Category *</label>
                        <Controller
                          name="category"
                          control={control}
                          render={({ field }) => (
                            <Listbox value={field.value} onChange={field.onChange}>
                              <div className="relative mt-1">
                                <Listbox.Button className={`relative w-full cursor-default rounded-xl bg-slate-50 py-3 pl-4 pr-10 text-left border ${errors.category ? inputErrorClass : 'border-slate-200'} focus:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm`}>
                                  <span className={`block truncate ${!field.value ? 'text-slate-400' : 'text-slate-700'}`}>
                                    {field.value ? categoryOptions.find(c => c.id === field.value)?.name : 'Select a category'}
                                  </span>
                                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                    <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                                  </span>
                                </Listbox.Button>
                                <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
                                  <div className="absolute mt-1 w-full rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50 overflow-hidden">
                                    <Listbox.Options className="max-h-60 w-full overflow-y-auto overflow-x-hidden py-1 text-base focus:outline-none sm:text-sm">
                                      {categoryOptions.map((cat) => (
                                      <Listbox.Option
                                        key={cat.id}
                                        className={({ active }) => `relative cursor-default select-none py-2 pl-10 pr-4 ${active ? 'bg-primary/10 text-primary' : 'text-slate-900'}`}
                                        value={cat.id}
                                      >
                                        {({ selected }) => (
                                          <>
                                            <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>{cat.name}</span>
                                            {selected ? (
                                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                                                <Check className="h-4 w-4" aria-hidden="true" />
                                              </span>
                                            ) : null}
                                          </>
                                        )}
                                      </Listbox.Option>
                                    ))}
                                    </Listbox.Options>
                                  </div>
                                </Transition>
                              </div>
                            </Listbox>
                          )}
                        />
                        {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
                      </div>
                      <div className="pb-2">
                        <label className={labelClass}>Order Number (Optional)</label>
                        <div className="relative">
                          <input {...register('orderNumber')} type="text" className={classNames(inputClass, errors.orderNumber && inputErrorClass)} placeholder="e.g. CLZ-1042" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Your Name *</label>
                    <div className="relative">
                      <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input {...register('name')} type="text" className={classNames(inputClass, 'pl-10', errors.name && inputErrorClass)} placeholder="John Doe" />
                    </div>
                    {errors.name && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1">{errors.name.message}</motion.p>}
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <div className="relative flex">
                      <div className="flex items-center justify-center bg-slate-100 border border-slate-200 border-r-0 rounded-l-xl px-3 text-slate-500 font-bold text-sm">
                        +91
                      </div>
                      <input {...register('phone')} type="text" className={classNames(inputClass, 'rounded-l-none', errors.phone && inputErrorClass)} placeholder="9876543210" maxLength={10} />
                    </div>
                    {errors.phone && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1">{errors.phone.message}</motion.p>}
                  </div>
                </div>
                
                <div>
                  <label className={labelClass}>Email Address (Optional)</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input {...register('email')} type="email" className={classNames(inputClass, 'pl-10', errors.email && inputErrorClass)} placeholder="john@example.com" />
                  </div>
                  {errors.email && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1">{errors.email.message}</motion.p>}
                </div>

                <div>
                  <label className={labelClass}>Subject *</label>
                  <div className="relative">
                    <FileText size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input {...register('subject')} type="text" className={classNames(inputClass, 'pl-10', errors.subject && inputErrorClass)} placeholder="What is this regarding?" />
                  </div>
                  {errors.subject && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1">{errors.subject.message}</motion.p>}
                </div>

                <div>
                  <label className={labelClass}>Message *</label>
                  <textarea {...register('message')} className={classNames(inputClass, 'h-32 resize-none', errors.message && inputErrorClass)} placeholder="Please describe your garment care query or issue in detail..." />
                  {errors.message && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1">{errors.message.message}</motion.p>}
                </div>

                {/* Honeypot */}
                <div className="hidden">
                  <input {...register('website')} type="text" tabIndex="-1" autoComplete="off" />
                </div>

                <button disabled={isSubmitting} type="submit" className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-black text-xs uppercase tracking-widest rounded-xl hover:shadow-[0_8px_25px_rgba(0,174,230,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm">
                  {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Submitting...</> : <><Send size={18} /> {formType === 'COMPLAINT' ? 'Submit Complaint' : 'Send Enquiry'}</>}
                </button>
              </motion.form>
            ) : (
              /* TRACK STATUS MODE */
              <motion.div
                key="track-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="max-w-md mx-auto space-y-6"
              >
                <form onSubmit={handleTrack} className="space-y-5 bg-white/70 p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div>
                    <label className={labelClass}>Ticket or Order Number</label>
                    <input 
                      required 
                      value={trackRef} 
                      onChange={e => setTrackRef(e.target.value)} 
                      type="text" 
                      className={inputClass} 
                      placeholder="e.g. CLZ-T-1001 or CLZ-1042" 
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number used</label>
                    <div className="relative flex">
                      <div className="flex items-center justify-center bg-slate-100 border border-slate-200 border-r-0 rounded-l-xl px-3 text-slate-500 font-bold text-sm">
                        +91
                      </div>
                      <input 
                        required 
                        value={trackPhone} 
                        onChange={e => setTrackPhone(e.target.value)} 
                        type="text" 
                        className={classNames(inputClass, 'rounded-l-none')} 
                        placeholder="9876543210" 
                        maxLength={10} 
                      />
                    </div>
                  </div>
                  
                  <button disabled={isTracking} type="submit" className="w-full py-3.5 bg-slate-900 text-white font-extrabold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-xs">
                    {isTracking ? <><Loader2 size={18} className="animate-spin" /> Tracking...</> : <><Search size={18} /> Track Status</>}
                  </button>

                  <AnimatePresence>
                    {trackError && (
                      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-red-500 bg-red-50 p-3 rounded-xl border border-red-100 text-sm font-medium">
                        <AlertCircle size={16} className="mt-0.5 shrink-0" /> {trackError}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>

                <AnimatePresence>
                  {trackResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border-2 border-primary/20 rounded-2xl p-6 shadow-xl relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{trackResult.type === 'ticket' ? 'Support Ticket' : 'Laundry Order'}</span>
                          <h4 className="text-xl font-black text-slate-800 font-mono tracking-wide">{trackResult.number}</h4>
                        </div>
                        <span className="px-3 py-1 bg-primary/10 text-primary font-bold rounded-lg text-sm">
                          {statusLabels[trackResult.status] || trackResult.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium">Created On</span>
                          <span className="font-bold text-slate-800">{new Date(trackResult.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        </div>
                        {trackResult.type === 'order' && (
                          <>
                            <div className="flex justify-between border-b border-slate-100 pb-2 pt-2">
                              <span className="font-medium">Service Mode</span>
                              <span className="font-bold text-slate-800">{trackResult.mode === 'STORE_VISIT' ? 'Store Visit' : 'Pickup & Drop'}</span>
                            </div>
                            {trackResult.expectedReadyAt && (
                              <div className="flex justify-between pt-2">
                                <span className="font-medium">Expected Ready By</span>
                                <span className="font-bold text-primary">{new Date(trackResult.expectedReadyAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {trackResult.type === 'ticket' && trackResult.messages && trackResult.messages.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-slate-100 space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Conversation History</h5>
                          {trackResult.messages.map((msg, idx) => (
                            <div key={idx} className={`flex flex-col ${msg.isAdmin ? 'items-start' : 'items-end'}`}>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-slate-500">{msg.isAdmin ? 'Support Team' : 'You'}</span>
                                <span className="text-[10px] text-slate-400">{new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}</span>
                              </div>
                              <div className={`px-4 py-2.5 rounded-2xl text-sm max-w-[85%] ${msg.isAdmin ? 'bg-slate-100 text-slate-700 rounded-tl-sm' : 'bg-primary text-white rounded-tr-sm'}`}>
                                <p className="whitespace-pre-wrap">{msg.body}</p>
                                {msg.attachments && msg.attachments.length > 0 && (
                                  <div className="mt-2 flex gap-2">
                                    {msg.attachments.map((att, i) => (
                                      <a key={i} href={att} target="_blank" rel="noreferrer" className="text-xs underline opacity-80 hover:opacity-100">Attachment {i+1}</a>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </div>
  );

  if (compactMode) {
    return innerContent;
  }

  return (
    <section 
      ref={sectionRef} 
      className="py-24 relative bg-gradient-to-b from-transparent via-[#f0f9ff]/30 to-transparent overflow-hidden"
      aria-label="Clezo Support and Pickup Service"
    >
      <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        
        {/* Section Header: Customer-Centric Messaging */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest shadow-sm mb-4">
            <Sparkles size={13} className="text-secondary" />
            <span className="text-primary font-bold">CUSTOMER SUPPORT &amp; CONVENIENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight leading-[1.15]">
            We&apos;re Here to Make <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Garment Care Easier.
            </span>
          </h2>
          
          <p className="text-slate-600 font-medium text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From scheduling a pickup to finding the right garment-care service, the Clezo team is here to help you take the next step.
          </p>
        </div>

        {innerContent}
      </div>
    </section>
  );
}
