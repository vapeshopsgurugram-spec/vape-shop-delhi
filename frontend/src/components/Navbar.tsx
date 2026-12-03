"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  MapPin,
  MessageCircle,
  Zap,
} from "lucide-react";
import { STORE_INFO } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, setIsCartOpen } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileSearchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isMobileSearchOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
      setIsMobileSearchOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", href: "/", active: pathname === "/" },
    {
      label: "Products",
      href: "/products",
      active: pathname === "/products" || pathname.startsWith("/category/"),
    },
    {
      label: "Brands",
      href: "/brand/elf-bar",
      active: pathname.startsWith("/brand/"),
    },
    {
      label: "Locations",
      href: "/locations",
      active: pathname === "/locations" || pathname.startsWith("/vape-shop/"),
    },
    {
      label: "Blog",
      href: "/blog",
      active: pathname === "/blog" || pathname.startsWith("/blog/"),
    },
    {
      label: "Contact",
      href: "/contact",
      active: pathname === "/contact",
    },
  ];

  const navigationSchema = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: ["Home", "Products", "Brands", "Locations", "Blog", "Contact"],
    url: [
      "https://www.vapeshop-delhi.com",
      "https://www.vapeshop-delhi.com/products",
      "https://www.vapeshop-delhi.com/brand/elf-bar",
      "https://www.vapeshop-delhi.com/#delivery-zones",
      "https://www.vapeshop-delhi.com/blog",
      "https://www.vapeshop-delhi.com/contact",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(navigationSchema).replace(/</g, "\\u003c"),
        }}
      />

      <header role="banner" className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* Top Express Announcement Strip */}
        <div className="bg-slate-950 text-white text-[10px] sm:text-xs font-medium py-1.5 px-3 text-center border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <Zap className="w-3 h-3 text-orange-400 fill-orange-400 shrink-0" />
            <span className="truncate">
              Same Day Express Delivery in <strong className="text-orange-400 font-bold">Delhi NCR</strong> (Within 30–60 Mins) • 100% Original Authentic
            </span>
          </div>
        </div>

        {/* Main Navigation Bar (White / Orange Brand Palette) */}
        <div
          className={`w-full transition-all duration-300 border-b ${
            isScrolled
              ? "bg-white/95 backdrop-blur-xl border-orange-100 shadow-[0_8px_30px_-5px_rgba(249,115,22,0.1)]"
              : "bg-white/98 backdrop-blur-md border-orange-100/80 shadow-xs"
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
            <div className="flex items-center justify-between gap-3">
              {/* 1. Left Logo */}
              <Link
                href="/"
                className="flex items-center gap-2.5 shrink-0 select-none group focus:outline-none"
                title="Vape Shop in Delhi - Home"
              >
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shrink-0 shadow-sm border border-orange-200/80 group-hover:scale-105 transition-transform">
                  <Image
                    src="/vape-shop-delhi-logo.png"
                    alt="Vape Shop Delhi Logo"
                    fill
                    priority
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center text-base sm:text-xl font-black tracking-tight leading-none">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
                      VAPE SHOP
                    </span>
                    <span className="text-slate-900 font-extrabold ml-1.5">DELHI</span>
                  </div>
                  <span className="text-[8px] sm:text-[9px] font-bold text-orange-600 uppercase tracking-[0.2em] mt-0.5">
                    30–60 Min Express Store
                  </span>
                </div>
              </Link>

              {/* 2. Center Desktop Navigation */}
              <nav
                aria-label="Main Navigation"
                className="hidden lg:flex items-center gap-6 xl:gap-7 shrink-0"
              >
                {navLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative text-sm font-semibold tracking-wide transition-colors py-1 ${
                      item.active
                        ? "text-orange-600 font-bold"
                        : "text-slate-700 hover:text-orange-600"
                    }`}
                  >
                    {item.label}
                    {item.active && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-orange-500 to-amber-500" />
                    )}
                  </Link>
                ))}
              </nav>

              {/* 3. Right Actions: Location Pill + WhatsApp CTA + Cart + Mobile Controls */}
              <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                {/* Delivering to Delhi Pill */}
                <Link
                  href="/#delivery-zones"
                  className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50/90 hover:bg-orange-100/80 border border-orange-200/80 text-xs font-semibold text-slate-700 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span>
                    Delivering to <strong className="text-slate-900">Delhi</strong>
                  </span>
                </Link>

                {/* Order on WhatsApp CTA */}
                <a
                  href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Vape Shop Delhi! I want to order."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Order on WhatsApp</span>
                </a>

                {/* Search Icon Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileSearchOpen(!isMobileSearchOpen);
                    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                  }}
                  aria-label="Toggle Search"
                  title="Search Products"
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isMobileSearchOpen
                      ? "text-orange-600 bg-orange-50 border-orange-200"
                      : "text-slate-700 bg-slate-50 hover:text-orange-600 hover:bg-orange-50 border-slate-200/80"
                  }`}
                >
                  {isMobileSearchOpen ? (
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                  ) : (
                    <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </button>

                {/* Cart Button */}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label={`Shopping cart with ${totalItems} items`}
                  title="Cart"
                  className="relative p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center shadow-sm">
                      {totalItems}
                    </span>
                  )}
                </button>

                {/* Mobile Hamburger Menu */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(!isMobileMenuOpen);
                    if (isMobileSearchOpen) setIsMobileSearchOpen(false);
                  }}
                  aria-label="Toggle navigation menu"
                  aria-expanded={isMobileMenuOpen}
                  className="lg:hidden p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
                  title="Menu"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5 text-orange-600" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Expandable Search Bar Dropdown (Desktop & Mobile) */}
            {isMobileSearchOpen && (
              <div className="mt-2.5 pt-2.5 border-t border-orange-100">
                <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto" role="search">
                  <div className="relative flex items-center bg-white border border-orange-300 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 rounded-xl pl-3.5 pr-0 h-[42px] transition-all shadow-xs">
                    <Search className="w-4 h-4 text-orange-600 shrink-0 mr-2.5" strokeWidth={2.2} />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for vapes, pods, flavors in Delhi..."
                      aria-label="Search for vapes, pods, e-liquids"
                      className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-normal focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Submit search"
                      className="h-[40px] px-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-bold rounded-r-xl shrink-0 cursor-pointer transition-all"
                    >
                      Search
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Mobile Navigation Drawer */}
            {isMobileMenuOpen && (
              <div className="lg:hidden mt-2.5 pt-3 border-t border-orange-100 space-y-2 pb-2">
                <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
                  {navLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                        item.active
                          ? "text-orange-600 bg-orange-50 border border-orange-200/70 font-bold"
                          : "text-slate-700 bg-slate-50/70 hover:bg-orange-50/60"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <a
                  href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Vape Shop Delhi! I want to order."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-center text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 flex items-center justify-center gap-2 shadow-md shadow-orange-500/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp (30–60 Min Delhi Delivery)</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
