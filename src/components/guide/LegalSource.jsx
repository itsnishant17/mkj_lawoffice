/* Citations to official government sources — the doc's own requirement that
   guides link back to primary sources rather than asserting facts unsourced. */
const LegalSource = ({ sources }) => {
  if (!sources?.length) return null;
  return (
    <div className="legal-sources">
      <h2 className="detail__h2">Official sources</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LegalSource;
