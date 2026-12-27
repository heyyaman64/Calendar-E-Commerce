import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ShoppingBag,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Check,
  Sparkles,
  FileImage,
  Ruler,
  BookOpen,
  Truck,
  CalendarDays,
  ShieldCheck,
  MessageCircle,
  Mail,
  Instagram,
  Camera,
  RefreshCw,
  Plus,
} from 'lucide-react';
import ProductVisual from './components/ProductVisual.jsx';
import Toast from './components/Toast.jsx';

// Lazy-load interactive modals so initial link load stays ultra fast
const CartDrawer = lazy(() => import('./components/CartDrawer.jsx'));
const CheckoutModal = lazy(() => import('./components/CheckoutModal.jsx'));
const GalleryLightbox = lazy(() => import('./components/GalleryLightbox.jsx'));

/* ==========================================================================
   EDITABLE STORE CONFIGURATION — Update everything here in seconds!
   ========================================================================== */
export const CONFIG = {
  // Store & Photographer Branding
  storeName: 'A Year Through the Wild — 2027 Calendar',
  shortBrand: 'Deepak Kumar',
  tagline: 'A Year Through the Wild',
  year: '2027',
  heroEyebrow: '2027 Gallery Edition · Shot Across India',
  heroDescription:
    'Twelve handpicked photographs from the high Himalayas, alpine meadows, starry Ladakh skies, and glowing Varanasi ghats — printed on archival 300 GSM matte art paper with 2027 Indian holidays marked.',

  // Payment Details (from your uploaded UPI QR code)
  upiPayeeName: 'Deepak Kumar',
  upiId: 'deepakanand215@okicici',
  qrImagePath: '/images/upi-qr.jpg', // Drop your replacement image in public/images/upi-qr.jpg

  // Contact & Social Links
  whatsappNumber: '7295988694', // 10-digit WhatsApp number (without +91)
  email: 'deepakanand215@gmail.com',
  instagramHandle: '@_thedipakkr_',
  instagramUrl: 'https://www.instagram.com/_thedipakkr_/',

  // Pricing & Shipping (INR)
  currency: '₹',
  shippingFee: 40, // Flat pan-India courier/shipping fee (set to 0 for Free Shipping)
  dispatchTime: '3–5 business days',

  // Hero Visual Assets (optimized WebP for instant load)
  heroCoverImage: '/images/hero-bg.webp',
  milkyWayBackdrop: '/images/milky-way-bg.webp',

  // Calendar Variants (Always available to order — no stock tracking)
  variants: [
    {
      id: 'desk',
      name: '2027 Desk Calendar',
      price: 280,
      size: 'A5 Portrait (6 × 8.5 in) · Easel Stand',
      badge: 'Most Popular',
      highlight: true,
      description:
        'A crisp wire-O bound tabletop calendar mounted on a sturdy dark easel stand — crafted to keep your workspace inspired through all 12 months of 2027.',
      features: [
        '300 GSM matte art paper (13 sheets: Cover + Jan–Dec)',
        'Sturdy dark tabletop easel stand included',
        'Matte black twin-loop wire-O spiral binding',
        '2027 Indian national holidays & festivals marked',
      ],
      thumb: '/images/thumbs/page-01.webp',
      previewMain: '/images/calendar/page-01.webp',
      previewSecondary: '/images/thumbs/page-09.webp',
      previewTertiary: '/images/thumbs/page-11.webp',
    },
  ],

  // Product Specifications
  specs: [
    {
      icon: 'paper',
      label: 'Paper Quality',
      value: '300 GSM Matte Art Card',
      detail: 'Non-reflective museum finish that renders deep shadows & golden highlights richly.',
    },
    {
      icon: 'dimensions',
      label: 'Dimensions',
      value: 'A5 Portrait (6 × 8.5 in)',
      detail: 'Compact upright tabletop size crafted for work desks, studios, and bedside shelves.',
    },
    {
      icon: 'binding',
      label: 'Binding Type',
      value: 'Wire-O + Easel Stand',
      detail: 'Matte black twin-loop spiral wire mounted on a sturdy dark tabletop stand.',
    },
    {
      icon: 'dispatch',
      label: 'Dispatch Time',
      value: '3–5 Business Days',
      detail: 'Carefully packed and shipped pan-India with tracking shared via WhatsApp.',
    },
    {
      icon: 'holidays',
      label: '2027 Holiday Grid',
      value: '12 Months + Cover (13 Pages)',
      detail: 'Clean monthly layout with major Indian national holidays and festivals highlighted.',
    },
    {
      icon: 'packaging',
      label: 'Protective Packaging',
      value: 'Rigid Flat Mailer',
      detail: 'Moisture-resistant sleeve and corner-guarded board so prints arrive crease-free.',
    },
  ],

  // Actual Extracted Calendar Pages (Cover + Jan–Dec 2027)
  galleryPages: [
    {
      id: 'cover',
      shortLabel: 'Cover',
      label: '2027 Cover Edition',
      location: 'Brahmatal, Uttarakhand',
      image: '/images/calendar/page-01.webp',
      thumb: '/images/thumbs/page-01.webp',
      note: 'Prayer flags and alpine cairn overlooking golden Himalayan sunrise peaks.',
    },
    {
      id: 'jan',
      shortLabel: 'Jan',
      label: 'January 2027',
      location: 'Gulmarg, Kashmir',
      image: '/images/calendar/page-02.webp',
      thumb: '/images/thumbs/page-02.webp',
      note: 'Fresh powder and quiet winter stillness through snow-laden pine ridges.',
    },
    {
      id: 'feb',
      shortLabel: 'Feb',
      label: 'February 2027',
      location: 'Sar Pass, Himachal Pradesh',
      image: '/images/calendar/page-03.webp',
      thumb: '/images/thumbs/page-03.webp',
      note: 'A single line of footprints climbing into cobalt high-altitude skies.',
    },
    {
      id: 'mar',
      shortLabel: 'Mar',
      label: 'March 2027',
      location: 'Valley of Flowers, Uttarakhand',
      image: '/images/calendar/page-04.webp',
      thumb: '/images/thumbs/page-04.webp',
      note: 'Wild pink alpine blossoms emerging softly from drifting mountain mist.',
    },
    {
      id: 'apr',
      shortLabel: 'Apr',
      label: 'April 2027',
      location: 'Spiti Valley, Himachal Pradesh',
      image: '/images/calendar/page-05.webp',
      thumb: '/images/thumbs/page-05.webp',
      note: 'Sunlit mountain slopes carved over mossy boulders and crisp Himalayan air.',
    },
    {
      id: 'may',
      shortLabel: 'May',
      label: 'May 2027',
      location: 'Alpine Meadow, Uttarakhand',
      image: '/images/calendar/page-06.webp',
      thumb: '/images/thumbs/page-06.webp',
      note: 'A solitary red jacket tracing scale against emerald valley walls.',
    },
    {
      id: 'jun',
      shortLabel: 'Jun',
      label: 'June 2027',
      location: 'Friendship Peak, Himachal Pradesh',
      image: '/images/calendar/page-07.webp',
      thumb: '/images/thumbs/page-07.webp',
      note: 'Base camp tent catching first golden light beneath sweeping cloud banks.',
    },
    {
      id: 'jul',
      shortLabel: 'Jul',
      label: 'July 2027',
      location: 'Hampta Pass, Himachal Pradesh',
      image: '/images/calendar/page-08.webp',
      thumb: '/images/thumbs/page-08.webp',
      note: 'A crimson ridge tent pitched against moody monsoon-blue granite walls.',
    },
    {
      id: 'aug',
      shortLabel: 'Aug',
      label: 'August 2027',
      location: 'Ladakh',
      image: '/images/calendar/page-09.webp',
      thumb: '/images/thumbs/page-09.webp',
      note: 'The Milky Way core rising cleanly over golden moonlit Himalayan peaks.',
    },
    {
      id: 'sep',
      shortLabel: 'Sep',
      label: 'September 2027',
      location: 'Kedar Tal, Uttarakhand',
      image: '/images/calendar/page-10.webp',
      thumb: '/images/thumbs/page-10.webp',
      note: 'Turquoise glacial melt resting silently beneath towering snow ridges.',
    },
    {
      id: 'oct',
      shortLabel: 'Oct',
      label: 'October 2027',
      location: 'Varanasi, Uttar Pradesh',
      image: '/images/calendar/page-11.webp',
      thumb: '/images/thumbs/page-11.webp',
      note: 'Festive fireworks reflecting golden embers across the glowing Ganga ghats.',
    },
    {
      id: 'nov',
      shortLabel: 'Nov',
      label: 'November 2027',
      location: 'Glacier Ridge, Uttarakhand',
      image: '/images/calendar/page-12.webp',
      thumb: '/images/thumbs/page-12.webp',
      note: 'Textured glacial moraine bathed in crisp late-autumn afternoon light.',
    },
    {
      id: 'dec',
      shortLabel: 'Dec',
      label: 'December 2027',
      location: 'Himachal Pradesh',
      image: '/images/calendar/page-13.webp',
      thumb: '/images/thumbs/page-13.webp',
      note: 'Warmly lit snow camp tents glowing under a crisp starry winter sky.',
    },
  ],
};

