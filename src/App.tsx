/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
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
  AlertCircle,
  SlidersHorizontal,
  Calculator,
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
        <linearGradient id="mwesigeBg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F2421" />
          <stop offset="100%" stopColor="#0F1210" />
        </linearGradient>
        <linearGradient id="mwesigeAmberM" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="url(#mwesigeBg)"
        stroke="#F59E0B"
        strokeOpacity="0.65"
        strokeWidth="2"
      />
      <path
        d="M15.5 47V17H23.2L32 31.8L40.8 17H48.5V47H41.4V29.3L32 44.2L22.6 29.3V47H15.5Z"
        fill="url(#mwesigeAmberM)"
      />
    </svg>
  );
}

// --- Generated Domain Image Assets ---

const IMAGES = {
  heroInspection: '/src/assets/images/hero_africa_technician_1797384107743.jpg',
  residentialControl: '/src/assets/images/pest_residential_spray_1797627654704.jpg',
  commercialFumigation: '/src/assets/images/commercial_africa_fumigation_1797384107771.jpg',
  termiteElimination: '/src/assets/images/termite_africa_inspection_1797384108103.jpg',
  bedbugThermal: '/src/assets/images/pest_bedbug_treatment_1797627655016.jpg',
  rodentMosquito: '/src/assets/images/pest_mosquito_fogging_1797627656495.jpg',
  rodentStation: '/src/assets/images/pest_rodent_station_1797627655816.jpg',
  terraceScrub: '/assets/aistudio/raymondthiari77_ssspin.io_1796775308_28b99016.jpg',
  reviewerOne: '/src/assets/images/reviewer_portrait_one_1797384108400.jpg',
  reviewerTwo: '/src/assets/images/reviewer_portrait_two_1797384108110.jpg',
  reviewerThree: '/src/assets/images/reviewer_portrait_three_1797384108718.jpg',
  reviewerFour: '/src/assets/images/reviewer_portrait_four_1797626065186.jpg',
  pestKitchenBefore: '/src/assets/images/pest_kitchen_before_1797627469840.jpg',
  pestKitchenAfter: '/src/assets/images/pest_kitchen_after_1797627470646.jpg',
  cockroachChase: '/assets/aistudio/3_347aab48.PNG',
};

const VIDEOS = {
  heroLoop: '/assets/aistudio/hero_mwesige_trimmed.mp4',
  pestTipsAnimation: '/assets/aistudio/marquee_pest_tips.mp4',
  coldFoggingFumigation: '/assets/aistudio/marquee_cold_fog.mp4',
  officeSpraying: '/assets/aistudio/marquee_office_spray.mp4',
  thermalFoggingCrew: '/assets/aistudio/Nairobi_Fumigation_ssspin.io_1796775454_dbd9ea78.mp4',
};

interface AutoPlayVideoProps {
  src: string;
  poster?: string;
  className?: string;
  priority?: boolean;
}

function AutoPlayVideo({ src, poster, className = '', priority = false }: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(priority);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    if (priority) {
      setShouldLoad(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          video.muted = true;
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [priority]);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    tryPlay();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        tryPlay();
      }
    };

    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    window.addEventListener('pointerdown', tryPlay, { once: true, passive: true });

    return () => {
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
    };
  }, [src, shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      autoPlay={shouldLoad}
      loop
      muted
      playsInline
      preload={priority ? 'auto' : 'none'}
      poster={poster}
      className={className}
    />
  );
}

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
  stagger = 0.022,
}: ScrollWordFadeProps) {
  const words = text.split(' ');
  const Container = motion[as] as typeof motion.p;
  const safeStagger = Math.min(stagger, 0.028);

  return (
    <Container
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      style={style}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.26,
                delay: Math.min(delayOffset, 0.06) + Math.min(index, 14) * safeStagger,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className="inline-block mr-[0.26em] last:mr-0 will-change-[opacity,transform]"
        >
          {word}
        </motion.span>
      ))}
    </Container>
  );
}

const HERO_RHYMING_LINES = [
  { lead: 'Pest-free', rhyme: 'homes.', color: '#FBBF24' },
  { lead: 'Bug-free', rhyme: 'zones.', color: '#34D399' },
  { lead: 'No pests', rhyme: 'roam.', color: '#38BDF8' },
  { lead: 'Peace at', rhyme: 'home.', color: '#FB7185' },
];

function HeroRhymingHeadline() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_RHYMING_LINES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const current = HERO_RHYMING_LINES[index];

  return (
    <h1
      className="font-extrabold uppercase tracking-tight leading-[1.02] select-none flex flex-col items-center justify-center"
      style={{
        fontSize: 'clamp(2.35rem, 6.2vw, 5.4rem)',
        textShadow: '0 8px 34px rgba(0, 0, 0, 0.45)',
      }}
      aria-label="Pest-free homes, bug-free zones, no pests roam, peace at home"
    >
      <span className="sr-only">Pest-free homes</span>
      <span className="relative inline-flex items-baseline justify-center min-h-[1.12em] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em] whitespace-nowrap will-change-[transform,opacity]"
          >
            <span className="text-white">{current.lead}</span>
            <span className="relative inline-block" style={{ color: current.color }}>
              {current.rhyme}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.24, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 -bottom-1 sm:-bottom-1.5 h-[4px] sm:h-[6px] rounded-full origin-left"
                style={{ backgroundColor: current.color }}
              />
            </span>
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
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
  duration = 0.28,
  x = 0,
  y = 14,
  className = '',
  as = 'div',
}: FadeInProps) {
  const Component = (motion as any)[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, x: x * 0.5, y: y * 0.5 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: Math.min(duration, 0.3),
        delay: Math.min(delay, 0.1),
        ease: [0.22, 1, 0.36, 1],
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
        duration: 2.2,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        backgroundImage:
          'linear-gradient(110deg, #F59E0B 0%, #FDE68A 32%, #F59E0B 55%, #D97706 78%, #F59E0B 100%)',
        backgroundSize: '200% 100%',
      }}
      className={`relative overflow-hidden rounded-full text-[#141619] font-semibold uppercase tracking-widest px-7 py-3 sm:px-9 sm:py-3.5 text-xs sm:text-sm shadow-lg shadow-amber-500/30 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${className}`}
    >
      <span className="relative z-10">{label}</span>
    </motion.button>
  );
}

