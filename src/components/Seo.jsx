import { SITE, absUrl } from "../seo/site.js";

/**
 * Per-page SEO head tags. React 19 hoists <title>, <meta> and <link> rendered
 * anywhere in the tree into <head>, so no helmet library is needed. JSON-LD is
 * emitted as inline <script type="application/ld+json"> blocks.
 *
 * Props: { title, description, path, type, keywords, image, robots, jsonLd }.
 */
const Seo = ({
  title,
  description,
  path = "/",
  type = "website",
  keywords,
  image = SITE.ogImage,
  robots = "index, follow, max-image-preview:large",
  jsonLd = [],
}) => {
  const url = absUrl(path);
  const img = image ? absUrl(image) : null;
  const keywordList = Array.isArray(keywords) ? keywords.join(", ") : keywords;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywordList && <meta name="keywords" content={keywordList} />}
      <meta name="robots" content={robots} />
      <meta name="author" content={SITE.name} />
      <link rel="canonical" href={url} />

      {/* Language targeting for a New Delhi, English-speaking audience */}
      <link rel="alternate" hrefLang="en-in" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      {img && <meta property="og:image" content={img} />}
      {img && <meta property="og:image:alt" content={SITE.name} />}

      {/* Twitter */}
      <meta name="twitter:card" content={img ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {img && <meta name="twitter:image" content={img} />}

      {jsonLd.map((obj, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }}
        />
      ))}
    </>
  );
};

export default Seo;
