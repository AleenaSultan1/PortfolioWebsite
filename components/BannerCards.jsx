import fs from "node:fs";
import path from "node:path";
import { localizeHref, t } from "@/lib/i18n";
import VideoEmbed from "./VideoEmbed";

// Rows of clickable cards on the About page, one row per category.
// A row with up to 4 cards is a static row. A longer row scrolls sideways
// continuously (pausing on hover/focus); visitors who prefer reduced motion
// get a still row they can scroll themselves.
// Cards without an href are skipped. Missing image files show a placeholder.

const SCROLL_AFTER = 4;

// Runs at build time: true if the image exists in /public.
function imageExists(src) {
  if (!src || !src.startsWith("/")) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

const CARD_CLASS =
  "group block h-full w-full border-[1.5px] bg-card";
const TITLE_CLASS =
  "font-semibold text-highlight underline decoration-transparent underline-offset-4 group-hover:decoration-highlight";

// A card that plays its video in place; only the title is a link.
function VideoCard({ card, hidden, lang, accent }) {
  const s = t(lang);
  return (
    <div className={CARD_CLASS} style={accentStyle(accent)}>
      <VideoEmbed
        src={card.video}
        poster={card.image}
        title={card.title}
        playLabel={s.playVideo}
        note={s.videoNote}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-background"
      />
      <div className="px-3 py-2">
        <p>
          <a
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={hidden ? -1 : undefined}
            className={`${TITLE_CLASS} hover:decoration-highlight`}
          >
            {card.title}
            <span className="sr-only"> {s.opensNewTab}</span>
          </a>
        </p>
        <p className="meta">{card.label}</p>
      </div>
    </div>
  );
}

// Each card gets its own border colour, cycling through --card-accent-1..6
// (defined in globals.css for light and dark mode).
const ACCENTS = 6;
const accentStyle = (i = 0) => ({
  borderColor: `var(--card-accent-${(i % ACCENTS) + 1})`,
});

function Card({ card, hidden, lang, accent }) {
  if (card.video)
    return <VideoCard card={card} hidden={hidden} lang={lang} accent={accent} />;
  const s = t(lang);
  const external = /^https?:/.test(card.href) || card.href.endsWith(".pdf");
  const hasImage = imageExists(card.image);
  return (
    <a
      href={localizeHref(lang, card.href)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      tabIndex={hidden ? -1 : undefined}
      className={`${CARD_CLASS} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight`}
      style={accentStyle(accent)}
    >
      <div className="aspect-[4/3] overflow-hidden border-b border-border bg-background">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.image}
            alt=""
            loading="lazy"
            decoding="async"
            className={
              card.imageFit === "contain"
                ? "h-full w-full object-contain p-4"
                : "h-full w-full object-cover object-top"
            }
          />
        ) : (
          <div className="meta flex h-full w-full items-center justify-center border border-dashed border-border p-2 text-center">
            {s.imageSoon}
          </div>
        )}
      </div>
      <div className="px-3 py-2">
        <p className={TITLE_CLASS}>
          {card.title}
          {external && <span className="sr-only"> {s.opensNewTab}</span>}
        </p>
        <p className="meta">{card.label}</p>
      </div>
    </a>
  );
}

function Row({ row, index, lang, firstAccent }) {
  const cards = (row.cards || []).filter((c) => c.href);
  if (cards.length === 0) return null;
  const headingId = `cards-row-${index}`;

  if (cards.length <= SCROLL_AFTER) {
    return (
      <section aria-labelledby={headingId} className="mt-6">
        <h2 id={headingId} className="text-xl font-semibold text-highlight">
          {row.heading}
        </h2>
        <ul className="mt-3 flex flex-wrap justify-center gap-4">
          {cards.map((c, i) => (
            <li
              key={i}
              className="w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <Card card={c} lang={lang} accent={firstAccent + i} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // Scrolling row: the list is repeated so the loop is seamless; only the
  // first pass is exposed to assistive tech and the keyboard.
  const repeats = Math.max(1, Math.ceil(8 / cards.length));
  const sequence = Array.from({ length: repeats * 2 }, (_, r) =>
    cards.map((c, i) => ({ c, i, key: `${r}-${i}`, hidden: r > 0 }))
  ).flat();

  return (
    <section aria-labelledby={headingId} className="mt-6">
      <h2 id={headingId} className="text-xl font-semibold text-highlight">
        {row.heading}
      </h2>
      <div className="banner mt-3 py-1">
        <ul className="banner-track">
          {sequence.map(({ c, i, key, hidden }) => (
            <li key={key} aria-hidden={hidden || undefined} className="w-[360px] flex-none">
              <Card card={c} hidden={hidden} lang={lang} accent={firstAccent + i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function BannerCards({ rows = [], lang = "en" }) {
  // Number cards across all rows so colours keep cycling from row to row.
  let next = 0;
  return rows.map((row, i) => {
    const firstAccent = next;
    next += (row.cards || []).filter((c) => c.href).length;
    return (
      <Row key={i} index={i} row={row} lang={lang} firstAccent={firstAccent} />
    );
  });
}
