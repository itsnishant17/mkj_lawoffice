import { firm } from "../data/siteInfo.js";

/**
 * Global SEO configuration — the single source of truth for the site's
 * identity, location (NAP), and social/structured-data metadata.
 *
 * ▸ Fill the values marked TODO before going live. Accurate, consistent NAP
 *   (Name/Address/Phone) across the site, Google Business Profile and
 *   directories is the strongest local-ranking signal.
 */
export const SITE = {
  // TODO: set to the live https domain (used for canonical URLs + schema @id).
  // While it still contains REPLACE, canonicals fall back to the current origin.
  url: "https://REPLACE-WITH-YOUR-DOMAIN",

  name: firm.name,
  shortName: "MKJ & Advocates",
  advocate: firm.advocate,
  experienceYears: firm.experienceYears,

  lang: "en-IN",
  locale: "en_IN",

  description:
    "Property law chambers in New Delhi led by Advocate Mukesh Kumar Jha, with 27+ years at the bar. Leasehold to freehold conversion (DDA, L&DO), registration, mutation, deeds, wills and title verification.",

  phones: firm.phones,
  // TODO: add the chamber's public email if you want it in structured data.
  email: "",

  address: {
    street: "Chamber No. 8, DDA Vikas Sadan, INA",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110023",
    country: "IN",
  },

  // Approximate coordinates for DDA Vikas Sadan, INA, New Delhi.
  // TODO: replace with the exact chamber coordinates (from Google Maps).
  geo: { lat: 28.5735, lng: 77.2082 },

  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },

  areaServed: ["New Delhi", "Delhi", "Delhi NCR"],

  // Indicative price band for LocalBusiness schema (₹ symbols, not a quote).
  priceRange: "₹₹",

  // TODO: add profile URLs (Google Business Profile, Justdice/JustDial,
  // LinkedIn, Facebook, etc.). These become schema `sameAs` and help Google
  // reconcile the entity. Leave empty until you have real links.
  sameAs: [],

  // Social share image (1200×630). Generated at public/og-cover.png.
  ogImage: "/og-cover.png",
  logo: "/og-cover.png",
};

/**
 * Build an absolute URL. Uses the configured production domain once set,
 * otherwise the current origin (so local dev and previews still work).
 */
export const absUrl = (path = "/") => {
  const configured =
    SITE.url && !SITE.url.includes("REPLACE") ? SITE.url.replace(/\/+$/, "") : "";
  const base =
    configured ||
    (typeof window !== "undefined" && window.location
      ? window.location.origin
      : "");
  return `${base}${path}`;
};
