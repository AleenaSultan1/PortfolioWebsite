import PageHeader from "@/components/PageHeader";
import { research, researchIntro } from "@/lib/content";

export const metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageHeader title="Research" intro={researchIntro} />

      <div className="space-y-16">
        {research.map((r, i) => (
          <article
            key={i}
            className="grid gap-6 border-t border-border pt-8 md:grid-cols-[minmax(0,220px)_1fr] md:gap-10"
          >
            {/* Meta column */}
            <div className="md:pt-1">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-highlight">
                {r.status}
              </p>
              {r.period && (
                <p className="mt-2 text-sm text-muted">{r.period}</p>
              )}
              {r.context && (
                <p className="mt-2 text-sm text-muted">{r.context}</p>
              )}
            </div>

            {/* Body column */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {r.title}
              </h2>

              <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-foreground/90">
                {r.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>

              {r.outputs?.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-widest text-muted">
                    Papers & talks
                  </p>
                  <ul className="mt-3 space-y-2">
                    {r.outputs.map((o, k) => (
                      <li
                        key={k}
                        className="max-w-2xl border-l-2 border-highlight/40 pl-3 text-sm leading-relaxed text-foreground/90"
                      >
                        {o.href ? (
                          <a
                            href={o.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline"
                          >
                            {o.label}
                          </a>
                        ) : (
                          o.label
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
