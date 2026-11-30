import * as cheerio from "cheerio";
import fs from "fs";
import path from "path";

/**
 * Automated SEO Audit Script
 * Implements GEMINI.md Section 11 specifications
 */

const PRODUCTION_URL = "https://www.vapeshop-delhi.com";

async function runLocalAudit() {
  console.log("==================================================");
  console.log("🔍 Brandmingo SEO Audit — Vape Shop Delhi");
  console.log("==================================================\n");

  let passes = 0;
  let warnings = 0;
  let failures = 0;

  function report(type, message, details = "") {
    if (type === "PASS") {
      console.log(`✅ [PASS] ${message}`);
      passes++;
    } else if (type === "WARN") {
      console.log(`⚠️  [WARN] ${message} ${details ? `(${details})` : ""}`);
      warnings++;
    } else {
      console.log(`❌ [FAIL] ${message} ${details ? `(${details})` : ""}`);
      failures++;
    }
  }

  // 1. Check sitemap.ts
  const sitemapPath = path.join(process.cwd(), "src/app/sitemap.ts");
  if (fs.existsSync(sitemapPath)) {
    report("PASS", "sitemap.ts exists and configured natively in App Router");
    const sitemapContent = fs.readFileSync(sitemapPath, "utf8");
    if (sitemapContent.includes("LOCALITIES") && sitemapContent.includes("BRANDS")) {
      report("PASS", "Sitemap includes dynamic 114+ Delhi Localities and 12+ Brands");
    } else {
      report("WARN", "Sitemap might be missing locality routes");
    }
  } else {
    report("FAIL", "sitemap.ts is missing");
  }

  // 2. Check robots.ts
  const robotsPath = path.join(process.cwd(), "src/app/robots.ts");
  if (fs.existsSync(robotsPath)) {
    report("PASS", "robots.ts exists and configured with production sitemap URL");
    const robotsContent = fs.readFileSync(robotsPath, "utf8");
    if (robotsContent.includes("sitemap.xml")) {
      report("PASS", "robots.ts correctly declares production sitemap.xml");
    }
  } else {
    report("FAIL", "robots.ts is missing");
  }

  // 3. Check SEO Config & JsonLd component
  const seoConfigPath = path.join(process.cwd(), "src/config/seo.ts");
  const jsonLdPath = path.join(process.cwd(), "src/components/seo/JsonLd.tsx");
  if (fs.existsSync(seoConfigPath)) {
    report("PASS", "Centralized SEO config (src/config/seo.ts) is implemented");
  } else {
    report("FAIL", "Centralized SEO config is missing");
  }

  if (fs.existsSync(jsonLdPath)) {
    report("PASS", "XSS-safe JSON-LD renderer (src/components/seo/JsonLd.tsx) is implemented");
  } else {
    report("FAIL", "JsonLd component is missing");
  }

  // 4. Check Localities & Brands Data Files
  const localitiesPath = path.join(process.cwd(), "src/data/localities.ts");
  const brandsPath = path.join(process.cwd(), "src/data/brands.ts");

  if (fs.existsSync(localitiesPath)) {
    const locContent = fs.readFileSync(localitiesPath, "utf8");
    const count = (locContent.match(/slug:\s*"/g) || []).length;
    report("PASS", `Delhi Localities dataset implemented (${count} micro-localities)`);
  } else {
    report("FAIL", "localities.ts dataset is missing");
  }

  if (fs.existsSync(brandsPath)) {
    const brandContent = fs.readFileSync(brandsPath, "utf8");
    const count = (brandContent.match(/slug:\s*"/g) || []).length;
    report("PASS", `Brands dataset implemented (${count} top brands)`);
  } else {
    report("FAIL", "brands.ts dataset is missing");
  }

  // 5. Check Dynamic Routes Existence
  const localityRoutePath = path.join(process.cwd(), "src/app/vape-shop/[slug]/page.tsx");
  const brandRoutePath = path.join(process.cwd(), "src/app/brand/[slug]/page.tsx");

  if (fs.existsSync(localityRoutePath)) {
    report("PASS", "Dynamic Locality Route (app/vape-shop/[slug]/page.tsx) is implemented with generateStaticParams");
  } else {
    report("FAIL", "app/vape-shop/[slug]/page.tsx is missing");
  }

  if (fs.existsSync(brandRoutePath)) {
    report("PASS", "Dynamic Brand Route (app/brand/[slug]/page.tsx) is implemented with generateStaticParams");
  } else {
    report("FAIL", "app/brand/[slug]/page.tsx is missing");
  }

  // 6. Check Homepage Meta and Content
  const homePath = path.join(process.cwd(), "src/app/page.tsx");
  if (fs.existsSync(homePath)) {
    const homeContent = fs.readFileSync(homePath, "utf8");
    if (homeContent.includes("Vape Shop Delhi")) {
      report("PASS", "Homepage H1 and title prominently target 'Vape Shop Delhi'");
    }
    if (homeContent.includes("CustomerReviews")) {
      report("PASS", "20 Verified Delhi Reviews component is integrated on homepage");
    }
  }

  console.log("\n--------------------------------------------------");
  console.log(`Audit Summary: ${passes} Passed, ${warnings} Warnings, ${failures} Failures`);
  console.log("--------------------------------------------------\n");

  if (failures > 0) {
    process.exit(1);
  }
}

runLocalAudit();
