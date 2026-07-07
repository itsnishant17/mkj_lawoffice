/* BreadcrumbList JSON-LD from breadcrumb items ({ label, to }).
   schema.org requires absolute URLs, so the origin is read at runtime. */
export const breadcrumbJsonLd = (items) => {
  const origin =
    typeof window !== "undefined" && window.location
      ? window.location.origin
      : "";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: origin + item.to } : {}),
    })),
  };
};
