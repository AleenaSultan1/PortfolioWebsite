import PageHeader from "@/components/PageHeader";
import { projects } from "@/lib/content";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <PageHeader
        title="Coding Projects"
        intro="Selected things I've designed and built — tools, experiments, and applications."
      />

      <div className="space-y-12">
        {projects.map((p, i) => (
          <article
            key={i}
            className="grid gap-5 border-t border-border pt-8 sm:grid-cols-[1fr_2fr]"
          >
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.image}
                alt={p.title}
                className="aspect-video w-full rounded-md border border-border object-cover"
              />
            ) : (
              <div className="hidden aspect-video w-full rounded-md border border-dashed border-border sm:block" />
            )}

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-xl font-medium">{p.title}</h2>
                <span className="flex-none text-sm text-muted">{p.year}</span>
              </div>
              <p className="mt-2 leading-relaxed text-foreground/90">
                {p.description}
              </p>

              {p.tags?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {p.links?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-sm font-medium"
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