export function TreatmentButton({ onClick, className = '' }: { onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border border-stone-300 bg-white text-[#1C1917] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#1C1917] hover:border-[#1C1917] hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] shadow-xs ${className}`}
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
      <div className="w-full h-full bg-gradient-to-br from-[#F5F2EC] to-[#EAE5DC] flex flex-col items-center justify-center p-6 text-center">
        <ShieldCheck className="w-9 h-9 text-[#D97706] mb-2" />
        <span className="text-xs font-medium text-stone-600">{alt}</span>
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

function createOrderRef(): string {
  return `MWS-${Math.floor(100000 + Math.random() * 900000)}`;
}

function getLocalDateISO(daysFromNow = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return 'As Soon As Possible';
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-UG', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function validatePhoneInput(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your phone or WhatsApp number.';
  }
  const normalized = trimmed.replace(/[\s\-().]/g, '');
  if (!/^\+?\d+$/.test(normalized)) {
    return 'Use digits only (e.g. 0750 908312 or +256 750 908312).';
  }
  if (/^(\d)\1{6,}$/.test(normalized.replace('+', ''))) {
    return 'Please enter a valid active phone number.';
  }
  if (normalized.startsWith('0')) {
    if (!/^0[2347]\d{8}$/.test(normalized)) {
      return 'Enter a valid 10-digit Uganda number (e.g. 0750 908312).';
    }
    return null;
  }
  if (normalized.startsWith('+256') || normalized.startsWith('256')) {
    const subscriber = normalized.replace(/^\+?256/, '');
    if (!/^[2347]\d{8}$/.test(subscriber)) {
      return 'Enter a valid 9-digit Uganda number after +256 (e.g. +256 750 908312).';
    }
    return null;
  }
  const digitsOnly = normalized.replace(/^\+/, '');
  if (digitsOnly.length < 9 || digitsOnly.length > 15) {
    return 'Enter a valid WhatsApp number (9 to 15 digits).';
  }
  return null;
}

const KAMPALA_ANCHORS = [
  { name: 'Kawaala, Kampala', lat: 0.3435, lng: 32.5515 },
  { name: 'Kampala Central', lat: 0.3136, lng: 32.5811 },
  { name: 'Kololo, Kampala', lat: 0.3326, lng: 32.5919 },
  { name: 'Ntinda, Kampala', lat: 0.3519, lng: 32.6152 },
  { name: 'Bukoto, Kampala', lat: 0.3471, lng: 32.5964 },
  { name: 'Muyenga, Kampala', lat: 0.2895, lng: 32.6097 },
  { name: 'Lugogo, Kampala', lat: 0.3266, lng: 32.6048 },
  { name: 'Nakawa, Kampala', lat: 0.3324, lng: 32.6164 },
  { name: 'Makindye, Kampala', lat: 0.2877, lng: 32.5836 },
  { name: 'Rubaga, Kampala', lat: 0.3046, lng: 32.5535 },
  { name: 'Kawempe, Kampala', lat: 0.3788, lng: 32.5646 },
  { name: 'Wakiso / Entebbe Rd', lat: 0.2442, lng: 32.5488 },
];

function findNearestKampalaArea(lat: number, lng: number): string | null {
  let closest: { name: string; distSq: number } | null = null;
  for (const anchor of KAMPALA_ANCHORS) {
    const dLat = lat - anchor.lat;
    const dLng = lng - anchor.lng;
    const distSq = dLat * dLat + dLng * dLng;
    if (!closest || distSq < closest.distSq) {
      closest = { name: anchor.name, distSq };
    }
  }
  // Roughly within ~40km of Kampala
  if (closest && closest.distSq < 0.16) {
    return closest.name;
  }
  return null;
}

async function reverseGeocodeArea(lat: number, lng: number): Promise<string> {
  // 1. Try Google Maps Geocoder if loaded
  try {
    if (typeof window !== 'undefined' && window.google?.maps?.Geocoder) {
      const geocoder = new window.google.maps.Geocoder();
      const response = await geocoder.geocode({ location: { lat, lng } });
      const results = response?.results;
      if (results && results.length > 0) {
        const comps = results[0].address_components || [];
        const neighborhood = comps.find(
          (c) =>
            c.types.includes('sublocality_level_1') ||
            c.types.includes('sublocality') ||
            c.types.includes('neighborhood')
        )?.long_name;
        const city = comps.find(
          (c) => c.types.includes('locality') || c.types.includes('administrative_area_level_2')
        )?.long_name;
        const label = [neighborhood, city].filter(Boolean).join(', ');
        if (label) return label;
      }
    }
  } catch {
    // Fall through to Nominatim
  }

  // 2. Fallback to OpenStreetMap Nominatim reverse lookup
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=16`,
      { headers: { Accept: 'application/json' } }
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data?.address;
      if (addr) {
        const primary =
          addr.suburb || addr.neighbourhood || addr.quarter || addr.village || addr.town || addr.road;
        const secondary = addr.city || addr.county || addr.state_district || addr.state;
        const combined = [primary, secondary].filter(Boolean).join(', ');
        if (combined) return combined;
      }
    }
  } catch {
    // Fall through to nearest anchor
  }

  return findNearestKampalaArea(lat, lng) || 'Detected GPS Pin';
}

function mapInitialServiceSelection(initialPest: string): string[] {
  switch (initialPest) {
    case 'Commercial Fumigation':
    case 'Commercial & Warehouse Sanitation':
      return ['Commercial & Warehouse Sanitation'];
    case 'Termites':
    case 'Termite Elimination':
      return ['Termite Elimination'];
    case 'Bed Bugs':
    case 'Bed Bug Eradication':
      return ['Bed Bug Eradication'];
    case 'Rodents & Mosquitoes':
    case 'Rodent & Mosquito Defense':
      return ['Rodent & Mosquito Defense'];
    case 'Residential & Deep Cleaning':
    case 'Deep Cleaning':
      return ['Residential & Deep Cleaning'];
    default:
      return ['Fumigation & Pest Control'];
  }
}

const SERVICE_BASE_RATES_UGX: Record<string, [number, number]> = {
  'Fumigation & Pest Control': [120000, 200000],
  'Residential & Deep Cleaning': [150000, 260000],
  'Termite Elimination': [250000, 450000],
  'Bed Bug Eradication': [140000, 260000],
  'Rodent & Mosquito Defense': [130000, 230000],
  'Commercial & Warehouse Sanitation': [300000, 550000],
};

const PROPERTY_MULTIPLIERS: Record<string, number> = {
  'Residential Home': 1.0,
  'Estate / Apartments': 1.25,
  'Commercial / Warehouse': 1.45,
  'Restaurant / Kitchen / Shop': 1.15,
  'School / Hotel / Clinic': 1.35,
  'Compound / Grounds': 1.1,
};

function inferSizeMultiplier(sizeText: string): number {
  const s = sizeText.toLowerCase();
  if (!s.trim()) return 1.0;
  if (s.includes('warehouse') || s.includes('floor') || s.includes('building') || s.includes('estate')) return 1.55;
  if (s.includes('5') || s.includes('6') || s.includes('villa') || s.includes('large') || s.includes('compound')) return 1.3;
  if (s.includes('1') || s.includes('2') || s.includes('studio') || s.includes('single') || s.includes('small')) return 0.85;
  return 1.0;
}

function roundTo10k(val: number): number {
  return Math.max(80000, Math.round(val / 10000) * 10000);
}

function formatUGX(val: number): string {
  return val.toLocaleString('en-UG');
}

function estimateInspectionUGX({
  serviceIds,
  propertyCategory,
  cadence,
  propertySize,
}: {
  serviceIds: string[];
  propertyCategory: string;
  cadence: string;
  propertySize: string;
}) {
  const activeServices = serviceIds.length > 0 ? serviceIds : ['Fumigation & Pest Control'];
  let minSum = 0;
  let maxSum = 0;
  for (const id of activeServices) {
    const [sMin, sMax] = SERVICE_BASE_RATES_UGX[id] || [120000, 200000];
    minSum += sMin;
    maxSum += sMax;
  }

  // Multi-service bundle discount
  const bundleFactor = activeServices.length >= 2 ? 0.9 : 1.0;
  const propFactor = PROPERTY_MULTIPLIERS[propertyCategory] || 1.0;
  const sizeFactor = inferSizeMultiplier(propertySize);
  const cadenceFactor = cadence === 'Quarterly' ? 0.9 : 1.0;

  const multiplier = bundleFactor * propFactor * sizeFactor * cadenceFactor;
  const min = roundTo10k(minSum * multiplier);
  const max = Math.max(min + 40000, roundTo10k(maxSum * multiplier));

  const notes: string[] = [];
  if (activeServices.length >= 2) notes.push('10% bundle saving');
  if (cadence === 'Quarterly') notes.push('10% quarterly saving');
  notes.push('Final quote confirmed on inspection');

  return {
    min,
    max,
    formatted: `UGX ${formatUGX(min)} – ${formatUGX(max)}`,
    note: notes.join(' · '),
  };
}

interface BookingModalProps {
  isOpen: boolean;
  initialPest?: string;
  initialSize?: string;
  onClose: () => void;
}

function BookingModal({
  isOpen,
  initialPest = 'Residential Pest Control',
  initialSize = '',
  onClose,
}: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [cadence, setCadence] = useState('Quarterly');
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    mapInitialServiceSelection(initialPest)
  );
  const [serviceError, setServiceError] = useState<string | null>(null);
  const [propertyCategory, setPropertyCategory] = useState('Residential Home');
  const [dateChoice, setDateChoice] = useState('As Soon As Possible');
  const [exactDate, setExactDate] = useState(() => getLocalDateISO(0));
  const [dateError, setDateError] = useState<string | null>(null);
  const [district, setDistrict] = useState('Kawaala, Kampala');
  const [detectedOption, setDetectedOption] = useState<string | null>(null);
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationFeedback, setLocationFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [phone, setPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderRef, setOrderRef] = useState(() => createOrderRef());

  const phoneShake = useAnimationControls();
  const servicesShake = useAnimationControls();
  const dateShake = useAnimationControls();
  const locationShake = useAnimationControls();

  const triggerShake = (controls: ReturnType<typeof useAnimationControls>) => {
    void controls.start({
      x: [0, -12, 12, -9, 9, -5, 5, -2, 2, 0],
      rotate: [0, -0.6, 0.6, -0.4, 0.4, 0],
      transition: { duration: 0.28, ease: 'easeInOut' },
    });
  };

  useEffect(() => {
    if (isOpen) {
      setSelectedServices(mapInitialServiceSelection(initialPest));
      if (initialSize) setPropertySize(initialSize);
      setOrderRef(createOrderRef());
    }
  }, [initialPest, initialSize, isOpen]);

  if (!isOpen) return null;

  const todayISO = getLocalDateISO(0);
  const tomorrowISO = getLocalDateISO(1);
  const in3DaysISO = getLocalDateISO(3);

  const displayDate = exactDate
    ? `${dateChoice !== 'Custom Date' ? `${dateChoice} · ` : ''}${formatReadableDate(exactDate)}`
    : dateChoice;

  const goToStep = (nextStep: number) => {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const resetAll = () => {
    setStep(1);
    setDirection(1);
    setCadence('Quarterly');
    setSelectedServices(mapInitialServiceSelection(initialPest));
    setServiceError(null);
    setPropertyCategory('Residential Home');
    setDateChoice('As Soon As Possible');
    setExactDate(getLocalDateISO(0));
    setDateError(null);
    setDistrict('Kawaala, Kampala');
    setDetectedOption(null);
    setGpsCoords(null);
    setDetectingLocation(false);
    setLocationFeedback(null);
    setPhone('');
    setCustomerName('');
    setPropertySize('');
    setPhoneError(null);
    setOrderSubmitted(false);
    setOrderRef(createOrderRef());
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetAll, 240);
  };

  const toggleService = (serviceId: string) => {
    setServiceError(null);
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((item) => item !== serviceId) : [...prev, serviceId]
    );
  };

  const handleSelectDatePreset = (preset: string, daysOffset: number) => {
    setDateChoice(preset);
    setExactDate(getLocalDateISO(daysOffset));
    setDateError(null);
  };

  const handleExactDateChange = (val: string) => {
    setExactDate(val);
    setDateError(null);
    if (val === todayISO) {
      setDateChoice('As Soon As Possible');
    } else if (val === tomorrowISO) {
      setDateChoice('Tomorrow');
    } else if (val === in3DaysISO) {
      setDateChoice('In 3 Days');
    } else {
      setDateChoice('Custom Date');
    }
  };

  const handleStep2Continue = () => {
    if (selectedServices.length === 0) {
      setServiceError('Please select at least one service to continue.');
      triggerShake(servicesShake);
      return;
    }
    setServiceError(null);
    goToStep(3);
  };

  const handleStep4Continue = () => {
    if (!exactDate) {
      setDateError('Please choose an inspection date or tap a quick option above.');
      triggerShake(dateShake);
      return;
    }
    setDateError(null);
    goToStep(5);
  };

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationFeedback({
        type: 'error',
        text: 'GPS is unavailable in this browser. Choose your area below.',
      });
      triggerShake(locationShake);
      return;
    }

    setDetectingLocation(true);
    setLocationFeedback(null);

    const onGeoSuccess = async (pos: GeolocationPosition) => {
      const lat = Number(pos.coords.latitude.toFixed(5));
      const lng = Number(pos.coords.longitude.toFixed(5));
      setGpsCoords({ lat, lng });

      const areaName = await reverseGeocodeArea(lat, lng);
      const formattedLabel = `${areaName} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
      setDetectedOption(formattedLabel);
      setDistrict(formattedLabel);
      setDetectingLocation(false);
      setLocationFeedback({
        type: 'success',
        text: `Detected: ${areaName}`,
      });
    };

    const onGeoFailure = (err: GeolocationPositionError) => {
      if (err.code === err.TIMEOUT) {
        // Retry once with cached position allowed
        navigator.geolocation.getCurrentPosition(
          onGeoSuccess,
          () => {
            setDetectingLocation(false);
            setLocationFeedback({
              type: 'error',
              text: 'Location timed out. Please pick your Kampala area below.',
            });
            triggerShake(locationShake);
          },
          { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
        );
        return;
      }
      setDetectingLocation(false);
      setLocationFeedback({
        type: 'error',
        text:
          err.code === err.PERMISSION_DENIED
            ? 'Location permission blocked. Please pick your Kampala area below.'
            : 'Unable to detect GPS location. Select your area below.',
      });
      triggerShake(locationShake);
    };

    navigator.geolocation.getCurrentPosition(onGeoSuccess, onGeoFailure, {
      enableHighAccuracy: false,
      timeout: 7000,
      maximumAge: 60000,
    });
  };

  const handlePhoneContinue = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const errMsg = validatePhoneInput(phone);
    if (errMsg) {
      setPhoneError(errMsg);
      triggerShake(phoneShake);
      return;
    }
    setPhoneError(null);
    goToStep(6);
  };

  const handleConfirmOrder = () => {
    setOrderSubmitted(true);
  };

  const estimate = estimateInspectionUGX({
    serviceIds: selectedServices,
    propertyCategory,
    cadence,
    propertySize,
  });

  const gpsLink = gpsCoords ? `https://maps.google.com/?q=${gpsCoords.lat},${gpsCoords.lng}` : '';
  const whatsappMessageLines = [
    `*New Inspection Request — ${orderRef}*`,
    `${BUSINESS_INFO.name}`,
    ``,
    `• Service(s): ${selectedServices.join(', ')}`,
    `• Property: ${propertyCategory}${propertySize.trim() ? ` (${propertySize.trim()})` : ''}`,
    `• Plan: ${cadence}`,
    `• Est. Quote: ${estimate.formatted}`,
    `• Date: ${displayDate}`,
    `• Area: ${district}${gpsLink ? `\n• Map Pin: ${gpsLink}` : ''}`,
    `• Phone: ${phone.trim()}`,
    customerName.trim() ? `• Name: ${customerName.trim()}` : null,
  ].filter((line) => line !== null);

  const whatsappDigits = BUSINESS_INFO.phoneHref.replace(/\D/g, '');
  const whatsappOrderUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    whatsappMessageLines.join('\n')
  )}`;

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/50 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#FCFBF9] text-stone-900 rounded-[28px] sm:rounded-[32px] shadow-[0_24px_70px_-15px_rgba(20,22,25,0.24)] border border-stone-200/80 overflow-hidden max-h-[92dvh] flex flex-col"
      >
        {/* Top Progress Header */}
        {!orderSubmitted ? (
          <div className="px-6 sm:px-7 pt-5 pb-4 border-b border-stone-100 shrink-0 bg-[#FCFBF9]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200/70 px-3 py-1 rounded-full">
                <ShieldCheck size={14} className="text-amber-600" />
                <span>Step {step} of 6</span>
              </div>
              <div className="flex items-center gap-2">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Back</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close booking flow"
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200/80 flex items-center justify-center text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                initial={false}
                animate={{ width: `${(step / 6) * 100}%` }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ) : (
          <div className="px-6 pt-5 pb-1 flex justify-end shrink-0">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close confirmation"
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200/80 flex items-center justify-center text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Scrollable Middle Body */}
        <div className="px-6 sm:px-7 py-5 overflow-y-auto flex-1">
          <AnimatePresence mode="wait" custom={direction}>
            {orderSubmitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-center space-y-5 pb-2"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shadow-xs">
                  <CheckCircle className="w-8 h-8 text-[#25D366]" />
                </div>

                <div>
                  <div className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400 bg-stone-100 px-3 py-1 rounded-full mb-2">
                    Reference · {orderRef}
                  </div>
                  <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-stone-900">
                    Inspection Order Ready
                  </h3>
                </div>

                <div className="bg-stone-50/90 border border-stone-200/70 rounded-2xl p-4 text-left text-xs sm:text-sm space-y-2.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-500 shrink-0">Service(s)</span>
                    <span className="font-semibold text-stone-900 text-right">
                      {selectedServices.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-500 shrink-0">Property</span>
                    <span className="font-semibold text-stone-900 text-right">{propertyCategory}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-500 shrink-0">Date</span>
                    <span className="font-semibold text-stone-900 text-right">{displayDate}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-500 shrink-0">Location</span>
                    <span className="font-semibold text-stone-900 text-right">{district}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-500 shrink-0">Phone</span>
                    <span className="font-semibold text-stone-900 text-right tabular-nums">{phone}</span>
                  </div>
                  {propertySize.trim() && (
                    <div className="flex justify-between gap-4">
                      <span className="text-stone-500 shrink-0">Size / Notes</span>
                      <span className="font-semibold text-stone-900 text-right">{propertySize}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 pt-2 border-t border-stone-200/70">
                    <span className="text-stone-500 shrink-0">Est. Quote</span>
                    <span className="font-bold text-amber-700 text-right tabular-nums">
                      {estimate.formatted}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold text-sm shadow-sm shadow-emerald-500/20 transition-all"
                  >
                    <MessageCircle size={17} />
                    <span>Open WhatsApp Again</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="px-5 py-3.5 rounded-2xl bg-stone-100 hover:bg-stone-200/80 text-stone-700 font-medium text-sm transition-colors cursor-pointer"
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
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* STEP 1: INSPECTION PLAN */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        Book a site inspection
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CADENCE_OPTIONS.map((option) => {
                        const isSelected = cadence === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setCadence(option.id)}
                            className={`relative text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[108px] ${
                              isSelected
                                ? 'bg-amber-50/95 border-amber-400 text-stone-900 shadow-sm ring-2 ring-amber-400/25'
                                : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200/80'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1.5">
                              <span className="font-semibold text-[15px]">{option.title}</span>
                              {option.recommended && (
                                <span
                                  className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full shrink-0 ${
                                    isSelected
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  Popular
                                </span>
                              )}
                            </div>
                            <span
                              className={`text-xs leading-snug mt-3 ${
                                isSelected ? 'text-stone-700' : 'text-stone-500'
                              }`}
                            >
                              {option.subtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: MULTI-SELECT SERVICE / PESTS */}
                {step === 2 && (
                  <motion.div animate={servicesShake} className="space-y-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        What do you need treated?
                      </h3>
                    </div>

                    {serviceError && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200/80 px-3.5 py-2.5 rounded-xl"
                      >
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{serviceError}</span>
                      </motion.div>
                    )}

                    <div className="space-y-2">
                      {BOOKING_SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            className={`w-full text-left px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                              checked
                                ? 'bg-amber-50/90 border-amber-400/90 text-stone-900 shadow-xs ring-1 ring-amber-400/25'
                                : 'bg-white hover:bg-stone-50 border-stone-200/80 text-stone-800'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-sm">{service.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 truncate">
                                {service.subtitle}
                              </div>
                            </div>
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                checked
                                  ? 'bg-amber-500 text-white shadow-xs'
                                  : 'border border-stone-300 bg-stone-50'
                              }`}
                            >
                              {checked && <Check size={13} strokeWidth={3} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedServices.length > 0 && (
                      <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-amber-50/75 border border-amber-200/75 text-xs">
                        <span className="text-stone-600 font-medium inline-flex items-center gap-1.5">
                          <Calculator size={13} className="text-amber-600 shrink-0" />
                          <span>Est. Quote</span>
                        </span>
                        <span className="font-bold text-stone-900 tabular-nums">{estimate.formatted}</span>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: PROPERTY CATEGORY */}
                {step === 3 && (
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        Select property type
                      </h3>
                    </div>

                    <div className="space-y-2">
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
                            className={`w-full text-left px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                              isSelected
                                ? 'bg-amber-50/90 border-amber-400/90 text-stone-900 shadow-xs ring-1 ring-amber-400/25'
                                : 'bg-white hover:bg-amber-50/40 hover:border-amber-300/80 text-stone-800 border-stone-200/80'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-stone-100 text-stone-600 group-hover:bg-amber-100 group-hover:text-amber-700'
                                }`}
                              >
                                <Icon size={17} />
                              </span>
                              <div>
                                <div className="font-semibold text-sm">{cat.title}</div>
                                <div className="text-xs text-stone-500">{cat.subtitle}</div>
                              </div>
                            </div>
                            <ArrowRight
                              size={16}
                              className={`shrink-0 transition-transform group-hover:translate-x-1 ${
                                isSelected ? 'text-amber-600' : 'text-stone-400 group-hover:text-amber-600'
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
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        Choose your inspection date
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'As Soon As Possible', offset: 0 },
                        { label: 'Tomorrow', offset: 1 },
                        { label: 'In 3 Days', offset: 3 },
                      ].map((preset) => {
                        const active = dateChoice === preset.label;
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => handleSelectDatePreset(preset.label, preset.offset)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-amber-500 text-white border-amber-500 shadow-xs shadow-amber-500/20'
                                : 'bg-white text-stone-700 border-stone-200 hover:border-amber-300 hover:bg-amber-50/40'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>

                    <motion.div animate={dateShake}>
                      <label className="flex items-center justify-between text-xs font-medium text-stone-600 mb-1.5">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} className="text-amber-600" />
                          <span>Inspection calendar date</span>
                        </span>
                        {exactDate && (
                          <span className="text-amber-700 font-semibold">
                            {formatReadableDate(exactDate)}
                          </span>
                        )}
                      </label>
                      <input
                        type="date"
                        min={todayISO}
                        value={exactDate}
                        onChange={(e) => handleExactDateChange(e.target.value)}
                        style={{ colorScheme: 'light' }}
                        className={`w-full px-4 py-3 rounded-2xl border text-base sm:text-sm font-medium focus:outline-none transition-all ${
                          dateError
                            ? 'border-rose-400 bg-rose-50/50 text-stone-900 ring-4 ring-rose-500/15'
                            : 'border-stone-200 bg-white text-stone-900 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10'
                        }`}
                      />
                      {dateError && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs font-medium text-rose-600 mt-1.5 flex items-center gap-1.5"
                        >
                          <AlertCircle size={13} />
                          <span>{dateError}</span>
                        </motion.p>
                      )}
                    </motion.div>

                    <motion.div animate={locationShake}>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label className="flex items-center gap-1.5 text-xs font-medium text-stone-600">
                          <MapPin size={14} className="text-amber-600" />
                          <span>District / Area</span>
                        </label>
                        <button
                          type="button"
                          onClick={handleDetectLocation}
                          disabled={detectingLocation}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100/80 border border-amber-200/80 px-3 py-1 rounded-full transition-colors cursor-pointer disabled:opacity-60"
                        >
                          <LocateFixed size={13} className={detectingLocation ? 'animate-spin' : ''} />
                          <span>{detectingLocation ? 'Detecting GPS...' : 'Detect My Location'}</span>
                        </button>
                      </div>

                      <select
                        value={district}
                        onChange={(e) => {
                          setDistrict(e.target.value);
                          setLocationFeedback(null);
                          if (e.target.value !== detectedOption) {
                            setGpsCoords(null);
                          }
                        }}
                        className={`w-full px-4 py-3 rounded-2xl border text-base sm:text-sm font-medium focus:outline-none transition-all ${
                          locationFeedback?.type === 'error'
                            ? 'border-amber-400 bg-amber-50/30 text-stone-900'
                            : 'border-stone-200 bg-white text-stone-900 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10'
                        }`}
                      >
                        {detectedOption && <option value={detectedOption}>{detectedOption}</option>}
                        {KAMPALA_DISTRICTS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>

                      {locationFeedback && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-xs font-medium mt-1.5 flex items-center gap-1.5 ${
                            locationFeedback.type === 'success' ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {locationFeedback.type === 'success' ? (
                            <CheckCircle size={13} />
                          ) : (
                            <AlertCircle size={13} />
                          )}
                          <span>{locationFeedback.text}</span>
                        </motion.p>
                      )}
                    </motion.div>
                  </div>
                )}

                {/* STEP 5: PHONE NUMBER & NAME */}
                {step === 5 && (
                  <form id="booking-phone-form" noValidate onSubmit={handlePhoneContinue} className="space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        Enter your phone number
                      </h3>
                    </div>

                    <motion.div animate={phoneShake}>
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 mb-1.5">
                        <Phone size={14} className="text-amber-600" />
                        <span>Phone / WhatsApp Number *</span>
                      </label>
                      <input
                        type="tel"
                        autoFocus
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (phoneError) setPhoneError(null);
                        }}
                        placeholder="e.g. 0750 908312 or +256 750 908312"
                        className={`w-full px-4 py-3.5 rounded-2xl border text-base font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none transition-all ${
                          phoneError
                            ? 'border-rose-400 bg-rose-50/50 ring-4 ring-rose-500/15 focus:border-rose-500'
                            : 'border-stone-200 bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10'
                        }`}
                      />
                      <AnimatePresence>
                        {phoneError && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="flex items-center gap-1.5 text-xs font-medium text-rose-600 mt-2"
                          >
                            <AlertCircle size={14} className="shrink-0" />
                            <span>{phoneError}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Your Name or Business (Optional)
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Grace Namukasa"
                        className="w-full px-4 py-3.5 rounded-2xl border border-stone-200 bg-white text-base sm:text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all"
                      />
                    </div>
                  </form>
                )}

                {/* STEP 6: PROPERTY SIZE / CONTEXT */}
                {step === 6 && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                        Property size &amp; notes
                      </h3>
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 mb-1.5">
                        <Ruler size={14} className="text-amber-600" />
                        <span>Estimated Size or Notes (Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={propertySize}
                        onChange={(e) => setPropertySize(e.target.value)}
                        placeholder="e.g. 4 bedrooms, kitchen & compound"
                        className="w-full px-4 py-3 rounded-2xl border border-stone-200 bg-white text-base sm:text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all"
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {SIZE_CHIPS.map((chip) => {
                        const active = propertySize === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setPropertySize(chip)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-amber-500 text-white border-amber-500'
                                : 'bg-white text-stone-600 border-stone-200 hover:border-amber-300 hover:bg-amber-50/40'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>

                    {/* Soft Order Summary Card */}
                    <div className="bg-stone-50/90 border border-stone-200/75 rounded-2xl p-4 text-xs sm:text-sm space-y-2">
                      <div className="flex justify-between gap-4">
                        <span className="text-stone-500 shrink-0">Service(s)</span>
                        <span className="font-semibold text-stone-900 text-right truncate">
                          {selectedServices.join(', ')}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-stone-500 shrink-0">Property</span>
                        <span className="font-semibold text-stone-900 text-right">{propertyCategory}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-stone-500 shrink-0">Date</span>
                        <span className="font-semibold text-stone-900 text-right">{displayDate}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-stone-500 shrink-0">Area</span>
                        <span className="font-semibold text-stone-900 text-right truncate">{district}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 pt-2.5 mt-1 border-t border-stone-200/75">
                        <div>
                          <span className="text-stone-600 font-medium block">Est. Quote (UGX)</span>
                          <span className="text-[11px] text-stone-400">{estimate.note}</span>
                        </div>
                        <span className="font-bold text-amber-700 text-right tabular-nums shrink-0">
                          {estimate.formatted}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Footer CTA (always visible without scrolling) */}
        {!orderSubmitted && step !== 3 && (
          <div className="px-6 sm:px-7 py-4 border-t border-stone-100 bg-[#FCFBF9] shrink-0">
            {step === 1 && (
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#22252A] hover:bg-[#141619] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Start Inspection Booking</span>
                <ArrowRight size={16} />
              </button>
            )}

            {step === 2 && (
              <button
                type="button"
                onClick={handleStep2Continue}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#22252A] hover:bg-[#141619] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continue ({selectedServices.length} selected)</span>
                <ArrowRight size={16} />
              </button>
            )}

            {step === 4 && (
              <button
                type="button"
                onClick={handleStep4Continue}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#22252A] hover:bg-[#141619] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            )}

            {step === 5 && (
              <button
                type="submit"
                form="booking-phone-form"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#22252A] hover:bg-[#141619] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            )}

            {step === 6 && (
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmOrder}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <MessageCircle size={18} />
                <span>Confirm Site Inspection on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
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
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl p-6 sm:p-10 bg-[#FCFBF9] border border-stone-200/80 rounded-[32px] text-[#1C1917] shadow-[0_24px_70px_-15px_rgba(28,25,23,0.22)] my-auto max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close treatment details"
          className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200/80 transition-colors text-stone-700 cursor-pointer z-10"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#1C1917] mb-3 pr-12">
          {project.title}
        </h2>

        <p className="text-base sm:text-lg text-stone-600 font-normal mb-8 leading-relaxed">
          {project.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {project.images.map((img, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-stone-200/80 h-56 sm:h-72 bg-[#F5F2EC]">
              <ResilientImage
                src={img}
                alt={`${project.title} view ${idx + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-stone-200/80">
          <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-stone-600 font-medium">
            <ShieldCheck size={18} className="text-[#D97706]" />
            <span>Pet &amp; Child Safe Formula · 100% Satisfaction Guarantee</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-700 font-medium uppercase tracking-wider text-xs hover:bg-stone-100 transition-colors cursor-pointer min-h-[44px]"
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
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-gray-200 rounded-xl text-base sm:text-sm text-[#141619] placeholder:text-gray-400 focus:outline-none focus:border-[#141619] resize-none"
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
  videoSrc?: string;
  label: string;
  imgClassName?: string;
}

const marqueeRow1: MarqueeItem[] = [
  {
    src: IMAGES.heroInspection,
    videoSrc: VIDEOS.coldFoggingFumigation,
    label: 'Cold Fogging Fumigation',
  },
  {
    src: IMAGES.cockroachChase,
    label: 'Rapid Roach Elimination',
    imgClassName: 'object-bottom scale-105',
  },
  {
    src: IMAGES.residentialControl,
    videoSrc: VIDEOS.pestTipsAnimation,
    label: 'Insect & Home Protection',
    imgClassName: 'object-[center_35%]',
  },
  { src: IMAGES.rodentStation, label: 'Rodent Bait Stations', imgClassName: 'object-[center_25%]' },
  { src: IMAGES.commercialFumigation, label: 'Commercial Compliance' },
  { src: IMAGES.termiteElimination, label: 'Thermal Termite Scan' },
  { src: IMAGES.bedbugThermal, label: 'Bed Bug Steam Control', imgClassName: 'object-[center_25%]' },
];

const marqueeRow2: MarqueeItem[] = [
  {
    src: IMAGES.commercialFumigation,
    videoSrc: VIDEOS.officeSpraying,
    label: 'Office & Suite Spraying',
  },
  {
    src: IMAGES.rodentMosquito,
    videoSrc: VIDEOS.thermalFoggingCrew,
    label: 'Thermal Fogging Crew',
  },
  {
    src: IMAGES.rodentMosquito,
    label: 'Mosquito Mist Barrier',
    imgClassName: 'object-[center_35%]',
  },
  {
    src: IMAGES.terraceScrub,
    label: 'Deep Floor Scrubbing',
    imgClassName: 'object-[center_28%]',
  },
  { src: IMAGES.termiteElimination, label: 'Structural Timber Protection' },
  { src: IMAGES.bedbugThermal, label: 'Zero-Odor Heat Treatment', imgClassName: 'object-[center_25%]' },
  { src: IMAGES.residentialControl, label: 'Baseboard Barrier Spray', imgClassName: 'object-[center_25%]' },
];

const servicesData = [
  {
    number: '01',
    title: 'Residential Fumigation & Control',
    description:
      'Targeted indoor fumigation and barrier spraying safe for children, pets, and everyday living spaces.',
    image: IMAGES.residentialControl,
    imageAlt: 'Pest control technician in respirator spraying targeted barrier mist along kitchen baseboards',
    highlights: [
      'Non-toxic botanical and low-impact perimeter barriers',
      'Targets ants, cockroaches, spiders, and household pests',
      'Thorough post-treatment clearance & safe re-entry',
    ],
    bookingKey: 'Residential Pest Control',
  },
  {
    number: '02',
    title: 'Commercial Fumigation & Sanitation',
    description:
      'Licensed structural fumigation and monitoring for restaurants, offices, food facilities, and Kampala warehouses.',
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
    imageAlt: 'Pest control technician using a thermal steam wand on hotel mattress seams',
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
      'Entry-point sealing, tamper-proof bait stations, and outdoor compound fogging to reclaim your property.',
    image: IMAGES.rodentMosquito,
    imageAlt: 'Pest control technician fogging garden hedges with a motorized mist blower at dusk',
    highlights: [
      'Tamper-resistant bait stations and entry exclusion',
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
      'Zero-downtime overnight fumigation, exterior rodent station setup, and power floor scrubbing across a busy food-grade facility, achieving 100% compliance.',
    images: [IMAGES.commercialFumigation, IMAGES.rodentStation, IMAGES.terraceScrub],
  },
  {
    id: '03',
    title: 'Ntinda Boutique Hotel Clear',
    description:
      'Rapid thermal bed bug eradication and preventative perimeter barrier completed within 24 hours, restoring rooms to guest-ready condition immediately.',
    images: [IMAGES.bedbugThermal, IMAGES.rodentMosquito, IMAGES.termiteElimination],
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
    avatar: IMAGES.reviewerFour,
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
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [reviews, setReviews] = useState(reviewsData);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState('Residential Pest Control');
  const [selectedSizeForBooking, setSelectedSizeForBooking] = useState('');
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

  // Dynamic canonical & og:url tags for SEO across deployed domains
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = window.location.origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = url;
  }, []);

  // Automatically ask visitors to rate the site after 12 seconds (once per session, without interrupting open modals)
  const hasAnyModalOpen = isBookingOpen || isEstimatorOpen || isRateModalOpen || Boolean(activeProject);
  const modalOpenRef = useRef(hasAnyModalOpen);
  useEffect(() => {
    modalOpenRef.current = hasAnyModalOpen;
  }, [hasAnyModalOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (window.sessionStorage.getItem('mwesige_rate_prompt_seen') === '1') return;
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      if (modalOpenRef.current) return;
      try {
        window.sessionStorage.setItem('mwesige_rate_prompt_seen', '1');
      } catch {
        // Ignore storage access restrictions
      }
      setIsRateModalOpen(true);
    }, 50000);

    return () => window.clearTimeout(timer);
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

  const openBookingWithService = (serviceName = 'Residential Pest Control', size = '') => {
    setMobileMenuOpen(false);
    setSelectedServiceForBooking(serviceName);
    setSelectedSizeForBooking(size);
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
    <div className="w-full min-h-screen bg-[#FCFBF9] text-[#1C1917] font-['Kanit',sans-serif] selection:bg-[#F59E0B] selection:text-[#1C1917] overflow-x-clip relative">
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
        initialSize={selectedSizeForBooking}
        onClose={() => setIsBookingOpen(false)}
      />
      <EstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onBookEstimate={(serviceKey, sizeLabel) => {
          setIsEstimatorOpen(false);
          openBookingWithService(serviceKey, sizeLabel);
        }}
      />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBook={() => openBookingWithService()}
      />
      <RateUsModal
        isOpen={isRateModalOpen}
        onClose={() => {
          try {
            window.sessionStorage.setItem('mwesige_rate_prompt_seen', '1');
          } catch {
            // Ignore storage access restrictions
          }
          setIsRateModalOpen(false);
        }}
        onSubmitReview={handleAddReview}
      />

      {/* Floating Bottom-Left WhatsApp Bubble (Icon Only) & Bottom-Right Small White Google Rate Us Button */}
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us"
        title="WhatsApp Us"
        className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#22c35e] text-white shadow-lg shadow-emerald-900/20 flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.647 1.787 6.667L2.56 29.333l6.827-1.787a13.28 13.28 0 0 0 6.617 1.76c7.363 0 13.333-5.97 13.333-13.302 0-7.364-5.97-13.337-13.333-13.337zm7.768 18.856c-.325.915-1.91 1.755-2.64 1.861-.674.098-1.525.14-2.461-.157-.568-.18-1.298-.42-2.235-.825-3.93-1.698-6.497-5.654-6.693-5.914-.195-.26-1.595-2.121-1.595-4.047 0-1.926 1.009-2.874 1.367-3.266.358-.391.78-.489 1.04-.489.26 0 .52.002.748.014.24.012.562-.091.879.671.325.783 1.107 2.707 1.205 2.903.098.195.163.423.033.683-.13.26-.195.423-.39.651-.195.228-.411.51-.586.684-.195.195-.398.407-.171.798.228.391 1.012 1.67 2.172 2.704 1.491 1.33 2.748 1.742 3.139 1.937.39.195.618.163.846-.098.228-.26.976-1.14 1.236-1.531.26-.391.52-.326.878-.195.358.13 2.279 1.075 2.669 1.27.391.195.651.293.749.456.097.163.097.945-.228 1.86z" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => {
          try {
            window.sessionStorage.setItem('mwesige_rate_prompt_seen', '1');
          } catch {
            // Ignore storage access restrictions
          }
          setIsRateModalOpen(true);
        }}
        aria-label="Rate Us on Google"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white hover:bg-stone-50 text-[#1C1917] border border-stone-200/90 shadow-lg shadow-stone-900/10 transition-all duration-200 hover:scale-105 active:scale-95 text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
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
      <div className="sticky top-0 z-40 w-full bg-[#FCFBF9]/95 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-8 py-2 flex items-center justify-between sm:justify-center gap-3 sm:gap-6 text-xs">
        <div className="flex items-center gap-2 text-stone-800 font-medium tracking-wide whitespace-nowrap">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
          </span>
          <span className="sm:hidden">Kawaala · Urgent Dispatch</span>
          <span className="hidden sm:inline">Urgent Infestation &amp; Cleaning Dispatch · Kawaala, Kampala</span>
        </div>

        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center gap-1.5 font-semibold text-[#B45309] hover:text-[#92400E] transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone size={13} className="shrink-0" />
          <span>{BUSINESS_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="min-h-[560px] min-h-[calc(100svh-37px)] h-auto sm:h-[calc(100vh-37px)] w-full flex flex-col justify-between overflow-hidden relative rounded-b-[28px] sm:rounded-b-[44px] shadow-[0_18px_48px_-24px_rgba(28,25,23,0.3)]"
      >
        {/* Background Image + Trimmed Hero Video Loop */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={IMAGES.heroInspection}
            alt="Mwesige Fumigation technician conducting residential perimeter inspection in Kampala"
            className="w-full h-full object-cover object-[center_20%] opacity-35"
          />
          <AutoPlayVideo
            src={VIDEOS.heroLoop}
            poster={IMAGES.heroInspection}
            priority
            className="absolute inset-0 w-full h-full object-cover object-[center_22%] opacity-75 sm:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/40 to-stone-950/80" />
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

        {/* Hero Rotating Rhyming Headline */}
        <div className="w-full px-4 sm:px-8 text-center z-10 my-auto py-8 sm:py-0">
          <div className="max-w-5xl mx-auto">
            <HeroRhymingHeadline />
          </div>
        </div>

        {/* Bottom Bar — extra bottom spacing so floating corner buttons never overlap CTAs */}
        <div className="flex flex-col sm:flex-row justify-end items-center sm:items-end px-4 sm:px-8 md:px-10 pb-24 sm:pb-22 md:pb-24 z-20 w-full gap-3 sm:gap-4 pointer-events-auto">
          <FadeIn delay={0} className="flex flex-col lg:flex-row items-center lg:items-start gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden lg:flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 hover:border-[#F59E0B] text-white font-medium uppercase tracking-wider text-xs transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Phone size={15} className="text-[#F59E0B]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <div className="flex flex-col items-center sm:items-end gap-2.5 w-full sm:w-auto">
              <BookVisitButton onClick={() => openBookingWithService()} className="w-full sm:w-auto text-center" />
              <button
                type="button"
                onClick={() => setIsEstimatorOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/95 hover:bg-emerald-400 text-stone-950 font-semibold text-xs tracking-wide border border-emerald-300/60 shadow-md shadow-emerald-950/25 transition-all duration-150 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap min-h-[38px]"
              >
                <Calculator size={14} className="shrink-0" />
                <span>Estimate Price</span>
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. MARQUEE SECTION */}
      <MarqueeSection />

      {/* 3. SAFE BY DESIGN SECTION */}
      <SafetySection onBookClick={() => openBookingWithService()} />

      {/* 4. SERVICES SECTION */}
      <ServicesSection onBookService={(serviceKey) => openBookingWithService(serviceKey)} />

      {/* 4.5. SCROLL-LOCKED BEFORE & AFTER PEST REVEAL + ESTIMATOR POP-UP TRIGGER */}
      <BeforeAfterSection onOpenEstimator={() => setIsEstimatorOpen(true)} />

      {/* 5. TREATMENTS SECTION */}
      <TreatmentsSection onOpenProject={(proj) => setActiveProject(proj)} />

      {/* 6. COMPACT MULTI-CARD REVIEWS SLIDER */}
      <ReviewsSection reviews={reviews} onBookClick={() => openBookingWithService()} />

      {/* 7. LIVE GOOGLE MAPS LOCATION & DISPATCH SECTION */}
      <LocationSection onBookClick={() => openBookingWithService()} />

      {/* COMPACT FOOTER */}
      <footer className="bg-[#F5F2EC] border-t border-stone-200/80 px-5 sm:px-8 md:px-10 pt-10 pb-24 text-stone-600 text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[#1C1917] font-semibold uppercase tracking-wider text-center sm:text-left">
            <MwesigeLogo className="w-7 h-7" />
            <span>{BUSINESS_INFO.name}</span>
          </div>
          <p className="text-center text-stone-600">
            {BUSINESS_INFO.address} ({BUSINESS_INFO.plusCode}) · {BUSINESS_INFO.phoneDisplay}
          </p>
          <button
            onClick={() => openBookingWithService()}
            className="text-[#B45309] hover:text-[#92400E] uppercase tracking-wider font-semibold cursor-pointer"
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
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const row1X = useTransform(scrollYProgress, [0, 1], [-420, -140]);
  const row2X = useTransform(scrollYProgress, [0, 1], [-120, -400]);

  const row1 = [...marqueeRow1, ...marqueeRow1];
  const row2 = [...marqueeRow2, ...marqueeRow2];

  return (
    <section ref={sectionRef} className="bg-[#FCFBF9] pt-10 sm:pt-16 pb-10 sm:pb-14 overflow-hidden relative">
      {/* Row 1: moves RIGHT */}
      <motion.div
        style={{ x: row1X }}
        className="flex gap-2.5 sm:gap-3.5 mb-2.5 sm:mb-3.5 w-max will-change-transform"
      >
        {row1.map((item, index) => (
          <div
            key={`r1-${index}`}
            className="w-[225px] sm:w-[340px] md:w-[380px] h-[165px] sm:h-[220px] md:h-[240px] rounded-2xl overflow-hidden shrink-0 bg-[#EAE5DC] border border-stone-200/80 shadow-sm relative group"
          >
            {item.videoSrc ? (
              <AutoPlayVideo
                src={item.videoSrc}
                poster={item.src}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${item.imgClassName || ''}`}
              />
            ) : (
              <ResilientImage
                src={item.src}
                alt={item.label}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${item.imgClassName || ''}`}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/10 to-transparent pointer-events-none" />
            <span className="absolute bottom-2.5 sm:bottom-3 left-3.5 sm:left-4 text-[10px] sm:text-xs uppercase tracking-widest text-white/95 font-medium pointer-events-none">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Row 2: moves LEFT */}
      <motion.div
        style={{ x: row2X }}
        className="flex gap-2.5 sm:gap-3.5 w-max will-change-transform"
      >
        {row2.map((item, index) => (
          <div
            key={`r2-${index}`}
            className="w-[225px] sm:w-[340px] md:w-[380px] h-[165px] sm:h-[220px] md:h-[240px] rounded-2xl overflow-hidden shrink-0 bg-[#EAE5DC] border border-stone-200/80 shadow-sm relative group"
          >
            {item.videoSrc ? (
              <AutoPlayVideo
                src={item.videoSrc}
                poster={item.src}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${item.imgClassName || ''}`}
              />
            ) : (
              <ResilientImage
                src={item.src}
                alt={item.label}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ${item.imgClassName || ''}`}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/10 to-transparent pointer-events-none" />
            <span className="absolute bottom-2.5 sm:bottom-3 left-3.5 sm:left-4 text-[10px] sm:text-xs uppercase tracking-widest text-white/95 font-medium pointer-events-none">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

// --- Safe By Design Section ---

function SafetySection({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section
      id="safety"
      className="min-h-[52vh] sm:min-h-[60vh] relative flex flex-col items-center justify-center px-4 sm:px-8 py-16 sm:py-22 overflow-hidden bg-[#F5F2EC] rounded-[28px] sm:rounded-[48px] mx-2 sm:mx-4 border border-stone-200/70"
    >
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto w-full">
        <ScrollWordFade
          as="h2"
          text="Safe By Design"
          className="text-[#1C1917] font-black uppercase leading-none tracking-tight select-none mb-10 sm:mb-12 text-balance"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
        />

        {/* Clean 3-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full mb-12">
          <FadeIn delay={0} y={14}>
            <div className="p-6 sm:p-7 bg-white border border-stone-200/80 rounded-2xl text-left h-full shadow-[0_8px_28px_-18px_rgba(28,25,23,0.14)]">
              <span className="text-[#D97706] font-bold text-sm tabular-nums block mb-2.5">01.</span>
              <ScrollWordFade
                as="h3"
                text="Inspect"
                className="text-[#1C1917] font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Locate active nesting sites, structural moisture, and hidden entry points."
                delayOffset={0.03}
                stagger={0.018}
                className="text-sm text-stone-600 font-normal leading-relaxed"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.05} y={14}>
            <div className="p-6 sm:p-7 bg-white border border-stone-200/80 rounded-2xl text-left h-full shadow-[0_8px_28px_-18px_rgba(28,25,23,0.14)]">
              <span className="text-[#D97706] font-bold text-sm tabular-nums block mb-2.5">02.</span>
              <ScrollWordFade
                as="h3"
                text="Treat"
                className="text-[#1C1917] font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Apply targeted, odor-free formulations safe around family and pets."
                delayOffset={0.03}
                stagger={0.018}
                className="text-sm text-stone-600 font-normal leading-relaxed"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} y={14}>
            <div className="p-6 sm:p-7 bg-white border border-stone-200/80 rounded-2xl text-left h-full shadow-[0_8px_28px_-18px_rgba(28,25,23,0.14)]">
              <span className="text-[#D97706] font-bold text-sm tabular-nums block mb-2.5">03.</span>
              <ScrollWordFade
                as="h3"
                text="Protect"
                className="text-[#1C1917] font-semibold uppercase tracking-wide text-lg mb-2"
              />
              <ScrollWordFade
                as="p"
                text="Seal perimeter access and build a lasting barrier against re-entry."
                delayOffset={0.03}
                stagger={0.018}
                className="text-sm text-stone-600 font-normal leading-relaxed"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} y={12}>
          <BookVisitButton onClick={onBookClick} />
        </FadeIn>
      </div>
    </section>
  );
}

// --- Services Section Component (Hidden Until Hover on Desktop or Tap on Mobile) ---

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  bookingKey: string;
}

interface ServiceDrawerRowProps {
  service: ServiceItem;
  index: number;
  isOpen: boolean;
  supportsHover: boolean;
  onMouseEnter: () => void;
  onClick: () => void;
  onBookService: (serviceKey: string) => void;
}

function ServiceDrawerRow({
  service,
  index,
  isOpen,
  supportsHover,
  onMouseEnter,
  onClick,
  onBookService,
}: ServiceDrawerRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), {
    stiffness: 420,
    damping: 32,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.2, 2.2]), {
    stiffness: 420,
    damping: 32,
    mass: 0.4,
  });
  const liftY = useSpring(0, { stiffness: 420, damping: 32 });
  const sheenOpacity = useSpring(0, { stiffness: 380, damping: 34 });

  const sheenBackground = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(520px circle at ${x}% ${y}%, rgba(245, 158, 11, 0.12), transparent 68%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!supportsHover || prefersReducedMotion || !rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
    liftY.set(-2);
    sheenOpacity.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    liftY.set(0);
    sheenOpacity.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.26,
        delay: Math.min(index * 0.035, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="py-1"
    >
      <motion.div
        ref={rowRef}
        onMouseEnter={onMouseEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          supportsHover && !prefersReducedMotion
            ? {
                rotateX,
                rotateY,
                y: liftY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`relative rounded-2xl transition-colors duration-150 will-change-transform ${
          isOpen
            ? 'bg-amber-50/55 shadow-[0_14px_38px_-18px_rgba(28,25,23,0.16)] ring-1 ring-amber-200/80'
            : 'hover:bg-[#F5F2EC]/80 hover:shadow-[0_12px_30px_-18px_rgba(28,25,23,0.12)]'
        }`}
      >
        {/* Subtle pointer-tracking amber sheen */}
        {supportsHover && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBackground, opacity: sheenOpacity }}
            className="pointer-events-none absolute inset-0 rounded-2xl z-0"
          />
        )}

        <button
          type="button"
          onClick={onClick}
          aria-expanded={isOpen}
          className="relative z-10 w-full py-6 sm:py-8 px-3 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 text-left group cursor-pointer"
        >
          <div className="flex items-start sm:items-center gap-4 sm:gap-8 flex-1">
            <span
              className={`font-black select-none shrink-0 tabular-nums transition-colors duration-150 ${
                isOpen ? 'text-[#D97706]' : 'text-[#141619] group-hover:text-[#D97706]'
              }`}
              style={{ fontSize: 'clamp(2rem, 5vw, 4.25rem)', lineHeight: 0.9 }}
            >
              {service.number}
            </span>

            <div className="flex-1 transition-transform duration-200 group-hover:translate-x-1">
              <ScrollWordFade
                as="h3"
                text={service.title}
                className="font-semibold uppercase tracking-tight text-[#1C1917]"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.8rem)' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center shrink-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-[#141619] transition-colors">
              {isOpen ? 'Open' : supportsHover ? 'Hover or Click' : 'Tap to View'}
            </span>
            <span
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                isOpen
                  ? 'bg-[#141619] text-[#F59E0B] border-[#141619] rotate-180'
                  : 'border-gray-300 text-[#141619] group-hover:border-[#141619] group-hover:bg-[#141619] group-hover:text-white'
              }`}
            >
              <ChevronDown size={18} />
            </span>
          </div>
        </button>

        {/* Downward Expandable Drawer — Subtle Fast Fade Only */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden"
            >
              <div className="px-3 sm:px-5 pb-7 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 aspect-[16/9]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between bg-[#F5F2EC] rounded-2xl p-5 sm:p-6 border border-stone-200/80">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#D97706] mb-3.5">
                      Included In Treatment
                    </h4>
                    <ul className="space-y-3 mb-6">
                      {service.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-gray-700 leading-snug"
                        >
                          <Check size={16} className="text-[#D97706] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(service.bookingKey)}
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-[#141619] hover:bg-[#F59E0B] text-white hover:text-[#141619] text-xs font-semibold uppercase tracking-widest transition-colors duration-150 cursor-pointer min-h-[44px]"
                  >
                    <span>Book {service.title}</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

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
      className="bg-[#FCFBF9] text-[#1C1917] px-4 sm:px-8 md:px-10 py-14 sm:py-24 relative z-10"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollWordFade
          as="h2"
          text="Services"
          className="font-black uppercase text-center mb-12 sm:mb-16 select-none text-[#1C1917]"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 5.25rem)', lineHeight: 1 }}
        />

        <div
          onMouseLeave={handleListMouseLeave}
          className="divide-y divide-stone-200/80 border-t border-b border-stone-200/80"
        >
          {servicesData.map((service, index) => (
            <ServiceDrawerRow
              key={service.number}
              service={service}
              index={index}
              isOpen={activeIndex === index}
              supportsHover={supportsHover}
              onMouseEnter={() => handleRowMouseEnter(index)}
              onClick={() => handleRowClick(index)}
              onBookService={onBookService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Scroll-Locked Before & After Pest Reveal + Estimator Modal ---

const ESTIMATOR_SIZE_OPTIONS = [
  { label: '1–2 Bedrooms', value: '1-2 bedrooms' },
  { label: '3–4 Bedrooms', value: '3-4 bedrooms' },
  { label: '5+ Beds / Villa', value: '5+ bedrooms villa' },
  { label: 'Office / Shop', value: 'Commercial floor' },
];

function EstimatorModal({
  isOpen,
  onClose,
  onBookEstimate,
}: {
  isOpen: boolean;
  onClose: () => void;
  onBookEstimate: (serviceKey: string, sizeLabel: string) => void;
}) {
  const [estService, setEstService] = useState('Fumigation & Pest Control');
  const [estSize, setEstSize] = useState('3-4 bedrooms');
  const [estCadence, setEstCadence] = useState('Quarterly');

  if (!isOpen) return null;

  const quickEstimate = estimateInspectionUGX({
    serviceIds: [estService],
    propertyCategory: estSize === 'Commercial floor' ? 'Commercial / Warehouse' : 'Residential Home',
    cadence: estCadence,
    propertySize: estSize,
  });

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#FCFBF9] text-[#1C1917] rounded-[28px] border border-stone-200/90 shadow-[0_24px_70px_-15px_rgba(28,25,23,0.25)] p-6 sm:p-7 space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#D97706] shrink-0">
              <Calculator size={18} />
            </span>
            <h3 className="text-xl font-bold text-[#1C1917] leading-tight">Price Estimator</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close price estimator"
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200/80 flex items-center justify-center text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Service Needed
            </label>
            <select
              value={estService}
              onChange={(e) => setEstService(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm font-medium text-[#1C1917] focus:outline-none focus:border-amber-500 focus:ring-3 focus:ring-amber-500/10"
            >
              {BOOKING_SERVICES.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Property Size
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ESTIMATOR_SIZE_OPTIONS.map((opt) => {
                const active = estSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEstSize(opt.value)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-amber-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: 'One-Time', label: 'One-Time' },
              { id: 'Quarterly', label: 'Quarterly (-10%)' },
            ].map((plan) => {
              const active = estCadence === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setEstCadence(plan.id)}
                  className={`flex-1 py-2.5 px-3 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-50 text-amber-800 border-amber-300'
                      : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-stone-200/80 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-stone-500">Estimated Range</span>
            <span className="text-xl sm:text-2xl font-black text-[#1C1917] tabular-nums">
              {quickEstimate.formatted}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onBookEstimate(estService, estSize)}
            className="w-full py-3.5 px-5 rounded-full bg-[#1C1917] hover:bg-[#F59E0B] text-white hover:text-[#1C1917] font-semibold text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[46px]"
          >
            <span>Book This Estimate</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function BeforeAfterSection({ onOpenEstimator }: { onOpenEstimator: () => void }) {
  const scrollTrackRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  // Smoothly map vertical scroll while pinned to horizontal Before→After wipe (0% → 100%)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 38,
    mass: 0.35,
  });

  const revealPct = useTransform(smoothProgress, [0.06, 0.92], [0, 100]);
  const beforeClip = useTransform(revealPct, (p) => `inset(0 0 0 ${p}%)`);
  const dividerLeft = useTransform(revealPct, (p) => `${p}%`);
  const beforeLabelOpacity = useTransform(revealPct, [0, 82, 96], [1, 1, 0]);
  const afterLabelOpacity = useTransform(revealPct, [4, 18, 100], [0, 1, 1]);

  // Keep manual drag/scrub synced with the pinned scroll range
  const scrubToClientX = (clientX: number) => {
    const frame = frameRef.current;
    const track = scrollTrackRef.current;
    if (!frame || !track) return;
    const frameRect = frame.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - frameRect.left) / frameRect.width));
    const trackTop = track.offsetTop;
    const scrollableDist = track.offsetHeight - window.innerHeight;
    if (scrollableDist <= 0) return;
    const mappedProgress = 0.06 + frac * (0.92 - 0.06);
    window.scrollTo({
      top: trackTop + mappedProgress * scrollableDist,
      behavior: 'auto',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    scrubToClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="results"
      ref={scrollTrackRef}
      className="relative h-[220vh] sm:h-[250vh] bg-[#F5F2EC] rounded-[28px] sm:rounded-[48px] mx-2 sm:mx-4 border border-stone-200/75"
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-10 py-6 sm:py-10">
        <div className="w-full max-w-5xl flex flex-col items-center gap-5 sm:gap-7">
          {/* Header Row — Title + Estimate Pop-up Trigger Button (no subtitle) */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2
              className="font-black uppercase tracking-tight text-[#1C1917] leading-none text-center sm:text-left"
              style={{ fontSize: 'clamp(1.85rem, 4.4vw, 3.4rem)' }}
            >
              See The Difference
            </h2>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#1C1917] text-[#1C1917] hover:text-white border border-stone-300 shadow-xs text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Calculator size={15} className="text-[#D97706]" />
              <span>Estimate Price</span>
            </button>
          </div>

          {/* Full-Width Scroll-Locked Pest-Control Before → After Frame */}
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[68svh] rounded-[22px] sm:rounded-[30px] overflow-hidden border border-stone-200/90 bg-stone-200 shadow-[0_22px_55px_-24px_rgba(28,25,23,0.24)] select-none touch-none cursor-ew-resize"
          >
            {/* After Image — Exact Same Kitchen, Completely Pest-Free */}
            <ResilientImage
              src={IMAGES.pestKitchenAfter}
              alt="Exact same kitchen after pest control treatment, completely pest-free"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before Image — Exact Same Kitchen, Infested With Pests (peels left→right as you scroll) */}
            <motion.div
              className="absolute inset-0 overflow-hidden pointer-events-none will-change-[clip-path]"
              style={{ clipPath: beforeClip }}
            >
              <ResilientImage
                src={IMAGES.pestKitchenBefore}
                alt="Exact same kitchen before pest control treatment with cockroaches and ants"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </motion.div>

            {/* Minimal Corner Labels */}
            <motion.span
              style={{ opacity: beforeLabelOpacity }}
              className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-stone-950/75 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-wider pointer-events-none"
            >
              Before
            </motion.span>
            <motion.span
              style={{ opacity: afterLabelOpacity }}
              className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#1C1917] text-[11px] font-semibold uppercase tracking-wider shadow-xs pointer-events-none"
            >
              After
            </motion.span>

            {/* Vertical Divider & Tactile Handle */}
            <motion.div
              className="absolute top-0 bottom-0 w-0.5 bg-white/95 shadow-[0_0_14px_rgba(0,0,0,0.4)] pointer-events-none will-change-transform"
              style={{ left: dividerLeft }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#1C1917] border border-stone-200 shadow-lg flex items-center justify-center">
                <SlidersHorizontal size={17} />
              </div>
            </motion.div>
          </div>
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
      className="bg-[#FCFBF9] text-[#1C1917] px-4 sm:px-8 md:px-10 py-16 sm:py-24 relative z-20"
    >
      <div className="max-w-6xl mx-auto mb-12 sm:mb-16 text-center">
        <ScrollWordFade
          as="h2"
          text="Treatments"
          className="text-[#1C1917] font-black uppercase leading-none tracking-tight select-none"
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
      className="md:sticky z-10 rounded-[24px] sm:rounded-[40px] border border-stone-200/85 bg-white p-4 sm:p-7 md:p-8 shadow-[0_20px_50px_-24px_rgba(28,25,23,0.16)] overflow-hidden"
    >
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex items-baseline gap-3 sm:gap-5">
          <span
            className="text-[#D97706] font-black select-none tabular-nums"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3.75rem)', lineHeight: 1 }}
          >
            {project.id}
          </span>
          <ScrollWordFade
            as="h3"
            text={project.title}
            className="text-base sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#1C1917]"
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
          className="self-start sm:self-auto"
        />
      </div>

      {/* Responsive image grid */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-4">
        <div className="col-span-2 md:col-span-5 grid grid-cols-2 md:flex md:flex-col gap-2.5 sm:gap-4">
          <div className="rounded-[16px] sm:rounded-[28px] overflow-hidden bg-[#F5F2EC] border border-stone-200/70 w-full h-[120px] sm:h-[180px] md:h-[220px]">
            <ResilientImage
              src={project.images[0]}
              alt={`${project.title} inspection`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="rounded-[16px] sm:rounded-[28px] overflow-hidden bg-[#F5F2EC] border border-stone-200/70 w-full h-[120px] sm:h-[210px] md:h-[270px]">
            <ResilientImage
              src={project.images[1]}
              alt={`${project.title} treatment`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
            />
          </div>
        </div>

        <div className="col-span-2 md:col-span-7 flex flex-col">
          <div className="rounded-[16px] sm:rounded-[28px] overflow-hidden bg-[#F5F2EC] border border-stone-200/70 w-full h-[190px] sm:h-[320px] md:h-full md:min-h-[506px]">
            <ResilientImage
              src={project.images[2]}
              alt={`${project.title} result`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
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
      className="bg-[#F5F2EC] text-[#1C1917] rounded-[28px] sm:rounded-[48px] mx-2 sm:mx-4 border border-stone-200/75 px-4 sm:px-8 md:px-10 py-14 sm:py-24 relative z-30"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-600 mb-2.5">
                <div className="flex items-center gap-0.5 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span>5.0 Google Reviews</span>
              </div>
              <ScrollWordFade
                as="h2"
                text="Homeowner Relief"
                className="font-black uppercase tracking-tight text-[#1C1917] leading-none"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)' }}
              />
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="w-11 h-11 rounded-full border border-stone-300 bg-white flex items-center justify-center text-[#1C1917] hover:bg-[#1C1917] hover:text-white hover:border-[#1C1917] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="w-11 h-11 rounded-full border border-stone-300 bg-white flex items-center justify-center text-[#1C1917] hover:bg-[#1C1917] hover:text-white hover:border-[#1C1917] transition-colors cursor-pointer"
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
              initial={{ opacity: 0, x: direction > 0 ? 18 : -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -18 : 18 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white border border-stone-200/80 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-[0_10px_28px_-20px_rgba(28,25,23,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-[#F59E0B]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-stone-500">
                        Google · {review.date}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#1C1917] leading-relaxed font-normal">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-200/70 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/40 shrink-0 bg-stone-200">
                      <ResilientImage
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#1C1917] truncate">{review.name}</div>
                      <div className="text-xs text-stone-500 truncate">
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
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-stone-200/70">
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
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === safeStartIndex ? 'w-7 bg-[#1C1917]' : 'w-2 bg-stone-300 hover:bg-stone-400'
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
      <iframe
        title={`${BUSINESS_INFO.name} Live Location Map`}
        src="https://maps.google.com/maps?q=Mwesige+Fumigation+And+Cleaning+Services,+8HW3%2B68+Kampala,+Uganda&t=&z=16&ie=UTF8&iwloc=&output=embed"
        className="w-full h-[320px] sm:h-[440px] border-0 block"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  if (isLoading || !placeLocation) {
    return (
      <div className="w-full h-[300px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center bg-[#F5F2EC]">
        <div className="w-9 h-9 rounded-full border-2 border-[#D97706] border-t-transparent animate-spin mb-3" />
        <span className="text-xs uppercase tracking-widest text-stone-600">
          Locating {BUSINESS_INFO.plusCode}…
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-[300px] sm:h-[420px] relative">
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
            maxWidth={240}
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
      className="bg-[#FCFBF9] text-[#1C1917] px-4 sm:px-8 md:px-10 py-14 sm:py-24 relative z-40"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Business Dispatch Info */}
            <div className="lg:col-span-5 bg-white border border-stone-200/85 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_45px_-22px_rgba(28,25,23,0.14)]">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-3">
                  <MapPin size={15} />
                  <span>{BUSINESS_INFO.address}</span>
                </div>
                <ScrollWordFade
                  as="h2"
                  text={BUSINESS_INFO.name}
                  className="font-black uppercase tracking-tight text-[#1C1917] leading-tight mb-5"
                  style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.25rem)' }}
                />

                <div className="space-y-4 border-t border-stone-200/80 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone size={17} className="text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-stone-500">Direct Phone</div>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-[#1C1917] font-semibold hover:text-[#B45309] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-stone-500">Location &amp; Plus Code</div>
                      <div className="text-[#1C1917] font-medium">
                        {BUSINESS_INFO.address} · {BUSINESS_INFO.plusCode}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={17} className="text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-stone-500">Hours</div>
                      <div className="text-[#1C1917] font-medium">{BUSINESS_INFO.hours}</div>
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
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full border border-stone-300 bg-white hover:border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white text-xs font-semibold uppercase tracking-widest transition-colors min-h-[44px]"
                >
                  <Navigation size={14} />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Platform Map Container */}
            <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden border border-stone-200/85 bg-[#F5F2EC] shadow-[0_18px_45px_-22px_rgba(28,25,23,0.14)]">
              {GOOGLE_MAPS_API_KEY ? (
                <APIProvider
                  apiKey={GOOGLE_MAPS_API_KEY}
                  language="en"
                  region="UG"
                  libraries={['places', 'marker', 'geocoding']}
                >
                  <KampalasBusinessMapContent />
                </APIProvider>
              ) : (
                <iframe
                  title={`${BUSINESS_INFO.name} Live Location Map`}
                  src="https://maps.google.com/maps?q=Mwesige+Fumigation+And+Cleaning+Services,+8HW3%2B68+Kampala,+Uganda&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-[320px] sm:h-[440px] border-0 block"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
