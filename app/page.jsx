import { about, news, site } from "@/lib/content";
import SocialLinks from "@/components/SocialLinks";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-03" -> "Mar 2026"; anything else is shown as written.
function formatNewsDate(d) {
  const m = /^(\d{4})-(\d{2})/.exec(d || "");
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : d;
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-3xl font-semibold">{site.name}</h1>
      <p className="mt-2 text-foreground/85">{about.tagline}</p>

      <section className="mt-8 grid gap-6 sm:grid-cols-[180px_1fr] sm:gap-8">
        <div>
          {site.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.portrait}
              alt={site.name}
              className="w-full max-w-[180px] object-cover"
              style={{ aspectRatio: "4 / 5" }}
            />
          ) : (
            <div
              className="meta flex w-full max-w-[180px] items-center justify-center border border-dashed border-border p-2 text-center"
              style={{ aspectRatio: "4 / 5" }}
            >
              TODO: public/portrait.jpg
            </div>
          )}
        </div>

        <div>
          <div className="space-y-4">
            {about.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {about.focus?.length > 0 && (
            <p className="mt-4">
              <span className="font-semibold">Focus:</span>{" "}
              {about.focus.join(", ")}
            </p>
          )}

          <p className="mt-4">
            <SocialLinks />
          </p>
        </div>
      </section>

      {news?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">News</h2>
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
