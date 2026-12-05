import { label, localizeHref } from "@/lib/i18n";

// Renders links as a bracketed row: [pdf | slides | code].
// Accepts either an array of { label, href } or an object { label: href }.
// Entries with an empty href are skipped; nothing renders if none remain.
// `lang` translates labels and points internal links at that language.
export default function LinkRow({ links, className = "", lang = "en" }) {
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
              href={localizeHref(lang, l.href)}
              className="link-underline"
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {label(lang, l.label)}
            </a>
          </span>
        );
      })}
      ]
    </span>
  );
}
