import {
  brandKeywords,
  homeKeywords,
  servicesKeywords,
  serviceKeywords,
} from "./keywords.js";
import {
  legalServiceSchema,
  websiteSchema,
  breadcrumbSchema,
  itemListSchema,
  serviceSchema,
  faqSchema,
} from "./schema.js";

const servicesCrumbs = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
];

/**
 * SEO config for the fixed pages. Each object is spread straight into <Seo/>:
 *   { title, description, keywords, path, jsonLd, crumbs? }
 * Titles lead with the primary keyword; descriptions are ~150–160 chars with
 * a call to action; each page owns a distinct intent (no cannibalisation).
 */
export const pageSeo = {
  home: {
    title:
      "Property Advocate in Delhi — Leasehold to Freehold | Mukesh Kumar Jha & Advocates",
    description:
      "Property law chambers in New Delhi, 27+ years at the bar. Leasehold to freehold conversion (DDA, L&DO), registration, mutation, deeds, wills and title search. Call for a consultation.",
    keywords: [...brandKeywords, ...homeKeywords],
    path: "/",
    jsonLd: [legalServiceSchema(), websiteSchema()],
  },

  services: {
    title: "Property Law Services in Delhi | Freehold, Registration, Mutation",
    description:
      "Eleven property law services under one chamber in New Delhi: leasehold to freehold conversion, registration, mutation, deeds, wills, title search and DDA matters. Advocate-handled.",
    keywords: servicesKeywords,
    path: "/services",
    crumbs: servicesCrumbs,
    jsonLd: [breadcrumbSchema(servicesCrumbs), itemListSchema(), legalServiceSchema()],
  },
};

/**
 * Compose the full SEO payload for a service detail page from its data record.
 * Returns props for <Seo/> plus the breadcrumb items for the visual trail.
 */
export const buildServiceSeo = (service) => {
  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: service.title },
  ];
  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: serviceKeywords[service.slug] || servicesKeywords,
    path: `/services/${service.slug}`,
    type: "article",
    crumbs,
    jsonLd: [
      breadcrumbSchema(crumbs),
      serviceSchema(service),
      faqSchema(service.page.faqs),
      legalServiceSchema(),
    ],
  };
};
