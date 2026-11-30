import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  ShieldCheck,
  CreditCard,
  Truck,
  ChevronRight,
  Sparkles,
  HelpCircle,
  MessageCircle,
  ExternalLink,
  Flame,
} from "lucide-react";
import { LOCALITIES, getLocalityBySlug } from "@/data/localities";
import { PRODUCTS, STORE_INFO } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/seo";

export async function generateStaticParams() {
  return LOCALITIES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locality = getLocalityBySlug(slug);

  if (!locality) {
    return {
      title: "Locality Not Found | Vape Shop Delhi",
    };
  }

  const title = `Vape Shop in ${locality.name}, Delhi | 30-Min Delivery`;
  const description = `Looking for a trusted vape shop in ${locality.name}? 100% authentic disposable vapes, pod kits & nic salts delivered to your doorstep in ${locality.name} (${locality.zone}) within ${locality.deliveryEta}. Cash on Delivery (COD) & UPI.`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/vape-shop/${locality.slug}`;

  return {
    title,
    description,
    keywords: [
      `Vape Shop ${locality.name}`,
      `Vape Shop in ${locality.name}`,
      `Vape Delivery ${locality.name}`,
      `Buy Vape Online ${locality.name}`,
      `Vape Store Near Me ${locality.name}`,
      `Disposable Vape ${locality.name}`,
      `Vape Shop ${locality.zone}`,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/banners/delhi-vape-banner-1.webp",
          width: 1953,
          height: 805,
          alt: `Vape Shop ${locality.name} - Delhi NCR Express Delivery`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/banners/delhi-vape-banner-1.webp"],
    },
  };
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locality = getLocalityBySlug(slug);

  if (!locality) {
    notFound();
  }

  // Related adjacent localities in same zone
  const nearbyLocalities = LOCALITIES.filter(
    (l) => l.zone === locality.zone && l.slug !== locality.slug
  ).slice(0, 8);

  // Filter 8 popular products to feature
  const featuredProducts = PRODUCTS.slice(0, 8);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["Store", "LocalBusiness"],
    "@id": `${SITE_CONFIG.siteUrl}/vape-shop/${locality.slug}#store`,
    name: `Vape Shop Delhi - ${locality.name} Dispatch Desk`,
    url: `${SITE_CONFIG.siteUrl}/vape-shop/${locality.slug}`,
    telephone: SITE_CONFIG.phone,
    priceRange: "₹₹",
    image: `${SITE_CONFIG.siteUrl}/banners/delhi-vape-banner-1.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: locality.landmarks,
      addressLocality: locality.name,
      addressRegion: "Delhi",
      postalCode: locality.pincode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${locality.name}, ${locality.zone}`,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "23:30",
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Delhi Localities",
        item: `${SITE_CONFIG.siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${locality.name}`,
        item: `${SITE_CONFIG.siteUrl}/vape-shop/${locality.slug}`,
      },
    ],
  };

  const faqs = [
    {
      q: `How fast is vape delivery in ${locality.name}?`,
      a: `Orders for ${locality.name} are dispatched immediately from our ${locality.dispatchHub}. Average delivery time is ${locality.deliveryEta}.`,
    },
    {
      q: `Can I order vapes in ${locality.name} with Cash on Delivery (COD)?`,
      a: `Yes! 100% of orders to ${locality.name} qualify for Cash on Delivery (COD) as well as Doorstep UPI (Google Pay, PhonePe, Paytm). You inspect your sealed parcel before paying.`,
    },
    {
      q: `How do I verify the authenticity of a vape delivered in ${locality.name}?`,
      a: `Every device delivered in ${locality.name} comes in factory-sealed packaging with a genuine holographic scratch-off QR code that you can scan directly on the brand's official verification portal.`,
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <main className="min-h-screen bg-orange-50/20 pb-20 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 py-1 overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/products" className="hover:text-orange-600 transition-colors">
              Delhi NCR
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">{locality.name}</span>
          </nav>

          {/* Hero Header Block */}
          <section className="rounded-3xl bg-white border border-orange-100 p-6 sm:p-10 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span>⚡ {locality.deliveryEta} Express Doorstep Delivery</span>
              <span className="text-orange-300">|</span>
              <span className="text-slate-700 font-medium">{locality.zone}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Vape Shop in {locality.name}, Delhi
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-3xl">
              Welcome to the official <strong>Vape Shop Delhi</strong> dispatch desk for{" "}
              <strong>{locality.name}</strong>. We deliver 100% factory-sealed disposable vapes, refillable pod kits, coils, and imported nicotine salt e-liquids straight to your doorstep across {locality.name} with lightning-fast <strong>{locality.deliveryEta} courier</strong> and zero advance payment required.
            </p>

            {/* Hub Details Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="p-3.5 rounded-2xl bg-orange-50/50 border border-orange-100 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">Landmarks Covered</span>
                  <p className="text-xs font-semibold text-slate-800 truncate">{locality.landmarks}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-orange-50/50 border border-orange-100 flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">Delivery Speed</span>
                  <p className="text-xs font-semibold text-slate-800">{locality.deliveryEta} (Instant Rider)</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-orange-50/50 border border-orange-100 flex items-start gap-3">
                <Truck className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">Dispatch Hub</span>
                  <p className="text-xs font-semibold text-slate-800 truncate">{locality.dispatchHub}</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Hi Vape Shop Delhi! I want to order a vape for delivery to ${locality.name} (${locality.pincode}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp for {locality.name}</span>
              </a>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all"
              >
                <span>Browse All Products</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Featured Products Grid for Locality */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-orange-100 pb-3">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1">
                  <Flame className="w-4 h-4" /> Ready for Fast Dispatch to {locality.name}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
                  Popular Vapes &amp; Pods in {locality.name}
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                <span>View All ({PRODUCTS.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {featuredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>

          {/* Why Order from Us in Locality */}
          <section className="p-6 sm:p-8 rounded-3xl bg-white border border-orange-100 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Why {locality.name} Vapers Choose Vape Shop Delhi
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-100/80 space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900 text-sm">100% Factory Scratch QR Code</h3>
                <p className="text-slate-600 leading-relaxed">
                  Avoid local market clones. Every device sent to {locality.name} comes with an authentic holographic scratch seal.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-100/80 space-y-1.5">
                <Truck className="w-5 h-5 text-orange-600" />
                <h3 className="font-bold text-slate-900 text-sm">Discreet &amp; Plain Packaging</h3>
                <p className="text-slate-600 leading-relaxed">
                  Your parcel arrives in an unprinted, tamper-evident outer box with zero external logos or descriptions for total privacy.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/40 border border-orange-100/80 space-y-1.5">
                <CreditCard className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-slate-900 text-sm">Cash on Delivery &amp; Doorstep UPI</h3>
                <p className="text-slate-600 leading-relaxed">
                  Pay only once you inspect the sealed parcel at your door in {locality.name} using cash or Google Pay/PhonePe.
                </p>
              </div>
            </div>
          </section>

          {/* Locality FAQs */}
          <section className="p-6 sm:p-8 rounded-3xl bg-white border border-orange-100 space-y-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-orange-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Frequently Asked Questions about {locality.name} Delivery
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {faqs.map((f, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-orange-50/30 border border-orange-100 space-y-2"
                >
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {f.q}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Nearby Neighborhoods in same zone (Internal Linking Cluster) */}
          {nearbyLocalities.length > 0 && (
            <section className="p-6 rounded-3xl bg-white border border-orange-100 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Nearby {locality.zone} Express Delivery Hubs:
                </h3>
                <span className="text-xs text-slate-400">All with 20–35 min courier</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {nearbyLocalities.map((near) => (
                  <Link
                    key={near.slug}
                    href={`/vape-shop/${near.slug}`}
                    className="px-3.5 py-1.5 rounded-xl bg-orange-50/50 hover:bg-orange-500 hover:text-white border border-orange-200/70 text-slate-700 font-semibold transition-all shadow-2xs"
                  >
                    Vape Shop in {near.name} ({near.deliveryEta})
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
