import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Zap,
  ShieldCheck,
  Truck,
  QrCode,
  MessageCircle,
} from "lucide-react";
import { STORE_INFO, CATEGORIES } from "@/data/products";
import { LOCALITIES } from "@/data/localities";
import { BRANDS } from "@/data/brands";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const TRENDING_SEARCHES = [
    { text: "Vape Shop Delhi", href: "/" },
    { text: "Vape Shop Near Me Delhi", href: "/vape-shop/connaught-place" },
    { text: "Buy Vapes Online Delhi", href: "/products" },
    { text: "Disposable Vapes Delhi", href: "/category/disposable-vapes" },
    { text: "Same Day Vape Delivery Delhi", href: "/#delivery-zones" },
    { text: "Elfbar BC5000 Delhi Price", href: "/product/ebcreate-bc5000-disposable-pod-device-us-edition" },
    { text: "Uwell Caliburn Pod Kit Delhi", href: "/product/uwell-caliburn-a2-pod-system" },
    { text: "Lost Mary Nera 70K Delhi", href: "/product/lost-mary-nera-fullview-70000-disposable-kit" },
    { text: "Geek Bar Burj 80000 Puffs Delhi", href: "/product/geek-bar-burj-80000-disposable-pod-device" },
    { text: "Yuoto Digi 15000 Puffs Delhi", href: "/product/yuoto-digi-15000-disposable-pod-device" },
    { text: "Vape Store South Delhi", href: "/vape-shop/saket" },
    { text: "Discreet Vape Delivery NCR", href: "/blog/cash-on-delivery-vape-order-delhi-guide-safety-packaging" },
    { text: "Nicotine Salts Delhi Store", href: "/category/e-liquids" },
    { text: "100% Genuine Scannable Vapes", href: "/blog/how-to-verify-authentic-disposable-vapes-anti-counterfeit-qr-code" },
  ];

  const EXPRESS_HUB_LINKS = [
    { label: "Vape Delivery Saket & GK (20-30 Mins)", href: "/vape-shop/saket" },
    { label: "Vape Shop Connaught Place (CP)", href: "/vape-shop/connaught-place" },
    { label: "Vape Delivery Hauz Khas & Green Park", href: "/vape-shop/hauz-khas" },
    { label: "Vape Store Dwarka & West Delhi", href: "/vape-shop/dwarka-sector-12" },
    { label: "Vape Shop Rajouri Garden & Punjabi Bagh", href: "/vape-shop/rajouri-garden" },
    { label: "Same-Day Delivery Rohini & Pitampura", href: "/vape-shop/rohini-sector-7" },
    { label: "Vape Delivery Mayur Vihar & East Delhi", href: "/vape-shop/mayur-vihar-phase-1" },
    { label: "Vape Shop Aerocity & IGI Hotels", href: "/vape-shop/aerocity" },
    { label: "Vape Delivery Noida & Gurgaon NCR", href: "/vape-shop/noida-sector-18" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-20 pt-12 pb-10 selection:bg-orange-950 selection:text-orange-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. Main 4-Column Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800/80">
          {/* Column 1: Brand + Description + 4 Trust Badges + Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-md border border-orange-500/40">
                <Image
                  src="/vape-shop-delhi-logo.png"
                  alt="Vape Shop Delhi Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-xl font-black tracking-tight leading-none">
                  <span className="text-white">VAPE SHOP</span>
                  <span className="text-orange-400 font-extrabold ml-1.5">DELHI</span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 tracking-[0.22em] uppercase mt-1">
                  VAPESHOP-DELHI.COM
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed">
              Vape Shop Delhi is Delhi NCR&apos;s #1 most trusted online destination for 100% verified, original imported disposable vapes, refillable pod kits, coils, and premium nicotine salts. Serving every Delhi neighborhood with rapid same-day 30 to 60 minutes express delivery, unbranded discreet tamper-evident packaging, and manufacturer scannable anti-counterfeit QR verification.
            </p>

            {/* 2x2 Trust Pills Grid */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
                <Truck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>30-60m DEL Express</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
                <QrCode className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200">
                <Zap className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>

            {/* Contact Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Vape Shop Delhi! I want to order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{STORE_INFO.phone}</span>
              </a>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>Call Helpline</span>
              </a>
              <a
                href={`mailto:${STORE_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                <span>{STORE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: TOP BRANDS DELHI */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>TOP BRANDS DELHI</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {BRANDS.slice(0, 9).map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/brand/${b.slug}`}
                    className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-slate-600">&rsaquo;</span>
                    <span>{b.name} ({b.bestKnownFor.split(",")[0]})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CATEGORIES */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>CATEGORIES</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-slate-600">&rsaquo;</span>
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5 font-semibold text-orange-400"
                >
                  <span>&rsaquo;</span>
                  <span>All Products Catalog</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-slate-600">&rsaquo;</span>
                  <span>Delhi Vape Guides &amp; Blog</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-slate-600">&rsaquo;</span>
                  <span>About Authenticity Lab</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-slate-600">&rsaquo;</span>
                  <span>Contact &amp; Dispatch</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: DELHI EXPRESS HUBS */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>DELHI EXPRESS HUBS</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {EXPRESS_HUB_LINKS.map((hub) => (
                <li key={hub.href}>
                  <Link
                    href={hub.href}
                    className="hover:text-orange-400 transition-colors flex items-start gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{hub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. All 114 Delhi NCR Locality Directory (Compact Scrollable Grid for SEO Crawlability) */}
        <div className="pb-6 border-b border-slate-800/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-white uppercase tracking-wider">
              DELHI NCR EXPRESS DELIVERY DIRECTORY ({LOCALITIES.length} LOCALITIES):
            </span>
            <span className="text-[11px] text-slate-500">
              Cash on Delivery (COD) &amp; Doorstep UPI across all zones
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {LOCALITIES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/vape-shop/${loc.slug}`}
                className="px-2 py-0.5 rounded bg-slate-900 hover:bg-orange-950 border border-slate-800 hover:border-orange-500/50 text-[10px] sm:text-[11px] text-slate-400 hover:text-orange-300 transition-colors"
                title={`Vape Shop in ${loc.name}, ${loc.zone}`}
              >
                Vape Shop {loc.name}
              </Link>
            ))}
          </div>
        </div>

        {/* 3. Trending Delhi Vape Searches */}
        <div className="pb-6 border-b border-slate-800/80 space-y-3">
          <div className="text-[11px] font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <span>TRENDING DELHI VAPE SEARCHES</span>
            <span className="text-orange-500">•</span>
            <span className="text-orange-400">100% AUTHENTIC STOCK</span>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {TRENDING_SEARCHES.map((item) => (
              <Link
                key={item.text}
                href={item.href}
                className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-400 hover:text-orange-300 hover:border-orange-500/40 transition-colors"
              >
                {item.text}
              </Link>
            ))}
          </div>
        </div>

        {/* 4. Bottom Copyright & Legal Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {STORE_INFO.name} ({STORE_INFO.domain}). All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 text-xs">
            <Link href="/about" className="hover:text-orange-400 transition-colors">
              About Us
            </Link>
            <Link href="/products" className="hover:text-orange-400 transition-colors">
              All Products
            </Link>
            <Link href="/contact" className="hover:text-orange-400 transition-colors">
              Contact &amp; Support
            </Link>
            <Link href="/privacy" className="hover:text-orange-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-orange-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
