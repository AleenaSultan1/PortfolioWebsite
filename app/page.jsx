import { about, bannerCards, demoVideo, news, site } from "@/lib/content";
import SocialLinks from "@/components/SocialLinks";
import BannerCards from "@/components/BannerCards";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-03" -> "Mar 2026"; anything else is shown as written.
function formatNewsDate(d) {
  const m = /^(\d{4})-(\d{2})/.exec(d || "");
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : d;
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10">
      <h1 className="text-4xl font-semibold text-highlight">{site.name}</h1>
      {about.tagline && (
        <p className="mt-2 text-foreground/85">{about.tagline}</p>
      )}

      <section className="mt-4 grid gap-6 md:grid-cols-[520px_1fr] md:gap-8">
        <div>
          {site.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.portrait}
              alt={site.name}
              width={750}
              height={1000}
              className="w-full max-w-[520px] border border-border object-cover"
              style={{ aspectRatio: "3 / 4" }}
            />
          ) : (
            <div
              className="meta flex w-full max-w-[520px] items-center justify-center border border-dashed border-border p-2 text-center"
              style={{ aspectRatio: "3 / 4" }}
            >
              TODO: public/portrait.jpg
            </div>
          )}
        </div>

        <div>
          <div className="space-y-4">
            {about.bio.map((p, i) => (
              <p key={i}>
                {i === 0 && about.greetingEmoji && (
                  <span aria-hidden>{about.greetingEmoji} </span>
                )}
                {p}
              </p>
            ))}
          </div>

          {about.focus?.length > 0 && (
            <p className="mt-4">
              <span className="font-semibold">Focus:</span>{" "}
              {about.focus.map((f, i) => (
                <span key={f.label}>
                  {i > 0 && ", "}
                  {f.emoji && <span aria-hidden>{f.emoji} </span>}
                  {f.label}
                </span>
              ))}
            </p>
          )}

          <p className="mt-4">
            <SocialLinks />
          </p>
        </div>
      </section>

      <BannerCards items={bannerCards} />

      {demoVideo?.embedUrl && (
        <section className="mt-6 max-w-3xl">
          <h2 className="text-xl font-semibold text-highlight">
            {demoVideo.title}
          </h2>
          <div className="relative mt-3 aspect-[4/3] w-full border border-border">
            <iframe
              src={demoVideo.embedUrl}
              title={`${demoVideo.title} demo video`}
              loading="lazy"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
          {demoVideo.linkHref && (
            <p className="mt-2">
              <a
                href={demoVideo.linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                {demoVideo.linkLabel}
              </a>
            </p>
          )}
        </section>
      )}

      {news?.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xl font-semibold text-highlight">News</h2>
          <ul className="mt-3 space-y-1.5">
            {news.map((n, i) => (
              <li key={i} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <span className="meta pt-[0.2em]">{formatNewsDate(n.date)}</span>
                <span>
                  {n.href ? (
                    <a href={n.href} className="link-underline">
                      {n.text}
                    </a>
                  ) : (
                    n.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
