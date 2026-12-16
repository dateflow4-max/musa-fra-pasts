/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  X,
  CheckCircle,
  Phone,
  ShieldCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowUpRight,
  Check,
  Menu,
  MapPin,
  Clock,
  Navigation,
  ArrowRight,
  ArrowLeft,
  Home,
  Building2,
  Warehouse,
  Utensils,
  GraduationCap,
  Trees,
  Calendar,
  LocateFixed,
  Ruler,
  MessageCircle,
} from 'lucide-react';

// --- Business & Google Maps Configuration ---

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const BUSINESS_INFO = {
  name: 'Mwesige Fumigation And Cleaning Services',
  shortName: 'Mwesige Fumigation',
  category: 'Fumigation & Cleaners',
  address: 'Kawaala, Kampala',
  plusCode: '8HW3+68 Kampala',
  phoneDisplay: '0750 908312',
  phoneHref: 'tel:+256750908312',
  whatsappHref:
    'https://wa.me/256750908312?text=Hello%20Mwesige%20Fumigation%20And%20Cleaning%20Services%2C%20I%20would%20like%20to%20book%20a%20visit.',
  hours: 'Opens 9:00 AM · Rapid Dispatch',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mwesige+Fumigation+And+Cleaning+Services+8HW3%2B68+Kampala',
};

