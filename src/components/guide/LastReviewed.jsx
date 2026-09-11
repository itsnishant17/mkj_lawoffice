const formatted = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

const LastReviewed = ({ date }) => (
  <p className="guide-meta">Last reviewed: {formatted(date)}</p>
);

export default LastReviewed;
