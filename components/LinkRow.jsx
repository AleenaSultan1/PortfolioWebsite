// Renders links as a bracketed row: [pdf | slides | code].
// Accepts either an array of { label, href } or an object { label: href }.
// Entries with an empty href are skipped; nothing renders if none remain.
export default function LinkRow({ links, className = "" }) {
  const items = Array.isArray(links)
    ? links
    : Object.entries(links || {}).map(([label, href]) => ({ label, href }));
  const present = items.filter((l) => l.href);
  if (present.length === 0) return null;

  return (
    <span className={`text-[0.95em] ${className}`}>
      [
      {present.map((l, i) => {
        const external = /^https?:/.test(l.href) || l.href.endsWith(".pdf");
        return (
          <span key={l.href}>
            {i > 0 && <span className="text-muted"> | </span>}
            <a
              href={l.href}
              className="link-underline"
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {l.label}
            </a>
          </span>
        );
      })}
      ]
    </span>
  );
}
