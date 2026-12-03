"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { STORE_INFO } from "@/data/products";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const productUrl = `https://www.vapeshop-delhi.com/product/${product.slug || product.id}`;
  const whatsappMessage = encodeURIComponent(
    `Hi Vape Shop Delhi! I want to order:\n\n` +
      `📦 *${product.name}*\n` +
      `🏷️ Brand: ${product.brand || "Authentic"}\n` +
      `💰 Price: ₹${product.price.toLocaleString("en-IN")}\n` +
      `🔗 Link: ${productUrl}\n\n` +
      `📍 Delivery Location in Delhi:\n` +
      `• Name:\n` +
      `• Address:\n\n` +
      `⚡ Please dispatch for express 30-60 min delivery in Delhi.`
  );

  const specLine = product.puffs
    ? `${product.puffs.toLocaleString()} Puffs • ${(product.flavors && product.flavors[0]) || "Mesh Coil"}`
    : product.subtitle || "100% Genuine • Express Delhi Delivery";

  return (
    <div className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-orange-400 transition-all duration-300 overflow-hidden p-2.5 sm:p-3">
      {/* 1. Image Container with Top-Left & Top-Right Badges */}
      <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl bg-slate-50 overflow-hidden">
        <Link
          href={`/product/${product.slug || product.id}`}
          className="relative w-full h-full block cursor-pointer"
          aria-label={`View ${product.name} details`}
        >
          <Image
            src={product.image}
            alt={`${product.name} | Vape Shop Delhi`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center w-full h-full group-hover:scale-105 transition-transform duration-500"
            priority={product.id === "p1" || product.id === "p-yuoto-apple"}
          />
        </Link>

        {/* Top-Left: 100% Authentic Pill */}
        <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[8.5px] sm:text-[11px] font-bold shadow-sm">
          <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
          <span>100% Authentic</span>
        </span>

        {/* Top-Right: Brand Tag */}
        <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-10 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-slate-900/90 backdrop-blur-xs text-white text-[8.5px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
          {product.brand || "ORIGINAL"}
        </span>
      </div>

      {/* 2. Product Details */}
      <div className="pt-3 px-1 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <p className="text-[11px] sm:text-xs font-semibold text-orange-600 truncate">
            {specLine}
          </p>
          <Link href={`/product/${product.slug || product.id}`} className="block">
            <h3 className="text-xs sm:text-[15px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-orange-600 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* 3. Bottom Price + Arrow + Order Row */}
        <div className="pt-2 sm:pt-2.5 border-t border-slate-100 flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-baseline gap-1 min-w-0">
            <span className="text-[13px] sm:text-lg font-black text-slate-900 whitespace-nowrap">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="hidden sm:inline text-[11px] text-slate-400 line-through font-medium">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <Link
              href={`/product/${product.slug || product.id}`}
              aria-label={`View ${product.name}`}
              className="hidden sm:flex w-9 h-9 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 text-slate-700 hover:text-orange-600 items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-7 sm:h-9 px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 shadow-xs transition-colors active:scale-95 whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Order</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
