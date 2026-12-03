import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Vape Shop Delhi | 60-90 Mins Express Delivery | Buy Genuine Vapes",
  },
  description: "Vape Shop Delhi – Buy 100% authentic disposable vapes, pod kits & nic salts. 30–60 min express doorstep delivery across Delhi NCR with Doorstep UPI.",
  alternates: {
    canonical: "https://www.vapeshop-delhi.com",
  },
  openGraph: {
    title: "Vape Shop Delhi | 60-90 Mins Express Delivery | Buy Genuine Vapes",
    description: "Vape Shop Delhi – Buy 100% authentic disposable vapes, pod kits & nic salts. 30–60 min express doorstep delivery across Delhi NCR with Doorstep UPI.",
    url: "https://www.vapeshop-delhi.com",
    siteName: "Vape Shop Delhi",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Delhi | 60-90 Mins Express Delivery | Buy Genuine Vapes",
    description: "Vape Shop Delhi – Buy 100% authentic disposable vapes, pod kits & nic salts. 30–60 min express doorstep delivery across Delhi NCR with Doorstep UPI.",
  },
};
import {
  Zap,
  ShieldCheck,
  PackageCheck,
  CreditCard,
  MapPin,
  Clock,
  ChevronRight,
  Flame,
  HelpCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Box,
  Truck,
  Layers,
  Award,
  Search,
  ExternalLink,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, STORE_INFO } from "@/data/products";
import { BLOG_POSTS } from "@/data/blogs";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";
import DelhiLiveCommandHub from "@/components/DelhiLiveCommandHub";
import CustomerReviews from "@/components/CustomerReviews";
import HomeCatalogSection from "@/components/HomeCatalogSection";
import HomeFaqAccordion from "@/components/HomeFaqAccordion";

const DELIVERY_HUBS = [
  {
    zone: "South Delhi",
    areas: "Saket, Hauz Khas, Greater Kailash (GK 1 & 2), Vasant Kunj, Defence Colony, Green Park, Malviya Nagar",
    time: "20–30 mins",
    status: "Instant Fleet",
    hubStation: "South Extension & Saket Dispatch Hub",
  },
  {
    zone: "Central Delhi",
    areas: "Connaught Place (CP), Barakhamba, Karol Bagh, Chanakyapuri, Patel Nagar, Rajendra Nagar",
    time: "15–25 mins",
    status: "Fastest Dispatch",
    hubStation: "Connaught Place Central Station",
  },
  {
    zone: "West Delhi",
    areas: "Dwarka (Sec 1-23), Rajouri Garden, Punjabi Bagh, Janakpuri, Paschim Vihar, Vikaspuri",
    time: "25–35 mins",
    status: "Active Fleet",
    hubStation: "Rajouri Garden & Dwarka Station",
  },
  {
    zone: "North Delhi",
    areas: "Rohini (Sec 1-24), Pitampura, Model Town, Civil Lines, Kamla Nagar, Shalimar Bagh",
    time: "25–35 mins",
    status: "Active Fleet",
    hubStation: "Pitampura & Rohini Hub",
  },
  {
    zone: "East Delhi",
    areas: "Mayur Vihar (Phase 1-3), Laxmi Nagar, Preet Vihar, Anand Vihar, Patparganj",
    time: "30–40 mins",
    status: "Hourly Express",
    hubStation: "Mayur Vihar Dispatch Point",
  },
  {
    zone: "Southwest & Aerocity",
    areas: "Aerocity Worldmark, T1 & T3 Airport Hotels, Mahipalpur, Vasant Vihar, Dhaula Kuan",
    time: "20–30 mins",
    status: "Priority Express",
    hubStation: "Aerocity Express Desk",
  },
  {
    zone: "Noida & Delhi NCR",
    areas: "Sector 18, Sector 62, Sector 137, Greater Noida, Indirapuram, Vaishali",
    time: "30–45 mins",
    status: "Express Fleet",
    hubStation: "Noida Sector 18 & Mayur Vihar Link",
  },
];

