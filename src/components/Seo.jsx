/**
 * Per-page SEO head tags. React 19 hoists <title>, <meta> and <link>
 * rendered anywhere in the tree into <head>, so no helmet library is needed.
 * JSON-LD blocks are emitted as inline scripts, which search engines read
 * from anywhere in the document.
 */
const Seo = ({ title, description, path = "/", type = "website", jsonLd = [] }) => {
  const origin =
    typeof window !== "undefined" && window.location
      ? window.location.origin
      : "";
  const url = origin + path;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Mukesh Kumar Jha & Advocates" />
      <meta name="twitter:card" content="summary" />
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
