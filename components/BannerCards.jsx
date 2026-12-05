import fs from "node:fs";
import path from "node:path";

// Continuously scrolling row of link cards (About page).
// The list is rendered twice so the loop is seamless; the second copy is
// hidden from screen readers and keyboard focus. Pauses on hover/focus. For
// visitors who prefer reduced motion it becomes a static, scrollable row.
// Cards without an href are skipped. Missing image files show a placeholder.

// Runs at build time: true if the image exists in /public.
function imageExists(src) {
  if (!src || !src.startsWith("/")) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

function Card({ card, hidden }) {
  const hasImage = imageExists(card.image);
  return (
    <a
      href={card.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className="banner-card group block w-60 flex-none border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:w-64"
    >
      <div className="aspect-[4/3] overflow-hidden border-b border-border bg-background">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.image}
            alt=""
            loading="lazy"
            className={
              card.imageFit === "contain"
                ? "h-full w-full object-contain p-4"
                : "h-full w-full object-cover object-top"
            }
          />
        ) : (
          <div className="meta flex h-full w-full items-center justify-center border border-dashed border-border p-2 text-center">
            Image coming soon
          </div>
        )}
      </div>
      <div className="px-3 py-2">
        <p className="font-semibold text-highlight underline decoration-transparent underline-offset-4 group-hover:decoration-highlight">
          {card.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </p>
        <p className="meta truncate">{card.label}</p>
      </div>
    </a>
  );
}

export default function BannerCards({ items = [] }) {
  const cards = items.filter((c) => c.href);
  if (cards.length === 0) return null;

  // Repeat short lists so one row is wider than the page; only the first
  // pass is exposed to assistive tech and the keyboard.
  const repeats = Math.max(1, Math.ceil(8 / cards.length));
  const sequence = Array.from({ length: repeats * 2 }, (_, r) =>
    cards.map((c, i) => ({ c, key: `${r}-${i}`, hidden: r > 0 }))
  ).flat();

  return (
    <section aria-label="Highlights" className="banner mt-6 py-1">
      <ul className="banner-track">
        {sequence.map(({ c, key, hidden }) => (
          <li key={key} aria-hidden={hidden || undefined}>
            <Card card={c} hidden={hidden} />
          </li>
        ))}
      </ul>
    </section>
  );
}