const DEVICE_COMPARISON = [
  {
    category: "Ultra-Capacity Disposables",
    popularModels: "Geek Bar Burj 80K, Arabisk 40K",
    puffs: "40,000 to 80,000",
    nicotine: "2% / 5% Nic Salt",
    priceRange: "₹2,200 – ₹3,500",
    bestFor: "Longest lifespan, heavy daily vapers, zero maintenance",
  },
  {
    category: "Smart Screen Disposables",
    popularModels: "Yuoto Digi 15K, Lost Mary MT15000",
    puffs: "15,000 Puffs",
    nicotine: "5% Nic Salt",
    priceRange: "₹1,450 – ₹1,800",
    bestFor: "Battery & juice percentage display, compact ergonomics",
  },
  {
    category: "Pocket Flagon Classics",
    popularModels: "EBCREATE BC5000, Elf Bar Raya D1",
    puffs: "5,000 to 13,000",
    nicotine: "2% / 5% Nic Salt",
    priceRange: "₹1,250 – ₹1,650",
    bestFor: "Discreet pocket carry, smooth draw, beginner friendly",
  },
  {
    category: "Refillable Pod Systems",
    popularModels: "Uwell Caliburn G3, Caliburn A3S",
    puffs: "Unlimited (Refillable)",
    nicotine: "Custom (20mg – 50mg)",
    priceRange: "₹1,999 – ₹2,499",
    bestFor: "Economical daily running cost, customizable flavors",
  },
];

const FAQS = [
  {
    q: "Where is the best vape shop in Delhi for authentic vapes?",
    a: "Vape Shop Delhi (www.vapeshop-delhi.com) is Delhi's most trusted online store for 100% genuine disposable vapes, pod systems, replacement coils, and imported nic salts. Every device is backed by official manufacturer holographic scratch-off QR codes, with lightning-fast 30 to 60-minute express courier delivery across South Delhi, Central Delhi, West Delhi, North Delhi, and Delhi NCR.",
  },
  {
    q: "How can I buy from a vape shop in Delhi with Doorstep UPI?",
    a: "Ordering with Doorstep UPI is seamless. Simply select your favorite vape on our website or text our 24/7 WhatsApp dispatch desk (+91 77422 43176). We ship via dedicated local couriers with zero advance payment required. You inspect the tamper-evident package at your doorstep and pay via cash or UPI (Google Pay, PhonePe, Paytm).",
  },
  {
    q: "How fast is delivery from Vape Shop Delhi to South Delhi, CP, and Dwarka?",
    a: "We maintain multiple active dispatch hubs across the capital. Deliveries to South Delhi (Saket, Hauz Khas, Greater Kailash, Vasant Kunj) and Central Delhi (Connaught Place) arrive in 15 to 30 minutes. Deliveries to West Delhi (Dwarka, Punjabi Bagh) and North Delhi (Rohini, Pitampura) arrive in 25 to 40 minutes.",
  },
  {
    q: "How do I verify the authenticity of a vape delivered in Delhi?",
    a: "Every vape, pod device, and coil pack we dispatch comes factory-sealed with the manufacturer's genuine anti-counterfeit holographic scratch-off security label. Simply scratch the protective silver coating to reveal your unique serial code and scan the QR code to authenticate directly on the brand's official security portal (Elf Bar, Yuoto, Lost Mary, Uwell, Geek Bar).",
  },
  {
    q: "Is doorstep packaging completely discreet and confidential?",
    a: "Yes, 100%. All orders are delivered in plain, unmarked, tamper-evident protective boxes with zero external logos, brand markings, or product descriptions, guaranteeing complete privacy for customers living in family homes, apartments, or corporate locations.",
  },
  {
    q: "What should I know regarding electronic cigarette regulations in India?",
    a: "Before ordering or purchasing electronic cigarette products in Delhi, adult consumers should be aware of the Government of India's Prohibition of Electronic Cigarettes Act (PECA), 2019.",
  },
  {
    q: "Do you deliver to hotels and business districts in Aerocity and Central Delhi?",
    a: "Yes! We provide priority delivery to all major hotels in Aerocity (JW Marriott, Andaz, Pullman, Roseate), business towers in Connaught Place, and residential addresses across South Delhi. Simply enter your hotel or building name and room number for seamless handover.",
  },
  {
    q: "Which disposable vape brand is most popular in Delhi right now?",
    a: "Our bestsellers in Delhi include Yuoto Thanos 5000, Lost Mary MT15000 Turbo, EBCREATE BC5000 US Edition, Geek Bar Burj 80000 Puffs, and Uwell Caliburn Pod Systems. We also carry fresh stocks of imported premium nicotine salt e-liquids like VGod and Nasty Juice.",
  },
  {
    q: "Can I get late night or 24/7 express vape delivery in Delhi?",
    a: "Yes, our hyperlocal delivery fleet in Delhi operates late hours for emergency refills. We deliver across South Delhi, Central Delhi, West Delhi, and Aerocity with express two-wheeler couriers and Doorstep UPI. You can message our WhatsApp dispatch desk (+91 77422 43176) anytime to check real-time rider availability.",
  },
  {
    q: "Do you deliver vapes to Noida, Greater Noida, and Gurgaon (Gurugram)?",
    a: "Yes! In addition to full coverage across New Delhi, we provide same-day express doorstep delivery to Noida (Sector 18, Sector 62, Sector 137), Greater Noida, and Gurgaon (DLF Phase 1-5, Cyber City, Golf Course Road). All orders come with factory scratch-off QR codes and Doorstep UPI.",
  },
  {
    q: "What is the difference between disposable vapes and refillable pod kits?",
    a: "Disposable vapes come pre-filled and pre-charged, offering 5,000 to 80,000 puffs with zero maintenance—ideal for hassle-free use and travel. Refillable pod kits (like Uwell Caliburn) require purchasing separate 30ml nicotine salt bottles, providing long-term cost savings (up to 40% cheaper over time) and custom flavor flexibility.",
  },
  {
    q: "What nicotine strengths are available at Vape Shop Delhi?",
    a: "We offer premium disposable vapes and nicotine salts ranging from 20mg (2%) for a smooth, milder throat hit to 50mg (5%) for users seeking a stronger, satisfying experience. All our e-liquids are 100% factory-sealed imported brands including VGod, Nasty Juice, and Dinner Lady.",
  },
  {
    q: "Where can I buy IQOS ILUMA i Prime and IQOS ILUMA i One in Delhi?",
    a: "Vape Shop Delhi stocks 100% authentic imported IQOS ILUMA i Prime, IQOS ILUMA i One Slate Blue, Moss Green, and Neon Multi-Color editions. Enjoy 30–60 minute express doorstep delivery across South Delhi, Connaught Place, Aerocity, Gurgaon, and Noida.",
  },
  {
    q: "What is the disposable vape price in Delhi (2026)?",
    a: "Authentic disposable vapes in Delhi start at ₹1,350 for 5,000-puff classics (EBCREATE BC5000), ₹2,000–₹2,500 for 13K–40K puff smart devices (Elfbar Raya D3, Ice King 40K, IGET B5000), and ₹2,700–₹3,500 for 50K–80K ultra-capacity vapes (IGET Move B50000, Geek Bar Burj 80K).",
  },
  {
    q: "Is there a vape shop open now near me in Delhi for urgent delivery?",
    a: "Yes! Our Delhi NCR express dispatch hubs in Saket, Connaught Place, Dwarka, Rohini, Mayur Vihar, and Aerocity operate daily from 10:00 AM to 11:30 PM. Message our WhatsApp desk (+91 77422 43176) for instant 30–60 minute doorstep delivery.",
  },
];