function MwesigeLogo({ className = 'w-7 h-7 sm:w-8 sm:h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mwesigeMarkGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#mwesigeMarkGrad)" />
      <rect x="6.5" y="6.5" width="51" height="51" rx="13.5" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.5" />
      <path
        d="M15 18H23L32 32.5L41 18H49V46H41.5V29.5L32 43.5L22.5 29.5V46H15V18Z"
        fill="#141619"
      />
      <path
        d="M32 12.5L33.4 15.8L36.7 17.2L33.4 18.6L32 21.9L30.6 18.6L27.3 17.2L30.6 15.8L32 12.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

// --- Generated Domain Image Assets ---

const IMAGES = {
  heroInspection: '/src/assets/images/hero_africa_technician_1797384107743.jpg',
  residentialControl: '/src/assets/images/service_residential_control_1797378650973.jpg',
  commercialFumigation: '/src/assets/images/commercial_africa_fumigation_1797384107771.jpg',
  termiteElimination: '/src/assets/images/termite_africa_inspection_1797384108103.jpg',
  bedbugThermal: '/src/assets/images/service_bedbug_thermal_1797378652097.jpg',
  rodentMosquito: '/src/assets/images/service_rodent_mosquito_1797378652594.jpg',
  reviewerOne: '/src/assets/images/reviewer_portrait_one_1797384108400.jpg',
  reviewerTwo: '/src/assets/images/reviewer_portrait_two_1797384108110.jpg',
  reviewerThree: '/src/assets/images/reviewer_portrait_three_1797384108718.jpg',
  cockroachChase: '/assets/aistudio/3_347aab48.PNG',
};

// --- Reusable Animation & UI Components ---

interface ScrollWordFadeProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  delayOffset?: number;
  stagger?: number;
}

export function ScrollWordFade({
  text,
  className = '',
  style,
  as = 'p',
  delayOffset = 0,
  stagger = 0.055,
}: ScrollWordFadeProps) {
  const words = text.split(' ');
  const Container = motion[as] as typeof motion.p;

  return (
    <Container
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 'some' }}
      style={style}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={{
            hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: {
                duration: 0.65,
                delay: delayOffset + Math.min(index, 22) * stagger,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          className="inline-block mr-[0.26em] last:mr-0 will-change-[opacity,transform,filter]"
        >
          {word}
        </motion.span>
      ))}
    </Container>
  );
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.65,
  x = 0,
  y = 26,
  className = '',
  as = 'div',
}: FadeInProps) {
  const Component = (motion as any)[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function BookVisitButton({
  onClick,
  label = 'Book a Visit',
  className = '',
}: {
  onClick?: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      animate={{
        backgroundPosition: ['0% 50%', '200% 50%'],
      }}
      transition={{
        duration: 3.2,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        backgroundImage:
          'linear-gradient(110deg, #F59E0B 0%, #FDE68A 32%, #F59E0B 55%, #D97706 78%, #F59E0B 100%)',
        backgroundSize: '200% 100%',
      }}
      className={`relative overflow-hidden rounded-full text-[#141619] font-semibold uppercase tracking-widest px-7 py-3 sm:px-9 sm:py-3.5 text-xs sm:text-sm shadow-lg shadow-amber-500/30 transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        animate={{ x: ['-120%', '220%'] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.1, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-20"
      />
      <span className="relative z-10">{label}</span>
    </motion.button>
  );
}

export function TreatmentButton({ onClick, className = '' }: { onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border border-white/30 text-white font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#F59E0B] hover:border-[#F59E0B] hover:text-[#141619] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${className}`}
    >
      Treatment Plan
    </button>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

function ResilientImage({ src, alt, className = '', loading = 'lazy' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1D2025] to-[#141619] flex flex-col items-center justify-center p-6 text-center">
        <ShieldCheck className="w-9 h-9 text-[#F59E0B] mb-2" />
        <span className="text-xs font-medium text-gray-300">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

// --- Modals ---

const CADENCE_OPTIONS = [
  { id: 'One-Time', title: 'One-Time', subtitle: 'Single Visit & Assessment', recommended: false },
  { id: 'Quarterly', title: 'Quarterly', subtitle: 'Seasonal Care Plan', recommended: true },
  { id: 'Enterprise', title: 'Commercial', subtitle: 'Full Building & Estate', recommended: false },
];

const BOOKING_SERVICES = [
  {
    id: 'Fumigation & Pest Control',
    title: 'Fumigation & Pest Control',
    subtitle: 'Cockroaches, ants, spiders & structural barriers.',
  },
  {
    id: 'Residential & Deep Cleaning',
    title: 'Residential & Deep Cleaning',
    subtitle: 'Sanitization, kitchens, sofas & thorough clean.',
  },
  {
    id: 'Termite Elimination',
    title: 'Termite Elimination',
    subtitle: 'Subterranean nests, timber framing & foundation shield.',
  },
  {
    id: 'Bed Bug Eradication',
    title: 'Bed Bug Eradication',
    subtitle: 'Discreet thermal & residual bedroom treatment.',
  },
  {
    id: 'Rodent & Mosquito Defense',
    title: 'Rodent & Mosquito Defense',
    subtitle: 'Rats, entry sealing & outdoor compound misting.',
  },
  {
    id: 'Commercial & Warehouse Sanitation',
    title: 'Commercial & Warehouse Sanitation',
    subtitle: 'Restaurants, offices, stores & audit compliance.',
  },
];

const PROPERTY_CATEGORIES = [
  { id: 'Residential Home', title: 'Residential Home', subtitle: 'House, villa, bungalow', icon: Home },
  { id: 'Estate / Apartments', title: 'Estate / Apartments', subtitle: 'Blocks & gated courts', icon: Building2 },
  { id: 'Commercial / Warehouse', title: 'Commercial / Warehouse', subtitle: 'Offices, stores, silos', icon: Warehouse },
  { id: 'Restaurant / Kitchen / Shop', title: 'Restaurant / Kitchen / Shop', subtitle: 'Food prep & retail spaces', icon: Utensils },
  { id: 'School / Hotel / Clinic', title: 'School / Hotel / Clinic', subtitle: 'Campuses, lodges, clinics', icon: GraduationCap },
  { id: 'Compound / Grounds', title: 'Compound / Grounds', subtitle: 'Yards, gardens & perimeter', icon: Trees },
];

const KAMPALA_DISTRICTS = [
  'Kawaala, Kampala',
  'Kampala Central',
  'Kololo, Kampala',
  'Ntinda, Kampala',
  'Bukoto, Kampala',
  'Muyenga, Kampala',
  'Lugogo, Kampala',
  'Nakawa, Kampala',
  'Makindye, Kampala',
  'Rubaga, Kampala',
  'Kawempe, Kampala',
  'Wakiso / Entebbe Rd',
  'Other Area in Uganda',
];

const SIZE_CHIPS = [
  'Small Home / 1–3 Rooms',
  'Full Residence / Compound',
  'Commercial Block / Warehouse',
  '1 – 5 Acres',
  'Not sure yet — assess on site',
];

function mapInitialServiceSelection(initialPest: string): string[] {
  switch (initialPest) {
    case 'Commercial Fumigation':
      return ['Commercial & Warehouse Sanitation'];
    case 'Termites':
      return ['Termite Elimination'];
    case 'Bed Bugs':
      return ['Bed Bug Eradication'];
    case 'Rodents & Mosquitoes':
      return ['Rodent & Mosquito Defense'];
    default:
      return ['Fumigation & Pest Control'];
  }
}

interface BookingModalProps {
  isOpen: boolean;
  initialPest?: string;
  onClose: () => void;
}

function BookingModal({ isOpen, initialPest = 'Residential Pest Control', onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [cadence, setCadence] = useState('Quarterly');
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    mapInitialServiceSelection(initialPest)
  );
  const [propertyCategory, setPropertyCategory] = useState('Residential Home');
  const [dateChoice, setDateChoice] = useState('As Soon As Possible');
  const [exactDate, setExactDate] = useState('');
  const [district, setDistrict] = useState('Kawaala, Kampala');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationMessage, setLocationMessage] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderRef, setOrderRef] = useState('MWS-482910');

  useEffect(() => {
    if (isOpen) {
      setSelectedServices(mapInitialServiceSelection(initialPest));
    }
  }, [initialPest, isOpen]);

  if (!isOpen) return null;

  const todayISO = new Date().toISOString().split('T')[0];
  const displayDate = exactDate || dateChoice;

  const goToStep = (nextStep: number) => {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const resetAll = () => {
    setStep(1);
    setDirection(1);
    setCadence('Quarterly');
    setSelectedServices(mapInitialServiceSelection(initialPest));
    setPropertyCategory('Residential Home');
    setDateChoice('As Soon As Possible');
    setExactDate('');
    setDistrict('Kawaala, Kampala');
    setGpsCoords(null);
    setDetectingLocation(false);
    setLocationMessage(null);
    setPhone('');
    setCustomerName('');
    setPropertySize('');
    setPhoneError(false);
    setOrderSubmitted(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetAll, 220);
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((item) => item !== serviceId) : [...prev, serviceId]
    );
  };

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationMessage('GPS not supported in this browser. Please select your area.');
      return;
    }
    setDetectingLocation(true);
    setLocationMessage(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setGpsCoords({ lat, lng });
        setDistrict(`Live GPS (${lat}, ${lng})`);
        setDetectingLocation(false);
        setLocationMessage('Live GPS coordinates pinned for dispatch.');
      },
      () => {
        setDetectingLocation(false);
        setLocationMessage('Location access blocked. Select your Kampala area below.');
      },
      { enableHighAccuracy: true, timeout: 9000 }
    );
  };

  const handlePhoneContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    goToStep(6);
  };

  const handleConfirmOrder = () => {
    const code = `MWS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
    setOrderSubmitted(true);
  };

  const gpsLink = gpsCoords ? `https://maps.google.com/?q=${gpsCoords.lat},${gpsCoords.lng}` : '';
  const whatsappMessageLines = [
    `Hello ${BUSINESS_INFO.name},`,
    `New Site Inspection Order (${orderRef}):`,
    `• Service(s): ${selectedServices.join(', ')}`,
    `• Property Category: ${propertyCategory}`,
    `• Inspection Plan: ${cadence}`,
    `• Preferred Date: ${displayDate}`,
    `• Location / Area: ${district}${gpsLink ? ` (${gpsLink})` : ''}`,
    `• Phone / WhatsApp: ${phone.trim()}`,
    customerName.trim() ? `• Name / Business: ${customerName.trim()}` : null,
    propertySize.trim() ? `• Property Size / Notes: ${propertySize.trim()}` : null,
  ].filter(Boolean);

  const whatsappOrderUrl = `https://wa.me/256750908312?text=${encodeURIComponent(
    whatsappMessageLines.join('\n')
  )}`;

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 18 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white text-[#141619] rounded-[28px] shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Top Progress Header */}
        {!orderSubmitted ? (
          <div className="px-6 sm:px-7 pt-6 pb-4 border-b border-gray-100 shrink-0">
            <div className="flex items-center justify-between gap-3 mb-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D97706]">
                <ShieldCheck size={16} />
                <span>Step {step} of 6</span>
              </div>
              <div className="flex items-center gap-2.5">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#141619] px-2.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Back</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close booking flow"
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-[#141619] transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#141619] via-[#D97706] to-[#F59E0B] rounded-full"
                initial={false}
                animate={{ width: `${(step / 6) * 100}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ) : (
          <div className="px-6 pt-5 flex justify-end shrink-0">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close confirmation"
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-[#141619] transition-colors cursor-pointer"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* Animated Step Body */}
        <div className="px-6 sm:px-7 py-5 sm:py-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait" custom={direction}>
            {orderSubmitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-center space-y-5 pb-2"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#25D366]" />
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-1">
                    Reference · {orderRef}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                    Inspection Order Ready
                  </h3>
                  <p className="text-sm text-gray-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
                    Your request is ready for our Kawaala, Kampala dispatch desk on WhatsApp.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-4 text-left text-xs sm:text-sm space-y-2.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500 shrink-0">Service(s)</span>
                    <span className="font-semibold text-[#141619] text-right">
                      {selectedServices.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500 shrink-0">Category</span>
                    <span className="font-semibold text-[#141619] text-right">{propertyCategory}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500 shrink-0">Date · Area</span>
                    <span className="font-semibold text-[#141619] text-right">
                      {displayDate} · {district}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500 shrink-0">Phone</span>
                    <span className="font-semibold text-[#141619] text-right tabular-nums">{phone}</span>
                  </div>
                  {propertySize.trim() && (
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500 shrink-0">Size / Notes</span>
                      <span className="font-semibold text-[#141619] text-right">{propertySize}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-[#141619] font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01]"
                  >
                    <MessageCircle size={18} />
                    <span>Open WhatsApp Order</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="px-6 py-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-[#141619] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    New Booking
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${step}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* STEP 1: INSPECTION CADENCE */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619] mb-1">
                        Book a site inspection.
                      </h3>
                      <p className="text-sm text-gray-500 font-medium">Choose Inspection Plan</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {CADENCE_OPTIONS.map((option) => {
                        const isSelected = cadence === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setCadence(option.id)}
                            className={`relative text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[116px] ${
                              isSelected
                                ? 'bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#141619] text-white border-[#F59E0B] shadow-lg scale-[1.01]'
                                : 'bg-[#F8FAFC] hover:bg-amber-50/60 text-[#141619] border-gray-200'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1.5">
                              <span className="font-bold text-base">{option.title}</span>
                              {option.recommended && (
                                <span
                                  className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                                    isSelected
                                      ? 'bg-[#141619] text-[#F59E0B]'
                                      : 'bg-[#F59E0B]/20 text-[#92400E]'
                                  }`}
                                >
                                  Popular
                                </span>
                              )}
                            </div>
                            <span
                              className={`text-xs leading-snug mt-3 ${
                                isSelected ? 'text-white/90' : 'text-gray-500'
                              }`}
                            >
                              {option.subtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="w-full py-4 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Start Inspection Booking</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 2: MULTI-SELECT SERVICE / PESTS */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                        Select what you need treated
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                        Tap one or more pests or cleaning services you want handled.
                      </p>
                    </div>

                    <div className="space-y-2.5 max-h-[48vh] overflow-y-auto pr-1">
                      {BOOKING_SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                              checked
                                ? 'bg-[#141619] text-white border-[#141619] shadow-md'
                                : 'bg-[#F8FAFC] hover:bg-gray-100 text-[#141619] border-gray-200'
                            }`}
                          >
                            <div>
                              <div className="font-bold text-sm sm:text-base">{service.title}</div>
                              <div className={`text-xs mt-0.5 ${checked ? 'text-gray-300' : 'text-gray-500'}`}>
                                {service.subtitle}
                              </div>
                            </div>
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                checked
                                  ? 'bg-[#F59E0B] text-[#141619]'
                                  : 'border border-gray-300 bg-white'
                              }`}
                            >
                              {checked && <Check size={14} strokeWidth={3} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={selectedServices.length === 0}
                      onClick={() => goToStep(3)}
                      className="w-full py-4 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] disabled:opacity-40 text-white hover:text-[#141619] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue ({selectedServices.length} selected)</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 3: PROPERTY CATEGORY */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                        Select property type
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                        Tap your property type to continue immediately.
                      </p>
                    </div>

                    <div className="space-y-2.5 max-h-[54vh] overflow-y-auto pr-1">
                      {PROPERTY_CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = propertyCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setPropertyCategory(cat.id);
                              goToStep(4);
                            }}
                            className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer group ${
                              isSelected
                                ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#141619] border-[#F59E0B] shadow-md'
                                : 'bg-[#F8FAFC] hover:bg-[#141619] hover:text-white hover:border-[#141619] text-[#141619] border-gray-200'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <span
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? 'bg-[#141619]/15 text-[#141619]'
                                    : 'bg-white border border-gray-200 text-[#141619] group-hover:bg-white/10 group-hover:text-[#F59E0B] group-hover:border-transparent'
                                }`}
                              >
                                <Icon size={18} />
                              </span>
                              <div>
                                <div className="font-bold text-sm sm:text-base">{cat.title}</div>
                                <div
                                  className={`text-xs ${
                                    isSelected
                                      ? 'text-[#141619]/80'
                                      : 'text-gray-500 group-hover:text-gray-300'
                                  }`}
                                >
                                  {cat.subtitle}
                                </div>
                              </div>
                            </div>
                            <ArrowRight
                              size={16}
                              className={`shrink-0 transition-transform group-hover:translate-x-1 ${
                                isSelected ? 'text-[#141619]' : 'text-gray-400 group-hover:text-white'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: DATE & DETECT MY LOCATION */}
                {step === 4 && (
                  <div className="space-y-5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                      Choose your inspection date
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {['As Soon As Possible', 'Tomorrow', 'In 3 Days'].map((preset) => {
                        const active = !exactDate && dateChoice === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setDateChoice(preset);
                              setExactDate('');
                            }}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#141619] text-white border-[#141619]'
                                : 'bg-white text-[#141619] border-gray-200 hover:border-[#141619]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 mb-2">
                        <Calendar size={14} className="text-[#D97706]" />
                        <span>Or select exact calendar date</span>
                      </label>
                      <input
                        type="date"
                        min={todayISO}
                        value={exactDate}
                        onChange={(e) => setExactDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-[#F8FAFC] text-[#141619] text-sm font-medium focus:outline-none focus:border-[#141619]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-600">
                          <MapPin size={14} className="text-[#D97706]" />
                          <span>District / Area</span>
                        </label>
                        <button
                          type="button"
                          onClick={handleDetectLocation}
                          disabled={detectingLocation}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:text-[#141619] transition-colors cursor-pointer disabled:opacity-60"
                        >
                          <LocateFixed size={13} className={detectingLocation ? 'animate-spin' : ''} />
                          <span>{detectingLocation ? 'Detecting GPS...' : 'Detect My Location'}</span>
                        </button>
                      </div>

                      <select
                        value={district}
                        onChange={(e) => {
                          setDistrict(e.target.value);
                          if (!e.target.value.startsWith('Live GPS')) {
                            setGpsCoords(null);
                          }
                        }}
                        className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 bg-[#F8FAFC] text-[#141619] text-sm font-medium focus:outline-none focus:border-[#141619]"
                      >
                        {gpsCoords && (
                          <option value={`Live GPS (${gpsCoords.lat}, ${gpsCoords.lng})`}>
                            Live GPS ({gpsCoords.lat}, {gpsCoords.lng})
                          </option>
                        )}
                        {KAMPALA_DISTRICTS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>

                      {locationMessage && (
                        <p className="text-xs font-medium text-[#D97706] mt-1.5">{locationMessage}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => goToStep(5)}
                      className="w-full py-4 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {/* STEP 5: PHONE NUMBER & NAME */}
                {step === 5 && (
                  <form onSubmit={handlePhoneContinue} className="space-y-5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                      Enter your phone number
                    </h3>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#141619] mb-2">
                        <Phone size={14} className="text-[#D97706]" />
                        <span>Phone / WhatsApp Number *</span>
                      </label>
                      <input
                        type="tel"
                        autoFocus
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setPhoneError(false);
                        }}
                        placeholder="+256 750 908312"
                        className={`w-full px-4 py-3.5 rounded-2xl border text-base font-medium bg-white text-[#141619] placeholder:text-gray-400 focus:outline-none transition-colors ${
                          phoneError
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-gray-300 focus:border-[#141619]'
                        }`}
                      />
                      {phoneError && (
                        <p className="text-xs text-red-600 mt-1">Please enter your phone or WhatsApp number.</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141619] mb-2">
                        Your Name or Business (Optional)
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Grace Namukasa"
                        className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 bg-[#F8FAFC] text-sm font-medium text-[#141619] placeholder:text-gray-400 focus:outline-none focus:border-[#141619]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}

                {/* STEP 6: PROPERTY SIZE / CONTEXT + CONFIRM ON WHATSAPP */}
                {step === 6 && (
                  <div className="space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141619]">
                      Property size &amp; details
                    </h3>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#141619] mb-2">
                        <Ruler size={14} className="text-[#D97706]" />
                        <span>Estimated Size or Extra Context (Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={propertySize}
                        onChange={(e) => setPropertySize(e.target.value)}
                        placeholder="e.g. 4 bedrooms, kitchen & compound, or 5 acres"
                        className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white text-sm font-medium text-[#141619] placeholder:text-gray-400 focus:outline-none focus:border-[#141619]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {SIZE_CHIPS.map((chip) => {
                        const active = propertySize === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setPropertySize(chip)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#141619] text-white border-[#141619]'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-[#141619]'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>

                    {/* Order Summary Box */}
                    <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-4 text-xs sm:text-sm space-y-2">
                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500 shrink-0">Service(s)</span>
                        <span className="font-bold text-[#141619] text-right truncate">
                          {selectedServices.join(', ')}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500 shrink-0">Category</span>
                        <span className="font-bold text-[#141619] text-right">{propertyCategory}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500 shrink-0">Date · District</span>
                        <span className="font-bold text-[#141619] text-right">
                          {displayDate} · {district}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleConfirmOrder}
                      className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-[#141619] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    >
                      <MessageCircle size={18} />
                      <span>Confirm Site Inspection on WhatsApp</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

interface ProjectModalProps {
  project: {
    title: string;
    description: string;
    images: string[];
  } | null;
  onClose: () => void;
  onBook: () => void;
}

function ProjectModal({ project, onClose, onBook }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        className="relative w-full max-w-4xl p-6 sm:p-10 bg-[#1D2025] border border-white/15 rounded-[32px] text-white my-auto max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close treatment details"
          className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white cursor-pointer z-10"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mb-4 pr-12">
          {project.title}
        </h2>

        <p className="text-base sm:text-lg text-gray-300 font-light mb-8 leading-relaxed">
          {project.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {project.images.map((img, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-white/10 h-56 sm:h-72 bg-[#141619]">
              <ResilientImage
                src={img}
                alt={`${project.title} view ${idx + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-gray-300">
            <ShieldCheck size={18} className="text-[#F59E0B]" />
            <span>Pet & Child Safe Formula · 100% Satisfaction Guarantee</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full border border-white/20 text-white font-medium uppercase tracking-wider text-xs hover:bg-white/10 transition-colors cursor-pointer min-h-[44px]"
            >
              Close
            </button>
            <BookVisitButton
              onClick={() => {
                onClose();
                onBook();
              }}
              className="px-6 py-3 text-xs"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface RateUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: {
    name: string;
    location: string;
    service: string;
    quote: string;
    rating: number;
  }) => void;
}

function RateUsModal({ isOpen, onClose, onSubmitReview }: RateUsModalProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [quote, setQuote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const activeStars = hoveredRating || rating;

  const handleStarSelect = (starValue: number) => {
    setRating(starValue);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalRating = rating || 5;
    onSubmitReview({
      name: 'Verified Neighbor',
      location: 'Kampala',
      service: `${finalRating}-Star Google Feedback`,
      quote:
        quote.trim() ||
        'Prompt arrival, spotless work, and completely safe around our family and pets.',
      rating: finalRating,
    });
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setRating(0);
    setHoveredRating(0);
    setQuote('');
    onClose();
  };

  return (
    <div
      onClick={handleResetAndClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 18 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md p-6 sm:p-7 bg-white text-[#141619] border border-gray-200 rounded-[28px] shadow-2xl"
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close rating dialog"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600 cursor-pointer"
        >
          <X size={17} />
        </button>

        {submitted ? (
          <div className="py-4 text-center flex flex-col items-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-[#D97706]" />
            </div>
            <h3 className="text-xl font-bold text-[#141619]">Thank you for rating us!</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Share your feedback directly on Google to help other Kampala families find us.
            </p>
            <div className="w-full flex items-center gap-2.5 pt-1">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] text-xs font-bold transition-colors"
              >
                <span>Open Google</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-[#141619] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 pr-10">
              <div className="w-11 h-11 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#141619] leading-tight">Rate Us</h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  How is your experience with {BUSINESS_INFO.shortName}?
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-[#F8FAFC] border border-gray-100">
              {[1, 2, 3, 4, 5].map((starValue) => (
                <button
                  key={starValue}
                  type="button"
                  onMouseEnter={() => setHoveredRating(starValue)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => handleStarSelect(starValue)}
                  aria-label={`Rate ${starValue} out of 5 stars`}
                  className="p-1 transition-transform duration-150 hover:scale-115 active:scale-95 cursor-pointer"
                >
                  <Star
                    size={28}
                    className={
                      starValue <= activeStars
                        ? 'text-[#F59E0B] fill-[#F59E0B]'
                        : 'text-gray-300'
                    }
                  />
                </button>
              ))}
            </div>

            <AnimatePresence>
              {rating > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <textarea
                    rows={2}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share a quick note about our team (optional)"
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-gray-200 rounded-xl text-sm text-[#141619] placeholder:text-gray-400 focus:outline-none focus:border-[#141619] resize-none"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-2.5 pt-1">
              {rating > 0 ? (
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Submit {rating}-Star Rating</span>
                </button>
              ) : (
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#141619] hover:bg-[#23272c] text-white text-sm font-bold transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <span>Rate Us</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-sm font-semibold text-[#141619] transition-colors cursor-pointer"
              >
                Later
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}

// --- Data ---

interface MarqueeItem {
  src: string;
  label: string;
  imgClassName?: string;
}

const marqueeRow1: MarqueeItem[] = [
  { src: IMAGES.heroInspection, label: 'Perimeter Inspection' },
  {
    src: IMAGES.cockroachChase,
    label: 'Rapid Roach Elimination',
    imgClassName: 'object-bottom scale-105',
  },
  { src: IMAGES.residentialControl, label: 'Family & Pet Safe Living' },
  { src: IMAGES.commercialFumigation, label: 'Commercial Compliance' },
  { src: IMAGES.termiteElimination, label: 'Thermal Termite Scan' },
  { src: IMAGES.bedbugThermal, label: 'Sanitized Hospitality' },
  { src: IMAGES.rodentMosquito, label: 'Outdoor Barrier Defense' },
];

const marqueeRow2: MarqueeItem[] = [
  { src: IMAGES.termiteElimination, label: 'Structural Timber Protection' },
  { src: IMAGES.bedbugThermal, label: 'Zero-Odor Thermal Treatment' },
  { src: IMAGES.rodentMosquito, label: 'Yard & Patio Defense' },
  { src: IMAGES.heroInspection, label: 'Same-Day Local Dispatch' },
  { src: IMAGES.commercialFumigation, label: 'Warehouse & Kitchen Audits' },
  { src: IMAGES.residentialControl, label: '100% Home Relief' },
];

const servicesData = [
  {
    number: '01',
    title: 'Residential Fumigation & Cleaning',
    description:
      'Complete indoor fumigation and deep household cleaning safe for children, pets, and everyday living spaces.',
    image: IMAGES.residentialControl,
    imageAlt: 'Bright family living room with dog resting safely after eco-friendly residential pest treatment',
    highlights: [
      'Non-toxic botanical and low-impact perimeter barriers',
      'Targets ants, cockroaches, spiders, and household pests',
      'Thorough post-treatment sanitization & safe re-entry',
    ],
    bookingKey: 'Residential Pest Control',
  },
  {
    number: '02',
    title: 'Commercial Fumigation & Sanitation',
    description:
      'Licensed structural fumigation and deep cleaning for restaurants, offices, food facilities, and Kampala warehouses.',
    image: IMAGES.commercialFumigation,
    imageAlt: 'Certified technician inspecting stainless steel commercial facility compliance',
    highlights: [
      'Full health-department and food-safety audit documentation',
      'Flexible scheduling to prevent business downtime',
      'Targeted warehouse, grain, and kitchen sanitation',
    ],
    bookingKey: 'Commercial Fumigation',
  },
  {
    number: '03',
    title: 'Termite Elimination',
    description:
      'Thermal moisture detection and targeted barrier treatments that stop structural timber damage early.',
    image: IMAGES.termiteElimination,
    imageAlt: 'Technician scanning wooden framing and concrete foundation with thermal moisture meter',
    highlights: [
      'Infrared moisture and acoustic nest detection',
      'Subterranean liquid barrier and colony bait systems',
      'Backed by a transferable structural protection warranty',
    ],
    bookingKey: 'Termites',
  },
  {
    number: '04',
    title: 'Bed Bug Eradication',
    description:
      'Discrete same-day thermal and residual treatments eliminating bed bugs across every life stage.',
    image: IMAGES.bedbugThermal,
    imageAlt: 'Clean sunlit hotel bedroom with fresh linens after thermal bed bug eradication',
    highlights: [
      'Single-visit thermal heat remediation options',
      'Unmarked service vehicles available for total discretion',
      'Follow-up visual and thermal clearance verification',
    ],
    bookingKey: 'Bed Bugs',
  },
  {
    number: '05',
    title: 'Rodent & Mosquito Defense',
    description:
      'Entry-point sealing, humane exclusion, and outdoor compound treatments to reclaim your property.',
    image: IMAGES.rodentMosquito,
    imageAlt: 'Manicured backyard patio and garden protected from mosquitoes and rodents at dusk',
    highlights: [
      'Steel-mesh foundation and roof entry exclusion',
      'Pollinator-conscious compound mosquito misting',
      'Seasonal monitoring for year-round outdoor comfort',
    ],
    bookingKey: 'Rodents & Mosquitoes',
  },
];

const projectsData = [
  {
    id: '01',
    title: 'Kololo Residence Termite Shield',
    description:
      'Full thermal perimeter scan and sub-slab liquid barrier protecting a spacious family residence in Kampala from active subterranean termites with zero indoor disruption.',
    images: [IMAGES.heroInspection, IMAGES.termiteElimination, IMAGES.residentialControl],
  },
  {
    id: '02',
    title: 'Kampala Food Facility Sanitation',
    description:
      'Zero-downtime overnight fumigation, deep industrial cleaning, and entry-point sealing across a busy food-grade warehouse, achieving 100% compliance.',
    images: [IMAGES.commercialFumigation, IMAGES.heroInspection, IMAGES.rodentMosquito],
  },
  {
    id: '03',
    title: 'Ntinda Boutique Hotel Clear',
    description:
      'Rapid thermal bed bug eradication and preventative perimeter barrier completed within 24 hours, restoring rooms to guest-ready condition immediately.',
    images: [IMAGES.bedbugThermal, IMAGES.residentialControl, IMAGES.termiteElimination],
  },
];

const reviewsData = [
  {
    id: 1,
    name: 'Amina Nakato',
    location: 'Kawaala, Kampala',
    service: 'Termite Shield',
    avatar: IMAGES.reviewerOne,
    quote:
      'Spotted winged termites near our veranda with two kids and a dog at home. Mwesige arrived promptly and cleared the colony safely.',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'David Ssemakula',
    location: 'Ntinda Bistro',
    service: 'Commercial Fumigation',
    avatar: IMAGES.reviewerTwo,
    quote:
      'Punctual, spotless, and thorough. Handled our kitchen fumigation and deep cleaning after hours, leaving zero odor by morning prep.',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Grace Namukasa',
    location: 'Kololo Residence',
    service: 'Rodent & Yard Defense',
    avatar: IMAGES.reviewerThree,
    quote:
      'They actually sealed the entry points instead of just leaving traps. Months later, our home and compound stay completely pest-free.',
    date: '3 weeks ago',
  },
  {
    id: 4,
    name: 'Samuel Kiggundu',
    location: 'Bukoto Apartments',
    service: 'Bed Bug Thermal',
    avatar: IMAGES.reviewerTwo,
    quote:
      'Fast, discreet, and upfront pricing. One afternoon treatment and deep clean restored our guest suite with verified clearance.',
    date: '1 month ago',
  },
  {
    id: 5,
    name: 'Zainab Nansubuga',
    location: 'Muyenga Home',
    service: 'Residential Cleaning',
    avatar: IMAGES.reviewerOne,
    quote:
      'Zero harsh fumes around our nursery and kitchen. The technician explained every step clearly and ants have not returned since.',
    date: '5 days ago',
  },
  {
    id: 6,
    name: 'Ronald Kato',
    location: 'Lugogo Logistics',
    service: 'Warehouse Fumigation',
    avatar: IMAGES.reviewerThree,
    quote:
      'Completed our storage fumigation ahead of schedule with full health compliance paperwork delivered the same evening.',
    date: '2 months ago',
  },
];

// --- Main App Component ---

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [reviews, setReviews] = useState(reviewsData);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState('Residential Pest Control');
  const [activeProject, setActiveProject] = useState<{
    title: string;
    description: string;
    images: string[];
  } | null>(null);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleAddReview = (newReview: {
    name: string;
    location: string;
    service: string;
    quote: string;
    rating: number;
  }) => {
    setReviews((prev) => [
      {
        id: Date.now(),
        name: newReview.name,
        location: newReview.location,
        service: newReview.service,
        avatar: IMAGES.reviewerOne,
        quote: newReview.quote,
        date: 'Just now',
      },
      ...prev,
    ]);
  };

  const openBookingWithService = (serviceName = 'Residential Pest Control') => {
    setMobileMenuOpen(false);
    setSelectedServiceForBooking(serviceName);
    setIsBookingOpen(true);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#141619] text-gray-100 font-['Kanit',sans-serif] selection:bg-[#F59E0B] selection:text-[#141619] overflow-x-clip relative">
      {/* Tier 1/2 Google Maps Demo Key Quota Banner */}
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        initialPest={selectedServiceForBooking}
        onClose={() => setIsBookingOpen(false)}
      />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBook={() => openBookingWithService()}
      />
      <RateUsModal
        isOpen={isRateModalOpen}
        onClose={() => setIsRateModalOpen(false)}
        onSubmitReview={handleAddReview}
      />

      {/* Floating Bottom-Left WhatsApp Bubble (Icon Only) & Bottom-Right Small White Google Rate Us Button */}
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us"
        title="WhatsApp Us"
        className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#22c35e] text-white shadow-lg shadow-black/30 flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.647 1.787 6.667L2.56 29.333l6.827-1.787a13.28 13.28 0 0 0 6.617 1.76c7.363 0 13.333-5.97 13.333-13.302 0-7.364-5.97-13.337-13.333-13.337zm7.768 18.856c-.325.915-1.91 1.755-2.64 1.861-.674.098-1.525.14-2.461-.157-.568-.18-1.298-.42-2.235-.825-3.93-1.698-6.497-5.654-6.693-5.914-.195-.26-1.595-2.121-1.595-4.047 0-1.926 1.009-2.874 1.367-3.266.358-.391.78-.489 1.04-.489.26 0 .52.002.748.014.24.012.562-.091.879.671.325.783 1.107 2.707 1.205 2.903.098.195.163.423.033.683-.13.26-.195.423-.39.651-.195.228-.411.51-.586.684-.195.195-.398.407-.171.798.228.391 1.012 1.67 2.172 2.704 1.491 1.33 2.748 1.742 3.139 1.937.39.195.618.163.846-.098.228-.26.976-1.14 1.236-1.531.26-.391.52-.326.878-.195.358.13 2.279 1.075 2.669 1.27.391.195.651.293.749.456.097.163.097.945-.228 1.86z" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => setIsRateModalOpen(true)}
        aria-label="Rate Us on Google"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white hover:bg-gray-50 text-[#141619] border border-gray-200 shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 active:scale-95 text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
        </svg>
        <span>Rate Us</span>
        <Star size={12} className="text-[#FBBC05] fill-[#FBBC05] shrink-0" />
      </button>

      {/* Sticky Top Emergency Dispatch Banner */}
      <div className="sticky top-0 z-40 w-full bg-[#1D2025]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-2 flex items-center justify-between sm:justify-center gap-3 sm:gap-6 text-xs">
        <div className="flex items-center gap-2 text-white font-medium tracking-wide whitespace-nowrap">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
          </span>
          <span className="sm:hidden">Kawaala · Urgent Dispatch</span>
          <span className="hidden sm:inline">Urgent Infestation &amp; Cleaning Dispatch · Kawaala, Kampala</span>
        </div>

        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center gap-1.5 font-semibold text-[#F59E0B] hover:text-[#FBBF24] transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone size={13} className="shrink-0" />
          <span>{BUSINESS_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* 1. HERO SECTION */}
      <section id="hero" className="min-h-[600px] h-[calc(100vh-37px)] w-full flex flex-col justify-between overflow-hidden relative">
        {/* Background Image + Video Loop */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={IMAGES.heroInspection}
            alt="Mwesige Fumigation technician conducting residential perimeter inspection in Kampala"
            className="w-full h-full object-cover opacity-35"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={IMAGES.heroInspection}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            <source src="https://videos.pexels.com/video-files/4098319/4098319-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#141619]/90 via-[#141619]/50 to-[#141619]" />
        </div>

        {/* Clean Responsive Header (Desktop 3-zone + Mobile Drawer Trigger) */}
        <FadeIn
          delay={0}
          y={-16}
          as="header"
          className="flex items-center justify-between gap-4 sm:gap-8 px-5 sm:px-8 md:px-10 pt-5 md:pt-7 w-full z-30 relative"
        >
          <a
            href="#hero"
            className="text-base sm:text-xl font-bold uppercase tracking-wider text-white hover:opacity-85 transition-opacity flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <MwesigeLogo className="w-8 h-8 sm:w-9 sm:h-9" />
            <span className="sm:hidden">Mwesige</span>
            <span className="hidden sm:inline">{BUSINESS_INFO.shortName}</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-base lg:text-lg font-medium uppercase tracking-wider text-gray-200">
            <button onClick={() => scrollToSection('safety')} className="hover:text-[#F59E0B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0">
              Safety
            </button>
            <button onClick={() => scrollToSection('services')} className="hover:text-[#F59E0B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0">
              Services
            </button>
            <button onClick={() => scrollToSection('treatments')} className="hover:text-[#F59E0B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0">
              Treatments
            </button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-[#F59E0B] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0">
              Reviews
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scrollToSection('location')}
              className="hidden md:inline-flex items-center text-sm lg:text-base font-medium uppercase tracking-wider text-[#F59E0B] hover:text-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Location
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 rounded-full border border-white/20 bg-[#1D2025]/80 flex items-center justify-center text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </FadeIn>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-20 inset-x-4 z-40 bg-[#1D2025] border border-white/15 rounded-2xl p-5 shadow-2xl flex flex-col gap-2"
            >
              <button
                onClick={() => scrollToSection('safety')}
                className="w-full text-left py-3 px-4 rounded-xl text-base font-medium uppercase tracking-wider text-white hover:bg-white/5 cursor-pointer"
              >
                Safety
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="w-full text-left py-3 px-4 rounded-xl text-base font-medium uppercase tracking-wider text-white hover:bg-white/5 cursor-pointer"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('treatments')}
                className="w-full text-left py-3 px-4 rounded-xl text-base font-medium uppercase tracking-wider text-white hover:bg-white/5 cursor-pointer"
              >
                Treatments
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="w-full text-left py-3 px-4 rounded-xl text-base font-medium uppercase tracking-wider text-white hover:bg-white/5 cursor-pointer"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="w-full text-left py-3 px-4 rounded-xl text-base font-medium uppercase tracking-wider text-white hover:bg-white/5 cursor-pointer"
              >
                Location
              </button>
              <div className="pt-3 mt-1 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 py-3 rounded-full border border-white/20 text-white text-sm font-medium uppercase tracking-wider"
                >
                  <Phone size={16} className="text-[#F59E0B]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <BookVisitButton onClick={() => openBookingWithService()} className="w-full text-center" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Headline with Word-by-Word Fade Animation */}
        <div className="w-full px-5 sm:px-8 text-center z-10 my-auto">
          <div className="max-w-4xl mx-auto">
            <ScrollWordFade
              as="h1"
              text="Pest-Free Homes, Guaranteed Today"
              className="text-white font-extrabold uppercase tracking-tight leading-[0.98] select-none text-balance"
              style={{ fontSize: 'clamp(2.25rem, 5.4vw, 4.9rem)' }}
            />
          </div>
        </div>

        {/* Bottom Bar — extra bottom spacing so floating corner buttons never overlap Book a Visit */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end px-5 sm:px-8 md:px-10 pb-20 sm:pb-22 md:pb-24 z-20 w-full gap-5 pointer-events-auto">
          <div className="max-w-[360px]">
            <ScrollWordFade
              as="p"
              delayOffset={0.18}
              text="Targeted, family-safe fumigation, pest control, and deep cleaning across Kawaala & Kampala."
              className="text-gray-200 font-light tracking-wide leading-relaxed text-sm sm:text-base"
            />
          </div>

          <FadeIn delay={0.35} y={18} className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden lg:flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 hover:border-[#F59E0B] text-white font-medium uppercase tracking-wider text-xs transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Phone size={15} className="text-[#F59E0B]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <BookVisitButton onClick={() => openBookingWithService()} className="w-full sm:w-auto text-center" />
          </FadeIn>
        </div>
      </section>

      {/* 2. MARQUEE SECTION */}
      <MarqueeSection />

      {/* 3. SAFE BY DESIGN SECTION */}
      <SafetySection onBookClick={() => openBookingWithService()} />

      {/* 4. SERVICES SECTION (White Canvas + Hover Preview / Tap Toggle Only) */}
      <ServicesSection onBookService={(serviceKey) => openBookingWithService(serviceKey)} />

      {/* 5. TREATMENTS SECTION (Sticky Stacking Cards on Charcoal) */}
      <TreatmentsSection onOpenProject={(proj) => setActiveProject(proj)} />

      {/* 6. COMPACT MULTI-CARD REVIEWS SLIDER (White Canvas) */}
      <ReviewsSection reviews={reviews} onBookClick={() => openBookingWithService()} />

      {/* 7. LIVE GOOGLE MAPS LOCATION & DISPATCH SECTION */}
      <LocationSection onBookClick={() => openBookingWithService()} />

      {/* COMPACT FOOTER */}
      <footer className="bg-[#141619] border-t border-white/10 px-5 sm:px-8 md:px-10 pt-10 pb-24 text-gray-400 text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-white font-semibold uppercase tracking-wider text-center sm:text-left">
            <MwesigeLogo className="w-7 h-7" />
            <span>{BUSINESS_INFO.name}</span>
          </div>
          <p className="text-center">
            {BUSINESS_INFO.address} ({BUSINESS_INFO.plusCode}) · {BUSINESS_INFO.phoneDisplay}
          </p>
          <button
            onClick={() => openBookingWithService()}
            className="text-[#F59E0B] hover:text-[#FBBF24] uppercase tracking-wider font-medium cursor-pointer"
          >
            Schedule Inspection →
          </button>
        </div>
      </footer>
    </div>
  );
}

// --- Marquee Section Component ---

function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const progress = (window.scrollY - sectionTop + window.innerHeight) * 0.25;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const row1 = [...marqueeRow1, ...marqueeRow1, ...marqueeRow1];
  const row2 = [...marqueeRow2, ...marqueeRow2, ...marqueeRow2];

  return (
    <section ref={sectionRef} className="bg-[#141619] pt-16 sm:pt-24 pb-10 overflow-hidden relative">
      {/* Row 1: moves RIGHT */}
      <div
        className="flex gap-3 mb-3 w-max will-change-transform"
        style={{ transform: `translateX(${scrollProgress - 240}px)` }}
      >
        {row1.map((item, index) => (
          <div
            key={`r1-${index}`}
            className="w-[260px] sm:w-[380px] h-[175px] sm:h-[240px] rounded-2xl overflow-hidden shrink-0 bg-[#1D2025] relative group"
          >
            <ResilientImage
              src={item.src}
              alt={item.label}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${item.imgClassName || ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-4 text-[11px] sm:text-xs uppercase tracking-widest text-white/95 font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Row 2: moves LEFT */}
      <div
        className="flex gap-3 w-max will-change-transform"
        style={{ transform: `translateX(${-(scrollProgress - 240)}px)` }}
      >
        {row2.map((item, index) => (
          <div
            key={`r2-${index}`}
            className="w-[260px] sm:w-[380px] h-[175px] sm:h-[240px] rounded-2xl overflow-hidden shrink-0 bg-[#1D2025] relative group"
          >
            <ResilientImage
              src={item.src}
              alt={item.label}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${item.imgClassName || ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-4 text-[11px] sm:text-xs uppercase tracking-widest text-white/95 font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- Safe By Design Section ---

function SafetySection({ onBookClick }: { onBookClick: () => void }) {
  const safetyText =
    'Every treatment uses targeted, low-impact formulations engineered to eliminate pests completely while remaining safe for children, pets, and food preparation areas once dry.';

  return (
    <section
      id="safety"
      className="min-h-[85vh] relative flex flex-col items-center justify-center px-5 sm:px-8 xl:px-60 py-24 sm:py-32 overflow-hidden bg-[#141619]"
    >
      {/* Decorative 3D Corner Models — strictly in outer xl margins with zero overlap */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 0.9, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="hidden xl:block absolute top-14 left-10 w-32 2xl:w-40 pointer-events-none select-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 0.9, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="hidden xl:block absolute bottom-14 left-12 w-28 2xl:w-36 pointer-events-none select-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 70 }}
        whileInView={{ opacity: 0.9, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="hidden xl:block absolute top-14 right-10 w-32 2xl:w-40 pointer-events-none select-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 70 }}
        whileInView={{ opacity: 0.9, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="hidden xl:block absolute bottom-14 right-12 w-32 2xl:w-40 pointer-events-none select-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Safe Centered Content Corridor */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto w-full">
        <ScrollWordFade
          as="h2"
          text="Safe By Design"
          className="text-white font-black uppercase leading-none tracking-tight select-none mb-7 text-balance"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 4.75rem)' }}
        />

        <div className="max-w-xl mb-12">
          <ScrollWordFade
            as="p"
            text={safetyText}
            delayOffset={0.08}
            stagger={0.04}
            className="text-gray-200 font-normal leading-relaxed justify-center"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
          />
        </div>

        {/* Clean 3-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full mb-12">
          <FadeIn delay={0.1} y={22}>
            <div className="p-6 bg-[#1D2025] border border-white/10 rounded-2xl text-left h-full">
              <span className="text-[#F59E0B] font-bold text-sm tabular-nums block mb-2.5">01.</span>
              <ScrollWordFade
                as="h3"
                text="Inspect"
                className="text-white font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Locate active nesting sites, structural moisture, and hidden entry points."
                delayOffset={0.08}
                stagger={0.04}
                className="text-sm text-gray-300 font-light leading-relaxed"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2} y={22}>
            <div className="p-6 bg-[#1D2025] border border-white/10 rounded-2xl text-left h-full">
              <span className="text-[#F59E0B] font-bold text-sm tabular-nums block mb-2.5">02.</span>
              <ScrollWordFade
                as="h3"
                text="Treat"
                className="text-white font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Apply targeted, odor-free formulations safe around family and pets."
                delayOffset={0.08}
                stagger={0.04}
                className="text-sm text-gray-300 font-light leading-relaxed"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.3} y={22}>
            <div className="p-6 bg-[#1D2025] border border-white/10 rounded-2xl text-left h-full">
              <span className="text-[#F59E0B] font-bold text-sm tabular-nums block mb-2.5">03.</span>
              <ScrollWordFade
                as="h3"
                text="Protect"
                className="text-white font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Seal perimeter access and build a lasting barrier against re-entry."
                delayOffset={0.08}
                stagger={0.04}
                className="text-sm text-gray-300 font-light leading-relaxed"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.35} y={18}>
          <BookVisitButton onClick={onBookClick} />
        </FadeIn>
      </div>
    </section>
  );
}

// --- Services Section Component (Hidden Until Hover on Desktop or Tap on Mobile) ---

function ServicesSection({ onBookService }: { onBookService: (serviceKey: string) => void }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateHoverSupport = () => setSupportsHover(mq.matches);
    updateHoverSupport();
    mq.addEventListener('change', updateHoverSupport);
    return () => mq.removeEventListener('change', updateHoverSupport);
  }, []);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;

  const handleRowMouseEnter = (index: number) => {
    if (supportsHover) {
      setHoveredIndex(index);
    }
  };

  const handleListMouseLeave = () => {
    if (supportsHover) {
      setHoveredIndex(null);
    }
  };

  const handleRowClick = (index: number) => {
    setPinnedIndex((prev) => (prev === index ? null : index));
    if (supportsHover && pinnedIndex === index) {
      setHoveredIndex(null);
    }
  };

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#141619] rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollWordFade
          as="h2"
          text="Services"
          className="font-black uppercase text-center mb-12 sm:mb-16 select-none text-[#141619]"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 5.25rem)', lineHeight: 1 }}
        />

        <div
          onMouseLeave={handleListMouseLeave}
          className="divide-y divide-gray-200 border-t border-b border-gray-200"
        >
          {servicesData.map((service, index) => {
            const isOpen = activeIndex === index;

            return (
              <FadeIn key={service.number} delay={index * 0.07} y={22}>
                <div
                  onMouseEnter={() => handleRowMouseEnter(index)}
                  className={`transition-colors duration-200 ${
                    isOpen ? 'bg-amber-50/40' : 'hover:bg-gray-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleRowClick(index)}
                    aria-expanded={isOpen}
                    className="w-full py-6 sm:py-8 px-2 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 text-left group cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-8 flex-1">
                      <span
                        className={`font-black select-none shrink-0 tabular-nums transition-colors duration-300 ${
                          isOpen ? 'text-[#D97706]' : 'text-[#141619] group-hover:text-[#D97706]'
                        }`}
                        style={{ fontSize: 'clamp(2rem, 5vw, 4.25rem)', lineHeight: 0.9 }}
                      >
                        {service.number}
                      </span>

                      <div className="flex-1 transition-transform duration-300 group-hover:translate-x-1.5">
                        <ScrollWordFade
                          as="h3"
                          text={service.title}
                          className="font-semibold uppercase tracking-tight text-[#141619] mb-1"
                          style={{ fontSize: 'clamp(1.05rem, 2vw, 1.65rem)' }}
                        />
                        <ScrollWordFade
                          as="p"
                          text={service.description}
                          delayOffset={0.05}
                          stagger={0.035}
                          className="font-normal leading-relaxed max-w-2xl text-gray-600 text-sm sm:text-base"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                      <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-[#141619] transition-colors">
                        {isOpen ? 'Open' : supportsHover ? 'Hover or Click' : 'Tap to View'}
                      </span>
                      <span
                        className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#141619] text-[#F59E0B] border-[#141619] rotate-180'
                            : 'border-gray-300 text-[#141619] group-hover:border-[#141619] group-hover:bg-[#141619] group-hover:text-white'
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </div>
                  </button>

                  {/* Downward Expandable Drawer — Hidden Until Hover or Tap */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 sm:px-4 pb-7 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                          <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 aspect-[16/9]">
                            <ResilientImage
                              src={service.image}
                              alt={service.imageAlt}
                              loading="eager"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8FAFC] rounded-2xl p-5 sm:p-6 border border-gray-200">
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D97706] mb-3.5">
                                Included In Treatment
                              </h4>
                              <ul className="space-y-3 mb-6">
                                {service.highlights.map((point, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-snug">
                                    <Check size={16} className="text-[#D97706] shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => onBookService(service.bookingKey)}
                              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer min-h-[44px]"
                            >
                              <span>Book {service.title}</span>
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --- Treatments Section Component ---

interface TreatmentsSectionProps {
  onOpenProject: (proj: { title: string; description: string; images: string[] }) => void;
}

function TreatmentsSection({ onOpenProject }: TreatmentsSectionProps) {
  return (
    <section
      id="treatments"
      className="bg-[#141619] text-gray-100 rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] -mt-10 sm:-mt-12 px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-20"
    >
      <div className="max-w-6xl mx-auto mb-12 sm:mb-16 text-center">
        <ScrollWordFade
          as="h2"
          text="Treatments"
          className="text-white font-black uppercase leading-none tracking-tight select-none"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 5.25rem)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            totalCards={projectsData.length}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    images: string[];
  };
  index: number;
  totalCards: number;
  onOpenProject: (proj: { title: string; description: string; images: string[] }) => void;
}

function ProjectCard({ project, index, totalCards, onOpenProject }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, targetScale]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        scale,
        top: `${76 + index * 20}px`,
      }}
      className="sticky z-10 rounded-[28px] sm:rounded-[40px] border border-white/15 bg-[#1D2025] p-4 sm:p-7 md:p-8 shadow-2xl overflow-hidden"
    >
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-baseline gap-3 sm:gap-5">
          <span
            className="text-[#F59E0B] font-black select-none tabular-nums"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)', lineHeight: 1 }}
          >
            {project.id}
          </span>
          <ScrollWordFade
            as="h3"
            text={project.title}
            className="text-lg sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-white"
          />
        </div>

        <TreatmentButton
          onClick={() =>
            onOpenProject({
              title: project.title,
              description: project.description,
              images: project.images,
            })
          }
        />
      </div>

      {/* Two-column image grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
        <div className="md:col-span-5 flex flex-col gap-3 sm:gap-4">
          <div
            className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#141619] border border-white/10 w-full"
            style={{ height: 'clamp(140px, 16vw, 220px)' }}
          >
            <ResilientImage
              src={project.images[0]}
              alt={`${project.title} inspection`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div
            className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#141619] border border-white/10 w-full"
            style={{ height: 'clamp(150px, 19vw, 270px)' }}
          >
            <ResilientImage
              src={project.images[1]}
              alt={`${project.title} treatment`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col">
          <div
            className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#141619] border border-white/10 w-full h-full"
            style={{ minHeight: 'clamp(240px, 34vw, 506px)' }}
          >
            <ResilientImage
              src={project.images[2]}
              alt={`${project.title} result`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Compact Multi-Card Customer Reviews Slider (Auto-Slideshow + Manual Arrows) ---

interface ReviewItem {
  id: number;
  name: string;
  location: string;
  service: string;
  avatar: string;
  quote: string;
  date: string;
}

function ReviewsSection({
  reviews,
  onBookClick,
}: {
  reviews: ReviewItem[];
  onBookClick: () => void;
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Automatic slideshow every 4.5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused || reviews.length <= itemsPerView) return;
    const timer = setInterval(() => {
      setDirection(1);
      setStartIndex((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, reviews.length, itemsPerView]);

  const safeStartIndex = startIndex % reviews.length;
  const visibleReviews = Array.from({ length: Math.min(itemsPerView, reviews.length) }, (_, offset) => {
    return reviews[(safeStartIndex + offset) % reviews.length];
  });

  const handleNext = () => {
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section
      id="reviews"
      className="bg-[#FFFFFF] text-[#141619] rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-16 sm:py-24 relative z-30"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-600 mb-2.5">
                <div className="flex items-center gap-0.5 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span>5.0 Google Reviews · Verified Local Homes</span>
              </div>
              <ScrollWordFade
                as="h2"
                text="Homeowner Relief"
                className="font-black uppercase tracking-tight text-[#141619] leading-none"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)' }}
              />
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-[#141619] hover:bg-[#141619] hover:text-white hover:border-[#141619] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-[#141619] hover:bg-[#141619] hover:text-white hover:border-[#141619] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Compact Multi-Card Auto-Slideshow Grid */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="overflow-hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${safeStartIndex}-${itemsPerView}`}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-[#F59E0B]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-gray-500">
                        Google · {review.date}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#141619] leading-relaxed font-normal">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-200 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/40 shrink-0 bg-gray-200">
                      <ResilientImage
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#141619] truncate">{review.name}</div>
                      <div className="text-xs text-gray-500 truncate">
                        {review.location} · {review.service}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots & Compact Bottom CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            {reviews.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => {
                  setDirection(idx > safeStartIndex ? 1 : -1);
                  setStartIndex(idx);
                }}
                aria-label={`Show review starting at ${rev.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeStartIndex ? 'w-7 bg-[#141619]' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <BookVisitButton onClick={onBookClick} className="w-full sm:w-auto text-center" />
        </div>
      </div>
    </section>
  );
}

// --- Live Google Maps Platform Location Section ---

function KampalasBusinessMapContent() {
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [placeLocation, setPlaceLocation] = useState<google.maps.LatLngLiteral | null>(null);
  const [resolvedAddress, setResolvedAddress] = useState<string>(BUSINESS_INFO.address);
  const [resolvedUri, setResolvedUri] = useState<string>(BUSINESS_INFO.googleMapsUrl);
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = 'mwesige-kawaala-kampala';
    if (lastFetchedKeyRef.current === requestKey) return;
    lastFetchedKeyRef.current = requestKey;

    let cancelled = false;

    const findBusinessLocation = async () => {
      setIsLoading(true);
      setLookupError(null);

      try {
        const queries = [
          'Mwesige Fumigation And Cleaning Services, Kawaala, Kampala',
          '8HW3+68 Kampala, Uganda',
          'Kawaala, Kampala, Uganda',
        ];

        let matchedPlace: google.maps.places.Place | null = null;

        for (const textQuery of queries) {
          const { places } = await placesLib.Place.searchByText({
            textQuery,
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            language: 'en',
            region: 'ug',
          });

          if (places && places.length > 0 && places[0].location) {
            matchedPlace = places[0];
            break;
          }
        }

        if (cancelled) return;

        if (matchedPlace && matchedPlace.location) {
          setPlaceLocation({
            lat: matchedPlace.location.lat(),
            lng: matchedPlace.location.lng(),
          });
          if (matchedPlace.formattedAddress) {
            setResolvedAddress(matchedPlace.formattedAddress);
          }
          if (matchedPlace.googleMapsURI) {
            setResolvedUri(matchedPlace.googleMapsURI);
          }
        } else {
          setLookupError('Unable to locate pin on live map.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load live map data right now.');
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void findBusinessLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const hasApiError =
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE ||
    Boolean(lookupError);

  if (hasApiError) {
    return (
      <div className="w-full h-[360px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center bg-[#1D2025]">
        <MapPin className="w-10 h-10 text-[#F59E0B] mb-3" />
        <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-1">
          {BUSINESS_INFO.name}
        </h3>
        <p className="text-sm text-gray-300 mb-5">
          {BUSINESS_INFO.address} · {BUSINESS_INFO.plusCode}
        </p>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#141619] text-xs font-semibold uppercase tracking-widest transition-colors"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    );
  }

  if (isLoading || !placeLocation) {
    return (
      <div className="w-full h-[360px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center bg-[#1D2025]">
        <div className="w-9 h-9 rounded-full border-2 border-[#F59E0B] border-t-transparent animate-spin mb-3" />
        <span className="text-xs uppercase tracking-widest text-gray-300">
          Locating {BUSINESS_INFO.plusCode}…
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-[360px] sm:h-[420px] relative">
      <GoogleMap
        defaultCenter={placeLocation}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={placeLocation}
          title={BUSINESS_INFO.name}
          onClick={() => setInfoWindowOpen((prev) => !prev)}
        >
          <Pin
            background="#F59E0B"
            borderColor="#141619"
            glyphColor="#141619"
            scale={1.25}
          />
        </AdvancedMarker>

        {infoWindowOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoWindowOpen(false)}
          >
            <div className="text-[#141619] p-1 space-y-1.5 font-sans">
              <div className="font-bold text-sm leading-snug">{BUSINESS_INFO.name}</div>
              <div className="text-xs text-gray-600">{resolvedAddress}</div>
              <div className="text-[11px] font-medium text-amber-700">
                {BUSINESS_INFO.plusCode} · {BUSINESS_INFO.phoneDisplay}
              </div>
              <a
                href={resolvedUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#141619] underline hover:text-amber-700 pt-0.5"
              >
                <span>Directions</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function LocationSection({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section
      id="location"
      className="bg-[#141619] text-gray-100 rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] -mt-8 sm:-mt-10 px-5 sm:px-8 md:px-10 py-16 sm:py-24 relative z-40"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Business Dispatch Info */}
            <div className="lg:col-span-5 bg-[#1D2025] border border-white/15 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F59E0B] mb-3">
                  <MapPin size={15} />
                  <span>{BUSINESS_INFO.address}</span>
                </div>
                <ScrollWordFade
                  as="h2"
                  text={BUSINESS_INFO.name}
                  className="font-black uppercase tracking-tight text-white leading-tight mb-4"
                  style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.25rem)' }}
                />
                <ScrollWordFade
                  as="p"
                  text="Licensed residential and commercial fumigation, pest control, and deep cleaning serving Kawaala and Greater Kampala."
                  delayOffset={0.1}
                  stagger={0.04}
                  className="text-sm sm:text-base text-gray-300 font-light leading-relaxed mb-6"
                />

                <div className="space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone size={17} className="text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400">Direct Phone</div>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-white font-semibold hover:text-[#F59E0B] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400">Location &amp; Plus Code</div>
                      <div className="text-white font-medium">
                        {BUSINESS_INFO.address} · {BUSINESS_INFO.plusCode}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={17} className="text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400">Hours</div>
                      <div className="text-white font-medium">{BUSINESS_INFO.hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                <BookVisitButton onClick={onBookClick} className="w-full text-center" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full border border-white/20 hover:border-[#F59E0B] text-white hover:text-[#F59E0B] text-xs font-semibold uppercase tracking-widest transition-colors min-h-[44px]"
                >
                  <Navigation size={14} />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Platform Map Container */}
            <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden border border-white/15 bg-[#1D2025]">
              {GOOGLE_MAPS_API_KEY ? (
                <APIProvider
                  apiKey={GOOGLE_MAPS_API_KEY}
                  language="en"
                  region="UG"
                  libraries={['places', 'marker']}
                >
                  <KampalasBusinessMapContent />
                </APIProvider>
              ) : (
                <div className="w-full h-[360px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center bg-[#1D2025]">
                  <MapPin className="w-10 h-10 text-[#F59E0B] mb-3" />
                  <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-1">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-sm text-gray-300 mb-5">
                    {BUSINESS_INFO.address} · {BUSINESS_INFO.plusCode}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#141619] text-xs font-semibold uppercase tracking-widest transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
