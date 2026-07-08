import { SITE, absUrl } from "./site.js";
import { services } from "../data/services.js";

/* Stable @id for the firm entity so every page's schema references one node. */
const ENTITY_ID = absUrl("/#legalservice");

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
 * service pages via `provider`.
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
  founder: { "@type": "Attorney", name: SITE.advocate },
  knowsAbout: services.map((s) => s.title),
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Property Law Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: absUrl(`/services/${s.slug}`),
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

export const serviceSchema = (service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absUrl(`/services/${service.slug}`)}#service`,
  serviceType: service.title,
  name: `${service.title} in Delhi`,
  description: service.seo.description,
  url: absUrl(`/services/${service.slug}`),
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
  name: "Property Law Services in New Delhi",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: absUrl(`/services/${s.slug}`),
  })),
});
