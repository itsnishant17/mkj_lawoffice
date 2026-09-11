import { SITE, absUrl } from "./site.js";
import { areasOfPractice } from "../data/areasOfPractice.js";

/* Stable @id for the firm entity so every page's schema references one node. */
const ENTITY_ID = absUrl("/#legalservice");
const PERSON_ID = absUrl("/about#person");

/* The 8 specific practice clusters, excluding the "property-law" pillar
   overview, which isn't itself a distinct offering. */
const clusters = areasOfPractice.filter((a) => a.slug !== "property-law");

const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postalCode,
  addressCountry: SITE.address.country,
});

const areaServed = () =>
  SITE.areaServed.map((name) => ({ "@type": "AdministrativeArea", name }));

/**
 * The firm as a LegalService + Attorney (a LocalBusiness subtype). This is the
 * central entity; include it on the home page and reference it by @id from
 * area, guide and update pages via `provider`/`publisher`.
 */
export const legalServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LegalService", "Attorney"],
  "@id": ENTITY_ID,
  name: SITE.name,
  url: absUrl("/"),
  telephone: SITE.phones[0].tel,
  ...(SITE.email ? { email: SITE.email } : {}),
  image: absUrl(SITE.ogImage),
  logo: absUrl(SITE.logo),
  description: SITE.description,
  priceRange: SITE.priceRange,
  address: postalAddress(),
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "DDA Vikas Sadan, INA, New Delhi 110023"
  )}`,
  areaServed: areaServed(),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SITE.hours.days,
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
  ],
  founder: { "@id": PERSON_ID },
  knowsAbout: clusters.map((a) => a.title),
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Property Law Areas of Practice",
    itemListElement: clusters.map((a) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: a.title,
        url: absUrl(`/areas-of-practice/${a.slug}`),
      },
    })),
  },
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absUrl("/#website"),
  url: absUrl("/"),
  name: SITE.name,
  inLanguage: SITE.lang,
  publisher: { "@id": ENTITY_ID },
});

/**
 * The advocate as a Person, referenced as founder/author across the site.
 * Only factual, already-verified details go here — no invented credentials.
 */
export const personSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.advocate,
  jobTitle: "Advocate",
  worksFor: { "@id": ENTITY_ID },
  url: absUrl("/about"),
  image: absUrl(SITE.ogImage),
  knowsAbout: clusters.map((a) => a.title),
});

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.label,
    ...(item.to ? { item: absUrl(item.to) } : {}),
  })),
});

export const areaSchema = (area) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absUrl(`/areas-of-practice/${area.slug}`)}#service`,
  serviceType: area.title,
  name: `${area.title} in Delhi`,
  description: area.seo.description,
  url: absUrl(`/areas-of-practice/${area.slug}`),
  areaServed: areaServed(),
  provider: { "@id": ENTITY_ID },
});

export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const itemListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Areas of Practice — Property Law in New Delhi",
  itemListElement: clusters.map((a, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: a.title,
    url: absUrl(`/areas-of-practice/${a.slug}`),
  })),
});

/**
 * A Property Guide as an Article, authored by the advocate and published by
 * the firm. `guide` is a record from src/data/guides.js.
 */
export const articleSchema = (guide) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${absUrl(`/property-guides/${guide.slug}`)}#article`,
  headline: guide.title,
  description: guide.seo.description,
  url: absUrl(`/property-guides/${guide.slug}`),
  datePublished: guide.lastReviewed,
  dateModified: guide.lastReviewed,
  inLanguage: SITE.lang,
  author: { "@id": PERSON_ID },
  publisher: { "@id": ENTITY_ID },
  ...(guide.category ? { about: guide.category } : {}),
});

/**
 * A Government Update as a short NewsArticle, citing the official source.
 * `update` is a record from src/data/governmentUpdates.js.
 */
export const updateSchema = (update) => ({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": `${absUrl(`/government-updates/${update.slug}`)}#update`,
  headline: update.title,
  description: update.summary,
  url: absUrl(`/government-updates/${update.slug}`),
  datePublished: update.date,
  dateModified: update.date,
  inLanguage: SITE.lang,
  author: { "@id": PERSON_ID },
  publisher: { "@id": ENTITY_ID },
  ...(update.officialSource?.url
    ? { isBasedOn: update.officialSource.url }
    : {}),
});
