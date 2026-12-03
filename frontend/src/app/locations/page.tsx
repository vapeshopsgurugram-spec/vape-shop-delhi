import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import LocationsClient from "@/components/LocationsClient";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/seo";

export const metadata: Metadata = {
  title: "Delhi NCR Store Locations & Express Delivery Hubs",
  description:
    "Explore all 114+ Delhi NCR neighborhoods served by Vape Shop Delhi with 20–60 minute express doorstep delivery. Check pincodes, landmarks, and local dispatch hubs.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/locations`,
  },
  openGraph: {
    title: "Delhi NCR Store Locations & Express Hubs | Vape Shop Delhi",
    description:
      "Fast 20–60 min doorstep vape delivery across South Delhi, Central Delhi, West Delhi, North Delhi, East Delhi, Noida & Gurgaon.",
    url: `${SITE_CONFIG.siteUrl}/locations`,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function LocationsPage() {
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
        name: "Locations",
        item: `${SITE_CONFIG.siteUrl}/locations`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <main className="min-h-screen bg-orange-50/20 pb-20 pt-28 sm:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">Locations</span>
          </nav>

          <LocationsClient />
        </div>
      </main>
    </>
  );
}
