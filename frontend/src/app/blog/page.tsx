import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import BlogListClient from "@/components/BlogListClient";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/seo";

export const metadata: Metadata = {
  title: "Vape Guides, Reviews & Delivery Insights",
  description:
    "Read expert vape buying guides, authenticity checks, puff count comparisons, and express delivery insights for Delhi and Delhi NCR.",
  keywords: [
    "Vape Guides Delhi",
    "How to spot fake vapes Delhi",
    "Best disposable vapes 2026 Delhi",
    "Vape delivery Delhi guide",
    "Vape Shop Delhi Blog",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/blog`,
  },
  openGraph: {
    title: "Vape Guides & Insights | Vape Shop Delhi",
    description:
      "Expert reviews, authenticity guides, and express delivery details across Delhi & Delhi NCR.",
    url: `${SITE_CONFIG.siteUrl}/blog`,
    siteName: SITE_CONFIG.name,
    type: "website",
    images: ["/banners/delhi-vape-banner-1.webp"],
  },
};

export default function BlogIndexPage() {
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
        name: "Blog",
        item: `${SITE_CONFIG.siteUrl}/blog`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <main className="min-h-screen bg-orange-50/20 pb-20 pt-28 sm:pt-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">Blog</span>
          </nav>

          <BlogListClient />
        </div>
      </main>
    </>
  );
}