export default function HomePage() {
  // 1. Structured FAQ Schema (Schema.org FAQPage)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  // 2. Structured ItemList Schema (Schema.org ItemList)
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured Vape Devices & Disposables - Vape Shop Delhi",
    description:
      "Trending disposable vapes, refillable pod kits and e-liquids available with express doorstep delivery in Delhi.",
    url: "https://www.vapeshop-delhi.com",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.slice(0, 16).map((prod, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: prod.name,
      url: `https://www.vapeshop-delhi.com/product/${prod.slug}`,
      image: prod.image?.startsWith("http")
        ? prod.image
        : `https://www.vapeshop-delhi.com${prod.image || "/products/ebcreate-bc5000-disposable-pod-device.webp"}`,
    })),
  };

  // 3. Structured Service Schema for Delhi Express Delivery
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Hyperlocal Doorstep Vape Delivery",
    provider: {
      "@type": "LocalBusiness",
      name: STORE_INFO.name,
      telephone: STORE_INFO.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: STORE_INFO.address,
        addressLocality: "Delhi",
        addressRegion: "Delhi",
        postalCode: "110001",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Delhi",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vape Delivery Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "30-60 Min Express Delivery Delhi",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Doorstep UPI Vape Orders",
          },
        },
      ],
    },
  };

  return (
    <>
      {/* Search Engine Optimization JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero Auto-Slide Banner with Quick Neo-Dock */}
      <section className="w-full">
        <HeroSlider />
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10 py-3 sm:py-6">
        {/* 1. Template-Matched Hero Authority + Stats + Delhi Neighborhoods Strip (Compact Mobile & Desktop) */}
        <section className="rounded-2xl sm:rounded-3xl bg-white border border-orange-100/90 p-3.5 sm:p-6 lg:p-7 shadow-xs space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            {/* Left: Authority Heading & CTAs */}
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-3 text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-[10px] sm:text-xs font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                <span>100% Genuine Vape Shop</span>
                <span className="text-orange-300">•</span>
                <span className="text-slate-700">Delhi Express Hub</span>
              </div>

              <h1 className="text-xl sm:text-3xl lg:text-[36px] font-black text-slate-900 tracking-tight leading-[1.15]">
                Vape Shop Delhi —{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
                  #1 Authentic Store
                </span>{" "}
                &amp; 30-Min Fast Delivery
              </h1>

              <p className="text-[11px] sm:text-sm text-slate-600 leading-snug sm:leading-relaxed max-w-2xl">
                Looking for a verified <strong className="font-semibold text-slate-900">vape shop in Delhi</strong>? Get 100% genuine disposable vapes (Elf Bar, Lost Mary, Yuoto, Geek Bar), pod kits (Caliburn, Vaporesso), and nic salts delivered in 30–60 mins across Delhi NCR with Doorstep UPI.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5">
                <a
                  href="#bestsellers"
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-[11px] sm:text-xs font-bold shadow-sm shadow-orange-500/20 transition-all active:scale-95 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Explore Bestsellers</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="#delivery-zones"
                  className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-white hover:bg-orange-50/70 border border-slate-200 hover:border-orange-300 text-slate-800 text-[11px] sm:text-xs font-bold shadow-2xs transition-all whitespace-nowrap"
                >
                  <Truck className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span>Delivery Zones</span>
                </a>
              </div>
            </div>

            {/* Right: 3 Compact Stat Cards */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-orange-50/50 border border-orange-100 text-center space-y-0.5">
                <div className="text-base sm:text-xl lg:text-2xl font-black text-orange-600 tracking-tight whitespace-nowrap">
                  100%
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-600 whitespace-nowrap">
                  Authentic
                </div>
              </div>
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-orange-50/50 border border-orange-100 text-center space-y-0.5">
                <div className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight whitespace-nowrap">
                  30–60m
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-600 whitespace-nowrap">
                  Delhi Delivery
                </div>
              </div>
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-orange-50/50 border border-orange-100 text-center space-y-0.5">
                <div className="text-base sm:text-xl lg:text-2xl font-black text-orange-600 tracking-tight whitespace-nowrap">
                  10K+
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-600 whitespace-nowrap">
                  Happy Vapers
                </div>
              </div>
            </div>
          </div>

          {/* Neighborhoods Quick-Coverage Strip (Compact) */}
          <div className="pt-3.5 sm:pt-4 border-t border-orange-100/90 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-600 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> EXPRESS 30–60 MINUTES COVERAGE
                </span>
                <h2 className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                  Same-Day Delivery Across Delhi Neighborhoods
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  href="/locations"
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-orange-300 text-[11px] font-bold text-slate-700 hover:text-orange-600 transition-colors whitespace-nowrap"
                >
                  All Sectors &gt;
                </Link>
                <a
                  href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Vape Shop Delhi! Please check delivery ETA for my area.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-[11px] font-bold shadow-xs transition-all whitespace-nowrap"
                >
                  Check My Sector
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {[
                { name: "Saket", eta: "20m", slug: "saket" },
                { name: "Connaught Place", eta: "15m", slug: "connaught-place" },
                { name: "Hauz Khas", eta: "25m", slug: "hauz-khas" },
                { name: "Greater Kailash", eta: "25m", slug: "greater-kailash-1" },
                { name: "Vasant Kunj", eta: "25m", slug: "vasant-kunj" },
                { name: "Dwarka", eta: "30m", slug: "dwarka-sector-12" },
                { name: "Rajouri Garden", eta: "25m", slug: "rajouri-garden" },
                { name: "Punjabi Bagh", eta: "25m", slug: "punjabi-bagh" },
                { name: "Rohini", eta: "30m", slug: "rohini-sector-7" },
                { name: "Pitampura", eta: "25m", slug: "pitampura" },
                { name: "Mayur Vihar", eta: "30m", slug: "mayur-vihar-phase-1" },
                { name: "Aerocity", eta: "20m", slug: "aerocity" },
                { name: "Noida Sec 18", eta: "35m", slug: "noida-sector-18" },
                { name: "Cyber City GGN", eta: "30m", slug: "dlf-cyber-city" },
              ].map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/vape-shop/${hub.slug}`}
                  className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-white hover:bg-orange-50 border border-slate-200/90 hover:border-orange-300 text-[10px] sm:text-[11px] font-semibold text-slate-700 hover:text-orange-700 shadow-2xs transition-all"
                >
                  <MapPin className="w-2.5 h-2.5 text-orange-500 shrink-0" />
                  <span>{hub.name}</span>
                  <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium">({hub.eta})</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Interactive Catalog with Category Tabs + Live Search */}
        <HomeCatalogSection />

        {/* 3. Asymmetric Delhi Live Command Center & Bento Showcase (Desktop Hub below Bestsellers) */}
        <section className="hidden md:block w-full">
          <DelhiLiveCommandHub />
        </section>

        {/* 4. Delhi Vape Buying Guide & Device Comparison Table (Rich Snippet SEO Content) */}
        <section className="p-6 sm:p-8 rounded-[28px] sm:rounded-[36px] bg-white border border-orange-100 shadow-sm space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Comprehensive Buying Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Compare Vape Devices Available in Delhi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Whether you are looking for long-lasting high-puff disposables or cost-effective refillable pod systems, explore this quick comparison to find your ideal vape with instant delivery in Delhi.
            </p>
          </div>

          {/* Structured Responsive Table */}
          <div className="overflow-x-auto border border-orange-100 rounded-2xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-orange-50/80 border-b border-orange-100 text-slate-800 font-extrabold">
                  <th className="p-3.5 sm:p-4">Device Category</th>
                  <th className="p-3.5 sm:p-4">Popular Models</th>
                  <th className="p-3.5 sm:p-4">Puff Capacity</th>
                  <th className="p-3.5 sm:p-4">Nicotine Strength</th>
                  <th className="p-3.5 sm:p-4">Delhi Price</th>
                  <th className="p-3.5 sm:p-4">Ideal For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-50 text-slate-600">
                {DEVICE_COMPARISON.map((row, idx) => (
                  <tr key={idx} className="hover:bg-orange-50/30 transition-colors">
                    <td className="p-3.5 sm:p-4 font-black text-slate-900 whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="p-3.5 sm:p-4 font-semibold text-orange-700 whitespace-nowrap">
                      {row.popularModels}
                    </td>
                    <td className="p-3.5 sm:p-4 whitespace-nowrap font-medium">
                      {row.puffs}
                    </td>
                    <td className="p-3.5 sm:p-4 whitespace-nowrap">
                      {row.nicotine}
                    </td>
                    <td className="p-3.5 sm:p-4 font-extrabold text-slate-900 whitespace-nowrap">
                      {row.priceRange}
                    </td>
                    <td className="p-3.5 sm:p-4 leading-relaxed min-w-[200px]">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. 3-Step Simple Order Process for Delhi Customers (Ultra-Compact Banner) */}
        <section className="p-4 sm:p-5 sm:px-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-500/15 relative overflow-hidden space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/15 pb-2.5">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-100/90 block">
                Simple 3-Step Doorstep Courier
              </span>
              <h2 className="text-base sm:text-xl font-bold tracking-tight text-white mt-0.5">
                How Doorstep Vape Delivery Works in Delhi
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs text-orange-100/90 max-w-md hidden md:block">
              Order smoothly without advance payments. 30–60 min courier with Doorstep UPI &amp; scratch-code verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 relative z-10">
            {/* Step 1 */}
            <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/12 backdrop-blur-xs border border-white/20 flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 rounded-lg bg-white text-orange-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-xs">
                1
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Pick Device or WhatsApp</h3>
                <p className="text-[11px] text-orange-100/90 leading-snug mt-0.5">
                  Choose flavors online or message our Delhi WhatsApp desk.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/12 backdrop-blur-xs border border-white/20 flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 rounded-lg bg-white text-orange-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-xs">
                2
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Rider Dispatched in 10 Mins</h3>
                <p className="text-[11px] text-orange-100/90 leading-snug mt-0.5">
                  Nearest Delhi hub rider packs unmarked parcel and heads to you.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/12 backdrop-blur-xs border border-white/20 flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 rounded-lg bg-white text-orange-600 font-bold flex items-center justify-center text-xs shrink-0 shadow-xs">
                3
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-xs sm:text-sm text-white leading-tight">Verify QR &amp; Pay via Doorstep UPI</h3>
                <p className="text-[11px] text-orange-100/90 leading-snug mt-0.5">
                  Scan scratch code to verify originality, then pay via Cash or UPI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Delhi Delivery Hubs (100% Comprehensive Delhi Matrix) */}
        <section id="delivery-zones" className="p-6 sm:p-10 rounded-3xl bg-white border border-orange-100 shadow-sm space-y-8 scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
              Hyperlocal Delhi Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Express Delivery Across All Delhi Localities
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              30–60 min instant courier dispatched from our central Connaught Place &amp; South Delhi hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERY_HUBS.map((hub) => (
              <div
                key={hub.zone}
                className="p-4.5 rounded-2xl border border-orange-100 bg-orange-50/30 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-orange-600" />
                      {hub.zone}
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      {hub.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {hub.areas}
                  </p>
                </div>

                <div className="pt-2 border-t border-orange-100/80 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                    <Clock className="h-3 w-3 text-orange-600" /> ETA:
                  </span>
                  <span className="text-orange-700 font-extrabold">{hub.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Authenticity Verification Protocol (SEO Content Block) */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 border border-orange-200/80 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> 100% Genuine Factory Promise
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                How to Verify Authentic Vapes in Delhi
              </h2>
            </div>
            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                "Hi Vape Shop Delhi! I want to confirm authenticity for a device."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 border border-orange-200 px-3 py-1.5 rounded-xl bg-white shadow-2xs"
            >
              <span>Ask Authenticity Team</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
            At <strong>Vape Shop Delhi</strong>, we maintain a zero-tolerance policy against counterfeit or replica vapes. Every product in our inventory is factory sealed and features manufacturer-grade holographic security packaging.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <span className="font-extrabold text-slate-900 block text-xs">
                1. Locate Holographic Sticker
              </span>
              <p className="text-slate-500 leading-relaxed">
                Inspect the authentic holographic seal placed on the product box before unsealing.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <span className="font-extrabold text-slate-900 block text-xs">
                2. Scratch Silver Security Code
              </span>
              <p className="text-slate-500 leading-relaxed">
                Gently scratch off the protective coating to reveal your device&apos;s unique security key.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <span className="font-extrabold text-slate-900 block text-xs">
                3. Scan Official QR Code
              </span>
              <p className="text-slate-500 leading-relaxed">
                Scan with your phone camera to open the manufacturer security database and confirm original status.
              </p>
            </div>
          </div>
        </section>

        {/* 8. Pure Delhi SEO Authority Section (Helpful Content & Anti-Spam Compliant) */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-orange-50/60 via-white to-amber-50/40 border border-orange-200/80 shadow-2xs space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block">
              Official Delhi Vaping Guide &amp; Doorstep Delivery Network
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
              Buy 100% Authentic Vapes Online in Delhi – Express 30 to 60-Minute Doorstep Delivery
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Welcome to <strong>{STORE_INFO.name}</strong>, Delhi NCR&apos;s leading online destination for 100% genuine disposable vapes, refillable pod kits, replacement coils, and imported nicotine salt e-liquids. Designed specifically for adult vapers across the capital, we eliminate the common risks found in unregulated markets: <strong>counterfeit devices</strong>, <strong>unreliable delivery promises</strong>, and <strong>shady advance payment demands</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-xs sm:text-sm">
                <Truck className="w-4 h-4 text-orange-600 shrink-0" />
                Hyperlocal Delhi Fleet (30–60 Mins)
              </h3>
              <p className="text-slate-600 leading-relaxed text-[11px] sm:text-xs">
                We operate multiple localized dispatch stations across <strong>South Delhi (Saket, GK, Hauz Khas)</strong>, <strong>Central Delhi (Connaught Place, Karol Bagh)</strong>, <strong>West Delhi (Dwarka, Punjabi Bagh)</strong>, and <strong>North Delhi (Rohini, Pitampura)</strong>. Orders are dispatched immediately via dedicated two-wheeler couriers with live WhatsApp status tracking.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                Scratch QR Code Factory Guarantee
              </h3>
              <p className="text-slate-600 leading-relaxed text-[11px] sm:text-xs">
                Every device in our inventory is factory-sealed and backed by manufacturer holographic security labels. Simply scratch off the protective coating to reveal your unique serial code and scan it to authenticate directly on the official brand portal (Yuoto, Geek Bar, Elf Bar, Lost Mary, Uwell) before unsealing.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs space-y-1.5">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-xs sm:text-sm">
                <CreditCard className="w-4 h-4 text-amber-500 shrink-0" />
                100% Doorstep UPI &amp; Doorstep UPI
              </h3>
              <p className="text-slate-600 leading-relaxed text-[11px] sm:text-xs">
                Zero upfront financial risk. Inspect your discreet, unbranded package upon arrival at your doorstep in Delhi, then pay seamlessly via <strong>Doorstep UPI</strong> or scan the rider&apos;s UPI scanner using <strong>Google Pay, PhonePe, Paytm, or BHIM</strong>.
              </p>
            </div>
          </div>

          {/* Detailed Locality Coverage Matrix */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-orange-100/90 space-y-2.5">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              Coverage Localities Across Delhi &amp; National Capital Region (NCR)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-600">
              <div className="space-y-1">
                <span className="font-bold text-orange-700 block">South Delhi (20–30 Mins):</span>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  <Link href="/vape-shop/saket" className="hover:text-orange-600 underline">Saket</Link>,{" "}
                  <Link href="/vape-shop/hauz-khas" className="hover:text-orange-600 underline">Hauz Khas</Link>,{" "}
                  <Link href="/vape-shop/greater-kailash-1" className="hover:text-orange-600 underline">Greater Kailash</Link>,{" "}
                  <Link href="/vape-shop/vasant-kunj" className="hover:text-orange-600 underline">Vasant Kunj</Link>,{" "}
                  <Link href="/vape-shop/defence-colony" className="hover:text-orange-600 underline">Defence Colony</Link>,{" "}
                  <Link href="/vape-shop/green-park" className="hover:text-orange-600 underline">Green Park</Link>,{" "}
                  <Link href="/vape-shop/south-extension-1" className="hover:text-orange-600 underline">South Extension</Link>,{" "}
                  <Link href="/vape-shop/malviya-nagar" className="hover:text-orange-600 underline">Malviya Nagar</Link>.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-orange-700 block">Central Delhi (15–25 Mins):</span>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  <Link href="/vape-shop/connaught-place" className="hover:text-orange-600 underline">Connaught Place (CP)</Link>,{" "}
                  <Link href="/vape-shop/karol-bagh" className="hover:text-orange-600 underline">Karol Bagh</Link>,{" "}
                  <Link href="/vape-shop/chanakyapuri" className="hover:text-orange-600 underline">Chanakyapuri</Link>,{" "}
                  <Link href="/vape-shop/patel-nagar" className="hover:text-orange-600 underline">Patel Nagar</Link>,{" "}
                  <Link href="/vape-shop/rajendra-nagar" className="hover:text-orange-600 underline">Rajendra Nagar</Link>,{" "}
                  <Link href="/vape-shop/paharganj" className="hover:text-orange-600 underline">Paharganj</Link>.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-orange-700 block">West &amp; North Delhi (25–35 Mins):</span>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  <Link href="/vape-shop/dwarka-sector-12" className="hover:text-orange-600 underline">Dwarka</Link>,{" "}
                  <Link href="/vape-shop/punjabi-bagh" className="hover:text-orange-600 underline">Punjabi Bagh</Link>,{" "}
                  <Link href="/vape-shop/rajouri-garden" className="hover:text-orange-600 underline">Rajouri Garden</Link>,{" "}
                  <Link href="/vape-shop/janakpuri" className="hover:text-orange-600 underline">Janakpuri</Link>,{" "}
                  <Link href="/vape-shop/rohini-sector-7" className="hover:text-orange-600 underline">Rohini</Link>,{" "}
                  <Link href="/vape-shop/pitampura" className="hover:text-orange-600 underline">Pitampura</Link>,{" "}
                  <Link href="/vape-shop/model-town" className="hover:text-orange-600 underline">Model Town</Link>,{" "}
                  <Link href="/vape-shop/civil-lines" className="hover:text-orange-600 underline">Civil Lines</Link>.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-orange-700 block">East Delhi, Aerocity &amp; NCR:</span>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  <Link href="/vape-shop/mayur-vihar-phase-1" className="hover:text-orange-600 underline">Mayur Vihar</Link>,{" "}
                  <Link href="/vape-shop/laxmi-nagar" className="hover:text-orange-600 underline">Laxmi Nagar</Link>,{" "}
                  <Link href="/vape-shop/preet-vihar" className="hover:text-orange-600 underline">Preet Vihar</Link>,{" "}
                  <Link href="/vape-shop/aerocity" className="hover:text-orange-600 underline">Aerocity Hotels</Link>,{" "}
                  <Link href="/vape-shop/dlf-cyber-city" className="hover:text-orange-600 underline">Cyber City Gurgaon</Link>,{" "}
                  <Link href="/vape-shop/noida-sector-18" className="hover:text-orange-600 underline">Noida Sector 18</Link>.
                </p>
              </div>
            </div>
          </div>

          {/* Popular Delhi Searches Cloud */}
          <div className="pt-3 border-t border-orange-100 space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Trending Searches in Delhi:
            </span>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                { label: "Vape Shop Delhi", href: "/products" },
                { label: "Vape Shop in Delhi", href: "/products" },
                { label: "Best Vape Shop Delhi", href: "/products" },
                { label: "Best Vape Shop in Delhi", href: "/products" },
                { label: "Vape Shop Near Me", href: "/contact" },
                { label: "Vape Delivery Delhi", href: "/products" },
                { label: "Vape Shop South Delhi", href: "/products" },
                { label: "Vape Shop West Delhi", href: "/products" },
                { label: "Disposable Vape Delhi", href: "/category/disposable-vapes" },
                { label: "Vape Price in Delhi", href: "/products" },
                { label: "South Delhi Vape Delivery", href: "/products" },
                { label: "Yuoto Thanos Delhi", href: "/product/yuoto-digi-15000-disposable-pod-device" },
                { label: "Lost Mary 15000 Puffs Delhi", href: "/product/lost-mary-nera-fullview-70000-disposable-kit" },
                { label: "Elf Bar BC5000 Delhi", href: "/product/ebcreate-bc5000-disposable-pod-device-us-edition" },
                { label: "Geek Bar Burj 80K Delhi", href: "/product/geek-bar-burj-80000-disposable-pod-device" },
                { label: "Uwell Caliburn Pods Delhi", href: "/product/uwell-caliburn-a2-pod-system" },
                { label: "IGET Moon Disposables", href: "/product/iget-move-b50000-disposable-pod-device" },
                { label: "Connaught Place Vape Store", href: "/contact" },
                { label: "Dwarka Vape Delivery", href: "/products" },
                { label: "Saket & GK Vapes", href: "/products" },
                { label: "Express Vape Delivery Delhi", href: "/products" },
                { label: "Late Night Vape Delivery Delhi", href: "/contact" },
              ].map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-slate-700 hover:text-orange-700 hover:border-orange-400 font-semibold shadow-2xs transition-colors"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Vape Guides & Buyer Education */}
        <section className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Buyer Education &amp; Guides
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Vape Guides &amp; Insights
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Authenticity checks, puff comparisons, and express delivery details for Delhi vapers.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 hover:translate-x-1 transition-all"
            >
              <span>View All Guides</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group p-5 rounded-2xl sm:rounded-3xl bg-white border border-orange-100 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-1 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full font-extrabold bg-orange-50 text-orange-700 border border-orange-200">
                      {post.badge}
                    </span>
                    <span className="text-slate-400 font-medium">{post.readTime}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 10. Verified Customer Reviews (Loved across Delhi NCR) */}
        <section className="w-full">
          <CustomerReviews />
        </section>

        {/* 10.5 About Us Section (2-Column Template Layout) */}
        <section className="rounded-3xl bg-white border border-orange-100 p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-600 block">
                ABOUT US
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                Vape Shop Delhi – Premium Vapes,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
                  Pods &amp; E-Liquids
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Welcome to <strong>Vape Shop Delhi</strong>, a premier destination for customers looking for a curated range of vape products, disposable vapes, pod systems, and e-liquids in Delhi. We focus on providing genuine products, clear product information, verified scannable authentication, and responsive customer support.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our collection includes products from popular international brands such as <strong>Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geek Bar, Yuoto, and IGET</strong>. Whether you&apos;re searching for disposable vapes in Delhi, refillable vape pods, premium nicotine salts, or replacement coils, our range is designed to make product discovery simple and convenient.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We serve customers across Delhi NCR—including <strong>South Delhi (Saket, Hauz Khas, GK), Central Delhi (Connaught Place), West Delhi (Dwarka, Rajouri Garden), North Delhi (Rohini, Pitampura), East Delhi, and Noida/Gurgaon</strong>—with fast same-day local delivery support (within 30–60 mins) and responsive assistance.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-100 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-orange-200/80 text-orange-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">100% Authentic</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Original products sourced from authorized channels with verifiable scratch QR codes.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-100 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-orange-200/80 text-orange-600 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Same-Day Support</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Quick replies on WhatsApp &amp; 30–60 mins express courier dispatch across all Delhi pin codes.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border-2 border-orange-400/80 shadow-xs flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Curated Range</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Best-selling devices &amp; rich imported flavors, always in stock and ready to ship in Delhi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Why We Are Delhi's #1 Choice (3-Card Trust Grid) */}
        <section className="space-y-6 pt-2">
          <div className="text-center space-y-2">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-orange-600 block">
              UNMATCHED QUALITY
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Why We Are Delhi&apos;s #1 Choice
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
              Every single piece is backed by our zero-counterfeit guarantee and genuine QR verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-orange-100 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/70 text-orange-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">100% Genuine Guaranteed</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Scan the security hologram scratch sticker on every product package directly on brand official websites before paying.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-orange-100 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/70 text-orange-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">30–60 Mins Express Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Got a craving? Our hyperlocal courier network delivers straight to your doorstep across Delhi NCR in 30 to 60 minutes.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-orange-100 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/70 text-orange-600 flex items-center justify-center">
                <PackageCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">100% Discreet Packaging</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect your complete privacy.
              </p>
            </div>
          </div>
        </section>

        {/* 12. Interactive FAQ Accordion (Delhi Specific with FAQPage Schema) */}
        <HomeFaqAccordion faqs={FAQS} />
      </main>
    </>
  );
}
