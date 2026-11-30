import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  ChevronRight,
  Flame,
  CheckCircle2,
  Sparkles,
  Layers,
  HelpCircle,
  MessageCircle,
} from "lucide-react";
import { BRANDS, getBrandBySlug } from "@/data/brands";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/seo";

export async function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Brand Not Found | Vape Shop Delhi",
    };
  }

  const title = `Buy ${brand.name} in Delhi | 100% Authentic (30m Delivery)`;
  const description = `Buy 100% original ${brand.name} vapes and devices in Delhi from Vape Shop Delhi. Express 30–60 min doorstep delivery across Delhi NCR with Cash on Delivery (COD) & UPI.`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/brand/${brand.slug}`;

  return {
    title,
    description,
    keywords: [
      `${brand.name} Delhi`,
      `Buy ${brand.name} Delhi`,
      `${brand.name} Price Delhi`,
      `${brand.name} Vape Shop Delhi`,
      `Original ${brand.name} India`,
      `${brand.name} Cash on Delivery Delhi`,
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
          alt: `Buy ${brand.name} in Delhi - 100% Genuine Sealed Units`,
        },
      ],
    },
  };
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  // Filter matching products or fallback to products matching brand name keywords
  const brandProducts = PRODUCTS.filter((p) => {
    const brandLower = brand.name.toLowerCase();
    const prodNameLower = p.name.toLowerCase();
    const prodBrandLower = (p.brand || "").toLowerCase();
    return (
      prodBrandLower.includes(brand.slug) ||
      prodNameLower.includes(brand.slug.replace("-", " ")) ||
      brandLower.split(" ").some((w) => w.length > 3 && prodNameLower.includes(w))
    );
  });

  const displayProducts = brandProducts.length > 0 ? brandProducts : PRODUCTS.slice(0, 8);

  const brandSchema = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brand.name,
    description: brand.description,
    url: `${SITE_CONFIG.siteUrl}/brand/${brand.slug}`,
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
        name: "Brands",
        item: `${SITE_CONFIG.siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: brand.name,
        item: `${SITE_CONFIG.siteUrl}/brand/${brand.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={brandSchema} />
      <JsonLd data={breadcrumbSchema} />

      <main className="min-h-screen bg-orange-50/20 pb-20 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 py-1">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/products" className="hover:text-orange-600 transition-colors">
              Brands
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">{brand.name}</span>
          </nav>

          {/* Brand Header */}
          <section className="rounded-3xl bg-white border border-orange-100 p-6 sm:p-10 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>100% Factory Sealed Scratch-Code Guarantee</span>
              <span className="text-orange-300">|</span>
              <span className="text-slate-700">{brand.origin}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {brand.name} in Delhi
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-3xl">
              {brand.description}
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {brand.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-orange-50/50 border border-orange-100/80 flex items-center gap-2 text-xs font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Hi Vape Shop Delhi! I want to order genuine ${brand.name} devices for express delivery in Delhi.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order {brand.name} via WhatsApp (30-Min Delivery)</span>
              </a>
            </div>
          </section>

          {/* Brand Products Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-orange-100 pb-3">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1">
                  <Flame className="w-4 h-4" /> Available In Delhi Stock
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
                  {brand.name} Devices &amp; Pods
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                <span>All Products</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {displayProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>

          {/* Explore Other Brands Links */}
          <section className="p-6 rounded-3xl bg-white border border-orange-100 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Explore More Popular Vape Brands in Delhi:
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {BRANDS.filter((b) => b.slug !== brand.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/brand/${other.slug}`}
                  className="px-3.5 py-1.5 rounded-xl bg-orange-50/50 hover:bg-orange-500 hover:text-white border border-orange-200/70 text-slate-700 font-semibold transition-all shadow-2xs"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
