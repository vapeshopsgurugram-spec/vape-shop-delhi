import { MetadataRoute } from "next";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { BLOG_POSTS } from "@/data/blogs";
import { LOCALITIES } from "@/data/localities";
import { BRANDS } from "@/data/brands";
import { SITE_CONFIG } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;

  // 1. Static Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/locations`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // 2. Category Pages (4)
  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  // 3. Dynamic Product Pages (27)
  const productPages: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.slug || product.id}`,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // 4. Dynamic Blog Guides Pages (9)
  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 5. Delhi NCR Locality Hub Pages (114)
  const localityPages: MetadataRoute.Sitemap = LOCALITIES.map((loc) => ({
    url: `${baseUrl}/vape-shop/${loc.slug}`,
    changeFrequency: "daily",
    priority: 0.88,
  }));

  // 6. Top Vape Brands Pages (12)
  const brandPages: MetadataRoute.Sitemap = BRANDS.map((brand) => ({
    url: `${baseUrl}/brand/${brand.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...productPages,
    ...blogPages,
    ...localityPages,
    ...brandPages,
  ];
}
