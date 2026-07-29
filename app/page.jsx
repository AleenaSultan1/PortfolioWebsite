import { about, site } from "@/lib/content";
import SocialLinks from "@/components/SocialLinks";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-sm uppercase tracking-widest text-muted">
          {site.role}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          {site.name}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {about.tagline}
        </p>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </section>

      {/* About — photo beside bio */}
      <section className="mt-20 grid gap-10 border-t border-border pt-12 md:grid-cols-[minmax(0,320px)_1fr] md:gap-14">
        {/* Photo */}
        <div>
          {site.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.portrait}
              alt={site.name}
              className="w-full border border-border object-cover"
              style={{ aspectRatio: "4 / 5" }}
            />
          ) : (
            <div
              className="flex w-full items-center justify-center border border-dashed border-border text-center text-xs text-muted"
              style={{ aspectRatio: "4 / 5" }}
            >
              Add your photo:
              <br />
              public/portrait.jpg
            </div>
          )}
        </div>

        {/* Bio */}
        <div>
          <h2 className="text-lg font-bold uppercase tracking-wide">About</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/90">
            {about.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {about.focus?.length > 0 && (
            <p className="mt-6 text-sm text-muted">
              <span className="font-bold text-highlight">Focus</span>
              {"  "}
              {about.focus.join(" · ")}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
