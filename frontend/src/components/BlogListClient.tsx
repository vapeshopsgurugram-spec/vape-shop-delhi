"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export default function BlogListClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
          Vape{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
            Blog
          </span>
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl">
          Buying guides, brand comparisons, authenticity checks, and Delhi NCR delivery advice.
        </p>
      </div>

      {/* Category Pills + Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-orange-100">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-orange-300 hover:text-orange-600"
                }`}
              >
                {cat}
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
            placeholder="Search guides..."
            aria-label="Search blog guides"
            className="w-full pl-10 pr-8 py-2 rounded-full bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear blog search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Editorial Blog Cards List (Matching Screenshot) */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group rounded-3xl bg-white border border-slate-200/90 hover:border-orange-300 shadow-2xs hover:shadow-md transition-all duration-300 p-6 sm:p-8"
          >
            <Link href={`/blog/${post.slug}`} className="block space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
                <span>•</span>
                <span className="text-orange-600 font-bold">{post.category}</span>
              </div>

              <h2 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                {post.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
                {post.excerpt}
              </p>

              <div className="pt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                <span>Read guide</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
