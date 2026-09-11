import {
  brandKeywords,
  homeKeywords,
  areaKeywords,
  areaKeywordMap,
} from "./keywords.js";
import {
  legalServiceSchema,
  websiteSchema,
  personSchema,
  breadcrumbSchema,
  itemListSchema,
  areaSchema,
  articleSchema,
  updateSchema,
  faqSchema,
} from "./schema.js";

const areasCrumbs = [
  { label: "Home", to: "/" },
  { label: "Areas of Practice", to: "/areas-of-practice" },
];
const guidesCrumbs = [
  { label: "Home", to: "/" },
  { label: "Property Guides", to: "/property-guides" },
];
const updatesCrumbs = [
  { label: "Home", to: "/" },
  { label: "Government Updates", to: "/government-updates" },
];

/**
 * SEO config for the fixed pages. Each object is spread straight into <Seo/>:
 *   { title, description, keywords, path, jsonLd, crumbs? }
 * Titles lead with the primary keyword; descriptions are ~150–160 chars with
 * a call to action; each page owns a distinct intent (no cannibalisation).
 */
export const pageSeo = {
  home: {
    title: "Property Law Advocate in Delhi | Mukesh Kumar Jha & Advocates",
    description:
      "Property law chambers in New Delhi, 27+ years at the bar. Documentation, registration, succession, DDA and L&DO matters, title verification and property disputes.",
    keywords: [...brandKeywords, ...homeKeywords],
    path: "/",
    jsonLd: [legalServiceSchema(), websiteSchema(), personSchema()],
  },

  areasOfPractice: {
    title: "Areas of Practice | Property Law in Delhi",
    description:
      "Nine areas of property law practice in New Delhi: documentation, registration, succession, wills, DDA and L&DO matters, verification and disputes. Advocate-handled.",
    keywords: areaKeywords,
    path: "/areas-of-practice",
    crumbs: areasCrumbs,
    jsonLd: [breadcrumbSchema(areasCrumbs), itemListSchema(), legalServiceSchema()],
  },

  propertyGuides: {
    title: "Property Guides | Delhi Property Law Explained",
    description:
      "Practical guides to property succession, mutation, deeds and DDA/L&DO procedure in Delhi, written from 27+ years of property law practice.",
    keywords: ["property guides Delhi", "property succession guide Delhi", "mutation after death Delhi"],
    path: "/property-guides",
    crumbs: guidesCrumbs,
    jsonLd: [breadcrumbSchema(guidesCrumbs), legalServiceSchema()],
  },

  governmentUpdates: {
    title: "Government & Property Updates | Delhi",
    description:
      "Delhi property procedure updates: DDA, L&DO, Sub-Registrar, circle rates and mutation, tracked and explained as they are notified.",
    keywords: ["DDA property updates", "L&DO updates Delhi", "Delhi circle rate updates"],
    path: "/government-updates",
    crumbs: updatesCrumbs,
    jsonLd: [breadcrumbSchema(updatesCrumbs), legalServiceSchema()],
  },

  about: {
    title: "About the Advocate | Mukesh Kumar Jha & Advocates",
    description:
      "Mukesh Kumar Jha, advocate practising property law in New Delhi for 27+ years, chambers at DDA Vikas Sadan, INA.",
    keywords: brandKeywords,
    path: "/about",
    crumbs: [{ label: "Home", to: "/" }, { label: "About" }],
    jsonLd: [personSchema(), legalServiceSchema()],
  },

  contact: {
    title: "Contact the Office | Mukesh Kumar Jha & Advocates",
    description:
      "Contact Mukesh Kumar Jha & Advocates at DDA Vikas Sadan, INA, New Delhi, for property law, documentation, registration and succession matters.",
    keywords: brandKeywords,
    path: "/contact",
    crumbs: [{ label: "Home", to: "/" }, { label: "Contact" }],
    jsonLd: [legalServiceSchema()],
  },
};

/**
 * Compose the full SEO payload for an Area of Practice detail page.
 * Returns props for <Seo/> plus the breadcrumb items for the visual trail.
 */
export const buildAreaSeo = (area) => {
  const crumbs = [...areasCrumbs, { label: area.title }];
  return {
    title: area.seo.title,
    description: area.seo.description,
    keywords: areaKeywordMap[area.slug] || areaKeywords,
    path: `/areas-of-practice/${area.slug}`,
    type: "article",
    crumbs,
    jsonLd: [
      breadcrumbSchema(crumbs),
      areaSchema(area),
      faqSchema(area.page.faqs),
      legalServiceSchema(),
    ],
  };
};

/** Compose the full SEO payload for a Property Guide detail page. */
export const buildGuideSeo = (guide) => {
  const crumbs = [...guidesCrumbs, { label: guide.title }];
  return {
    title: guide.seo.title,
    description: guide.seo.description,
    keywords: guide.seo.keywords,
    path: `/property-guides/${guide.slug}`,
    type: "article",
    crumbs,
    jsonLd: [
      breadcrumbSchema(crumbs),
      articleSchema(guide),
      personSchema(),
      ...(guide.faqs?.length ? [faqSchema(guide.faqs)] : []),
    ],
  };
};

/** Compose the full SEO payload for a Government Update detail page. */
export const buildUpdateSeo = (update) => {
  const crumbs = [...updatesCrumbs, { label: update.title }];
  return {
    title: update.seo?.title || update.title,
    description: update.seo?.description || update.summary,
    path: `/government-updates/${update.slug}`,
    type: "article",
    crumbs,
    jsonLd: [breadcrumbSchema(crumbs), updateSchema(update)],
  };
};
