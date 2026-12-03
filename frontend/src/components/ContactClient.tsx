"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  ChevronRight,
  MessageCircle,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
import { STORE_INFO } from "@/data/products";

const QUICK_ACTIONS = [
  {
    icon: Zap,
    title: "Instant Doorstep Order",
    desc: "Order directly via WhatsApp for 30-60 min doorstep delivery across Delhi.",
    message: "Hi Vape Shop Delhi! I want to place a quick order for express delivery in Delhi NCR.",
    badge: "Fastest Option",
    badgeColor: "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
  },
  {
    icon: Sparkles,
    title: "Flavor & Nic Salt Advice",
    desc: "Need recommendations? Ask our flavor specialist about top trending ice flavors.",
    message: "Hi Vape Shop Delhi! Can you recommend your best selling flavors in stock?",
    badge: "Expert Advice",
    badgeColor: "bg-orange-100 text-orange-700",
  },
  {
    icon: ShieldCheck,
    title: "Device & Stock Inquiry",
    desc: "Check stock availability for Elfbar, Yuoto, Lost Mary, or Caliburn kits.",
    message: "Hi Vape Shop Delhi! I want to check availability for specific vape devices.",
    badge: "Live Stock",
    badgeColor: "bg-amber-100 text-amber-800",
  },
  {
    icon: Truck,
    title: "Track Rider & Delivery ETA",
    desc: "Already ordered? Get real-time dispatch updates and Delhi rider ETA.",
    message: "Hi Vape Shop Delhi! Can you share rider ETA and status for my recent order?",
    badge: "Live Tracking",
    badgeColor: "bg-orange-100 text-orange-800",
  },
];

const DELHI_SECTORS = [
  { name: "South Delhi (Saket, Hauz Khas, GK)", slug: "saket", time: "15-25 mins" },
  { name: "Vasant Kunj & Vasant Vihar", slug: "vasant-kunj", time: "20-30 mins" },
  { name: "Central Delhi & Connaught Place", slug: "connaught-place", time: "15-25 mins" },
  { name: "West Delhi (Dwarka, Punjabi Bagh)", slug: "dwarka-sector-12", time: "25-35 mins" },
  { name: "North Delhi (Rohini, Pitampura)", slug: "rohini-sector-7", time: "25-35 mins" },
  { name: "East Delhi (Mayur Vihar, Laxmi Nagar)", slug: "mayur-vihar-phase-1", time: "30-40 mins" },
  { name: "Aerocity & Airport Hotels", slug: "aerocity", time: "15-25 mins" },
  { name: "Noida & Gurgaon NCR", slug: "noida-sector-18", time: "30-45 mins" },
];

export default function ContactClient() {
  const directWhatsAppUrl = (customText?: string) =>
    `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      customText ||
        "Hi Vape Shop Delhi! I want to order authentic vapes for doorstep delivery in Delhi."
    )}`;

  return (
    <div className="space-y-10 sm:space-y-12 pt-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
        <Link href="/" className="hover:text-orange-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-semibold">Contact</span>
      </nav>

      {/* Header + 2-Column Contact Cards (Exact Template Match, WhatsApp Only - No Call Feature) */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Contact Vape Shop Delhi
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-600">
            Fastest way to reach us is WhatsApp — instant replies during business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: WhatsApp Support Only (No Call Button) */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xs p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                WhatsApp Support
              </h2>
              <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {STORE_INFO.phone}
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Instant stock confirmation &amp; 30–60 min Delhi NCR dispatch
              </p>
            </div>

            <div className="pt-1">
              <a
                href={directWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Store Coverage & Hours */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xs p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Store Coverage &amp; Hours
              </h2>
              <p className="text-sm sm:text-base font-bold text-slate-800">
                Delhi NCR Express Delivery Hub, New Delhi, India
              </p>
              <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>Hours: Mon–Sun, 10:00 AM – 11:30 PM</span>
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>View All Delhi Delivery Hubs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1-Tap WhatsApp Actions Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> 1-Tap Direct Help
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5">
              Choose an Inquiry Option on WhatsApp
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={directWhatsAppUrl(item.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-orange-300 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-orange-600">
                  <span>Message Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Active Delhi Dispatch Sectors */}
      <section className="rounded-3xl bg-white border border-orange-100 p-6 sm:p-8 space-y-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Active Delhi NCR Dispatch Sectors
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any zone to view local hub details and pincodes
            </p>
          </div>
          <Link
            href="/locations"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
          >
            <span>See all 114+ areas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DELHI_SECTORS.map((sector) => (
            <Link
              key={sector.slug}
              href={`/vape-shop/${sector.slug}`}
              className="p-3.5 rounded-2xl bg-orange-50/40 hover:bg-orange-50 border border-orange-100 hover:border-orange-300 transition-all space-y-1"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-slate-900 truncate">
                  {sector.name}
                </span>
              </div>
              <p className="text-[11px] font-semibold text-orange-600">
                ETA: {sector.time}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
