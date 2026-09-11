/* Plain anchor-link nav — no scroll-spy JS, so it stays fast on article
   pages that get most of their traffic straight from search. */
const TableOfContents = ({ items }) => {
  if (!items?.length) return null;
  return (
    <nav className="guide-toc" aria-label="On this page">
      <span className="guide-toc__label">On this page</span>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default TableOfContents;
