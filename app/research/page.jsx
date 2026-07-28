import PageHeader from "@/components/PageHeader";
import { research, researchIntro } from "@/lib/content";

export const metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <PageHeader title="Research" intro={researchIntro} />

      <div className="space-y-16">
        {research.map((r, i) => (
          <article key={i} className="border-t border-border pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
                {r.status}
              </span>
              {r.period && (
                <span className="text-sm text-muted">{r.period}</span>
              )}
            </div>

            <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight">
              {r.title}
            </h2>
            {r.context && (
              <p className="mt-1 text-sm text-muted">{r.context}</p>
            )}

            <div className="mt-4 space-y-4 leading-relaxed text-foreground/90">
              {r.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>

            {r.outputs?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs uppercase tracking-widest text-muted">
                  Outputs
                </p>
                <ul className="mt-2 space-y-1">
                  {r.outputs.map((o, k) => (
                    <li key={k} className="text-sm">
                      {o.href ? (
                        <a
                          href={o.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline font-medium"
                        >
                          {o.label} →
                        </a>
                      ) : (
                        <span className="text-muted">{o.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
