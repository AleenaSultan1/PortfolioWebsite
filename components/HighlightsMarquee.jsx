import Link from "next/link";

// Continuously scrolling row of clickable highlights.
// The list is rendered twice so the loop is seamless; the second copy is
// hidden from screen readers and keyboard focus. Pauses on hover/focus and
// stays still for visitors who prefer reduced motion.
export default function HighlightsMarquee({ items = [] }) {
  if (items.length === 0) return null;

  const row = (copy) => (
    <ul
      className="marquee-row"
      aria-hidden={copy === 1 ? true : undefined}
    >
      {items.map((h, i) => (
        <li key={i} className="flex items-center">
          <Link
            href={h.href}
            className="link-underline whitespace-nowrap"
            tabIndex={copy === 1 ? -1 : undefined}
          >
            {h.label}
          </Link>
          <span aria-hidden className="marquee-dot">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      aria-label="Highlights"
      className="marquee mt-10 border-y border-border bg-highlight-soft/60 py-2.5"
    >
      <div className="marquee-track">
        {row(0)}
        {row(1)}
      </div>
    </nav>
  );
}
