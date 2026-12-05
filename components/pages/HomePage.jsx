import { getContent, localizeHref, t } from "@/lib/i18n";
import SocialLinks from "@/components/SocialLinks";
import BannerCards from "@/components/BannerCards";
import VideoEmbed from "@/components/VideoEmbed";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-03" -> "Mar 2026"; anything else is shown as written.
function formatNewsDate(d) {
  const m = /^(\d{4})-(\d{2})/.exec(d || "");
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : d;
}

export default function HomePage({ lang = "en" }) {
  const { about, bannerRows, demoVideo, news, site } = getContent(lang);
  const s = t(lang);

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
              <span className="font-semibold">{s.focus}</span>{" "}
              {about.focus.map((f, i) => (
                <span key={i}>
                  {i > 0 && (lang === "ur" ? "، " : ", ")}
                  {f.emoji && <span aria-hidden>{f.emoji} </span>}
                  {f.label}
                </span>
              ))}
            </p>
          )}

          <p className="mt-4">
            <SocialLinks lang={lang} />
          </p>
        </div>
      </section>

      <BannerCards rows={bannerRows} lang={lang} />

      {demoVideo?.embedUrl && (
        <section className="mt-6 max-w-3xl">
          <h2 className="text-xl font-semibold text-highlight">
            {demoVideo.title}
          </h2>
          <VideoEmbed
            src={demoVideo.embedUrl}
            poster={demoVideo.poster}
            title={demoVideo.title}
            playLabel={s.playVideo}
            note={s.videoNote}
          />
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
          <h2 className="text-xl font-semibold text-highlight">{s.news}</h2>
          <ul className="mt-3 space-y-1.5">
            {news.map((n, i) => (
              <li key={i} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <span className="meta pt-[0.2em]">{formatNewsDate(n.date)}</span>
                <span>
                  {n.href ? (
                    <a href={localizeHref(lang, n.href)} className="link-underline">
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
