"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MapPin, Clock, ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { LOCALITIES } from "@/data/localities";
import { STORE_INFO } from "@/data/products";

export default function LocationsClient() {
  const [selectedZone, setSelectedZone] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const zones = useMemo(() => {
    const unique = Array.from(new Set(LOCALITIES.map((l) => l.zone)));
    return ["All", ...unique];
  }, []);

  const filteredLocalities = useMemo(() => {
    return LOCALITIES.filter((loc) => {
      const matchesZone = selectedZone === "All" || loc.zone === selectedZone;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.pincode.includes(q) ||
        loc.landmarks.toLowerCase().includes(q) ||
        loc.zone.toLowerCase().includes(q);
      return matchesZone && matchesSearch;
    });
  }, [selectedZone, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-xs font-bold shadow-2xs">
          <MapPin className="w-3.5 h-3.5 text-orange-600" />
          <span>Local Express Hub Network</span>
          <span className="text-orange-300">•</span>
          <span>{LOCALITIES.length} Active Delhi NCR Corridors</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Vape Shop Delhi —{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
            Store Locations &amp; Express Hubs
          </span>
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-3xl leading-relaxed">
          We operate dedicated local logistics hubs across Delhi NCR to guarantee 20 to 60 minutes doorstep courier delivery. View your neighborhood below for pincode coverage, estimated dispatch times, and key landmarks.
        </p>

        {/* Zone Filter Pills + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {zones.map((zone) => {
              const active = selectedZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  <MapPin className={`w-3 h-3 ${active ? "text-white" : "text-orange-500"}`} />
                  <span>{zone}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search area or pincode..."
              aria-label="Search Delhi locations or pincodes"
              className="w-full pl-10 pr-8 py-2 rounded-xl bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3-Column Locality Hub Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredLocalities.map((loc) => {
          const waText = encodeURIComponent(
            `Hi Vape Shop Delhi! I want to order for express delivery in ${loc.name} (${loc.pincode}).`
          );
          return (
            <div
              key={loc.slug}
              className="rounded-3xl bg-white border border-slate-200/90 hover:border-orange-300 shadow-2xs hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3.5">
                {/* Top Row: Name + ETA Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                      {loc.name}
                    </h2>
                    <p className="text-xs font-semibold text-orange-600 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{loc.dispatchHub}</span>
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-[11px] font-bold">
                    <Clock className="w-3 h-3" />
                    <span>{loc.deliveryEta}</span>
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Looking for a verified authentic vape shop in {loc.name}? Vape Shop Delhi provides rapid {loc.deliveryEta} doorstep delivery of Elfbar, Lost Mary, Yuoto, Geek Bar, and pod kits across {loc.zone}.
                </p>

                {/* Pincodes Covered */}
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    PINCODES COVERED:
                  </span>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs font-bold text-slate-800">
                    {loc.pincode}
                  </span>
                </div>

                {/* Key Areas */}
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    KEY AREAS:
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {loc.landmarks}
                  </p>
                </div>
              </div>

              {/* Bottom Buttons: Hub Details -> & WhatsApp Order */}
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <Link
                  href={`/vape-shop/${loc.slug}`}
                  className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 text-slate-800 hover:text-orange-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Hub Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Order</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
