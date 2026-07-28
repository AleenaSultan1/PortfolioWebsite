import Link from "next/link";
import { about, site } from "@/lib/content";
import SocialLinks from "@/components/SocialLinks";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      {/* Hero */}
      <section className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-widest text-muted">
            {site.role}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
            {site.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {about.tagline}
          </p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        {site.portrait && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={site.portrait}
            alt={site.name}
            className="h-32 w-32 flex-none rounded-full object-cover sm:h-40 sm:w-40"
          />
        )}
      </section>

      {/* About */}
      <section className="mt-16 border-t border-border pt-12">
        <h2 className="font-serif text-xl font-medium">About</h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/90">
          {about.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {about.focus?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {about.focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted"
              >
                {f}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Quick links */}
      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          { href: "/projects", label: "Coding Projects", desc: "Things I've built" },
          { href: "/research", label: "Research", desc: "Questions I'm exploring" },
          { href: "/writing", label: "Writing", desc: "Essays & pieces" },
        ].map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/30"
          >
            <p className="font-medium">{c.label}</p>
            <p className="mt-1 text-sm text-muted">{c.desc}</p>
            <span className="mt-3 inline-block text-sm text-muted transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