function formatPrice(amount) {
  return `${CONFIG.currency}${Number(amount).toLocaleString('en-IN')}`;
}

function SpecIcon({ name }) {
  const cls = 'h-5 w-5 text-[#e5a952]';
  switch (name) {
    case 'paper':
      return <FileImage className={cls} />;
    case 'dimensions':
      return <Ruler className={cls} />;
    case 'binding':
      return <BookOpen className={cls} />;
    case 'dispatch':
      return <Truck className={cls} />;
    case 'holidays':
      return <CalendarDays className={cls} />;
    default:
      return <ShieldCheck className={cls} />;
  }
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [toast, setToast] = useState(null);
  const [justAddedId, setJustAddedId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const startingPrice = useMemo(
    () => Math.min(...CONFIG.variants.map((v) => v.price)),
    []
  );

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const variant = CONFIG.variants.find((v) => v.id === entry.id);
          return variant ? { ...variant, quantity: entry.quantity } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const shippingFee = cartItems.length > 0 ? CONFIG.shippingFee : 0;
  const total = subtotal + shippingFee;

  const addToCart = (variant, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.id === variant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: variant.id, quantity: 1 }];
    });

    setJustAddedId(variant.id);
    setTimeout(() => setJustAddedId((curr) => (curr === variant.id ? null : curr)), 1200);

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`${variant.name} added to cart`);
    }
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activePage = CONFIG.galleryPages[featuredIndex];
  const cleanWhatsapp = CONFIG.whatsappNumber.replace(/\D/g, '').slice(-10);
  const directWhatsappUrl = `https://wa.me/91${cleanWhatsapp}?text=${encodeURIComponent(
    `Hi! I have a question about the 2027 Photography Calendar.`
  )}`;

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-[#f5f3ee]">
      {/* ================================================================
          FLOATING HEADER
          ================================================================ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0b0c0e]/85 py-3 backdrop-blur-xl shadow-lg shadow-black/30'
            : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#f5f3ee] transition hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5a952]/40 bg-[#e5a952]/10 text-[#e5a952]">
              <Camera className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-xl font-semibold tracking-wide">
                {CONFIG.shortBrand}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9ca0a8]">
                2027 Calendar
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-[#c9cbd1] md:flex">
            <a href="#gallery" className="transition hover:text-[#f5f3ee]">
              Preview Gallery
            </a>
            <a href="#editions" className="transition hover:text-[#f5f3ee]">
              Desk Calendar
            </a>
            <a href="#specs" className="transition hover:text-[#f5f3ee]">
              Specs
            </a>
            <a href="#contact" className="transition hover:text-[#f5f3ee]">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
            className="group relative flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-[#f5f3ee] backdrop-blur-md transition hover:border-[#e5a952]/60 hover:bg-white/10"
          >
            <ShoppingBag className="h-4 w-4 text-[#e5a952]" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#e5a952] px-1.5 text-[11px] font-bold tabular-nums text-[#0b0c0e]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <main id="top">
        {/* ================================================================
            HERO SECTION
            ================================================================ */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 lg:py-28">
          {/* Pre-blurred Tiny Hero Background (2.5 KB — zero GPU blur cost) */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src={CONFIG.heroCoverImage}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="h-full w-full scale-105 object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c0e]/75 via-[#0b0c0e]/75 to-[#0b0c0e]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(229,169,82,0.14),transparent_55%)]" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8">
            {/* Copy Column */}
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5a952]/30 bg-[#e5a952]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5a952]">
                <Sparkles className="h-3.5 w-3.5" />
                {CONFIG.heroEyebrow}
              </div>

              <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-[#f5f3ee] sm:text-6xl lg:text-7xl">
                {CONFIG.tagline}
                <span className="mt-2 block italic text-[#e5a952]">2027 Calendar</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#b9bcc4] sm:text-lg">
                {CONFIG.heroDescription}
              </p>

              {/* Price & CTA Row */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('editions')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e5a952] px-7 py-3.5 text-sm font-semibold text-[#0b0c0e] shadow-[0_12px_36px_rgba(229,169,82,0.28)] transition hover:bg-[#efc072] active:scale-[0.98] sm:w-auto"
                >
                  Buy Now — {formatPrice(startingPrice)}
                  <ArrowDown className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#f5f3ee] backdrop-blur-sm transition hover:border-white/30 hover:bg-white/10 sm:w-auto"
                >
                  Preview All 12 Months
                </button>
              </div>

              {/* Minimal Trust Row */}
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 text-xs text-[#9ca0a8] sm:text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e5a952]" />
                  300 GSM Matte Paper
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e5a952]" />
                  Indian Holidays Included
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e5a952]" />
                  Ships in {CONFIG.dispatchTime}
                </span>
              </div>
            </div>

            {/* Layered Real Calendar Cover Showcase */}
            <div className="relative mx-auto flex min-h-[380px] w-full max-w-[340px] items-center justify-center py-4 sm:min-h-[450px] sm:max-w-[520px] lg:min-h-[490px] lg:max-w-none">
              {/* Soft glow */}
              <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#e5a952]/18 blur-3xl sm:h-72 sm:w-72" />

              {/* Peeking left sheet (August Milky Way — fast thumb) */}
              <button
                type="button"
                onClick={() => setLightboxIndex(8)}
                aria-label="Preview August 2027 Ladakh"
                className="absolute hidden h-[270px] w-[192px] -translate-x-28 translate-y-4 -rotate-6 overflow-hidden rounded-md bg-white p-1.5 opacity-80 shadow-[0_24px_60px_rgba(0,0,0,0.75)] ring-1 ring-white/15 transition duration-500 hover:-translate-x-32 hover:opacity-100 sm:block xl:h-[310px] xl:w-[220px] xl:-translate-x-32"
              >
                <img
                  src="/images/thumbs/page-09.webp"
                  alt="August 2027 — Ladakh Milky Way"
                  width="341"
                  height="480"
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>

              {/* Peeking right sheet (October Varanasi — fast thumb) */}
              <button
                type="button"
                onClick={() => setLightboxIndex(10)}
                aria-label="Preview October 2027 Varanasi"
                className="absolute hidden h-[270px] w-[192px] translate-x-28 translate-y-4 rotate-6 overflow-hidden rounded-md bg-white p-1.5 opacity-80 shadow-[0_24px_60px_rgba(0,0,0,0.75)] ring-1 ring-white/15 transition duration-500 hover:translate-x-32 hover:opacity-100 sm:block xl:h-[310px] xl:w-[220px] xl:translate-x-32"
              >
                <img
                  src="/images/thumbs/page-11.webp"
                  alt="October 2027 — Varanasi"
                  width="341"
                  height="480"
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>

              {/* Center Primary 2027 Cover (LCP image — high priority) */}
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative z-10 w-[260px] overflow-hidden rounded-lg bg-white p-2 shadow-[0_34px_90px_rgba(0,0,0,0.88)] ring-1 ring-white/25 transition duration-500 hover:-translate-y-2 sm:w-[285px] lg:w-[295px] xl:w-[325px]"
              >
                <img
                  src={CONFIG.galleryPages[0].image}
                  alt="2027 Calendar Cover — Brahmatal, Uttarakhand"
                  width="894"
                  height="1258"
                  fetchPriority="high"
                  decoding="sync"
                  className="aspect-[894/1258] w-full rounded-[3px] object-cover"
                />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-center gap-1.5 rounded-full bg-black/70 px-3.5 py-1.5 text-[11px] font-medium text-[#f5f3ee] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#e5a952]" />
                  Click to inspect full page
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            INTERACTIVE PREVIEW GALLERY (Carousel + Clickable Grid)
            ================================================================ */}
        <section id="gallery" className="defer-section relative border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5a952]">
                  Inside the 2027 Edition
                </p>
                <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#f5f3ee] sm:text-5xl">
                  Twelve Months in the Wild
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9ca0a8] sm:text-base">
                  Flip through every actual calendar page — from snowy Gulmarg &amp; Sar Pass to
                  turquoise Kedar Tal, starry Ladakh, and Varanasi&apos;s golden Ganga. Click any
                  page to zoom in.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFeaturedIndex(
                      (featuredIndex - 1 + CONFIG.galleryPages.length) %
                        CONFIG.galleryPages.length
                    )
                  }
                  aria-label="Previous month"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f5f3ee] transition hover:border-[#e5a952]/60 hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFeaturedIndex((featuredIndex + 1) % CONFIG.galleryPages.length)
                  }
                  aria-label="Next month"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f5f3ee] transition hover:border-[#e5a952]/60 hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Featured Interactive Stage */}
            <div className="mt-10 grid items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-[#121419] p-5 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(featuredIndex)}
                  className="group relative overflow-hidden rounded-md bg-white p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition duration-300 hover:scale-[1.015]"
                >
                  <img
                    key={activePage.image}
                    src={activePage.image}
                    alt={`${activePage.label} — ${activePage.location}`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-[410px] w-auto max-w-full rounded-[2px] object-contain animate-fade-in sm:max-h-[490px]"
                  />
                  <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium text-[#f5f3ee] backdrop-blur-md transition group-hover:bg-[#e5a952] group-hover:text-[#0b0c0e]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Zoom
                  </span>
                </button>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5a952]">
                    Page {String(featuredIndex + 1).padStart(2, '0')} of {CONFIG.galleryPages.length}
                  </span>
                  <h3 className="mt-2 font-display text-4xl font-medium text-[#f5f3ee] sm:text-5xl">
                    {activePage.label}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-[#d4d6dc]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#e5a952]" />
                    {activePage.location}
                  </p>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-[#9ca0a8]">
                    {activePage.note}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(featuredIndex)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#f5f3ee] transition hover:border-[#e5a952]/50 hover:bg-white/10"
                    >
                      <Maximize2 className="h-4 w-4 text-[#e5a952]" />
                      Inspect Full Resolution
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('editions')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#e5a952]/15 px-5 py-2.5 text-sm font-semibold text-[#e5a952] transition hover:bg-[#e5a952]/25"
                    >
                      Order This Calendar
                    </button>
                  </div>
                </div>

                {/* Month Selector Pills */}
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9ca0a8]">
                    Jump to a Month
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CONFIG.galleryPages.map((page, idx) => (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => setFeaturedIndex(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                          idx === featuredIndex
                            ? 'bg-[#e5a952] text-[#0b0c0e] font-semibold shadow'
                            : 'border border-white/10 bg-white/[0.03] text-[#c9cbd1] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {page.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Full Clickable Thumbnail Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {CONFIG.galleryPages.map((page, idx) => {
                const isActive = idx === featuredIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => {
                      setFeaturedIndex(idx);
                      setLightboxIndex(idx);
                    }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#121419] p-2 text-left transition duration-300 hover:-translate-y-1 hover:border-[#e5a952]/50 ${
                      isActive ? 'border-[#e5a952]/60 ring-1 ring-[#e5a952]/30' : 'border-white/10'
                    }`}
                  >
                    <div className="relative aspect-[894/1258] w-full overflow-hidden rounded-lg bg-white">
                      <img
                        src={page.thumb}
                        alt={`${page.label} — ${page.location}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-[#e5a952] backdrop-blur-sm">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                    <div className="px-1 pt-2.5 pb-1">
                      <p className="text-xs font-semibold text-[#f5f3ee]">{page.label}</p>
                      <p className="mt-0.5 truncate text-[11px] text-[#9ca0a8]">{page.location}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            PRODUCT VARIANTS SECTION (Always Available)
            ================================================================ */}
        <section
          id="editions"
          className="defer-section relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
        >
          {/* Subtle atmospheric Milky Way glow */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src={CONFIG.milkyWayBackdrop}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-[0.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c0e] via-transparent to-[#0b0c0e]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5a952]">
                Limited Gallery Print
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#f5f3ee] sm:text-5xl">
                2027 Desk Calendar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9ca0a8] sm:text-base">
                Printed to order on archival 300 GSM matte art paper and shipped pan-India with flat{' '}
                {CONFIG.shippingFee === 0 ? 'free' : formatPrice(CONFIG.shippingFee)} courier.
                Always available to order.
              </p>
            </div>

            {(() => {
              const variant = CONFIG.variants[0];
              const isAdded = justAddedId === variant.id;
              return (
                <article className="group relative mx-auto mt-12 grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl border border-[#e5a952]/50 bg-gradient-to-br from-[#1b1814] via-[#13151b] to-[#101217] p-5 shadow-[0_30px_90px_rgba(229,169,82,0.12)] sm:p-8 lg:grid-cols-[1fr_1.08fr] lg:gap-10 lg:p-10">
                  {/* Left: Flagship Desk Calendar Visual */}
                  <div className="w-full">
                    <ProductVisual
                      variantId={variant.id}
                      coverImage={variant.previewMain}
                      secondaryImage={variant.previewSecondary}
                      tertiaryImage={variant.previewTertiary}
                      featured
                    />
                  </div>

                  {/* Right: Product Info & Actions */}
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5a952] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b0c0e] shadow-lg shadow-[#e5a952]/20">
                        <Sparkles className="h-3.5 w-3.5" />
                        {variant.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Available Now
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-4xl font-medium text-[#f5f3ee] sm:text-5xl">
                      {variant.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#9ca0a8]">{variant.size}</p>

                    <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-white/10 py-4">
                      <span className="text-4xl font-bold tabular-nums text-[#e5a952]">
                        {formatPrice(variant.price)}
                      </span>
                      <span className="text-xs font-medium text-[#9ca0a8]">
                        + {CONFIG.shippingFee === 0 ? 'Free' : formatPrice(CONFIG.shippingFee)}{' '}
                        pan-India courier (Total{' '}
                        <strong className="tabular-nums text-[#f5f3ee]">
                          {formatPrice(variant.price + CONFIG.shippingFee)}
                        </strong>
                        )
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#b2b5bd] sm:text-base">
                      {variant.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#d9dbe0]">
                      {variant.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e5a952]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => addToCart(variant, false)}
                        className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-6 py-3.5 text-sm font-semibold transition ${
                          isAdded
                            ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/15 bg-white/5 text-[#f5f3ee] hover:border-[#e5a952]/60 hover:bg-white/10'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" />
                            Added to Cart
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            Add to Cart
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(variant, true)}
                        className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e5a952] px-6 py-3.5 text-sm font-bold text-[#0b0c0e] shadow-lg shadow-[#e5a952]/20 transition hover:bg-[#efc072] active:scale-[0.99]"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Buy Now — {formatPrice(variant.price)}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* Simple Order Flow Steps Strip */}
            <div className="mt-14 grid gap-4 rounded-3xl border border-white/10 bg-[#121419]/90 p-6 sm:grid-cols-3 sm:gap-6 sm:p-8">
              {[
                {
                  step: '01',
                  title: 'Add to Cart & Fill Address',
                  desc: 'Pick your preferred edition(s) and enter your Indian shipping address.',
                },
                {
                  step: '02',
                  title: 'Pay via UPI & Enter UTR',
                  desc: 'Scan the QR or tap the UPI app link, then paste your 12-digit UTR number.',
                },
                {
                  step: '03',
                  title: 'Confirm on WhatsApp',
                  desc: 'One tap opens WhatsApp with your Order ID pre-filled. Tap Send and we pack!',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="font-display text-3xl font-semibold text-[#e5a952]">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#f5f3ee]">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#9ca0a8]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            PRODUCT SPECIFICATIONS SECTION
            ================================================================ */}
        <section id="specs" className="defer-section border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5a952]">
                Print Craft &amp; Specs
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#f5f3ee] sm:text-5xl">
                Made to Be Kept &amp; Framed
              </h2>
              <p className="mt-3 text-sm text-[#9ca0a8] sm:text-base">
                Every photograph is color-calibrated for tactile matte paper so it feels as rich in
                hand as it does on screen.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CONFIG.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-white/10 bg-[#121419] p-6 transition hover:border-[#e5a952]/35"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5a952]/25 bg-[#e5a952]/10">
                    <SpecIcon name={spec.icon} />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9ca0a8]">
                    {spec.label}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#f5f3ee]">{spec.value}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ca0a8]">{spec.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          FOOTER
          ================================================================ */}
      <footer id="contact" className="defer-section border-t border-white/10 bg-[#08090b] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5a952]/40 bg-[#e5a952]/10 text-[#e5a952]">
                  <Camera className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-2xl font-medium text-[#f5f3ee]">
                    {CONFIG.shortBrand}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#9ca0a8]">
                    {CONFIG.tagline} · {CONFIG.year}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9ca0a8]">
                All photographs are shot, edited, and independently published by{' '}
                {CONFIG.shortBrand}. Thank you for supporting independent travel photography.
              </p>
            </div>

            {/* Contact Links */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5a952]">
                Contact &amp; Orders
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#c9cbd1]">
                <li>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition hover:text-[#25D366]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    WhatsApp Support (+91 {cleanWhatsapp})
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 transition hover:text-[#e5a952]"
                  >
                    <Mail className="h-4 w-4 text-[#e5a952]" />
                    {CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition hover:text-[#e5a952]"
                  >
                    <Instagram className="h-4 w-4 text-[#e5a952]" />
                    {CONFIG.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>

            {/* Shipping & Returns */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5a952]">
                Shipping &amp; Returns
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#9ca0a8]">
                <li className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#e5a952]" />
                  <span>
                    Orders dispatch within <strong className="text-[#f5f3ee]">{CONFIG.dispatchTime}</strong>{' '}
                    after payment verification. Pan-India flat shipping:{' '}
                    <strong className="text-[#f5f3ee]">
                      {CONFIG.shippingFee === 0 ? 'Free' : formatPrice(CONFIG.shippingFee)}
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-[#e5a952]" />
                  <span>
                    Free replacement if your calendar arrives damaged in transit — just share a
                    quick photo or unboxing video on WhatsApp within 48 hours of delivery.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7f838d] sm:flex-row">
            <p>
              © {CONFIG.year} {CONFIG.shortBrand}. All photographs &amp; designs reserved.
            </p>
            <p>Festival dates may vary by region; please verify before planning.</p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Cart Pill when items in cart */}
      {totalItems > 0 && !isCartOpen && !isCheckoutOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed right-4 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#e5a952] px-5 py-3 text-sm font-bold text-[#0b0c0e] shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition hover:bg-[#efc072] sm:hidden"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {totalItems} · {formatPrice(total)}
          </span>
        </button>
      )}

      {/* ================================================================
          LAZY-LOADED MODALS / DRAWERS / TOAST
          ================================================================ */}
      <Suspense fallback={null}>
        {lightboxIndex !== null && (
          <GalleryLightbox
            pages={CONFIG.galleryPages}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={(idx) => setLightboxIndex(idx)}
            onOrderClick={() => scrollToSection('editions')}
          />
        )}

        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            subtotal={subtotal}
            shippingFee={shippingFee}
            total={total}
            formatPrice={formatPrice}
            onUpdateQty={updateQuantity}
            onRemove={removeFromCart}
            onCheckout={() => {
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            dispatchTime={CONFIG.dispatchTime}
          />
        )}

        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            config={CONFIG}
            cartItems={cartItems}
            subtotal={subtotal}
            shippingFee={shippingFee}
            total={total}
            formatPrice={formatPrice}
            onOrderComplete={() => setCart([])}
            onShowToast={showToast}
          />
        )}
      </Suspense>

      <Toast toast={toast} />
    </div>
  );
}
